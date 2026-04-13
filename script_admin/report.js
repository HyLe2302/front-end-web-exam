document.addEventListener("DOMContentLoaded", async function () {
    await loadStatistics();
    await loadCohorts();
    await loadReports();
});

const modalElement = document.getElementById("modalChiTiet");
const modalChiTiet = new bootstrap.Modal(modalElement);

let reports = [];
let currentPage = 1;
let pageSize = 10;

function paginateData(data, page, limit) {
    const start = (page - 1) * limit;
    const end = start + limit;

    return data.slice(start, end);
}


async function loadStatistics() {
    
    try {
        const apiUrl = "http://localhost:8000/admin/recheck-requests/statistics";
        
        const response = await fetch(apiUrl, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            console.error("API error - HTTP status:", response.status, response.statusText);
            return;
        }

        let result;
        try {
            result = await response.json();
        } catch (parseError) {
            console.log("Response text:", await response.text());
            return;
        }

        if (result.status === 200 && result.data) {
            const data = result.data;
            console.log("Data received:", data);
            
            const totalEl = document.getElementById("totalReports");
            const pendingEl = document.getElementById("pendingReports");
            const approvedEl = document.getElementById("approvedReports");
            const rejectedEl = document.getElementById("rejectedReports");
            const completedEl = document.getElementById("completedReports");

            if (totalEl) totalEl.innerText = data.total_requests || 0;
            if (pendingEl) pendingEl.innerText = data.pending_requests || 0;
            if (approvedEl) approvedEl.innerText = data.approved_requests || 0;
            if (rejectedEl) rejectedEl.innerText = data.rejected_requests || 0;
            if (completedEl) completedEl.innerText = data.completed_requests || 0;

            console.log("Statistics updated successfully");
        } else {
            console.warn("Unexpected response format:", result);
        }
    } catch (error) {
        console.error("Lỗi load statistics:", error);
        console.error("Error stack:", error.stack);
    }
}

async function loadCohorts() { 
    try { 
        const res = await fetch("http://localhost:8000/admin/cohorts"); 

        if (!res.ok) {
            console.error("API error - HTTP status:", res.status, res.statusText);
            return;
        }

        const result = await res.json(); 

        const cohortSelect = document.getElementById("filterCourse"); 

        const options = result.data 
            .map(item => `<option value="${item.id}">${item.cohort}</option>`) 
            .join(""); 

        if (cohortSelect) {
            cohortSelect.innerHTML = `
                <option value="all">Tất cả khóa</option>
                ${options}
            `;
        } 

    } catch (error) { 
        console.error("Lỗi khi tải danh sách khóa:", error); 
    } 
}

async function loadReports() {
    try {
        const res = await fetch("http://localhost:8000/admin/recheck-requests/students");
        const tbody = document.getElementById("reportTableBody");
        
        if (!res.ok) {
            console.error("API Error /recheck-requests/students:", res.status, await res.json());
            tbody.innerHTML = `
                <tr>
                    <td colspan="10" class="text-danger fw-bold">
                        Lỗi API: ${res.status} - ${await res.json().message || 'Unknown error'}
                    </td>
                </tr>
            `;
            return;
        }

        const result = await res.json();

        if (result.status !== 200 || !result.data) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="10" class="text-danger fw-bold">
                        Không tải được dữ liệu
                    </td>
                </tr>
            `;
            return;
        }

        reports = result.data;

        renderTable(reports);
        renderPagination(reports.length);

        renderTable(result.data);
    } catch (error) {
       console.error("Lỗi khi tải danh sách:", error);
        const tbody = document.getElementById("reportTableBody");
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="10" class="text-danger text-center">Lỗi tải dữ liệu: ${error.message}</td></tr>`;
        }
    }
}


function renderTable(data) {

    const tbody = document.getElementById("reportTableBody");

    const paginatedData = paginateData(data, currentPage, pageSize);

    

    tbody.innerHTML = paginatedData.map((item, index) => {

        const statusHtml = item.status == 1
        ? '<span class="badge bg-success">Open</span>' 
        : '<span class="badge bg-danger">Closed</span>';

        const newBadge = item.is_new == 0
            ? '<span class="badge-new">New</span>'
            : '';
        return`
        <tr>
            <td>${(currentPage - 1) * pageSize + index + 1}</td>
            <td>${item.cohort}</td>
            <td>${item.student_id}</td>
            <td>${item.name} ${newBadge}</td>
            <td>${item.class}</td>
            <td>${formatDate(item.day_of_birth)}</td>
            <td>${item.total_subject_recheck}</td>
            <td>${formatDate(item.date_request)}</td>
            <td>${statusHtml}</td>
            <td>
                <button 
                    class="btn btn-sm btn-primary btn-view"
                     data-url="${item.view_url}"
                     data-student="${item.student_id}"
                     data-name="${item.name}"
                     data-request-id="${item.request_id}"
                     data-request-status="${item.status}">
                    Xem
                </button>

                <button 
                    class="btn btn-sm btn-success btn-download"
                    data-url="${item.download_url}">
                    Tải
                </button>
            </td>
        </tr>
    `;
    }).join("");

    attachViewEvents();
    attachDownloadEvents();
}

const exportBtn = document.getElementById("btnExportExcel");

if (exportBtn) {
    exportBtn.addEventListener("click", async() => {
        const cohort = document.getElementById("filterCourse").value;
        const status = document.getElementById("filterStatus").value;

        const confirmExport = confirm("Bạn có chắc chắn muốn xuất Excel?");
        if (!confirmExport) return;

        // const exportUrl = `http://localhost:8000/admin/recheck-details/export?cohort=${cohort}&status=${status}`;

        try {
            const validateRes = await fetch(`http://localhost:8000/admin/recheck-details/export-validate?cohort=${cohort}&status=${status}`);
            const validateData = await validateRes.json();

            if (!validateRes.ok || validateData.status !== 200) {
                alert(validateData.message || "Dữ liệu không hợp lệ");
                return;
            }

            // Nếu không có data
            if (!validateData.data || validateData.data.total_rows <= 0) {
                alert("Không có dữ liệu để xuất Excel");
                return;
            }

            const confirmExport = confirm(
                `${validateData.data.message}. Bạn có muốn tiếp tục export không?`
            );

            if (!confirmExport) return;

            const exportUrl = `http://localhost:8000/admin/recheck-details/export?cohort=${cohort}&status=${status}`;
            window.open(exportUrl, "_blank");

        } catch (error) {
            console.error("Lỗi export:", error);
            alert("Không thể kết nối đến server export");
        }
    });
}


function attachDownloadEvents() {
    document.querySelectorAll(".btn-download").forEach(btn => {
        btn.addEventListener("click", function () {

            const confirmDownload = confirm("Bạn có chắc chắn muốn tải đơn phúc khảo?");
            if (!confirmDownload) return;

            const downloadUrl = this.dataset.url;
            window.open(`http://localhost:8000${downloadUrl}`, "_blank");
        });
    });
}

function attachViewEvents() {
    document.querySelectorAll(".btn-view").forEach(btn => {
        btn.classList.remove("active");

        btn.addEventListener("click", async function () {

            this.classList.add("active");

           
                
            const viewUrl = this.dataset.url;
            const studentId = this.dataset.student;
            const studentName = this.dataset.name;
            const requestId = this.dataset.requestId;
            const requestStatus = Number(this.dataset.requestStatus);
            
             try {
                await fetch(`http://localhost:8000/admin/recheck-requests/${requestId}/mark-new-read`, {
                    method: "PUT"
                });

                // Xóa badge NEW ngay trên giao diện
                const row = this.closest("tr");
                const badge = row.querySelector(".badge.bg-danger.ms-2");

                if (badge) {
                    badge.remove();
                }

                loadReports();

            } catch (error) {
                console.error("Lỗi cập nhật is_new:", error);
            }

            try {
                const res = await fetch(`http://localhost:8000${viewUrl}`);
                const result = await res.json();

                const details = result.data || [];

                document.getElementById("modalStudentId").innerText = studentId;
                document.getElementById("modalStudentName").innerText = studentName;
                

                const statusBtn = document.getElementById("btnToggleRequestStatus");

                statusBtn.dataset.requestId = requestId;
                statusBtn.dataset.status = requestStatus;

                // console.log("requestStatus:", requestStatus, typeof requestStatus);

                if (requestStatus === 1) {
                    statusBtn.innerText = "Opened";
                    statusBtn.className = "btn text-white bg-success";
                } else {
                    statusBtn.innerText = "Closed";
                    statusBtn.className = "btn text-white bg-danger";
                }

                const tbody = document.getElementById("reportDetailBody");

                if (!details.length) {

                    tbody.innerHTML = `
                        <tr>
                            <td colspan="8" class="text-center text-danger">
                                Không có dữ liệu
                            </td>
                        </tr>
                    `;
                } else {

                    tbody.innerHTML = details.map(item => `
                        <tr>
                            <td class="text-start">${item.subject_name}</td>
                            <td>${item.teacher_name}</td>
                            <td>${formatDate(item.date_exam)}</td>
                            <td>${item.venue_exam}</td>
                            <td>${item.final_score}</td>
                            <td class="text-start text-wrap">${item.reason}</td>
                            <td>${renderStatusBadge(item.status)}</td>
                            <td>
                                ${renderActionButtons(item)}
                            </td>
                        </tr>
                    `).join("");
                }

                attachActionEvents();

                const modal = new bootstrap.Modal(document.getElementById("modalChiTiet"));
                modal.show();

            } catch (error) {
                console.error("Lỗi lấy chi tiết:", error);
            }
        });
    });
}

function renderStatusBadge(status) {
    switch (status) {
        case "pending":
            return `<span class="badge bg-warning text-dark">Pending</span>`;

        case "approved":
            return `<span class="badge bg-primary">Approved</span>`;

        case "completed":
            return `<span class="badge bg-success">Completed</span>`;

        case "rejected":
            return `<span class="badge bg-danger">Rejected</span>`;

        default:
            return `<span class="badge bg-light text-dark">${status}</span>`;
    }
}

function renderActionButtons(item) {
    if (item.status === "pending") {
        return `
            <div class="d-flex flex-column align-items-center gap-2">
                <button 
                    class="btn btn-outline-success btn-sm btn-approve fw-semibold action-btn"
                    data-id="${item.detail_id}">
                    <i class="fa fa-check me-1"></i> Tiếp nhận
                </button>

                <button 
                    class="btn btn-outline-danger btn-sm btn-reject fw-semibold action-btn"
                    data-id="${item.detail_id}">
                    <i class="fa fa-times me-1"></i> Từ chối
                </button>
            </div>
        `;
    }

    if (item.status === "approved") {
        return `
            <button 
                class="btn btn-warning btn-sm text-dark fw-semibold px-2 action-btn" disabled
                data-id="${item.detail_id}">
                 Đang xử lý
            </button>
        `;
    }

    if (item.status === "rejected") {
        return `
            <button 
                class="btn btn-danger btn-sm fw-semibold px-3" disabled
                data-id="${item.detail_id}">
                Đã từ chối
            </button>
        `;
    }

    return `
        <button class="btn btn-success btn-sm fw-semibold px-3" disabled>
            Hoàn thành
        </button>
    `;
}

function attachActionEvents() {
    document.querySelectorAll(".btn-approve").forEach(btn => {
        btn.addEventListener("click", async function () {

            const confirmApprove = confirm("Bạn có chắc chắn muốn tiếp nhận đơn phúc khảo?");
            if (!confirmApprove) return;

            const detailId = this.dataset.id;
            await updateRequestStatus(detailId, "approved");
        });
    });

    document.querySelectorAll(".btn-reject").forEach(btn => {
        btn.addEventListener("click", async function () {
            const confirmReject = confirm("Bạn có chắc chắn muốn từ chối đơn phúc khảo?");
            if (!confirmReject) return;

            const detailId = this.dataset.id;
            await updateRequestStatus(detailId, "rejected");
        });
    });
}



async function updateRequestStatus(detailId, status) {
    try {
        const res = await fetch(
            `http://localhost:8000/admin/recheck-details/${detailId}/status`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: status
                })
            }
        );

        const result = await res.json();

        if (res.ok) {
            alert("Cập nhật trạng thái thành công!");
            const openModalBtn = document.querySelector(".btn-view.active");

            if (openModalBtn) {
                openModalBtn.click();
            }

            window.location.reload();
        } else {
            alert(result.message || "Có lỗi xảy ra!");
        }
    } catch (error) {
        console.error("Lỗi cập nhật trạng thái:", error);
    }
}



const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
    const keyword = this.value.trim().toLowerCase();

    const filteredData = reports.filter(item => {
        return (
            (item.cohort && item.cohort.toLowerCase().includes(keyword)) ||
            (item.student_id && item.student_id.toLowerCase().includes(keyword)) ||
            (item.name && item.name.toLowerCase().includes(keyword)) ||
            (item.class && item.class.toLowerCase().includes(keyword))
        );
    });

    currentPage = 1;

    renderTable(filteredData);
    renderPagination(filteredData.length);
});

function formatDate(dateString) {
    if (!dateString) return "";
    
    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
}

function renderPagination(totalItems) {
    const pagination = document.getElementById("pagination");

    if (!pagination) return;

    const totalPages = Math.ceil(totalItems / pageSize);

    if (totalPages <= 1) {
        pagination.innerHTML = "";
        return;
    }

    let html = "";

    html += `
        <button 
            class="btn btn-sm btn-outline-primary me-2"
            ${currentPage === 1 ? "disabled" : ""}
            onclick="changePage(${currentPage - 1})">
            Previous
        </button>
    `;

    for (let i = 1; i <= totalPages; i++) {
        html += `
            <button 
                class="btn btn-sm ${i === currentPage ? "btn-primary" : "btn-outline-primary"} me-1"
                onclick="changePage(${i})">
                ${i}
            </button>
        `;
    }

    html += `
        <button 
            class="btn btn-sm btn-outline-primary ms-2"
            ${currentPage === totalPages ? "disabled" : ""}
            onclick="changePage(${currentPage + 1})">
            Next
        </button>
    `;

    pagination.innerHTML = html;
}

function changePage(page) {
    currentPage = page;

    const keyword = document.getElementById("searchInput").value.trim().toLowerCase();

    const filteredData = reports.filter(item => {
        return (
            (item.cohort && String(item.cohort).toLowerCase().includes(keyword)) ||
            (item.student_id && item.student_id.toLowerCase().includes(keyword)) ||
            (item.name && item.name.toLowerCase().includes(keyword)) ||
            (item.class && item.class.toLowerCase().includes(keyword))
        );
    });

    renderTable(filteredData);
    renderPagination(filteredData.length);
}

document.getElementById("btnToggleRequestStatus").addEventListener("click", async function () {
    const requestId = this.dataset.requestId;
    const currentStatus = parseInt(this.dataset.status);

    const confirmStatus = confirm("Bạn có chắc chắn muốn cập nhật trạng thái của đơn này?");
        if (!confirmStatus) return;

    const newStatus = currentStatus === 1 ? 0 : 1;


    try {
        const res = await fetch(`http://localhost:8000/admin/recheck-requests/${requestId}/status`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status: newStatus
            })
        });

        const result = await res.json();

        if (res.ok) {
            this.dataset.status = newStatus;

            if (newStatus === 1) {
                this.innerText = "Opened";
                this.className = "btn text-white bg-success";
            } else {
                this.innerText = "Closed";
                this.className = "btn text-white bg-danger";
            }

            loadReports();
        } else {
            alert(result.message || "Cập nhật thất bại");
        }

    } catch (error) {
        console.error("Lỗi update status:", error);
        alert("Không thể kết nối server!");
    }
});
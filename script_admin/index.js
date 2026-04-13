document.addEventListener("DOMContentLoaded", async function () {
    console.log("DOM loaded");

    await loadCohorts();
    await loadSemesters();
    attachUpdateEvents();

    document.getElementById("btnSaveConfig").addEventListener("click", saveConfig);
    document.getElementById("btnUpdateConfig").addEventListener("click", updateConfig);

    document.getElementById("semesterTableBody").addEventListener("click", async function (e) {

        if (e.target.classList.contains("btnDelete")) {
            const id = e.target.id;

            const confirmDelete = confirm("Bạn có chắc muốn xóa học kỳ này?");
            if (!confirmDelete) return;

            await deleteSemester(id);
        }
    });

});

async function loadCohorts() { 
    try { 
        const res = await fetch("http://localhost:8000/admin/cohorts"); 

        if (!res.ok) {
            console.error("API error - HTTP status:", response.status, response.statusText);
            return;
        }

        const result = await res.json(); 

        const cohortSelect = document.getElementById("khoa"); 
        const cohortUpdateSelect = document.getElementById("khoaUpdate"); 

        const options = result.data 
            .map(item => `<option value="${item.id}">${item.cohort}</option>`) 
            .join(""); 

        if (cohortSelect) {
            cohortSelect.innerHTML = `
                <option value="">-- Chọn khóa --</option>
                ${options}
            `;
        }  

        if (cohortUpdateSelect) { 
            cohortUpdateSelect.innerHTML = options; 
        } 

    } catch (error) { 
        console.error("Lỗi khi tải danh sách khóa:", error); 
    } 
}

function formatDate(dateString) {
    if (!dateString) return "";
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString("vi-VN");
}

function renderSemesters(semesters) {
    const tbody = document.getElementById("semesterTableBody");
    if (!tbody) return;

    if (!Array.isArray(semesters) || semesters.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">Không có dữ liệu học kỳ</td></tr>';
        return;
    }

    tbody.innerHTML = semesters
        .map((item, index) => {
            const statusText = item.status === 1 ? "Đang mở" : "Đã đóng";
            const statusClass = item.status === 1 ? "bg-success" : "bg-secondary";
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.cohort || ""}</td>
                    <td>${item.semester_name || ""}</td>
                    <td>${item.academic_year || ""}</td>
                    <td>${formatDate(item.start_date)}</td>
                    <td>${formatDate(item.end_date)}</td>
                    <td><span class="badge ${statusClass}">${statusText}</span></td>
                    <td>
                        <button class="btn btn-sm btn-warning btnUpdate" id="${item.semester_id}" data-bs-toggle="modal" data-bs-target="#modalUpdateConfig">Sửa</button>
                        <button class="btn btn-sm btn-danger btnDelete" id="${item.semester_id}">Xóa</button>
                    </td>
                </tr>`;
        })
        .join("\n");
}

async function loadSemesters() {
    try {
        const res = await fetch("http://localhost:8000/admin/semesters");

        if (!res.ok) {
            console.error("API Error /semesters:", res.status, await res.json());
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
                        Không tải được dữ liệu học kỳ
                    </td>
                </tr>
            `;
            return;
        }

        renderSemesters(result.data);
    } catch (error) {
        console.error("Lỗi khi tải danh sách học kỳ:", error);
        const tbody = document.getElementById("semesterTableBody");
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="8" class="text-danger text-center">Lỗi tải dữ liệu: ${error.message}</td></tr>`;
        }
    }
}

async function saveConfig() {
    const data = {
        cohort_id: parseInt(document.getElementById("khoa").value),
        semester_name: document.getElementById("hocKy").value,
        academic_year: document.getElementById("namHoc").value,
        start_date: document.getElementById("startDate").value,
        end_date: document.getElementById("endDate").value,
        notice: document.getElementById("content").value,
        status: document.getElementById("status").value === "open" ? 1 : 0,
    };

    if (!data.cohort_id || !data.semester_name || !data.academic_year) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (!data.start_date || !data.end_date) {
        alert("Vui lòng chọn ngày!");
        return;
    }

    if (new Date(data.start_date) >= new Date(data.end_date)) {
        alert("Ngày bắt đầu phải trước ngày kết thúc!");
        return;
    }   

    console.log("Data gửi lên:", data);

    try {
        const response = await fetch("http://localhost:8000/admin/semesters", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok) {
            alert("Lưu cấu hình thành công!");
            console.log(result);
            window.location.reload();
        } else {
            alert("Lỗi: " + result.message);
        }
    } catch (error) {
        console.error("Lỗi khi gọi API:", error);
        alert("Không thể kết nối server!");
    }
}

//Update
function attachUpdateEvents() {
    const buttons = document.querySelectorAll(".btnUpdate");

    buttons.forEach(btn => {
        btn.addEventListener("click", async function () {
            const id = this.id;
            console.log("Click sửa ID:", id);

            await loadSemesterDetail(id);
        });
    });
}

async function loadSemesterDetail(id) {
    try {
        const res = await fetch(`http://localhost:8000/admin/semesters/${id}`);
        const result = await res.json();

        if (result.status !== 200 || !result.data) {
            alert("Không lấy được dữ liệu!");
            return;
        }

        const data = result.data;

        // Đổ dữ liệu vào form
        document.getElementById("semesterId").value = data.semester_id;
        document.getElementById("khoaUpdate").value = data.cohort_id || "";
        document.getElementById("hocKyUpdate").value = data.semester_name || "";
        document.getElementById("namHocUpdate").value = data.academic_year || "";
        document.getElementById("startDateUpdate").value = data.start_date || "";
        document.getElementById("endDateUpdate").value = data.end_date || "";
        document.getElementById("contentUpdate").value = data.notice || "";
        document.getElementById("statusUpdate").value = data.status;

    } catch (error) {
        console.error("Lỗi load detail:", error);
    }
}

async function updateConfig() {
    const id = document.getElementById("semesterId").value;

    const data = {
        cohort_id: parseInt(document.getElementById("khoa").value),
        semester_name: document.getElementById("hocKyUpdate").value,
        academic_year: document.getElementById("namHocUpdate").value,
        start_date: document.getElementById("startDateUpdate").value,
        end_date: document.getElementById("endDateUpdate").value,
        notice: document.getElementById("contentUpdate").value,
        status: parseInt(document.getElementById("statusUpdate").value)
    };

    if (!data.start_date || !data.end_date) {
        alert("Vui lòng chọn ngày!");
        return;
    }

    if (new Date(data.start_date) >= new Date(data.end_date)) {
        alert("Ngày bắt đầu phải trước ngày kết thúc!");
        return;
    }

    const confirmUpdate = confirm("Bạn có chắc chắn muốn cập nhật học kỳ này?");
            if (!confirmUpdate) return;

    try {
        const res = await fetch(`http://localhost:8000/admin/semesters/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        const result = await res.json();

        if (res.ok) {
            window.location.reload();
        } else {
            alert("Lỗi: " + result.message);
        }
    } catch (error) {
        console.error("Lỗi update:", error);
    }
}

//delete
async function deleteSemester(id) {
    try {
        const res = await fetch(`http://localhost:8000/admin/semesters/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            }
        });

        const result = await res.json();

        if (res.ok) {
            alert("Xóa thành công!");
            await loadSemesters();
        } else {
            alert("Lỗi: " + result.message);
        }

    } catch (error) {
        console.error("Lỗi DELETE:", error);
        alert("Không thể kết nối server!");
    }
}

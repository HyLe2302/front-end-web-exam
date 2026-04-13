let globalPendingRequests = [];
let openSemesterId = null;
// const studentId = "22ITEB027";

document.addEventListener("DOMContentLoaded", async function () {
    await loadOpenSemester(); 
    await loadGrades();
    await loadRequests();
});

async function loadOpenSemester() {
    try {
        const response = await fetch(`http://localhost:8000/students/${studentId}/open-semester`);
        const result = await response.json();

        if (response.ok && result.status === 200 && result.data) {
            openSemesterId = result.data.semester_id;
        }
    } catch (error) {
        console.error('Không lấy được học kỳ mở:', error);
    }
}

async function loadGrades() {
    const tbody = document.getElementById("gradesTableBody");

    try {
        const response = await fetch(`http://localhost:8000/students/${studentId}/grades`);
        const result = await response.json();

        if (!response.ok) {
            console.error("API Error /grades:", response.status, result);
            tbody.innerHTML = `
                <tr>
                    <td colspan="10" class="text-danger fw-bold">
                        Lỗi API: ${response.status} - ${result.message || 'Unknown error'}
                    </td>
                </tr>
            `;
            return;
        }

        if (result.status !== 200 || !result.data) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="10" class="text-danger fw-bold">
                        Không tải được dữ liệu điểm
                    </td>
                </tr>
            `;
            return;
        }

        const grades = result.data;


        // nhóm theo học kỳ
        const grouped = {};

        grades.forEach(item => {
            const key = `${item.semester_id}_${item.semester_name}_${item.academic_year}`;

            if (!grouped[key]) {
                grouped[key] = [];
            }

            grouped[key].push(item);
        });

        let html = "";

        const keys = Object.keys(grouped);

        keys.forEach(key => {
            const semesterGrades = grouped[key];
            const firstItem = semesterGrades[0];

            const isCurrentSemester = firstItem.semester_id == openSemesterId;

            html += `
                <tr class="table-success">
                    <td colspan="12" class="fw-bold">
                        ${firstItem.semester_name} - ${firstItem.academic_year}
                    </td>
                </tr>
            `;

            semesterGrades.forEach((grade, index) => {
                const currentSemesterClass = isCurrentSemester ? "current-semester-row" : "";
                html += `
                    <tr class="latest-semester-row ${currentSemesterClass}" data-grade-id="${grade.grade_id}" data-subject-id="${grade.subject_id}" data-semester-id="${grade.semester_id}">
                        <td>${index + 1}</td>
                        <td class="text-start">${grade.subject_name ?? ""}</td>
                        <td>${grade.credits ?? ""}</td>
                        <td>${grade.attempt_number ?? ""}</td>
                        <td>${formatScore(grade.attendance_score)}</td>
                        <td>${formatScore(grade.assignment_score)}</td>
                        <td>${formatScore(grade.midterm_score)}</td>
                        <td class="finalScore">${formatScore(grade.final_exam_score)}</td>
                        <td><b>${formatScore(grade.score_10_scale)}</b></td>
                        <td class="diem-chu">${renderLetterGrade(grade.letter_grade)}</td>
                    </tr>
                `;
            });
        });

        tbody.innerHTML = html;

    } catch (error) {
        console.error("Lỗi khi gọi API:", error);
        tbody.innerHTML = `
            <tr>
                <td colspan="10" class="text-danger fw-bold">
                    Lỗi kết nối API
                </td>
            </tr>
        `;
    }

    initPhucKhao(); 
}

function formatScore(score) {
    return score ?? "";
}

function renderLetterGrade(letter) {
    if (!letter) return "";

    let colorClass = "text-primary";

    if (letter === "A") colorClass = "text-success";
    else if (letter === "B") colorClass = "text-primary";
    else if (letter === "C") colorClass = "text-warning";
    else if (letter === "D" || letter === "F") colorClass = "text-danger";

    return `<span class="fw-bold ${colorClass}">${letter}</span>`;
}

async function loadRequests() {
    const btnPhucKhaoMain = document.getElementById("btnPhucKhaoMain");
    const phucKhaoContainer = document.getElementById("phucKhaoContainer");

    if (!openSemesterId) {
        btnPhucKhaoMain.style.display = "none";
    }

    try {
        const response = await fetch(`http://localhost:8000/recheck-requests/list/${studentId}`);
        const result = await response.json();

        if (!response.ok) {
            console.error("API Error /recheck-requests/pending:", response.status, result);
            // Nếu lỗi API, ẩn container
            if (phucKhaoContainer) phucKhaoContainer.style.display = "none";
            return;
        }

        if (result.status !== 200 || !result.data || result.data.length === 0) {
            // Không có môn pending, ẩn container
            if (phucKhaoContainer) phucKhaoContainer.style.display = "none";
            return;
        }

        const Req = result.data;
        globalPendingRequests = Req;

        // Hiển thị danh sách pending ngay dưới nút main
        const Html = `
            <div class="card mt-4" id="pendingRequestsCard">
                <div class="card-header">
                    <h5 class="mb-2">Các môn đang phúc khảo</h5>
                    <p class="text-muted small mb-2 text-start">
                        Nếu một số môn phúc khảo bị từ chối. Vui lòng liên hệ trực tiếp Phòng Khảo thí và Đảm bảo chất lượng để biết thêm chi tiết.
                    </p>
                    </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-hover border align-middle text-center">
                            <thead class="table_thead">
                                <tr>
                                    <th>STT</th>
                                    <th>Tên môn</th>
                                    <th>Điểm gốc</th>
                                    <th>Điểm phúc khảo</th>
                                    <th>Lý do</th>
                                    <th>Ngày yêu cầu</th>
                                    <th>Ngày phúc khảo</th>
                                    <th>Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${Req.map((req, index) => `
                                    <tr>
                                        <td>${index + 1}</td>
                                        <td class="text-start">${req.subject_name}</td>
                                        <td>${req.final_exam_score}</td>
                                        <td>${req.rechecked_score !== null ? req.rechecked_score : ''}</td>
                                        <td>${req.reason}</td>
                                        <td>${formatDate(req.date_request)}</td>
                                        <td>${formatDate(req.score_updated_at) || ''}</td>
                                        <td>
                                            <span class="badge ${getStatus(req.status).className}">
                                                ${getStatus(req.status).text}
                                            </span>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>    
                        </table>
                    </div>
                </div>
            </div>
        `;

        // Chèn vào sau div wrapper của btnPhucKhaoMain
        const btnWrapper = btnPhucKhaoMain.closest('.d-flex');
        btnWrapper.insertAdjacentHTML('afterend', Html);

        // Hiển thị phucKhaoContainer nếu có
        if (phucKhaoContainer) phucKhaoContainer.style.display = "block";

    } catch (error) {
        console.error("Lỗi khi gọi API pending:", error);
        // Nếu lỗi, ẩn container
        if (phucKhaoContainer) phucKhaoContainer.style.display = "none";
    }
}

function getStatus(status) {

    switch ((status || "").toLowerCase()) {
        case "pending":
            return {
                text: "Đang chờ xử lý",
                className: "bg-warning text-dark"
            };

        case "approved":
            return {
                text: "Đã duyệt",
                className: "bg-primary"
            };

        case "completed":
            return {
                text: "Đã hoàn thành",
                className: "bg-success"
            };

        case "rejected":
            return {
                text: "Bị từ chối",
                className: "bg-danger"
            };

        default:
            return {
                text: status,
                className: "bg-secondary"
            };
    }
}

function formatDate(dateString) {
    if (!dateString) return "";
    
    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
}
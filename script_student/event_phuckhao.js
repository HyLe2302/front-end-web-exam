const studentId = "22ITEB027";
document.addEventListener("DOMContentLoaded", function(){

    let currentRow = null;

    document.addEventListener("click", function(e){

        if(e.target.classList.contains("btn-phuckhao")){

            currentRow = e.target.closest("tr");

            const tenMon = currentRow.children[1].innerText;
            const diem = currentRow.querySelector(".finalScore").innerText;

            document.getElementById("modalTenMon").innerText = tenMon;
            document.getElementById("modalDiem").innerText = diem;
            document.getElementById("modalLyDo").value = "";

            const modal = new bootstrap.Modal(document.getElementById("modalPhucKhao"));
            modal.show();
        }

        if(e.target.classList.contains("btn-huy")){

            const row = e.target.closest("tr");
            const tenMon = row.dataset.mon;

            row.remove();

            updatePhucKhaoContainer();

            // mở lại nút phúc khảo của môn
            document.querySelectorAll("table.table-body tbody tr").forEach(tr => {

                if(tr.children.length < 2) return;

                const mon = tr.children[1].innerText;

                if(mon === tenMon){

                    const btn = tr.querySelector(".btn-phuckhao");

                    if(btn){
                        btn.disabled = false;
                        btn.classList.remove("btn-secondary");
                        btn.classList.add("btn-danger");
                    }
                }
            });

            // cập nhật lại STT
            const rows = document.querySelectorAll("#tbodyPhucKhao tr");

            rows.forEach((r,i)=>{
                r.children[0].innerText = i + 1;
            });

            // nếu hết môn thì ẩn nút tải
            if(rows.length === 0){
                const btnDownload = document.getElementById("btnDownloadDon");
                if(btnDownload) btnDownload.classList.add("d-none");
            }

        }

        // Xử lý nút xác nhận phúc khảo
        if(e.target.id === "btnXacNhanPhucKhao"){

            const lyDo = document.getElementById("modalLyDo").value.trim();

            if(lyDo === ""){
                alert("Vui lòng nhập lý do phúc khảo");
                return;
            }

            const subjectId = currentRow.getAttribute("data-subject-id");
            const tenMon = currentRow.children[1].innerText;
            const diem = currentRow.querySelector(".finalScore").innerText;

            // Gọi API lấy thông tin chi tiết môn học
            (async function(){
                try {
                    const response = await fetch(`http://localhost:8000/grades/subject-detail?student_id=${studentId}&subject_id=${subjectId}`);
                    const result = await response.json();

                    if (!response.ok) {
                        console.error("API Error /grades/subject-detail:", response.status, result);
                        alert(`Lỗi API subject-detail: ${response.status} - ${result.message || 'Unknown error'}`);
                        return;
                    }

                    const subjectDetail = result.data;

                    const table = document.querySelector("#tbodyPhucKhao");

                    // hiện nút tải đơn
                    const btnDownload = document.getElementById("btnDownloadDon");
                    if(btnDownload) btnDownload.classList.remove("d-none");

                    const stt = table.children.length + 1;

                    const newRow = `
                        <tr data-mon="${tenMon}" data-subject-id="${subjectId}" data-semester-id="${currentRow.getAttribute('data-semester-id') || 2}">
                            <td>${stt}</td>
                            <td class="text-start">${subjectDetail.subject_name || tenMon}</td>
                            <td>${subjectDetail.teacher_name || "Chưa cập nhật"}</td>
                            <td>${formatDate(subjectDetail.date_exam) || "Chưa cập nhật"}</td>
                            <td>${subjectDetail.venue_exam || "Chưa cập nhật"}</td>
                            <td>${subjectDetail.final_exam_score || diem}</td>
                            <td class="text-center text-wrap reason-column">${lyDo}</td>
                            <td>
                                <button class="btn btn-sm btn-danger btn-huy">Hủy</button>
                            </td>
                        </tr>
                    `;

                    table.insertAdjacentHTML("beforeend", newRow);

                    updatePhucKhaoContainer();

                    // khóa nút
                    const btn = currentRow.querySelector(".btn-phuckhao");
                    btn.disabled = true;
                    btn.classList.replace("btn-danger","btn-secondary");

                    // đóng modal
                    const modal = bootstrap.Modal.getInstance(document.getElementById("modalPhucKhao"));
                    modal.hide();

                    alert("Môn đã được thêm vào danh sách phúc khảo. Vui lòng kéo xuống cuối trang để tải đơn phúc khảo.");

                } catch (error) {
                    console.error("Lỗi khi gọi API:", error);
                    alert("Có lỗi xảy ra khi lấy thông tin môn học");
                }
            })();
        }

        // Xử lý nút tải đơn
        if (e.target.id === "btnDownloadDon") {
    (async function () {
        const tbody = document.getElementById("tbodyPhucKhao");
        const rows = tbody.querySelectorAll("tr");

        if (rows.length === 0) {
            alert("Không có môn nào để tạo đơn phúc khảo");
            return;
        }

        const confirmDownload = confirm("Bạn có chắc chắn muốn tải đơn phúc khảo? Sau khi tải đơn, Hãy nộp đơn trực tiếp tại phòng khảo thí.");
        if (!confirmDownload) return;

        const details = [];
        let semesterId = null;

        rows.forEach(row => {
            const subjectId = row.getAttribute("data-subject-id") || "";
            const reason = row.querySelector(".reason-column")?.innerText.trim() || "";

            if (subjectId && reason) {
                details.push({
                    subject_id: parseInt(subjectId),
                    reason: reason
                });
            }

            if (!semesterId) {
                semesterId = row.getAttribute("data-semester-id");
            }
        });

        const payload = {
            student_id: "22ITEB027",
            semester_id: parseInt(semesterId),
            details: details
        };

        console.log("payload gửi lên:", payload);

        try {
            const createRes = await fetch("http://localhost:8000/recheck-requests", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const text = await createRes.text();
            console.log("response raw:", text);

            let createData = {};
            try {
                createData = JSON.parse(text);
            } catch (e) {
                console.error("Response không phải JSON:", text);
            }

            if (!createRes.ok) {
                alert(createData.message || "Tạo đơn thất bại");
                console.error("Lỗi backend:", createData);
                return;
            }

            const requestId = createData.data.request_id;

            // Tải đơn về trong tab mới
            window.open(`http://localhost:8000/recheck-requests/${requestId}/download`, '_blank');

            // Reload trang chính sau khi tải đơn
            setTimeout(() => {
                location.reload();
            }, 1000); // Đợi 1 giây để download bắt đầu

        } catch (error) {
            console.error("Lỗi khi tạo đơn phúc khảo:", error);
            alert("Có lỗi xảy ra khi tạo đơn phúc khảo");
        }
    })();
        }
    });
});

function initPhucKhao() {
    const btnMain = document.getElementById("btnPhucKhaoMain");

    const container = document.getElementById("phucKhaoContainer");
    container.style.display = "none";

    btnMain.addEventListener("click", function () {
        const latestSemesterRows = document.querySelectorAll(".current-semester-row");
        const headerRow = document.querySelector("table.table-body thead tr");
        const container = document.getElementById("phucKhaoContainer");

        if (btnMain.classList.contains("active-phuckhao")) {
            const extraTh = headerRow.querySelector("th.phuckhao-col");
            if (extraTh) {
                extraTh.remove();
            }

            document.querySelectorAll("table.table-body tbody tr").forEach(row => {
                const extraTd = row.querySelector("td.phuckhao-col");
                if (extraTd) {
                    extraTd.remove();
                }
            });

            const card = document.getElementById("cardPhucKhao");
            if (card) card.remove();

            btnMain.textContent = "Phúc khảo";
            btnMain.classList.remove("btn-warning", "active-phuckhao");
            btnMain.classList.add("btn-success");

            return;
        }

        container.style.display = "block";

        if (!headerRow.querySelector("th.phuckhao-col")) {
            const th = document.createElement("th");
            th.className = "phuckhao-col";
            headerRow.appendChild(th);
        }

        latestSemesterRows.forEach(row => {
            const finalScore = row.querySelector(".finalScore")?.innerText.trim();

            let td = row.querySelector("td.phuckhao-col");
            if (!td) {
                td = document.createElement("td");
                td.className = "phuckhao-col";
            }

            if (finalScore) {
                td.innerHTML = `
                    <div class="d-flex justify-content-center">
                        <button class="btn btn-danger btn-sm btn-phuckhao">
                            Phúc khảo
                        </button>
                    </div>
                `;
            } else {
                td.innerHTML = "";
            }

            if (!row.contains(td)) {
                row.appendChild(td);
            }
        });

        container.innerHTML = `
            <div class="card mt-4 d-none" id="cardPhucKhao">
                <div class="card-header">
                    <h5 class="mb-2">Danh sách các môn cần phúc khảo điểm</h5>
                    <p class="text-muted small mb-2 text-start">
                        Chỉ thực hiện phúc khảo đối với bài thi cuối kỳ được Trường tổ chức thi
                    </p>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle text-center table-custom">
                            <thead class="table_thead">
                                <tr>
                                    <th>STT</th>
                                    <th>Tên lớp học phần</th>
                                    <th>Giảng viên giảng dạy</th>
                                    <th>Ngày thi</th>
                                    <th>Phòng thi – Giờ thi</th>
                                    <th>Điểm thi trên hệ thống</th>
                                    <th class="col-long-text">Lý do xin phúc khảo</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody id="tbodyPhucKhao"></tbody>
                        </table>
                    </div>

                    <div class="text-end mb-3">
                        <button id="btnDownloadDon" class="btn btn-success btn-sm d-none">
                            Tải đơn phúc khảo
                        </button>
                    </div>
                </div>
            </div>
        `;

        btnMain.textContent = "Hủy phúc khảo";
        btnMain.classList.remove("btn-success");
        btnMain.classList.add("btn-warning", "active-phuckhao");
        
        // Ẩn nút phúc khảo của các môn đang pending
        hidePendingButtons();
    });
}

function updatePhucKhaoContainer() {
    const card = document.getElementById("cardPhucKhao");
    const tbody = document.getElementById("tbodyPhucKhao");

    if (!card || !tbody) return;

    if (tbody.children.length > 0) {
        card.classList.remove("d-none");
    } else {
        card.classList.add("d-none");
    }
}

function hidePendingButtons() {

    if (!globalPendingRequests || globalPendingRequests.length === 0) {
        return;
    }

    document.querySelectorAll(".current-semester-row").forEach(row => {
        const subjectId = String(row.getAttribute("data-subject-id") || "").trim();

        const matchedRequest = globalPendingRequests.find(req => 
            String(req.subject_id).trim() === subjectId
        );

        const btn = row.querySelector(".btn-phuckhao");

        if (!btn) return;

        if (matchedRequest) {
            const status = (matchedRequest.status || "").toLowerCase();

            if (status === "pending" || status === "approved") {
                btn.style.display = "none";
            }
            else if (status === "rejected" || status === "completed") {
                btn.style.display = "inline-block";
                btn.textContent = "Phúc khảo lại";
            }
        }
    });
}


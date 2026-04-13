let approvedData = [];

document.addEventListener("DOMContentLoaded", function () {
    loadApprovedRequests();
    loadCompletedRequests();
});


async function loadApprovedRequests() {
    const tbody = document.getElementById("approvedTableBody");

    try {
        const response = await fetch("http://localhost:8000/admin/recheck-details/approved");
        const result = await response.json();

        if (!response.ok || result.status !== 200) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center text-danger">
                        Không tải được danh sách phúc khảo cần nhập điểm
                    </td>
                </tr>
            `;
            return;
        }

        const data = result.data || [];
        approvedData = data;

        if (data.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center text-muted">
                        Không có dữ liệu
                    </td>
                </tr>
            `;
            return;
        }
        
        renderApprovedTable(data);

    } catch (error) {
        console.error("Lỗi load approved requests:", error);

        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-danger">
                    Lỗi kết nối API
                </td>
            </tr>
        `;
    }
}

function renderApprovedTable(data) {
    const tbody = document.getElementById("approvedTableBody");

    tbody.innerHTML = data.map((item, index) => `
            <tr>
                <td class="text-center">${index + 1}</td>
                <td>${item.student_id}</td>
                <td>${item.name}</td>
                <td>${item.subject_name}</td>
                <td class="text-center">${item.final_score}</td>
                <td>
                    <input
                        type="number"
                        class="form-control form-control-sm rechecked-score-input"
                        min="0"
                        max="10"
                        step="0.1"
                        data-student-id="${item.student_id}"
                        data-subject-name="${item.subject_name}"
                        value="${item.rechecked_score ?? ''}"
                        data-detail-id="${item.detail_id}">
                </td>
                <td class="text-center">
                    <span class="badge bg-warning text-dark">
                        Chờ cập nhật
                    </span>
                </td>
                <td class="text-center">
                    <button
                        class="btn btn-success btn-sm btn-save-score"
                        data-student-id="${item.student_id}"
                        data-subject-name="${item.subject_name}"
                        data-detail-id="${item.detail_id}">
                        <i class="fa fa-save"></i> Lưu
                    </button>
                </td>
            </tr>
        `).join('');

    
}  

async function loadCompletedRequests() {
    const tbody = document.getElementById("completedTableBody");

    try {
        const response = await fetch("http://localhost:8000/admin/recheck-details/completed");
        const result = await response.json();

        if (!response.ok || result.status !== 200) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center text-danger">
                        Không tải được lịch sử cập nhật điểm phúc khảo
                    </td>
                </tr>
            `;
            return;
        }

        const data = result.data || [];

        if (data.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center text-muted">
                        Không có dữ liệu
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = data.map((item, index) => `
            <tr>
                <td class="text-center">${index + 1}</td>
                <td>${item.student_id}</td>
                <td>${item.name}</td>
                <td>${item.subject_name}</td>
                <td class="text-center">${item.final_score}</td>
                <td class="text-center text-success fw-bold">
                    ${item.rechecked_score ?? ''}
                </td>
                <td class="text-center">
                    ${formatDate(item.score_updated_at)}
                </td>
                <td class="text-center">
                    <span class="badge bg-success">
                        Đã hoàn thành
                    </span>
                </td>
            </tr>
        `).join('');

    } catch (error) {
        console.error("Lỗi load completed requests:", error);

        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-danger">
                    Lỗi kết nối API
                </td>
            </tr>
        `;
    }
}

function formatDate(dateString) {
    if (!dateString) return "";

    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
}

document.addEventListener("click", async function (e) {
    if (!e.target.closest('.btn-save-score')) return;

    const button = e.target.closest('.btn-save-score');
    const detailId = button.getAttribute('data-detail-id');

    const row = button.closest('tr');
    const input = row.querySelector('.rechecked-score-input');
    const recheckedScore = input.value.trim();

    if (recheckedScore === '') {
        alert('Vui lòng nhập điểm phúc khảo');
        return;
    }

    if (parseFloat(recheckedScore) < 0 || parseFloat(recheckedScore) > 10) {
        alert('Điểm phúc khảo phải nằm trong khoảng từ 0 đến 10');
        return;
    }

    const confirmScore = confirm("Bạn có chắc chắn muốn cập nhật điểm phúc khảo này?");
        if (!confirmScore) return;

    try {
        const response = await fetch(`http://localhost:8000/admin/recheck-details/${detailId}/score`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                rechecked_score: recheckedScore
            })
        });

        const result = await response.json();

        if (!response.ok || result.status !== 200) {
            alert(result.message || 'Cập nhật điểm phúc khảo thất bại');
            return;
        }

        loadApprovedRequests();
        loadCompletedRequests();

    } catch (error) {
        console.error('Lỗi cập nhật điểm:', error);
        alert('Lỗi kết nối API');
    }
});

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const keyword = this.value.trim().toLowerCase();

        const filteredData = approvedData.filter(item => {
            return (
                (item.student_id && item.student_id.toLowerCase().includes(keyword)) ||
                (item.name && item.name.toLowerCase().includes(keyword)) ||
                (item.subject_name && item.subject_name.toLowerCase().includes(keyword))
            );
        });

        renderApprovedTable(filteredData);
    });
}


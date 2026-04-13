document.addEventListener("DOMContentLoaded",  function () {
    console.log("notification.js loaded");

    loadUnreadRecheckCount();
    setInterval(loadUnreadRecheckCount, 300000);

    const currentPage = window.location.pathname;

    if (currentPage.includes("report.php")) {
       markAllRecheckAsRead();
    }
});

async function loadUnreadRecheckCount() {
    try {
        const res = await fetch('http://localhost:8000/admin/recheck-requests/unread-count');
        const result = await res.json();

        const badge = document.getElementById('recheckNotificationBadge');

        if (!badge) return;

        if (result.status === 200) {
            const count = result.data.unread_count;

            if (count > 0) {
                badge.innerText = count;
                badge.style.display = 'inline-block';
            } else {
                badge.style.display = 'none';
            }
        }
    } catch (error) {
        console.error('Không thể tải số lượng thông báo', error);
    }
}

async function markAllRecheckAsRead() {
    try {
        await fetch('http://localhost:8000/admin/recheck-requests/mark-read', {
            method: 'POST'
        });

        loadUnreadRecheckCount();
    } catch (error) {
        console.error('Không thể cập nhật trạng thái đã đọc', error);
    }
}
<?php include 'menu/header.php'; ?>

    <div class="content container flex-grow-1 p-4">
        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h3 class="fw-bold mb-1">
                 Nhập điểm phúc khảo
                </h3>
                <p class="text-muted mb-0">Quản lý và cập nhật điểm sau khi chấm phúc khảo</p>
            </div>
        </div>

        <!-- Search -->
        <div class="row mb-3">
            <div class="col-md-4">
                <input type="text" id="searchInput" class="form-control" placeholder="Tìm MSSV, họ tên, môn học...">
            </div>
        </div>

        <!-- TABLE LIST -->
        <div class="card shadow-sm">
            <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">Danh sách cần nhập điểm phúc khảo</h5>
            </div>

            <div class="card-body p-0">
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table_thead text-center">
                            <tr>
                                <th>STT</th>
                                <th>MSSV</th>
                                <th>Họ tên</th>
                                <th>Môn học</th>
                                <th>Điểm hiện tại</th>
                                <th>Điểm phúc khảo</th>
                                <th>Trạng thái</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody id="approvedTableBody"></tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- LỊCH SỬ ĐÃ CẬP NHẬT ĐIỂM -->
        <div class="card shadow-sm mt-4">
            <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">Lịch sử cập nhật điểm phúc khảo</h5>
            </div>

            <div class="card-body p-0">
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-secondary text-center">
                            <tr>
                                <th>STT</th>
                                <th>MSSV</th>
                                <th>Họ tên</th>
                                <th>Môn học</th>
                                <th>Điểm cũ</th>
                                <th>Điểm mới</th>
                                <th>Ngày cập nhật</th>
                                <th>Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody id="completedTableBody"></tbody>
                    </table> 
                </div>
            </div>
        </div>

    </div>

    
<script src="./script_admin/changeGrade.js"></script>

<?php include 'menu/footer.php'; ?>        
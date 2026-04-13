<?php include 'menu/header.php'; ?>

    <div class="content container flex-grow-1 p-4">

        <!-- TITLE -->
        <div class="mb-4">
            <h3 class="fw-bold">Cấu hình đợt phúc khảo</h3>
            <p class="text-muted mb-0">
                Thiết lập thời gian và điều kiện cho sinh viên gửi yêu cầu phúc khảo
            </p>
        </div>

        <!-- TABLE LIST -->
        <div class="card shadow-sm">
            <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">Danh sách đợt phúc khảo</h5>
            
                <button class="btn btn-primary text-end" data-bs-toggle="modal" data-bs-target="#modalConfigRecheck">
                    <i class="fa fa-plus me-1"></i> Thêm đợt phúc khảo
                </button>
                
            </div>

            <div class="card-body">
    
                <div class="table-responsive">
                    <table class="table border table-hover align-middle text-center">

                        <thead class="table_thead">
                            <tr>
                                <th>STT</th>
                                <th>Khóa</th>
                                <th>Học kỳ</th>
                                <th>Năm học</th>
                                <th>Bắt đầu</th>
                                <th>Kết thúc</th>
                                <th>Trạng thái</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>

                        <tbody id="semesterTableBody"></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

<!-- Modal Thêm Đợt Phúc Khảo -->
    <div class="modal fade" id="modalConfigRecheck" tabindex="-1">
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header">
                    <h5 class="modal-title">Cấu hình đợt phúc khảo</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>

                <div class="modal-body">
                    <div class="row">
                        
                        <!-- Cột trái -->
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Khóa áp dụng</label>
                                <select id="khoa" class="form-select">
                                    <option value=""></option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Học kỳ</label>
                                <select id="hocKy" class="form-select">
                                    <option>Học kỳ 1</option>
                                    <option>Học kỳ 2</option>
                                    <option>Học kỳ Hè</option>
                                </select>
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Năm học</label>
                                <select id="namHoc" class="form-select">
                                    <option>2020-2021</option>
                                    <option>2021-2022</option>
                                    <option>2022-2023</option>
                                    <option>2023-2024</option>
                                    <option>2024-2025</option>
                                    <option>2025-2026</option>
                                    <option>2026-2027</option>
                                </select>
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Trạng thái</label>
                                <select class="form-select" id="status">
                                    <option value="1">Đang mở</option>
                                    <option value="0">Đã đóng</option>
                                </select>
                            </div>
                        </div>

                        <!-- Cột phải -->
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Ngày bắt đầu</label>
                                <input type="date" class="form-control" id="startDate">
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Ngày kết thúc</label>
                                <input type="date" class="form-control" id="endDate">
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Nội dung thông báo</label>
                                <textarea class="form-control" rows="7" id="content"
                                    placeholder="Nhập nội dung thông báo..."></textarea>
                            </div>
                        </div>

                    </div>
                </div>

                <div class="modal-footer">
                    <button class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
                    <button id="btnSaveConfig" class="btn btn-success">
                        Lưu cấu hình
                    </button>
                </div>
            </div>
        </div>
    </div>
```


<!-- Modal Sửa Đợt Phúc Khảo -->
    <!-- <div class="modal fade" id="modalUpdateConfig" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header">
                    <h5 class="modal-title">Cập nhật cấu hình</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>

                <div class="modal-body">

                    <input type="hidden" id="semesterId">

                    <div class="mb-3">
                        <label class="form-label">Khóa áp dụng</label>
                        <input type="text" class="form-control" id="khoaUpdate">
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Học kỳ</label>
                        <input type="text" class="form-control" id="hocKyUpdate">
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Năm học</label>
                        <input type="text" class="form-control" id="namHocUpdate">
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Ngày bắt đầu</label>
                        <input type="date" class="form-control" id="startDateUpdate">
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Ngày kết thúc</label>
                        <input type="date" class="form-control" id="endDateUpdate">
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Nội dung thông báo</label>
                        <textarea class="form-control" rows="3" id="contentUpdate"></textarea>
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Trạng thái</label>
                        <select class="form-select" id="statusUpdate">
                            <option value="1">Đang mở</option>
                            <option value="0">Đã đóng</option>
                        </select>
                    </div>

                </div>

                <div class="modal-footer">
                    <button class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
                    <button id="btnUpdateConfig" class="btn btn-success">
                        Cập nhật
                    </button>
                </div>
            </div>
        </div>
    </div> -->

<div class="modal fade" id="modalUpdateConfig" tabindex="-1">
    <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content">

            <div class="modal-header">
                <h5 class="modal-title">Cập nhật cấu hình</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">

                <input type="hidden" id="semesterId">

                <div class="row">

                    <!-- Cột trái -->
                    <div class="col-md-6">
                        <div class="mb-3">
                            <label class="form-label">Khóa áp dụng</label>
                            <select id="khoaUpdate" class="form-select">
                                <option value="">-- Chọn khóa --</option>
                            </select>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Học kỳ</label>
                            <select id="hocKyUpdate" class="form-select">
                                <option value="Học kỳ 1">Học kỳ 1</option>
                                <option value="Học kỳ 2">Học kỳ 2</option>
                                <option value="Học kỳ Hè">Học kỳ Hè</option>
                            </select>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Năm học</label>
                            <select id="namHocUpdate" class="form-select">
                                <option value="2020-2021">2020-2021</option>
                                <option value="2021-2022">2021-2022</option>
                                <option value="2022-2023">2022-2023</option>
                                <option value="2023-2024">2023-2024</option>
                                <option value="2024-2025">2024-2025</option>
                                <option value="2025-2026">2025-2026</option>
                                <option value="2026-2027">2026-2027</option>
                            </select>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Trạng thái</label>
                            <select class="form-select" id="statusUpdate">
                                <option value="1">Đang mở</option>
                                <option value="0">Đã đóng</option>
                            </select>
                        </div>
                    </div>

                    <!-- Cột phải -->
                    <div class="col-md-6">
                        <div class="mb-3">
                            <label class="form-label">Ngày bắt đầu</label>
                            <input type="date" class="form-control" id="startDateUpdate">
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Ngày kết thúc</label>
                            <input type="date" class="form-control" id="endDateUpdate">
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Nội dung thông báo</label>
                            <textarea class="form-control" rows="7" id="contentUpdate"></textarea>
                        </div>
                    </div>

                </div>

            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
                <button id="btnUpdateConfig" class="btn btn-success">
                    Cập nhật
                </button>
            </div>
        </div>
    </div>
</div>

<script src="./script_admin/index.js"></script>
<?php include 'menu/footer.php'; ?>
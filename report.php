<?php include 'menu/header.php'; ?>

    
    <div class="content container mt-4">

        <!-- HEADER -->
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h3 class="mb-0 fw-bold">Danh sách đơn phúc khảo</h3>
        </div>

        <!-- STATISTICS -->
        <div class="row mb-3 g-3">
            <div class="col-12 col-sm-6 col-md-4 col-lg-2">
                <div class="card border-0 shadow-sm bg-primary text-white">
                    <div class="card-body">
                        <h6>Tổng số đơn</h6>
                        <h3 id="totalReports">0</h3>
                    </div>
                </div>
            </div>

            <div class="col-12 col-sm-6 col-md-4 col-lg-2">
                <div class="card border-0 shadow-sm bg-warning text-white">
                    <div class="card-body">
                        <h6>Đơn chờ xử lý</h6>
                        <h3 id="pendingReports">0</h3>
                    </div>  
                </div>
            </div>

            <div class="col-12 col-sm-6 col-md-4 col-lg-2">
                <div class="card border-0 shadow-sm bg-info text-white">
                    <div class="card-body">
                        <h6>Đã tiếp nhận</h6>
                        <h3 id="approvedReports">0</h3>
                    </div>
                </div>
            </div>

            <div class="col-12 col-sm-6 col-md-4 col-lg-2">
                <div class="card border-0 shadow-sm bg-danger text-white">
                    <div class="card-body">
                        <h6>Đã từ chối</h6>
                        <h3 id="rejectedReports">0</h3>
                    </div>
                </div>
            </div>

            <div class="col-12 col-sm-6 col-md-4 col-lg-2">
                <div class="card border-0 shadow-sm bg-success text-white">
                    <div class="card-body">
                        <h6>Đã hoàn thành</h6>
                        <h3 id="completedReports">0</h3>
                    </div>
                </div>
            </div>
        </div>

        <!-- FILTER -->
        <div class="border rounded p-3 mb-3 bg-light ">

            <div class="alert alert-info py-2 mb-3 small">
                <i class="fa fa-circle-info me-1"></i>
                Nếu đã chọn bộ lọc (khóa, trạng thái), hệ thống sẽ xuất đúng danh sách đang hiển thị.
                Nếu chưa lọc gì, hệ thống sẽ xuất toàn bộ dữ liệu đang có trạng thái Approved.
            </div>

            <div class="row g-2 align-items-center">
                <div class="col-md-2">
                    <select id="filterCourse" class="form-select form-select-sm">
                        <option value="all">Tất cả khóa</option>
                        <option value=""></option>
                    </select>
                </div>
                <div class="col-md-2">
                    <select id="filterStatus" class="form-select form-select-sm">
                        <option value="all">Tất cả trạng thái</option>
                        <option value="approved">Đã duyệt</option>
                        <option value="pending">Đang chờ</option>
                        <option value="rejected">Bị từ chối</option>
                        <option value="completed">Hoàn thành</option>
                    </select>
                </div>

                <div class="col-md-2 align-items-center gap-1">
                    <button id="btnExportExcel" class="btn btn-success btn-sm" type="button">
                        <i class="fa fa-file-excel"></i> Xuất Excel
                    </button>
                </div>
            </div>
        </div>

        <!-- SEARCH -->
        <div class="row mb-3">
            <div class="col-md-4">
                <input type="text" id="searchInput" class="form-control" placeholder="Tìm Khóa ,MSSV, họ tên, lớp...">
            </div>
        </div>

        <!-- TABLE -->
        <div class="table-responsive border rounded">
            <table class="table table-hover align-middle text-center mb-0">
                <thead class="table_thead">
                    <tr>
                        <th>STT</th>
                        <th>Khóa</th>
                        <th>Mã SV</th>
                        <th>Họ và tên</th>
                        <th>Lớp</th>
                        <th>Ngày sinh</th>
                        <th>Số môn</th>
                        <th>Ngày yêu cầu</th>
                        <th>Trạng thái</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody id="reportTableBody"></tbody>
            </table>
        </div>
        <div id="pagination" class="d-flex justify-content-center mt-3"></div>
    </div>

    <div class="modal fade" id="modalChiTiet" tabindex="-1">
        <div class="modal-dialog modal-xl ">
            <div class="modal-content">

                <div class="modal-header">
                    <h5 class="modal-title">Chi tiết đơn phúc khảo</h5>
                    <button class="btn-close" data-bs-dismiss="modal"></button>
                    
                </div>

                <div class="modal-body">

                    <!-- Thông tin SV -->
                    <div class="mb-3 d-flex justify-content-between align-items-center">
                        <p class="mb-1"><span id="modalStudentName"></span><b> - </b><span id="modalStudentId"></span> </p>
                        <button id="btnToggleRequestStatus" class="btn text-end text-white"></button>
                    </div>

                    <!-- Bảng môn -->
                    <div class="table-responsive">
                        <table class="table table-bordered align-middle text-center">

                            <thead class="table_thead">
                                <tr>
                                    <th>Môn</th>
                                    <th>Giảng viên</th> 
                                    <th>Ngày thi</th>
                                    <th>Phòng</th>
                                    <th>Điểm</th>
                                    <th>Lý do</th>
                                    <th>Trạng thái</th>
                                    <th style="width: 130px;"></th>
                                </tr>
                            </thead>

                            <tbody id="reportDetailBody"></tbody>

                        </table>
                    </div>

                </div>

            </div>
        </div>
    </div>

<script src="./script_admin/report.js"></script>    

<?php include 'menu/footer.php'; ?>        
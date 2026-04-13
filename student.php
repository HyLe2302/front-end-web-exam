<?php include 'menu/header.php'; ?>

        <!-- CONTENT -->
        <div class="content container flex-grow-1 p-4">
            <div class="card">
                <div class="card-header">
                    <h5 class="mb-0">Điểm tổng kết</h5>
                </div>

                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-head table-striped align-middle text-center">
                            <thead class="table_thead">
                                <tr>
                                    <th>#</th>
                                    <th>Học kỳ</th>
                                    <th>Số TC-ĐK</th>
                                    <th>Số TC-ĐK Mới</th>
                                    <th>Điểm 4</th>
                                    <th>Điểm 10</th>
                                    <th>Điểm HB</th>
                                    <th>TC TL HK</th>
                                    <th>Xếp loại</th>
                                    <th>Điểm 4 TL</th>
                                    <th>Điểm 10 TL</th>
                                    <th>TC Tích lũy</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td>Học kỳ 1, năm 2022 - 2023</td>
                                    <td>18</td>
                                    <td>18</td>
                                    <td><span class="badge text-danger">3.39</span></td>
                                    <td>8.27</td>
                                    <td>8.27</td>
                                    <td>18</td>
                                    <td><span class="badge text-danger">Giỏi</span></td>
                                    <td>3.39</td>
                                    <td>8.27</td>
                                    <td>18</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div style="height: 20px;"></div>

            <div class="card shadow-sm">
                <div class="card-header">
                    <h5 class="mb-2">Điểm các lớp học phần</h5>
                    <p class="text-muted small mb-0 text-center">
                        Để xem điểm thành phần, sau khi GV xác nhận nhập điểm đồng thời Phòng KT&ĐBCLGD chốt điểm,
                        sinh viên phải thực hiện đánh giá lớp học phần và sự cần thiết của học phần.
                    </p>
                </div>

                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-body table-hover align-middle text-center">
                            <thead class="table_thead">
                                <tr>
                                    <th>#</th>
                                    <th>Tên lớp học phần</th>
                                    <th>TC</th>
                                    <th>Lần</th>
                                    <th>CC</th>
                                    <th>Bài tập</th>
                                    <th>Giữa kỳ</th>
                                    <th>Cuối kỳ</th>
                                    <th>T10</th>
                                    <th>Điểm chữ</th>
                                </tr>
                            </thead>
                            <tbody id="gradesTableBody"></tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div class="d-flex btn-sm justify-content-end mt-3">
                <button id="btnPhucKhaoMain" class="btn btn-success">
                    Phúc khảo
                </button>
            </div>

            <div style="height: 20px;"></div>

            <div id="phucKhaoContainer"></div>
        </div>
    </div>

<script src="./script_student/event_phuckhao.js"></script>
<script src="./script_student/load.js"></script>


<script src="./asset/js/bootstrap.bundle.min.js"></script>

<div class="modal fade" id="modalPhucKhao" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">

            <div class="modal-header">
                <h5 class="modal-title">Phúc khảo điểm</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">

                <p><strong>Môn học:</strong> <span id="modalTenMon"></span></p>
                <p><strong>Điểm hệ thống:</strong> <span id="modalDiem"></span></p>

                <div class="mb-3">
                    <label class="form-label">Lý do phúc khảo</label>
                    <textarea id="modalLyDo" class="form-control" rows="3"
                        placeholder="Nhập lý do phúc khảo..."></textarea>
                </div>

            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
                <button id="btnXacNhanPhucKhao" class="btn btn-success">
                    Xác nhận
                </button>
            </div>

        </div>
    </div>
</div>
        
<?php include 'menu/footer.php'; ?>        
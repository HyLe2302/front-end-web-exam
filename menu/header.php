<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="/front-end/css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="/front-end/asset/css/bootstrap.min.css">
    <script src="/front-end/asset/js/bootstrap.bundle.min.js"></script>

</head>

<body>

    <!-- Hamburger Menu Button for Mobile -->
    <button class="btn btn-primary d-md-none position-fixed" style="top: 10px; left: 10px; z-index: 1050; background-color:  rgb(42, 63, 84) !important;" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebar" aria-controls="sidebar">
        <i class="fas fa-bars"></i>
    </button>

    <div class="main-layout d-flex">
        <!-- SIDEBAR -->
        <div class="sidebar offcanvas-md offcanvas-start text-white p-3" id="sidebar" style="width:270px; min-height:100vh; background-color:  rgb(42, 63, 84) !important;" tabindex="-1" aria-labelledby="sidebarLabel">

            <div class="mb-4 text-center">
                <h4 class="fw-bold">
                    <i class="fa fa-shield-halved me-2"></i>
                    VKU Exam Office
                </h4>
                <small class="text-light opacity-75">
                    Phòng Khảo thí & Đảm bảo chất lượng
                </small>
            </div>

            <div class="text-center mb-4">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    class="rounded-circle shadow border border-2 border-light"
                    width="80">

                <div class="mt-3">
                    <small class="text-light opacity-75">Xin chào,</small>
                    <h6 class="mb-1 fw-bold text-uppercase">Nguyễn Văn A</h6>
                    <small class="text-warning">Cán bộ khảo thí</small>
                </div>
            </div>

            <hr class="text-secondary">

            <ul class="nav flex-column mt-2">

                <!-- Lý lịch -->
                <li class="nav-item">
                    <a class="nav-link text-white" href="index.php">
                        <i class="fa fa-gear me-2"></i> Cấu hình đợt phúc khảo
                    </a>
                </li>

                <!-- Đăng ký tín chỉ -->
                <li class="nav-item">
                    <a class="nav-link text-white d-flex justify-content-between align-items-center"
                       href="report.php">
                        <span>
                            <i class="fa fa-file-signature me-2"></i> Đơn phúc khảo
                        </span>

                        <span id="recheckNotificationBadge"
                            class="badge rounded-pill bg-danger"
                            style="display: none;">
                            0
                        </span>
                    </a>
                </li>

                <!-- Thời khóa biểu -->
                <li class="nav-item">
                    <a class="nav-link text-white" href="changeGrade.php">
                        <i class="fa fa-pen-to-square me-2"></i> Nhập điểm phúc khảo
                    </a>
                </li>

                <!-- Kết quả học tập -->
                <li class="nav-item">
                    <a class="nav-link text-white" href="student.php">
                        <i class="fa fa-book"></i> Kết quả học tập
                    </a>
                </li>
            </ul>
        </div>
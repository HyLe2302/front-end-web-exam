<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "recheck_exam";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
$conn->set_charset("utf8");

if($conn){
    echo "Ket noi thanh cong";
}else{
    echo "Ket noi that bai";
}
?>
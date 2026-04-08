<?php
include 'db.php'; // Kunin ang koneksyon sa database

// Basahin ang data na pinadala ng JavaScript
$data = json_decode(file_get_contents("php://input"), true);
$user = $data['user'];
$pass = $data['pass'];

// Halimbawa: Para sa Signup
$sql = "INSERT INTO users (username, password) VALUES ('$user', '$pass')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => "Baka may kaparehong username na."]);
}
?>
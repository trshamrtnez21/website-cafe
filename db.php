<?php
$conn = new mysqli("localhost", "root", "", "cafe_vista");

// Check kung gumagana ang koneksyon
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
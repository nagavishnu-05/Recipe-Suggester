<?php
session_start();

$servername = "localhost";
$username = "root";  
$password = "";      
$dbname = "recipe_db";  

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if (!isset($_SESSION['user_id'])) {
    echo json_encode([]);
    exit();
}

$user_id = $_SESSION['user_id'];  // Get logged-in user ID
$stmt = $conn->prepare("SELECT id, name, ingredients, steps FROM favorites WHERE user_id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

$favorites = [];
while ($row = $result->fetch_assoc()) {
    $favorites[] = $row;
}

echo json_encode($favorites);

$stmt->close();
$conn->close();
?>

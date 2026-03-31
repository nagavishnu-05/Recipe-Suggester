<?php
session_start();

$servername = "localhost";
$username = "root";  // Default XAMPP username
$password = "";      // Default XAMPP password is empty
$dbname = "recipe_db";  // Your database name

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if (!isset($_SESSION['user_id'])) {
        echo json_encode(["success" => false, "message" => "User not logged in"]);
        exit();
    }

    $user_id = $_SESSION['user_id'];
    $recipe_id = $_POST['id'];

    $stmt = $conn->prepare("DELETE FROM favorites WHERE id = ? AND user_id = ?");
    $stmt->bind_param("ii", $recipe_id, $user_id);

    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Recipe removed!"]);
    } else {
        echo json_encode(["success" => false, "message" => "Error removing recipe"]);
    }

    $stmt->close();
    $conn->close();
}
?>

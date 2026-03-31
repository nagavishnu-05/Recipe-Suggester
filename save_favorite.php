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

    $user_id = $_SESSION['user_id'];  // Get logged-in user ID
    $name = $_POST['name'];
    $ingredients = $_POST['ingredients'];
    $steps = $_POST['steps'];

    $stmt = $conn->prepare("INSERT INTO favorites (user_id, name, ingredients, steps) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("isss", $user_id, $name, $ingredients, $steps);

    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Recipe saved successfully!"]);
    } else {
        echo json_encode(["success" => false, "message" => "Error saving recipe"]);
    }

    $stmt->close();
    $conn->close();
}
?>

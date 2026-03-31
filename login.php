<?php
session_start();

error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set content type to JSON
header("Content-Type: application/json");

// Database connection
$host = "localhost";
$username = "root"; 
$password = ""; 
$dbname = "recipe_suggester";

$conn = new mysqli($host, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Database connection failed!"]);
    exit;
}

// Handle login request
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = trim($_POST['name']);
    $password = $_POST['password'];

    // Check if user exists
    $stmt = $conn->prepare("SELECT id, password FROM users WHERE name = ?");
    $stmt->bind_param("s", $name);
    $stmt->execute();
    
    $stmt->store_result(); // Move store_result() after execute()
    
    if ($stmt->num_rows > 0) {
        $stmt->bind_result($userId, $hashedPassword);
        $stmt->fetch();

        // Verify the password
        if (password_verify($password, $hashedPassword)) {
            $_SESSION['user_id'] = $userId;
            $_SESSION['username'] = $name;
            echo json_encode(["status" => "success", "message" => "Login successful!"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Invalid password!"]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "User not found!"]);
    }
    
    $stmt->close();
    exit;
}

$conn->close();
?>

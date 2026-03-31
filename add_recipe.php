<?php

$servername = "localhost"; 
$username = "root"; 
$password = ""; 
$database = "recipe_db"; 
// Create connection
$conn = new mysqli($servername, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

header("Content-Type: application/json");

// Handle POST request
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST['name']);
    $ingredients = trim($_POST['ingredients']);
    $steps = trim($_POST['steps']);

    // Validate input
    if (empty($name) || empty($ingredients) || empty($steps)) {
        echo json_encode(["status" => "error", "message" => "All fields are required."]);
        exit();
    }

    // Prepare the SQL query
    $stmt = $conn->prepare("INSERT INTO recipes (name, ingredients, steps) VALUES (?, ?, ?)");
    if (!$stmt) {
        echo json_encode(["status" => "error", "message" => "SQL Error: " . $conn->error]);
        exit();
    }

    $stmt->bind_param("sss", $name, $ingredients, $steps);
    
    // Execute query and check result
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Recipe added successfully!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Database insert failed: " . $stmt->error]);
    }

    $stmt->close();
}

$conn->close();
?>

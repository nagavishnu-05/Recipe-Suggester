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


if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = $_POST['name'];
    $ingredients = $_POST['ingredients'];
    $steps = $_POST['steps']; // This might be stored incorrectly

    if (empty($name) || empty($ingredients) || empty($steps)) {
        echo json_encode(["status" => "error", "message" => "All fields are required"]);
        exit;
    }

    // Ensure the `steps` column is stored as a string (TEXT type in MySQL)
    $sql = "INSERT INTO recipes (name, ingredients, steps) VALUES (?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sss", $name, $ingredients, $steps);

    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Recipe added successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error adding recipe"]);
    }

    $stmt->close();
    $conn->close();
}
?>

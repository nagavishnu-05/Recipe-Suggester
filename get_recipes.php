<?php
header("Content-Type: application/json");
error_reporting(E_ALL);
ini_set('display_errors', 1);

$host = "localhost";
$user = "root";  
$password = "";  
$database = "recipe_db"; 

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed: " . $conn->connect_error]));
}

// Check if search query is provided
$searchQuery = isset($_GET["search"]) ? trim($_GET["search"]) : "";

if ($searchQuery !== "") {
    $stmt = $conn->prepare("SELECT * FROM recipes WHERE name LIKE ?");
    $likeQuery = "%$searchQuery%";
    $stmt->bind_param("s", $likeQuery);
} else {
    $stmt = $conn->prepare("SELECT * FROM recipes");
}

$stmt->execute();
$result = $stmt->get_result();

$recipes = [];
while ($row = $result->fetch_assoc()) {
    $recipes[] = $row;
}

echo json_encode($recipes);

$stmt->close();
$conn->close();
?>

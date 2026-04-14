<?php
session_start();
header('Content-Type: application/json');

$response = array();

if (isset($_SESSION['username'])) {
    $response['username'] = $_SESSION['username'];
} else {
    $response['username'] = null;
}

echo json_encode($response);
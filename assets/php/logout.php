<?php
session_start();
session_destroy();
header('Content-Type: application/json');

$response = array('status' => 'success');
echo json_encode($response);
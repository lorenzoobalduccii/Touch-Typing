<?php
session_start();
header('Content-Type: application/json');

require_once __DIR__ . '/db_config.php';

$response = array();

if (isset($_POST["username-login"]) && isset($_POST["password-login"])) {
    $username = trim($_POST["username-login"]);
    $password = $_POST["password-login"];

    $checkusername = "SELECT * FROM utenti WHERE username=$1";
    $result = pg_query_params($dbconn, $checkusername, array($username));

    if (!($tuple = pg_fetch_array($result, null, PGSQL_ASSOC))) {
        $response['status'] = 'error';
        $response['message'] = 'Username non valido.';
    } else {
        if (password_verify($password, $tuple['pw'])) {
            session_regenerate_id(true);
            $_SESSION['username'] = $username;
            $response['status'] = 'success';
            $response['username'] = $username;
        } else {
            $response['status'] = 'error';
            $response['message'] = 'Password non valida.';
        }
    }
} else {
    $response['status'] = 'error';
    $response['message'] = 'Dati di login mancanti.';
}

pg_close($dbconn);
echo json_encode($response);
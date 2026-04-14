<?php
header('Content-Type: application/json');

require_once __DIR__ . '/db_config.php';

$response = array();

$required = ['name-register', 'surname-register', 'username-register', 'email-register', 'password-register'];
foreach ($required as $field) {
    if (!isset($_POST[$field]) || trim($_POST[$field]) === '') {
        $response['status'] = 'error';
        $response['message'] = 'Dati di registrazione mancanti.';
        echo json_encode($response);
        pg_close($dbconn);
        exit;
    }
}

$name = trim($_POST["name-register"]);
$surname = trim($_POST["surname-register"]);
$username = trim($_POST["username-register"]);
$email = trim($_POST["email-register"]);
$password = $_POST["password-register"];

$checkemail = "SELECT * FROM utenti WHERE email=$1";
$result = pg_query_params($dbconn, $checkemail, array($email));

if ($tuple = pg_fetch_array($result, null, PGSQL_ASSOC)) {
    $response['status'] = 'error';
    $response['message'] = 'Email già in uso, procedere con il Login.';
} else {
    $checkusername = "SELECT * FROM utenti WHERE username=$1";
    $result = pg_query_params($dbconn, $checkusername, array($username));

    if ($tuple = pg_fetch_array($result, null, PGSQL_ASSOC)) {
        $response['status'] = 'error';
        $response['message'] = 'Username non disponibile.';
    } else {
        $hashed = password_hash($password, PASSWORD_BCRYPT);
        $inserisci = "INSERT INTO utenti (nome, cognome, email, pw, username) VALUES ($1, $2, $3, $4, $5)";
        $data = pg_query_params($dbconn, $inserisci, array($name, $surname, $email, $hashed, $username));

        if ($data) {
            $response['status'] = 'success';
            $response['message'] = "Registrazione avvenuta con successo per l'utente: $username";
        } else {
            $response['status'] = 'error';
            $response['message'] = 'Errore durante la registrazione. Riprovare.';
        }
    }
}

pg_close($dbconn);
echo json_encode($response);
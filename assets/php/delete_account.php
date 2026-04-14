<?php
session_start();
header('Content-Type: application/json');

require_once __DIR__ . '/db_config.php';

$response = array();

// Verifica che l'utente sia loggato
if (!isset($_SESSION['username'])) {
    $response['error'] = 'Utente non autenticato.';
    echo json_encode($response);
    pg_close($dbconn);
    exit;
}

if (!isset($_POST['username_sent'])) {
    $response['error'] = 'Parametro mancante.';
    echo json_encode($response);
    pg_close($dbconn);
    exit;
}

$username = $_POST['username_sent'];

// Verifica che l'utente stia eliminando il proprio account
if ($username !== $_SESSION['username']) {
    $response['error'] = 'Non autorizzato: puoi eliminare solo il tuo account.';
    echo json_encode($response);
    pg_close($dbconn);
    exit;
}

$rimuovi = "DELETE FROM utenti WHERE username = $1";
$data = pg_query_params($dbconn, $rimuovi, array($username));

if (!$data) {
    $response['error'] = "Errore nella query: " . pg_last_error($dbconn);
} else {
    $response['success'] = "Account eliminato con successo.";
    session_destroy();
}

pg_close($dbconn);
echo json_encode($response);
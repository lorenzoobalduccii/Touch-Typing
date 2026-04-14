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

$required = ['username_sent', 'last_wpm', 'last_acc', 'best_wpm', 'best_acc', 'time_category', 'time_category_value', 'words_number', 'language'];
foreach ($required as $field) {
    if (!isset($_POST[$field])) {
        $response['error'] = "Parametro mancante: $field";
        echo json_encode($response);
        pg_close($dbconn);
        exit;
    }
}

$username = $_POST['username_sent'];

// Verifica che l'utente stia inviando dati per sé stesso
if ($username !== $_SESSION['username']) {
    $response['error'] = 'Non autorizzato.';
    echo json_encode($response);
    pg_close($dbconn);
    exit;
}

$last_wpm = intval($_POST['last_wpm']);
$last_acc = intval($_POST['last_acc']);
$best_wpm = intval($_POST['best_wpm']);
$best_acc = intval($_POST['best_acc']);
$time_category = $_POST['time_category'];
$time_category_value = intval($_POST['time_category_value']);
$words_number = intval($_POST['words_number']);
$lang = $_POST['language'];

$inserisci = "INSERT INTO public.statistiche (utente, wpm, accuracy, best_wpm, best_accuracy, time_category, tcat_value, words_number, lang) 
              VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)";

$data = pg_query_params($dbconn, $inserisci, array($username, $last_wpm, $last_acc, $best_wpm, $best_acc, $time_category, $time_category_value, $words_number, $lang));

if (!$data) {
    $response['error'] = "Errore nella query: " . pg_last_error($dbconn);
} else {
    $response['success'] = "Dati inseriti/aggiornati con successo!";
}

pg_close($dbconn);
echo json_encode($response);
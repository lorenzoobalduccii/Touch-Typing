<?php
header('Content-Type: application/json');

require_once __DIR__ . '/db_config.php';

$response = array();

if (!isset($_GET['username']) || !isset($_GET['cat'])) {
    $response['error'] = 'Parametri mancanti.';
    echo json_encode($response);
    pg_close($dbconn);
    exit;
}

$username = $_GET['username'];
$category = json_decode($_GET['cat'], true);

if (!is_array($category) || !isset($category[0], $category[1], $category[2], $category[3], $category[4])) {
    $response['error'] = 'Formato parametri non valido.';
    echo json_encode($response);
    if (isset($dbconn)) pg_close($dbconn);
    exit;
}

if ($category[0]) {
    $query = "SELECT utente, when_done, wpm, accuracy 
              FROM public.statistiche 
              WHERE utente = $1 AND time_category = $2 AND tcat_value = $3 AND lang = $4
              ORDER BY wpm DESC, accuracy DESC
              LIMIT 5";
    $params = array($username, $category[1], $category[2], $category[4]);
} else {
    $query = "SELECT utente, when_done, wpm, accuracy
              FROM public.statistiche 
              WHERE utente = $1 AND words_number = $2
              ORDER BY wpm DESC, accuracy DESC
              LIMIT 5";
    $params = array($username, $category[3]);
}

$data = pg_query_params($dbconn, $query, $params);
if (!$data) {
    $response['error'] = "Errore nella query: " . pg_last_error($dbconn);
} else {
    $stats = array();
    while ($row = pg_fetch_assoc($data)) {
        $stats[] = $row;
    }
    $response['data'] = $stats;
}

pg_close($dbconn);
echo json_encode($response);
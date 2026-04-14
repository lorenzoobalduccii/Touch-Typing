<?php
header('Content-Type: application/json');

require_once __DIR__ . '/db_config.php';

$response = array();

if (!isset($_GET['cat'])) {
    $response['error'] = 'Parametro mancante.';
    echo json_encode($response);
    pg_close($dbconn);
    exit;
}

$category = json_decode($_GET['cat'], true);

if (!is_array($category) || !isset($category[1], $category[2], $category[3], $category[4])) {
    $response['error'] = 'Formato parametri non valido.';
    echo json_encode($response);
    if (isset($dbconn)) pg_close($dbconn);
    exit;
}

$query = "SELECT utente, when_done, wpm, accuracy 
          FROM public.statistiche 
          WHERE time_category = $1 AND tcat_value = $2 AND words_number = $3 AND lang = $4
          ORDER BY wpm DESC, accuracy DESC
          LIMIT 5";

$params = array($category[1], $category[2], $category[3], $category[4]);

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
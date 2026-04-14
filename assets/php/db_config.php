<?php
/**
 * Configurazione centralizzata della connessione al database PostgreSQL.
 * Tutti i file PHP devono includere questo file per ottenere la connessione.
 */

// Funzione ausiliaria per leggere il file .env senza librerie esterne
function loadEnv($path)
{
    if (!file_exists($path)) {
        return;
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) {
            continue;
        }

        list($name, $value) = explode('=', $line, 2);
        $name = trim($name);
        $value = trim($value);

        if (!array_key_exists($name, $_SERVER) && !array_key_exists($name, $_ENV)) {
            putenv(sprintf('%s=%s', $name, $value));
            $_ENV[$name] = $value;
            $_SERVER[$name] = $value;
        }
    }
}

// Carichiamo il file .env posizionato nella root del progetto
loadEnv(__DIR__ . '/../../.env');

$db_host = getenv('DB_HOST') ?: 'localhost';
$db_port = getenv('DB_PORT') ?: '5050';
$db_name = getenv('DB_NAME') ?: 'TouchTyping';
$db_user = getenv('DB_USER') ?: 'postgres';
$db_pass = getenv('DB_PASS') ?: 'password';

// Connessione al database dell'applicazione
$dbconn = pg_connect("host=$db_host port=$db_port dbname=$db_name user=$db_user password=$db_pass");

if (!$dbconn) {
    header('Content-Type: application/json');
    echo json_encode(['status' => 'error', 'message' => 'Errore critico: Impossibile connettersi al database.']);
    exit;
}


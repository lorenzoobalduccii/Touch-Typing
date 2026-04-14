-- Script eseguito all'avvio del container PostgreSQL per creare lo schema del DB

CREATE TABLE IF NOT EXISTS utenti (
    id          SERIAL PRIMARY KEY,
    nome        VARCHAR(100) NOT NULL,
    cognome     VARCHAR(100) NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    pw          VARCHAR(255) NOT NULL,
    username    VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS statistiche (
    id              SERIAL PRIMARY KEY,
    utente          VARCHAR(100) NOT NULL REFERENCES utenti(username) ON DELETE CASCADE,
    when_done       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    wpm             INTEGER NOT NULL DEFAULT 0,
    accuracy        INTEGER NOT NULL DEFAULT 0,
    best_wpm        INTEGER NOT NULL DEFAULT 0,
    best_accuracy   INTEGER NOT NULL DEFAULT 0,
    time_category   VARCHAR(50),
    tcat_value      INTEGER DEFAULT 0,
    words_number    INTEGER DEFAULT 0,
    lang            VARCHAR(10) DEFAULT 'en'
);

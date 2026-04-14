# FlowType - Find Your Flow with Every Stroke

FlowType è una piattaforma semplice, minimalista e intuitiva progettata per migliorare le tue abilità di digitazione concentrandosi solo sull'essenziale: aiutarti a digitare in modo più rapido e preciso tramite il Touch Typing.

## Guida all'Avvio (Sviluppatori & Test)

Questo progetto utilizza **PostgreSQL** per i dati e PHP per il backend. È configurato per poter essere eseguito facilmente tramite Docker (per il DB) e tramite server web classici (come XAMPP) o server interno PHP.

### Prerequisiti Base
1. Installa [Docker Desktop](https://www.docker.com/products/docker-desktop/) per gestire in un baleno il database senza installare nulla sul tuo PC.
2. Un ambiente capace di eseguire PHP (XAMPP, MAMP, o PHP nelle variabili di sistema).

---

## Passo 1: Configurare i Dati (.env)
Il sistema è protetto. Affinché PHP parli con il database, necessita di sapere le credenziali.
- Copia il file `.env.example`
- Rinomina la copia in **`.env`** e assicurati che sia collocato nella radice del progetto. I valori preimpostati (localhost, 5051, postgres, password) sono perfetti per il collaudo locale.

---

## Passo 2: Accendere il Database
Apri un terminale (Command Prompt, PowerShell o il terminale integrato di VSCode) nella radice di questa cartella e avvia il database usando Docker:
```bash
docker-compose up -d
```
> **Nota:** La primissima volta che dai questo comando, lo script `init.sql` provvederà da solo a strutturare le tue tabelle SQL. Il database è ora attivo e in esecuzione in background sulla porta 5051.

---

## Passo 3: Accendere il Server Web PHP
Hai diverse opzioni in base agli strumenti installati sul PC:

### Opzione A: Usare XAMPP (Metodo più comune)
Se hai installato XAMPP ma il terminale non riconosce "php":
1. Assicurati che **TUTTA** la cartella del progetto *"Progetto LTW 23-24"* o *"FlowType"* sia fisicamente copiata o spostata dentro la directory speciale di XAMPP, ovvero: `C:\xampp\htdocs\`
2. Apri il **XAMPP Control Panel**.
3. Clicca sul tasto **Start** in corrispondenza del modulo **Apache**. (Non ti servirà avviare MySQL, poichè il nostro DB è PostgreSQL su Docker).
4. Apri il tuo browser (Chrome, Edge, ecc.) e vai all'indirizzo:
   `http://localhost/Nome_Cartella_Progetto/main.html` *(sostituisci Nome_Cartella_Progetto con il nome esatto della tua cartella).*

### Opzione B: PHP Integrato da Terminale (CLI)
Se hai impostato le variabili di sistema di Windows per includere PHP:
1. Apri il terminale nella root del progetto.
2. Esegui il comando:
```bash
php -S localhost:8000
```
3. Visita [http://localhost:8000/main.html](http://localhost:8000/main.html).

> **Attenzione: Errore *php: command not found*?** Questo errore si verifica su Windows quando tenti l'Opzione B ma il PHP installato di XAMPP non è referenziato nelle variabili d'ambiente di Windows. Se ricevi questo errore, usa la tranquillamente l'**Opzione A (XAMPP)** mostrata sopra!

---

## 🔍 Come visualizzare i Dati all'interno (Esplorare il Database)

Ora che il tuo ambiente Dockerizzato è in funzione, puoi consultarne i contenuti interni in due modi:

### Metodo Grafico (Consigliato)
Ti consigliamo l'utilizzo di Database Manager visivi come **[DBeaver](https://dbeaver.io/download/)** o **pgAdmin** per sfogliare i dati in comodità a griglia (come Excel). Crea una nuova connessione PostgreSQL nel client e inserisci queste credenziali:
- **Host**: `localhost`
- **Port:** `5051` 
- **Database:** `TouchTyping`
- **User:** `postgres`
- **Password:** `password`

### Metodo da Terminale
Puoi sfruttare la console di PostgreSQL preinstallata dentro al container di Docker senza scaricare niente eseguendo questo comando in terminale:
```bash
docker exec -it flowtype-postgres psql -U postgres -d TouchTyping
```
Da qui in poi, basta inviare query SQL liberamente (Es. `SELECT * FROM utenti;`), ricordando il punto e virgola finale per eseguire i comandi. Per uscire dall'ambiente digita `\q`.

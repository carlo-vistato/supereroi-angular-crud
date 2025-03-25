# Supereroi - Angular CRUD App

Applicazione web frontend sviluppata con Angular e collegata a un backend REST locale simulato tramite JSON Server (`db.json`).

## Funzionalità principali
* Gestione del catalogo di supereroi (`nome` e lista `poteri`) tramite operazioni CRUD su API REST locale.
* Interfaccia con form e componenti stilizzati

## Stack
* **Frontend:** Angular
* **Mock Backend:** JSON Server (`db.json`)

## Prerequisiti
* **Node.js** e **npm**.

## Avvio in locale

1. Installare le dipendenze:
npm install

2. Avviare il mock backend su `db.json` (in un primo terminale):
npx json-server --watch db.json --port 3000
3. Avvia il server di sviluppo Angular (in un secondo terminale):
npm start
4. Aprire il browser all'indirizzo `http://localhost:4200/`.

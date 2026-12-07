# Tre domande sul flusso dei dati

1. **Il pulsante «Riavvia»**
   In React le props sono di sola lettura e i dati scorrono dall'alto verso il basso: un componente figlio non può modificare direttamente ciò che riceve dal padre, perché in ogni caso React non ri-renderizzerebbe la pagina. Il dato `online` vive nell'array `servers` in `App` (importato da `dati.js`) e spetterebbe ad `App` aggiornarlo; a fine settimana 7 ci manca ancora lo stato interno dei componenti (`useState`) per gestire dati che cambiano nel tempo al clic dell'utente[cite: 1].

2. **Lo stato calcolato due volte**
   È impossibile perché sia le schede sia il riepilogo partono dalla stessa identica fonte di dati (`servers` in `App`) e usano la stessa funzione pura `statoServer`. A parità di input, `statoServer` restituisce sempre lo stesso risultato, quindi ogni server considerato `"critico"` dal conteggio viene colorato di rosso anche nella griglia[cite: 1].

3. **Chi riceve cosa (scelta: `BadgeStato`)**
   Passare a `BadgeStato` soltanto la stringa `stato` invece dell'intero oggetto `server` lo rende un componente semplice, indipendente e riutilizzabile: non deve sapere come si calcola lo stato né cosa sia un server, ma si occupa solo di mostrare l'etichetta e il colore giusti[cite: 1].
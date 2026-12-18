# S.peaking

Anamnesi · Valutazione funzionale · Preparazione atletica.
Barra di navigazione scura a sinistra (Pagina iniziale, Atleti, Yanagi Academy, Cruscotto atleti, Schede allenamento, Sezione nutrizionale, Editor schede, Dispense; in fondo, discreti, «Dati e backup» e «Cestino») (su smartphone in basso, 5 voci: Inizio, Atleti, Schede, Dispense, Altro), app installabile su Android (anche Samsung) e iPhone, link unico per l’atleta con più schede (fase 80), area di lavoro centrale **grigio antracite** (più chiara della barra di sinistra, che resta nera) con testi bianchi (riquadri grigio scuro, avvisi colorati in versione scura), colore principale **viola #4B0082** con testo bianco, stampa A4 pulita (in stampa e PDF i fogli restano bianchi con testo nero). La pagina dell’atleta aperta dal link resta chiara.

## Fase 85: atleti di judo e sport da combattimento nei gruppi Yanagi (nuovo)
- **«🥋 Aggiungi alla Yanagi Academy»**: finestra con il gruppo da scegliere (o «+ Crea un gruppo nuovo») e gli atleti da spuntare; filtri Tutti, Judo, Altri sport da combattimento, ricerca e «Seleziona tutti». Chi è già nel gruppo è segnato.
- **Chi compare**: chi ha il judo o un altro sport da combattimento negli obiettivi con la data, negli sport dell’anamnesi o in una scheda non terminata (split judo o combattimento).
- **Dove**: elenco dei gruppi, gruppo → «Atleti, test e infortuni», dettaglio atleta, pagina delle sue schede, Pagina iniziale → «Sport da combattimento». In «Atleti» → «Seleziona» si aggiungono anche atleti senza uno sport da combattimento indicato.
- **Impostazioni del gruppo**: gli atleti da combattimento si spuntano direttamente; gli altri restano nel menu.
- L’atleta resta uno solo, in archivio, con schede e link invariati, e può stare in più gruppi. Se il gruppo è condiviso, la finestra avvisa che maestro o altro utente vedranno nome, età e peso (infortuni solo con la spunta della condivisione).
- Dati: solo `atl` del gruppo, come prima. Regole di Firestore invariate.

## Fasi 82–84: nessuno sparisce, risultati visibili, muscoli solo per il coach
**Chi vede cosa.** Cruscotto, semaforo, note, registro, volume per muscolo, figure 2D e 3D, progressi e foto: solo il PT dopo l’accesso. La pagina dell’atleta non li carica e i link, i PDF e gli Excel non li contengono. Regole di Firestore invariate.

**Fase 82 · Nessuno sparisce**
- **Stand-by**: l’atleta esce da cruscotto, semafori, scadenzario, Pagina iniziale e promemoria finché non si riattiva. In pausa non conta più il «nessun feedback».
- **Silenzio**: giallo da 3 e rosso da 7 giorni dal giorno fisso mancato; nel Follow-up si può tornare a 5 e 10.
- **Colore a mano con una nota** di una riga.
- **Promemoria con «✓ Fatto» e «⏭ Rimanda»** (nuova data): metà scheda, modifica entro 48 ore dal feedback, review, sviluppo della prossima scheda (con «♻ Prepara il rinnovo»), ricontrollo, prossima azione. «Check-in mancante» entra nello scadenzario e nella notifica.
- **«✓ Modifica fatta…»**: dopo un giallo o un dolore si scrive che cosa è cambiato; il ricontrollo arriva 3 giorni dopo l’intervento.
- **📋 Registro scadenze**: per ogni scheda inizio, metà, review, sviluppo (modificabile lì), fine; sotto, le ultime azioni fatte o rimandate.
- **Storico in grafico** di energia, motivazione e aderenza (ultimi 12 check-in). Nelle righe: disciplina, «Apri scheda», «Copia check-in».

**Fase 83 · Risultati visibili e tempo liberato**
- **🏁 Review prima e dopo** (scheda salvata, Follow-up): tre risultati proposti dai dati segnati, tabella con massimali stimati, misure, test e check-in, obiettivo e novità della prossima scheda. PDF, messaggio già compilato, «✓ Review fatta».
- **⏱ Nuovo atleta in 10 minuti** (Pagina iniziale): dati, PAR-Q e infortuni, obiettivo con la data e settimana, poi l’elenco **🚀 Avvio** (scheda, link unico, check-in, benvenuto, test) che si spunta da solo dai dati. Il follow-up parte attivo. L’anamnesi completa resta disponibile.
- **Scheda nuova in tre strade**: generatore, modello, duplicazione da qualsiasi atleta («⧉ Duplica»). Esercizi e kg si adattano al profilo; originale, link e carichi non cambiano.
- **Pagina dell’atleta più semplice**: si apre sulla seduta giusta, con esercizi, serie, ripetizioni, kg, nota per il PT e check-in (se arriva dal link unico). PDF, misure, attività, traguardi, timer e glossario sono in «Altro». Le note si leggono nella scheda salvata, sopra i carichi.
- **💪 Volume e muscoli** (Cruscotto): serie fatte e previste per gruppo e per settimana (ultime 8), figura davanti e dietro, obiettivo di volume; vista di tutti gli atleti insieme. Gruppi contati come nella scheda (dirette 1, sinergici metà).

**Fase 84 · Muscoli per esercizio**
- Miniature nella libreria e nella scheda salvata; vista con modello 3D ruotabile o figure 2D: primari viola #4B0082, secondari viola chiaro, legenda scritta, nome al tocco, confronto tra due esercizi. «✎ Correggi i muscoli» cambia la mappa per tutti gli atleti.
- **Modello 3D: geometria originale di S.peaking**, generata dal codice in `index.html` (circa 13 KB, più 17 KB di figure 2D). Nessun file, libreria o modello di terzi, nessuna licenza esterna. È una figura stilizzata, non un atlante anatomico. Se il telefono non ha WebGL si usano le figure 2D. Disegna solo mentre si ruota.
- **📈 Progressi**: serie svolte, massimali stimati, misure e foto. Nessuna crescita muscolare calcolata, simulata o prevista.
- **Foto**: solo con il consenso registrato e solo per maggiorenni; restano in un archivio separato di questo browser (`speaking_foto`): mai nel cloud, nei link, nel backup JSON o nella cache dell’app. «Revoca e cancella tutte»; si cancellano anche con l’eliminazione definitiva dell’atleta e con «Esci e cancella da questo dispositivo». Cancellando i dati del browser si perdono.
- Dati facoltativi nuovi: in `fu` `iv`, `rm`, `mf`, `lg`, `man.n`, `cfg.si`, `cfg.mm`; nel cliente `rvw`, `onb`, `fcons`; nei carichi dell’atleta la nota `n|<seduta>`. Atleti e schede di prima si aprono come sempre. `sw.js` invariato.

## Fase 81: follow-up degli atleti 
Dal «Sistema follow-up atleti»: un check-in breve ogni settimana, un colore che dice come sta l’atleta e la prossima cosa da fare.
- **Dove**: Cruscotto atleti → **«💬 Follow-up»**, riquadro «Follow-up atleti» nella Pagina iniziale, pulsante «💬 Follow-up» nel dettaglio atleta.
- **Si attiva atleta per atleta** («▶ Attiva»). Stati: attivo, in pausa con la data di rientro (obbligatoria; alla data riparte da solo), stand-by (nessun promemoria, link chiuso).
- **Check-in settimanale dell’atleta** (link personale `#a=<codice>`, senza password, lo stesso anche quando cambia scheda): allenamenti fatti su previsti; energia 1–10 e dolori con zona, intensità e segnali; motivazione 1–10 e cosa blocca nella scheda. Uno per settimana, modificabile, con lo storico; senza rete resta sul telefono e parte alla riapertura. Se l’atleta ha il **link unico**, il check-in compare anche lì. Nel link della singola scheda non c’è.
- **Il PT può registrarlo a mano** («✍ Registra check-in») per chi risponde in chat.
- **Semaforo** (vale il segnale più grave; si può cambiare a mano):
  - 🟢 allenamenti almeno 80%, o uno solo saltato sopra il 50%; energia e motivazione 7–10; nessun dolore;
  - 🟡 allenamenti sotto questa soglia, energia o motivazione 4–6, dolore 1–3, un blocco segnalato, nessuna risposta da 5 giorni;
  - 🔴 dolore da 4 in su, in aumento o con instabilità, formicolii, debolezza; energia o motivazione 1–3; zero allenamenti per 2 settimane; «sto pensando di smettere»; nessuna risposta da 10 giorni; due gialli di fila (rosso leggero).
  - I «🚦 Semafori atleti» (scadenze, certificati, abbonamenti) restano come prima; il check-in settimanale conta come feedback.
- **Promemoria**: giorno del check-in a scelta (domenica all’inizio), metà scheda, **review 7 giorni prima della fine**, anticipata a 2 giorni prima dello «Sviluppo della prossima scheda» se questo viene prima. Entrano nello Scadenzario, nella notifica del giorno e nel calendario .ics (il check-in come evento settimanale). Ad app chiusa avvisa solo il calendario.
- **Registro**: nota di una riga per check-in e «Prossima azione» con la data (le vede solo il PT).
- **16 messaggi modello** modificabili (check-in, metà scheda, review, mancata risposta a 2, 5, 10 giorni e 3 settimane, recupero, rientro, referral, testimonianza…): WhatsApp si apre con il testo pronto, l’invio resta al PT. Non si invia se restano parti tra [parentesi]; avviso se hai scritto da meno di 2 giorni o se è tardi.
- Dati: nel cliente `fu`; `link/<codice>` con `ty: 'fu'`, risposte in `link/<codice>/r/ck`; sul dispositivo `spk_fuc`, `spk_fucfg` (cancellati con «Esci e cancella da questo dispositivo»). Nel Cestino il link si chiude; con l’eliminazione definitiva si cancellano link e risposte. **Regole di Firestore invariate.** Chi possiede il link può aprirlo: è personale, non va inoltrato. Soglie indicative, da validare dal Personal Trainer.

## Fase 80: link unico dell’atleta con più schede in contemporanea
Quando un atleta segue più schede insieme (es. scheda glutei + preparazione judo + un ciclo di sedute), gli si manda **un solo link**: apre la sua pagina, dove sceglie giorno per giorno quale scheda fare.
- **PT**: pulsante **«🔗 Link unico»** nel dettaglio atleta e nella pagina «Schede allenamento» dell’atleta (viola pieno quando ha 2 o più schede in corso e il link unico non c’è ancora). Nella finestra di condivisione di una scheda, se l’atleta ha più schede in corso, l’avviso propone il link unico.
- **Finestra**: elenco delle schede in corso (non terminate, non scadute, link non disattivato) da spuntare, più il piano alimentare già inviato; «🔗 Crea il link unico»; poi WhatsApp, Telegram, Altre app, Copia link, Anteprima, «Disattiva / Riattiva», «↻ Aggiorna la pagina dell’atleta» e le **scelte dell’atleta** (ultimi 7 giorni e prossimi 7).
- Le schede senza link lo ricevono in automatico. **La pagina si aggiorna da sola** quando salvi, rinnovi, termini, elimini o crei una scheda dell’atleta: le schede nuove compaiono, quelle finite spariscono.
- **Atleta** (`#a=<codice>`, senza password): «Cosa fai oggi?», giorni da oggi a 7 giorni dopo; per ogni scheda il periodo e la seduta prevista in quel giorno (dalla data del ciclo o dal giorno e dall’ora delle sedute, fase 77; altrimenti «sedute a rotazione»), «Scegli per oggi» (anche più schede nello stesso giorno, o i giorni successivi per programmare la settimana) e «Apri la scheda ›», che apre la scheda sulla seduta di quel giorno. Riquadro «🗓 La tua settimana» con le scelte.
- Nella scheda aperta dalla pagina c’è **«← Le mie schede»**; la schermata Home del telefono riapre sempre la pagina con tutte le schede. Carichi, RIR, timer, fastidi e attività restano quelli di ogni scheda.
- Dati: `link/<codice>` con `ty: 'hub'` (nome, elenco delle schede con il loro codice, date e sedute), scelte in `link/<codice>/r/sel`; nel cliente `hub` (`tok`, `off`, `ex` schede escluse, `nx` piano alimentare escluso). Regole di Firestore invariate (il blocco `r/{doc}` accetta già `sel`).

## Fase 79: sedute a date ripetute per più settimane (nuovo)
Per una scheda fatta di sedute a date (**ciclo di sedute** della fase 65 o **seduta singola** della fase 39): le sedute impostate, per esempio 3, diventano la **settimana tipo** e si ripetono ogni settimana negli stessi giorni per il numero di settimane scelto.
- Pulsante **«🔁 Ripeti per più settimane»** nel riquadro del ciclo o della seduta singola, nella scheda salvata e nell’editor (dalla scheda salvata apre l’editor sulla stessa scheda). Quando la scheda è già ripetuta il pulsante diventa «🔁 Ripetute per N settimane · modifica».
- Finestra: data di ogni seduta della settimana tipo (in ordine e dentro 7 giorni), **numero di settimane** (1–16) e prescrizioni:
  - **stesse serie e ripetizioni ogni settimana** (predefinita): i carichi salgono dal link dell’atleta come nella fase 66 (+1 ripetizione o +2,5%);
  - **progressione a fasi su tutte le settimane**: adattamento → progressione → consolidamento → ponte verso l’obiettivo, distribuita sul totale delle sedute (fase 65).
- Riepilogo prima di confermare («3 sedute × 4 settimane = 12 sedute, dal … al … · ogni settimana: lun, mer, ven»).
- Le sedute si chiamano «Sett. 2 · lun 28/12 · Full Body A»; la data di ogni seduta resta modificabile nell’editor. Sedute a settimana = sedute della settimana tipo; l’inizio della scheda completa si sposta dopo l’ultima seduta se serve; la logica di lavoro ha la riga «Sedute ripetute per N settimane…»; il nome «Ciclo di N sedute · …» si aggiorna.
- Rifacendo la ripetizione (più o meno settimane) le copie ripartono dalla settimana tipo: le modifiche fatte a mano nelle settimane 2 e seguenti si perdono (la finestra lo dice).
- Una seduta singola ripetuta diventa un ciclo di sedute (campo «Data» su ogni seduta, «⚡ Prepara la scheda completa»).
- La scheda resta la stessa: stesso link per l’atleta, le sedute della settimana 1 tengono la loro posizione, quindi i carichi già segnati non cambiano; versione precedente nello storico modifiche, salvataggio automatico. Nel link l’atleta vede tutte le sedute con la data e si apre sulla prossima da fare.
- Dati: nella scheda `ss.rp` (`b` sedute della settimana tipo, `w` settimane, `m` 'same' o 'ph'), `cyd` con tutte le date; una seduta singola ripetuta riceve `ss.cy`. Regole di Firestore invariate. Dosaggi indicativi, da validare dal Personal Trainer.

## Fase 78: Over 55–70 a casa con elastici, rinnovo con l’impostazione completa, legenda per la casa (nuovo)
**Dispensa Over 55–70: allenamento solo a casa**
- Nuova sezione **«Allenamento solo a casa: elastici e materiale minimo»**: materiale (elastici con maniglie di 2–3 resistenze e ancoraggio da porta, miniband, sedia stabile, gradino, muro, tappetino), giorno A e giorno B a casa con serie, ripetizioni, RIR e recuperi, come scegliere e far progredire l’elastico, sicurezza a casa.
- **Generatore**: split «Over 55–70» → terza fase **«Fase casa · elastici e materiale minimo»**, proposta da sola quando «Dove si allena» è «A casa» (anche cambiando il luogo nel generatore). Giorno A: sit-to-stand, piegamenti al muro, rematore con elastico, ponte con miniband, step-up basso, Pallof press con elastico. Giorno B: sit-to-stand veloce (potenza), stacco rumeno con elastico, lento in alto con elastico, tirata alla porta, abduzioni, equilibrio in tandem, pull-apart, marcia sul posto. Se manca un attrezzo entra l’alternativa.
- **Libreria**: 14 esercizi nuovi (390 in tutto), filtro Sport «Over 55» ma validi per chiunque si alleni a casa: piegamenti al muro, spinta al petto con elastico, rematore con elastico da seduto, tirata verso il basso con elastico alla porta, lento in alto con elastico sul piano scapolare, stacco rumeno con elastico, leg curl con elastico, ponte glutei con miniband, curl con elastico, estensioni dei tricipiti con elastico, pull-apart, Pallof press con elastico, equilibrio in tandem, marcia sul posto.

**Legenda degli esercizi a casa**
- Nella legenda della scheda (schermo, stampa, PDF) e in «Come si esegue» del link dell’atleta, ogni esercizio che si può fare a casa ha la riga **«🏠 A casa»**: cosa serve (corpo libero, elastici, miniband, manubri…) e, per gli elastici, come sceglierlo (RIR 2–3), come aumentare e le regole di sicurezza. Restano assetto, fasi, respirazione e sicurezza come per tutti gli esercizi.

**Rinnovo della scheda in scadenza: si riparte sempre dall’impostazione completa**
- Nella finestra **«♻ Rinnova scheda»** il riquadro **«⚙ Impostazione della scheda nuova»**, ogni volta: **obiettivi e scadenze** (con la data obbligatoria), **progressione dalla scheda precedente** (automatica dal bilancio, standard, più decisa, carichi confermati, consolidamento; con PAR-Q «Sì» niente aumenti, Over 55 al massimo +2,5%), **allenamenti a settimana**, **durata della seduta**, **dove si allena** (palestra o casa con gli attrezzi), **altri sport e attività** (quali, giorni, durata, RPE, note su calendario e gare, con il carico in UA) e **cardio della settimana**. Valori di partenza dalla scheda svolta e dall’anamnesi.
- «Aggiorna anche l’anamnesi dell’atleta con queste scelte» (attiva): le scelte restano per le prossime schede.
- **«♻ Prepara la scheda nuova»**: rinnovo costruttivo come prima, poi gli esercizi che non si fanno nel luogo scelto passano all’alternativa dello stesso movimento, si aggiungono le sedute che mancano per arrivare agli allenamenti indicati (stesso tipo di quelle svolte; con meno allenamenti le sedute vanno a rotazione) e le sedute si adattano alla durata. La logica di lavoro comincia con «IMPOSTAZIONE DEL RINNOVO».
- **«⚡ Rigenera dal generatore»**: per cambiare split o ripartire da zero, apre il generatore con data di inizio, allenamenti, durata e luogo già impostati e la progressione scelta nella logica.
- Dati: nel cliente gli stessi campi dell’anamnesi (`obl`, `obch`, `tdur`, `luogo`, `heq`, `sp`, `spAlt`, `sfreq`, `sdur`, `srpe`, `scal`, `card`). Regole di Firestore invariate. Dosaggi e soglie indicativi, da validare dal Personal Trainer.

## Fase 77: esercizi glutei nella dispensa femminile e sedute manuali obbligatorie o facoltative (nuovo)
**Programma glutei** (dal file «Glutei, solo esercizi»), integrato nella dispensa **«Allenamento al femminile»**
- **Libreria**: 9 esercizi nuovi (376 in tutto), con esecuzione ed errori: Kas glute bridge, Frog pump, Cable kickback, Kickback con elastico, Abduzioni al cavo, Bulgarian split squat inclinato (focus glutei), Reverse lunge in deficit, Step-up alto controllato, Hyperextension 45° focus glutei. Filtro Sport «Femminile». Nomi riconosciuti anche come «Romanian deadlift», «Hip thrust bilanciere», «Deficit reverse lunge», «Kickback ai cavi».
- **Dispense → Allenamento al femminile → «7. Programma glutei: 2 sedute obbligatorie e 1 facoltativa»**: seduta **A pesante** (hip thrust 4 × 6–8, stacco rumeno, Bulgarian inclinato, cable kickback, abductor), **B forma alta e pump** (Kas glute bridge, reverse lunge in deficit, step-up alto, hyperextension per i glutei, frog pump + abduzioni in superserie), **C riposo attivo facoltativa** (RIR 3–4, mai a cedimento); riscaldamento di 8′, RIR e scelta dei carichi, progressione (+2,5 kg hip thrust e stacco rumeno, +1–2 kg manubri, una tacca a cavi e macchine), quando ridurre (sport, sonno, gara o esame di cintura), misure ogni 4 settimane.
- **Editor → «+ Blocco»**: «Glutei A», «Glutei B», «Glutei C» dentro la seduta aperta.
- **Generatore** con la spunta della dispensa femminile: i nuovi esercizi entrano tra le scelte dei tre vettori dei glutei.
- Gli esercizi rispettano livello, PAR-Q, attrezzi e infortuni: se uno non va, entra l’alternativa (es. hip thrust → Kas glute bridge → ponte glutei; abductor → abduzioni al cavo → con elastico).

**Sedute manuali nelle schede già create, obbligatorie o facoltative**
- **«＋ Seduta manuale»** nella scheda salvata (accanto a «Modifica nell’editor») e nell’editor (linguetta «+ Seduta»): obbligatoria o facoltativa, contenuto (vuota, Glutei A / B / C, copia di una seduta della scheda, seduta completa dal profilo), nome, **giorno**, **ora** e **nota per l’atleta**. Nelle schede con il programma settimana per settimana: «In tutte le settimane del programma, dalla settimana N in poi».
- La scheda resta la stessa: stesso link per l’atleta, carichi già segnati invariati, versione precedente nello storico modifiche, salvataggio automatico.
- **Editor**: sotto il nome di ogni seduta «Nella settimana» (obbligatoria / facoltativa), «Giorno», «Ora», «Nota per l’atleta», con il conteggio delle sedute; linguetta con l’etichetta «facoltativa».
- **Obbligatoria**: le sedute a settimana salgono di uno, conta nell’aderenza del rinnovo e nel volume per muscolo. **Facoltativa**: non cambia le sedute a settimana, non conta nelle sedute previste né nel volume; se l’atleta la fa, i carichi si segnano come sempre e il bilancio del rinnovo dice «facoltative fatte N su M».
- **Scheda salvata, stampa e PDF**: etichette «Obbligatoria» / «Facoltativa» e giorno e ora accanto a ogni seduta, la nota sotto, e la tabella **«🗓 Settimana tipo»** (lunedì–domenica) quando le sedute hanno il giorno. Excel e CSV: «(facoltativa)» nel nome della seduta.
- **Link dell’atleta**: «facoltativa» sulla linguetta, riquadro della seduta aperta («Seduta facoltativa · giovedì», con la nota) e la settimana in breve («Mer 04:30 · Glutei A · Gio · Glutei C (facoltativa)»).
- Dati: nelle sedute della scheda `op` ('o' / 'f'), `gg` (0 = lunedì … 6 = domenica), `ora`, `nts`, `man: 1`; nel link il terzo elemento delle sedute (`f`, `o`, `g`, `h`, `n`). Le schede di prima restano come sono (sedute senza `op` = obbligatorie). Regole di Firestore invariate. Dosaggi indicativi, da validare dal Personal Trainer.

## Fase 76: scheda test, tendina con «Eseguito» (nuovo)
- Nell’elenco «Schede allenamento» dell’atleta, riga «🧪 Scheda test · batteria funzionale»: lo stato («Da inviare», «In attesa dei risultati», «✓ Test svolti») è ora un pulsante con ▾ che apre la tendina:
  - **☐ ✓ Eseguito** da spuntare (salva subito; lo stato diventa «✓ Test svolti» e il riquadro viola mostra la data «Svolta»);
  - **Svolti il** (data, predefinita quella prevista se già passata, altrimenti oggi; si cambia anche dopo la spunta);
  - **🧪 Apri la Scheda test**.
- Togliendo la spunta (con conferma) la scheda test torna «In attesa dei risultati».
- Pagina iniziale → «Sport da combattimento»: con la spunta e senza risultati lo stato è «test svolti · risultati da inserire». I risultati arrivano sempre dal link dell’atleta o da «✍ Inserisci tu i risultati».
- Dati: nel cliente `tbat.done` (data) e `tbat.man: 1` (segnata a mano). Regole di Firestore invariate.

## Fase 75: avviso del cambio scheda 10 giorni prima e rinnovo con la progressione da quanto fatto e dall’obiettivo (nuovo)
**Preavviso del cambio scheda (almeno 10 giorni)**
- Pagina iniziale → nuovo riquadro **«Cambio scheda in arrivo»** (in alto a destra; sul telefono subito dopo le Azioni rapide): ogni scheda con il cambio entro il preavviso o già superato, con giorni che mancano, settimana in corso, sedute segnate dall’atleta, andamento della forza e 1° obiettivo con la data. Pulsanti **«♻ Prepara il rinnovo»** e «Apri la scheda». Le schede già rinnovate compaiono come «✓ Rinnovo pronto: … parte il …».
- **Avvisami 10, 14 o 21 giorni prima** (in fondo al riquadro; mai meno di 10; vale per questo dispositivo).
- **Finestra all’apertura** dell’app quando una scheda entra nel preavviso, e di nuovo a 3 giorni dal cambio se non è ancora rinnovata («♻ Prepara il rinnovo» o «Più tardi»).
- **Semaforo giallo** «Cambio scheda tra N gg: prepara il rinnovo» dal preavviso (prima dai 5 giorni); stato «In scadenza» e filtro della schermata Atleti con lo stesso preavviso.
- **Promemoria del dispositivo** (Cruscotto → Scadenzario → «🔔 Attiva i promemoria»): una notifica al giorno con le schede nel preavviso.
- **Calendario (.ics)**: il cambio scheda ha anche il promemoria N giorni prima e 2 giorni prima, più l’evento «♻ Prepara il rinnovo della scheda» nel giorno del preavviso.
- Nelle Avvisi tolto «N schede in scadenza» (ora c’è il riquadro dedicato).

**Rinnovo dalla scheda svolta e dall’obiettivo** («♻ Rinnova scheda», fase 27)
- Riquadro **«📋 Bilancio della scheda e obiettivo»** nella finestra del rinnovo e nel resoconto: settimane complete, sedute segnate dall’atleta rispetto alle previste (aderenza), 1RM stimato (Epley) dalla prima all’ultima settimana per esercizio con la mediana, RIR reale rispetto al previsto, 1° obiettivo con la data e le settimane che mancano.
- **Progressione** dagli esercizi ancora, decisa da quello che l’atleta ha fatto **in tutta la scheda** (prima: ultimi 30 giorni):
  - aderenza almeno 75% e progressi: +2,5% parte alta, +5% gambe; con il RIR reale in media 1,5 o più sopra il previsto +5% e +7,5%;
  - progressi sotto il 2%: carichi confermati, cambio di stimolo con rotazione e mesociclo;
  - aderenza 50–74%: parte alta ferma, gambe +2,5%;
  - aderenza sotto il 50%: **consolidamento**, stesso mesociclo, carichi confermati, −1 serie su complementari e isolamenti;
  - RIR reale 1 o più sotto il previsto: parte alta ferma, gambe al massimo +2,5%; Over 55 al massimo +2,5%; PAR-Q con un «Sì» niente aumenti; senza carichi dal link progressione standard dai test e dalla scheda.
- **Obiettivo** (fase 68 e 74): con il 1° obiettivo entro la durata del mesociclo più 4 settimane il mesociclo automatico segue l’obiettivo (Forza → forza; Ipertrofia, Dimagrimento, Ricondizionamento, Mobilità → ipertrofia), altrimenti resta l’alternanza forza ↔ ipertrofia. Il **cambio scheda non va oltre la scadenza dell’obiettivo** (scarico tolto se cade nell’ultima settimana).
- La logica di lavoro della scheda nuova comincia con «Bilancio della scheda svolta», «Progressione» e «Obiettivo».
- Per le schede con il programma settimana per settimana di una dispensa la finestra propone **«⚡ Prepara dal generatore»** con la data di inizio al cambio scheda.

Dati: sul dispositivo `spk_pav` (giorni di preavviso), `spk_pav_s` (avvisi mostrati), `spk_pavn_<data>` (notifica del giorno); nella scheda rinnovata `rin.sum`, `rin.pg`, `rin.ob`, `rin.mz`. Link dell’atleta e regole di Firestore invariati. Soglie e percentuali indicative, da validare dal Personal Trainer.

## Fase 74: un nuovo obiettivo si integra nella scheda già creata, ogni obiettivo con la sua scadenza (nuovo)
**Scadenze obbligatorie**
- Anamnesi → «🎯 Obiettivi con la loro scadenza»: ogni obiettivo scelto con i pulsanti ha la sua riga (si aggiunge da sola; si toglie se la riga è vuota). Per ogni riga con un obiettivo o una gara la **data della gara o la scadenza è obbligatoria**: senza data l’anamnesi non si salva, la riga è evidenziata in giallo con «manca la data». Date rapide **+4, +8, +12, +24 settimane** da oggi. Scegliendo un obiettivo nella riga si accende anche il pulsante corrispondente.

**Obiettivi e scadenze anche fuori dall’anamnesi**
- Riquadro **«🎯 Obiettivi e scadenze»** nella scheda salvata e nel dettaglio atleta: elenco in ordine di priorità con data e settimane che mancano, e «Modifica o aggiungi», che apre una finestra con le stesse righe (date obbligatorie, date rapide) senza passare dall’anamnesi.

**Scheda già creata e nuovo obiettivo**
- Quando gli obiettivi cambiano (nuovo obiettivo, data cambiata, obiettivo tolto) e l’atleta ha una scheda in corso, l’app mostra le differenze e chiede cosa fare:
  - **⚡ Integra nella scheda «…»**: apre il generatore sulla stessa scheda (stessi nome, data di inizio e sedute a settimana) e rigenera la proposta con tutti gli obiettivi: con 2 o più obiettivi lo split «🎯 Più obiettivi» divide le sedute con la priorità al primo in ordine di data (fase 68). Si controlla e si salva con «Aggiorna la scheda «…»»: la scheda resta la stessa (stesso link per l’atleta, carichi già segnati invariati), la versione di prima va nello storico modifiche dell’editor (fase 72) e la logica di lavoro comincia con «Scheda aggiornata il … con il nuovo obiettivo …». «Salva invece come scheda nuova» resta possibile.
  - **✏ Modifica a mano nell’editor**.
  - **＋ Scheda nuova** (la scheda attuale resta com’è).
  - **Più tardi**: la scheda resta segnata da aggiornare.
- Finché non è aggiornata: riquadro giallo nella scheda salvata e nell’editor («Gli obiettivi sono cambiati dopo la creazione di questa scheda», con Integra, Modifica nell’editor, «Va bene così») e avviso «N schede da aggiornare con i nuovi obiettivi» nella Pagina iniziale. Vale anche quando la scadenza del 1° obiettivo passa e la priorità va al successivo.
- Se un obiettivo non ha ancora la data, «Integra» apre prima la finestra degli obiettivi.

Dati: nella scheda `obs` (obiettivi per cui è costruita: `o`, `g`, `d`), nel cliente `obPend` (`sid`, `at`, `was`). Le schede salvate prima della fase 74 non hanno `obs`: l’avviso compare dal primo cambio degli obiettivi. Link dell’atleta e regole di Firestore invariati.

## Fase 73: app da installare sul Samsung (e su ogni Android), barra in basso a 5 voci, Pagina iniziale rivista (nuovo)
**Installazione**
- `manifest.webmanifest` completo: `id`, descrizione, categorie, **2 schermate di anteprima** (`screenshot-narrow.png`, `screenshot-wide.png`: Chrome su Android mostra la finestra di installazione completa, come per un’app del Play Store) e **scorciatoie** dell’icona (tieni premuta l’icona: «Nuovo cliente», «Atleti»; indirizzi `?go=add` e `?go=home`).
- Pulsante **«Installa S.peaking»** nelle Azioni rapide e in «Altro» sul telefono: compare solo se l’app non è già aperta come app installata. Con Chrome apre la finestra di installazione del browser; con **Samsung Internet** o su iPhone, dove il browser non la offre, mostra i passi da fare (Samsung Internet: icona ⤓ nella barra dell’indirizzo, oppure ☰ → «Aggiungi pagina a» → «Schermata Home»; Chrome: ⋮ → «Installa app»). «L’ho già installata» lo nasconde su quel dispositivo. Dopo l’installazione compare «✓ S.peaking è installata».
- **Service worker** (`sw.js`, versione `speaking-v73`): se la rete è lenta all’avvio l’app apre l’ultima copia e, appena arriva la versione nuova, mostra «È disponibile una versione nuova · Aggiorna» (prima il telefono poteva restare su una versione vecchia senza dirlo). Mai un ricaricamento automatico; con modifiche non salvate chiede conferma. Pagina «Senza connessione» chiara alla prima apertura senza rete. Dati degli atleti, Firestore e login non passano mai dalla cache.
- **Senza connessione**: avviso fisso «Le modifiche restano su questo dispositivo e partono verso il cloud quando torna internet» (si riduce con ×), poi «✓ Connessione tornata».

**Telefono**
- Barra in basso con **5 voci**: Inizio, Atleti, Schede, Dispense, **Altro**. «Altro» apre un pannello dal basso con Cruscotto atleti, Sezione nutrizionale, Editor schede, Yanagi Academy, Dati e backup, Cestino e Installa S.peaking. Nessuno scorrimento orizzontale; voci alte almeno 56 px.

**Pagina iniziale** (dalle note di revisione)
- Tolta «Cerca atleta» dalle Azioni rapide (la ricerca in alto dà già i risultati mentre scrivi).
- Nuovo riquadro **«Atleti da seguire oggi»**: gli atleti con il semaforo rosso o giallo del Cruscotto (scheda scaduta, nessun feedback, rivalutazione, certificato, abbonamento, infortunio…), con il motivo e «Apri il Cruscotto atleti».
- Due colonne indipendenti (niente spazi vuoti): a sinistra Azioni rapide, Scadenze, Sport da combattimento; a destra Riprendi da dove eri, Atleti da seguire oggi, Avvisi. Sul telefono una colonna in quest’ordine: azioni, da seguire oggi, avvisi, riprendi, scadenze, combattimento.
- Card riassuntive con etichette e descrizioni più grandi e più chiare.

**Come installarla sul Samsung**
1. Carica su GitHub `index.html`, `sw.js`, `manifest.webmanifest`, `screenshot-narrow.png`, `screenshot-wide.png` e `README.md`.
2. Sul Samsung apri il sito in **Chrome**, chiudi e riapri una volta (così prende la versione nuova).
3. ⋮ → **«Installa app»** (oppure il pulsante «Installa S.peaking» nella Pagina iniziale) → Installa. Se c’era già un vecchio collegamento nella schermata Home che si apre con la barra del browser, eliminalo prima.
4. L’icona va nella schermata Home e tra le app; si apre a schermo intero. Accedi con la tua email: atleti e schede sono quelli del cloud.

**File .apk o Play Store (facoltativo)**: dal sito pubblicato si può creare un pacchetto Android con PWABuilder (pwabuilder.com → indirizzo del sito → Android). Per il Play Store serve un account sviluppatore Google. L’app dentro il pacchetto resta questa: gli aggiornamenti arrivano sempre da GitHub.

Dati, accesso, link dell’atleta e regole di Firestore invariati. Nuove chiavi solo sul dispositivo: `spk_inst` (installazione fatta).

## Fase 72: navigazione chiara, Pagina iniziale come cruscotto, schermata Atleti, editor guidato, dispense per disciplina, sistema grafico (nuovo)
**Navigazione senza doppioni**
- Una sola voce **«Atleti»**: ricerca, filtri, «+ Nuovo cliente», «Esporta elenco» (PDF, Excel, CSV) e «Seleziona» (sposta nel Cestino) stanno nella schermata Atleti. Tolti il pulsante «Atleti» e il menu «Elenco atleti» dalla Pagina iniziale e il blocco «Stato atleti» dalla barra laterale (i numeri sono ora nelle card riassuntive della Pagina iniziale).
- **Dati e backup** e **Cestino** sono in fondo alla barra laterale, piccoli e grigi: «Dati e backup» apre la finestra con esporta, importa, carica nel cloud, Cestino, esci, stato del cloud e data dell’ultimo backup.

**Pagina iniziale (cruscotto di lavoro)**
- In alto saluto, data e **ricerca globale dell’atleta** (nome, obiettivo, sport; frecce e Invio da tastiera; «Apri la pagina Atleti» con la ricerca già scritta).
- 4 **card riassuntive** cliccabili (aprono Atleti già filtrata): atleti attivi, schede attive, valutazioni da aggiornare (scadute, entro 10 giorni o mai fatte), atleti senza scheda recente.
- **Azioni rapide** con sottotitolo: Nuovo cliente (unico pulsante viola pieno), Nuova scheda (scegli l’atleta → generatore), Cerca atleta, Apri dispense.
- **Riprendi da dove eri**: ultima scheda modificata (apre l’editor) e ultimi atleti aperti su questo dispositivo.
- **Prossime scadenze e valutazioni** (30 giorni, con «Rinnova la scheda») e **Avvisi** solo quando servono: fastidi segnalati, schede in scadenza, anamnesi incomplete, backup non recente (senza cloud dopo 14 giorni, con il cloud dopo 60). Atleti di sport da combattimento con lo stato della scheda test.

**Schermata Atleti**
- Ricerca sempre visibile in alto; filtri per **stato** (attivi, in scadenza, check-in, valutazione da fare, senza scheda recente, anamnesi incompleta, sport da combattimento), **disciplina** (judo, BJJ, altri sport da combattimento, corsa, HYROX, triathlon, Over 55), **obiettivo** e **data dell’ultima scheda**; **ordinamento** per cognome, ultima modifica o prossima valutazione.
- Ogni atleta è una card compatta: nome, disciplina e obiettivi, ultima scheda, anamnesi completa o incompleta (con i dati mancanti), stato della valutazione, scadenze, «Apri ›».
- Stato vuoto con «Azzera filtri». L’eliminazione resta con la conferma, il Cestino e «↺ Annulla».

**Editor e libreria**
- **Impostazione guidata** in cima all’editor: obiettivo, livello, giorni a settimana, durata della seduta, attrezzatura, limitazioni note; i punti mancanti sono in giallo e portano al campo giusto (o all’anamnesi).
- **Salvataggio automatico** delle schede già salvate, 3 secondi dopo l’ultima modifica, con l’indicatore «Salvato» / «Salvataggio in corso…» / «Errore: riprova» (non salva se ci sono esercizi esclusi per infortunio: lo dice e propone «Salva»). Una scheda nuova si salva la prima volta con «Salva scheda».
- **Storico modifiche**: ogni salvataggio conserva la versione precedente (al massimo 8; con il salvataggio automatico una ogni 10 minuti). «Ripristina» riporta la scheda a quella versione e mette la versione attuale nello storico.
- Esercizi: campo «Reps o tempo»; sotto le note, **regressione e progressione** degli esercizi della libreria funzionale (fase 71).
- **Libreria esercizi**: nuovi filtri **Muscolo** e **Livello**; «Tipo» diventa «Qualità / tipo», «Sport» diventa «Disciplina».

**Dispense**
- Una sezione per disciplina: **Judo** (parti judo della dispensa «Sport da combattimento»), **Brazilian Jiu-Jitsu**, **Corsa**, **HYROX**, **Triathlon**; sotto, «Altre dispense» (Sport da combattimento · tutte le parti, Over 55–70, Cucina fit, Allenamento al femminile).
- **Ricerca interna** (nasconde le sezioni che non contengono la parola), **indice cliccabile** delle sezioni, collegamenti rapidi a «Esercizi della dispensa» e alla «Libreria funzionale: progressioni e regressioni».

**Grafica**
- Superfici distinguibili (sfondo, card, card secondaria, elemento selezionato), raggi, spaziature e ombre uniformi; pulsanti: viola pieno solo per l’azione principale, viola scuro con bordo per le secondarie, grigi e discreti per le funzioni rare. Altezza minima 44 px, hover e focus da tastiera visibili.
- «›» solo sulle voci che aprono un’altra schermata; la freccia in giù solo sui menu che si aprono davvero. Icone lineari SVG nella navigazione e nella Pagina iniziale.
- Sottotitolo su due righe bilanciate («Anamnesi · Valutazione funzionale» / «Preparazione atletica»); etichette dei campi senza maiuscolo e monospazio.
- Correzione: nell’elenco atleti la rivalutazione scaduta compariva come «Scheda scaduta».
- Dati: nel cliente `upd` (ora dell’ultima modifica), nella scheda `ver` (versioni precedenti, al massimo circa 300 KB); sul dispositivo `spk_recent` (atleti aperti di recente) e `spk_bkts` (ultimo backup). Accesso, link dell’atleta e regole di Firestore invariati.

## Fase 71: libreria funzionale e dispense per livelli · judo, BJJ, corsa, HYROX, triathlon (nuovo)
Dalle dispense S.peaking: Dispensa_Judo_PDF, Dispensa_Brazilian_Jiu-Jitsu_PDF, Dispensa_Corsa_PDF, Dispensa_HYROX_PDF, Dispensa_Triathlon_PDF.
- **📚 Libreria funzionale per sport** (202 schede di esercizi: judo 53, BJJ 42, corsa 41, HYROX 30, triathlon 36). Ogni scheda: obiettivo, muscoli e qualità, attrezzatura, esecuzione, errori comuni, regressione, progressione, dosi indicative per livello; dove serve ritmo relativo, segnali di stop e alternativa se manca l’attrezzo.
- **Pannello con filtri** (generatore: riquadro «📚 Libreria funzionale per sport»; editor: pulsante accanto a «Cerca nella libreria»): sport, livello, obiettivo, gruppo, attrezzatura disponibile (a casa parte dagli attrezzi dell’atleta), ricerca. «+ Seduta N» inserisce l’esercizio con serie, ripetizioni, recupero e nota del livello; se manca l’attrezzo inserisce l’alternativa; gli esercizi esclusi per infortunio restano bloccati. Il livello parte da quello dell’anamnesi (agonista con livello avanzato e gara in calendario; bambini sotto i 13 anni nel judo, giovani sotto i 16 nel BJJ).
- **Judo** (parte 5 della dispensa «Sport da combattimento»): principi, richieste e qualità fisiche, test (SJFT, presa sul judogi, CMJ), struttura delle sedute, livelli principiante, intermedio, avanzato, agonista con obiettivo, test di ingresso, microciclo, criteri di avanzamento e segnali di stop, **sezione bambini separata** (fasce 4–5, 6–8, 9–12, 13+; livello «Bambini» nella libreria con dosi a gioco), errori e sicurezza, fonti con link e livello di evidenza.
- **Brazilian Jiu-Jitsu** (parte 6): guardia, passaggi, controlli e fughe; leve e strangolamenti solo descritti e con le regole di sicurezza; livelli bianca, blu-viola, marrone-nera, agonista e **giovani**; mobilità di anche e spalle, presa, core anti-rotazionale, condizionamento a intervalli, prevenzione di collo, gomiti e ginocchia.
- **Corsa**: fasi rinominate **Base → Costruzione → Specifico → Tapering** con durate a ritroso dalla gara (tapering 5–7 giorni 5 km, 5–10 giorni 10 km, 10–14 mezza, 14–21 maratona). Riquadro **«🗓 Piano dalla gara»**: fasi con le date, sedute proposte dal tempo disponibile e dal livello (pulsante «Usa N sedute e rigenera»), lungo fino a un terzo del tempo settimanale, avvisi sotto le 8, 12 e 16 settimane. Tipologie di seduta (fondo lento, lungo, lungo progressivo, medio, soglia, ripetute, fartlek, salite, tecnica, allunghi, cross-training) con scopo, ritmo relativo e segnali di stop; esercizi di supporto (forza di gambe e polpacci, pliometria graduale, core, mobilità).
- **HYROX**: le 8 stazioni con tecnica, errori, pacing e **alternative** se manca l’attrezzo; livelli principiante, intermedio, avanzato; riquadro del piano con fasi e sedute; **simulazioni gestite**: nella progressione settimana per settimana al massimo una simulazione completa per blocco (mai ai principianti, mai negli ultimi 14 giorni, mai nella settimana 1), mezze simulazioni a settimane alterne nella fase specifica; segnali di sovraccarico nella logica di lavoro e nella dispensa.
- **Triathlon**: riquadro del piano con la tabella della dispensa per distanza e livello, ore pianificate rispetto a quelle disponibili, **disciplina più debole** con una seduta in più (con 5–6 sedute: «Nuoto: soglia e acque libere», «Bici: seconda uscita» o «Corsa: lungo e variazioni»), avvisi di sicurezza per acque libere e bici; sedute di nuoto, bici, corsa, brick e transizioni T1/T2; prevenzione di spalle, anche e glutei, polpacci e tendini.
- **Anamnesi**: riquadro «⏱ Tempo disponibile» con ore a settimana e disciplina più debole (triathlon), modificabili anche dal generatore.
- **Libreria esercizi**: 15 esercizi nuovi (367 in tutto): sospensione con judogi, estensori delle dita, body row con judogi, isometrie del collo manuali, bridge (upa), rialzata tecnica, granby roll (regressione), ritenzione della guardia, CARs della spalla, accosciata profonda, dorsiflessioni per il tibiale, saltelli monopodalici, balzi alternati, step-down eccentrico, monster walk.
- Dati: nel cliente `ore`, `tdeb`. Accesso, dati salvati e regole di Firestore invariati. Fonti citate e rielaborate senza copiare testi protetti; dosi indicative, da validare dal Personal Trainer.

## Fase 70: dispensa «Corsa» aggiornata con la guida delle 8 fonti (mezza maratona e maratona) (nuovo)
Da Guida_Unificata_8_Fonti_Corsa_Maratona.pdf: Canova, Science In Sport, ASICS / Aguilar Morán, Massini, Runlovers, RunRitual, Piona, Running Zen.
- **Dispense → «Corsa»**: 4 sezioni nuove. «Le 8 fonti della guida unificata» (tabella con autore, destinatari e uso nell’app); «Andature: VR di Massini e % del ritmo maratona di Canova» (offset dalla VR, % di RM, scala RPE di SiS, talk test); «Programmi di riferimento e livelli nell’app» (principiante, intermedio, avanzato per mezza e maratona; da 0 a 21 km di Piona; modello 3:1); «Prevenzione, gara e alimentazione» (core stability, Achille e fascia plantare, cross-training, negative split, carboidrati di SiS da concordare con il nutrizionista).
- **Generatore → riquadro «⏱ Ritmi di allenamento»** (split di corsa): gara di riferimento (5 km, 10 km, 14 km, mezza, maratona) e tempo. L’app calcola con la formula di Riegel la VR (Massini), il ritmo 10 km, il ritmo mezza e il ritmo maratona RM (Canova) e mostra la tabella delle andature: corsa lenta VR + 40/50", media VR + 15/20", ritmo gara mezza VR + 4/10", ripetute 3000, 2000, 1000 m, 105–110%, 100%, 92–95% e 85–92% di RM. Il **passo al km** va nel carico target di ogni seduta di corsa (lungo lento, lungo progressivo, medio, tempo run, ripetute, fartlek): lo vedono l’atleta nel link, la stampa e il PDF. Si ricorda per l’atleta.
- **Sedute per livello** (mezza e maratona):
  - principiante: Runlovers (lungo da 8 km a 18 km, FC 60–70%, talk test) e RunRitual (tempo run 20–30′ nella fase specifica, 30–40′ nella rifinitura); maratona con lunghi da 14–18 km e poi progressivi da 20–25 km (ASICS);
  - intermedio: mezza come la dispensa; maratona ASICS (6 × 1000 m nella fase generale, 4 × 2000 m a ritmo mezza nella specifica, 2 × 5000 m a RM nella rifinitura);
  - avanzato: mezza Massini (6 × 1000 m a VR − 5/6", 3 × 3000 m a VR − 1/2", 4 × 2000 m a VR − 2/3"); maratona Canova (3 × 3000 m al 105–110% RM, 4 × 5000 m a RM, lunghissimo di 28–32 km all’85–92% RM, lungo speciale di 32–36 km al 92–95% RM);
  - intermedi e avanzati: **salite brevi** (6–8 × 60–80 m) nella corsa media delle fasi generale e specifica; **core stability** (plank e side plank, ASICS 2 × 20′) nella corsa media quando non c’è la seduta di riposo attivo.
- **Libreria**: 4 esercizi nuovi (352 in tutto): Ripetute lunghe (2000–5000 m), Salite brevi (collinari), Lungo speciale a ritmo maratona, Corsa e cammino alternati (Piona, per chi parte da zero).
- **Progressione settimana per settimana (fase 69)**: per la corsa lo scarico è −35% (modello 3:1 di RunRitual), per Hyrox e triathlon resta −40%.
- **Logica di lavoro**: fonti, livello e fonte usata, ritmi calcolati, scala RPE, modello 3:1, negative split nella settimana della gara, carboidrati (da concordare con il nutrizionista, art. 348 c.p.), prevenzione.
- **Glossario**: VR, RM, lungo speciale, lunghissimo, negative split, talk test, modello 3:1, formula di Riegel.
- Dati: nel cliente `crp` (`d` distanza di riferimento, `t` tempo). Regole di Firestore invariate. Ritmi e dosaggi indicativi, da validare dal Personal Trainer.

## Fase 69: corsa, Hyrox e triathlon, progressione settimana per settimana fino al cambio scheda (nuovo)
Con gli split delle dispense **Hyrox**, **Corsa 5 km / 10 km / mezza maratona / maratona** e **Triathlon sprint / olimpico / medio / Ironman** la scheda diventa un programma settimana per settimana dalla data di inizio al **cambio scheda** (di solito 3 settimane di carico + 1 di scarico; alla fine della fase o alla gara se arriva prima).
- **Generatore**: riquadro **«📅 Programma settimana per settimana · con gli incrementi, fino al cambio scheda»** sotto le sedute. La settimana 1 è quella delle sedute qui sopra: modificandola (esercizi, serie, distanze, tempi) le altre settimane si ricalcolano da sole. Cambiando inizio, scarico o cambio scheda il programma si rifà.
- **Incrementi** rispetto alla settimana 1:
  - uscite continue di corsa, bici, nuoto ed ergometri: **+10% di distanza o tempo a settimana** (regola del 10%; km arrotondati a 0,5, minuti a 5, metri a 50);
  - ripetute e stazioni (più serie): **una serie in più a settimana**, al massimo +2;
  - forza: **+2,5% dei carichi a settimana** (kg dal 1RM arrotondati a 2,5 kg, oppure la percentuale di 1RM); isolamenti, core, mobilità ed esercizi a corpo libero invariati;
  - **scarico**: volume −40% (meno serie e distanze), intensità mantenuta;
  - **tapering** (ultima fase verso la gara): volume all’80%, 65% e 50% nelle ultime 3 settimane;
  - PAR-Q con un «Sì» o Over 55: +5% e +1 serie al massimo, carichi fermi.
- Ogni settimana ha l’etichetta («settimana base», «+10% volume · +2,5% carichi», «+20% volume · +5% carichi», «scarico», «tapering») e l’elenco degli incrementi («SkiErg 5 → 6 × 500 m», «Lungo lento 16-18 km → 17,5-20 km», «Squat ≈ 92,5 → 95 kg»); nell’ultima settimana il promemoria del cambio scheda.
- **Scheda salvata, stampa, PDF, Excel e CSV**: tutte le settimane con le sedute; tempistiche con inizio, settimana di scarico, cambio scheda e gara.
- **Link dell’atleta**: menu delle settimane con l’incremento («Settimana 2 · Build · +10% volume», «Settimana 4 · Build · scarico») e, per ogni settimana, sedute, kg e distanze già aggiornati e il riquadro con fase, incrementi e note. I carichi segnati restano per settimana.
- **Editor**: menu «Settimana» per modificare ogni settimana e **«↻ Ricalcola le settimane dalla settimana 1»** dopo aver modificato la settimana 1.
- La logica di lavoro descrive la progressione. Con lo split «🎯 Più obiettivi» (fase 68) le sedute restano quelle della settimana 1.
- Dati: nella scheda `pw` con `ty: 'prog'` (settimane, `cam`, `del`, `gara`, `soft`); `deload` vuoto perché lo scarico è già nella settimana (sul telefono le serie non si riducono due volte). Regole di Firestore invariate. Incrementi indicativi, da validare dal Personal Trainer.

## Fase 68: più obiettivi con la loro scadenza, priorità al primo in ordine cronologico (nuovo)
Per l’atleta con un doppio (o triplo) obiettivo, es. Hyrox a marzo e dimagrimento entro giugno.
- **Anamnesi → Obiettivi principali**: sotto i pulsanti degli obiettivi il riquadro **«🎯 Obiettivi con la loro scadenza»**: per ogni obiettivo il tipo (Ipertrofia, Forza, Dimagrimento, Ricondizionamento, Preparazione atletica, Mobilità), la gara, competizione o sport e la **data della gara o scadenza**; «+ Aggiungi un altro obiettivo con la sua scadenza». Ogni riga mostra la sua posizione (**«1° · priorità»**, «2°», «Data passata») e sotto c’è l’ordine di priorità con le settimane che mancano. Avviso se due scadenze sono a meno di 4 settimane (picco sul primo, il secondo si mantiene). Gli obiettivi senza data vanno dopo quelli con la data. Sostituisce i vecchi campi «Gare, competizioni o sport» e «Data della gara obiettivo» (gli atleti già salvati li ritrovano come prima riga).
- **Priorità**: il 1° obiettivo è quello con la data più vicina non ancora passata. La gara e la data del 1° restano quelle usate da tutta l’app (dispense, fasi, scheda test, semafori, programma di combattimento); quando la data è passata la priorità passa da sola al successivo (aggiornato all’apertura dell’app).
- **Generatore → split «🎯 Più obiettivi · priorità al primo in ordine cronologico»** (proposto per primo con 2 o più obiettivi attivi): le sedute della settimana sono divise tra gli obiettivi, con più sedute al 1°: 2 sedute 1 + 1 · 3 sedute 2 + 1 · 4 sedute 3 + 1 · 5 sedute 3 + 2 · 6 sedute 4 + 2 (con 3 obiettivi: 4 sedute 2 + 1 + 1, 5 sedute 3 + 1 + 1, 6 sedute 3 + 2 + 1; con 1 seduta solo il 1°).
  - Ogni obiettivo ha le sue sedute: programma della dispensa con la sua fase calcolata dalla sua data (Hyrox, judo, sport da combattimento, corsa, triathlon, Over 55) oppure le sedute dell’obiettivo (Full Body, Upper/Lower… dalla preferenza del cliente) con le prescrizioni di quell’obiettivo. Gli esercizi già usati per il 1° obiettivo sono meno probabili in quelle degli altri.
  - Le sedute del 2° si distribuiscono tra quelle del 1° (es. 1° → 2° → 1° → 1°); il nome di ogni seduta comincia con l’obiettivo («Hyrox Milano · Forza gambe + stazioni», «Dimagrimento · Full Body»).
  - **Tempistiche**: scarico e cambio scheda del 1° obiettivo (mesociclo e fasi della sua dispensa), con il cambio scheda al più tardi alla sua data; dopo, la scheda nuova dà la priorità al successivo.
  - **Logica di lavoro**: ordine di priorità, sedute per obiettivo, ordine nella settimana, cosa succede dopo la scadenza del 1°, interferenza tra resistenza e forza, sedute del 2° leggere a meno di 2 settimane dalla gara del 1°; poi la logica di ogni obiettivo.
- **Dettaglio atleta**: «Gara / sport obiettivo» elenca gli obiettivi in ordine («1° … (priorità) · 2° …»). Il riepilogo del generatore li mostra con le date.
- Il menu degli split resta: si può sempre scegliere il programma di un solo obiettivo.
- Dati: nel cliente `obl` (righe `o`, `g`, `d`) e `obch` (obiettivi scelti con i pulsanti); `ob`, `gara` e `garad` sono calcolati dal 1° obiettivo. Regole di Firestore invariate. Ripartizioni indicative, da validare dal Personal Trainer.

## Fase 67: Garmin dell’atleta ogni sera alle 21:00, su richiesta (nuovo)
Per l’atleta che lo chiede, i dati del suo Garmin arrivano all’app ogni sera alle 21:00.
- **PT**: dettaglio atleta → «🗓 Diario attività» → riquadro **«⌚ Garmin dell’atleta ogni sera alle 21:00»**: spunta «L’atleta chiede di caricare i dati del suo Garmin», telefono (iPhone automatico · Android promemoria), «Salva». I link delle sue schede si aggiornano subito (serve l’accesso al cloud). Nel dettaglio atleta la riga «Garmin automatico» con l’ultimo invio e i dati arrivati.
- **Atleta** (link della scheda): compare il riquadro **«⌚ Il tuo Garmin · ogni sera alle 21:00»** (solo per chi ha la spunta; per gli altri la pagina resta come nella fase 49), con lo stato «✓ Ultimo invio automatico: ieri alle 21:00 · 2 allenamenti · passi, sonno, FC a riposo, HRV, peso» o l’avviso se non arriva da 2 giorni, e «↻ Controlla l’ultimo invio».
- **iPhone, automatico**: Garmin Connect scrive in Salute (App collegate → Salute, tutte le categorie); un Comando rapido con automazione «Ora del giorno» alle **21:00, ogni giorno, senza conferma** manda a `link/<codice>/r/axs`: allenamenti degli ultimi 30 giorni e dati giornalieri degli ultimi 7 (passi, FC a riposo, HRV, peso, sonno). La guida passo passo e l’indirizzo da copiare sono nel riquadro. Formato: le righe degli allenamenti come prima, più `@Invio;data`, `@Passi;data;valore`, `@FC riposo;data;valore`, `@HRV;data;valore`, `@Peso;data;valore`, `@Sonno;inizio;fine;stato` (il sonno somma le fasi dormite, esclude «sveglio»; «a letto» solo se mancano le fasi).
- **Android**: una pagina web non può leggere da sola i dati dell’orologio e non c’è un’app nativa: «📅 Aggiungi il promemoria delle 21:00 al calendario» (file .ics che si ripete ogni giorno, con il link della scheda), poi «📥 Carica i file dell’orologio» con il CSV di Garmin Connect.
- **Dove vanno i dati**: allenamenti nel diario attività (anche senza che l’atleta apra il link: il PT li legge dal cloud), passi, sonno, FC a riposo e HRV nella prontezza, peso in «⚖️ Peso e misure» («(Garmin)»). I dati segnati a mano dall’atleta o dal PT hanno la precedenza. Semaforo giallo «Garmin: dati non arrivati da N giorni» (solo iPhone).
- Il collegamento diretto all’account Garmin resta impossibile senza un server e l’autorizzazione di Garmin (Garmin Health API). Dati: nel cliente `gmo` (on, os, dt), nel link `GM`. Regole di Firestore invariate (il blocco `r/{doc}` accetta già `axs`).

## Fase 66: progressione dei carichi da una seduta all’altra nel ciclo di sedute (nuovo)
Nel link dell’atleta di un ciclo di sedute (fase 65), man mano che l’atleta segna kg, ripetizioni e (se vuole) il RIR, l’app calcola i kg e le ripetizioni delle sedute successive.
- **Seduta di oggi**: riquadro «🎯 Oggi prova N kg × 10–12» (o «resta a N kg, prova 11 ripetizioni»), calcolato dall’ultima seduta precedente del ciclo con lo stesso esercizio, con «Scrivi N kg nelle serie». In trasparenza nelle serie ci sono **i kg e le ripetizioni consigliati** (non più quelli della volta scorsa): con ✓ su una serie vuota restano quelli consigliati. Aprendo una seduta futura la proposta dice «Il 15/12 prova…».
- **A fine esercizio** (tutte le serie spuntate): «➡ Prossima volta · Seduta N · mar 15/12: prova …», subito, con i carichi appena segnati. All’ultima volta dell’esercizio nel ciclo: «🏁 Ultima volta di questo esercizio nel ciclo».
- **Stessa fase** (stesso range di ripetizioni): doppio progressivo. Tutte le serie al massimo del range → +2,5% (almeno il passo dell’attrezzo); dentro il range → stessi kg, +1 ripetizione; sotto il minimo → stessi kg, −5% se succede due volte di fila. Con il RIR segnato vale la fase 59: carico leggero (RIR almeno 2 sopra il previsto) → +2,5–5%; cedimento su un multiarticolare → si riparte più leggeri; RIR di 2 sotto il previsto → stessi kg.
- **Fase nuova** (es. da adattamento 10–12 a ponte verso l’obiettivo 8–10): kg ricalcolati dal 1RM stimato (Epley con ripetizioni + RIR; senza RIR quello previsto) per il massimo del range nuovo con il RIR della fase; al massimo +10% (Over 55 +5%), arrotondati per difetto.
- **Limiti**: PAR-Q con un «Sì» (indicazione «parere del medico»): niente aumenti. Over 55: passo massimo 2,5 kg. Esclusi esercizi a tempo, mobilità, core, trasporti, pliometria, cardio e quelli con un fastidio segnalato. Corpo libero: indicazioni sulle ripetizioni.
- **PT** (scheda salvata del ciclo → «📈 Carichi segnati dall’atleta»): tabella «🎯 Progressione del ciclo» con, per ogni esercizio, l’ultima seduta segnata e la proposta per la prossima seduta.
- Dati e regole di Firestore invariati (i carichi restano in `link/<codice>/r/log`, settimana 1). Soglie indicative, da validare dal Personal Trainer.

## Fase 65: ciclo di sedute a date, con progressione, prima della scheda completa (nuovo)
Pulsante **«🗓 Ciclo di sedute»** nella pagina «Schede allenamento» dell’atleta e nell’editor, e **«🗓 Prima un ciclo di sedute a date»** nel generatore accanto a «⚡ Genera proposta automatica».
- **Impostazione**: numero di sedute (1–24), prima seduta, giorni della settimana (Lun–Dom), approccio (avvio del percorso · rientro dopo una lunga pausa con «fermo da» · già allenato, avvicinamento all’obiettivo), tipo delle sedute (Full Body; Upper e Lower alternate; Push, Pull e Legs; Push + gambe e Pull + gambe; oppure seduta per seduta), durata, richieste del cliente, muscoli da curare, note.
- **Date precise**: l’app propone le date nei giorni scelti; ogni data e ogni tipo di seduta si cambiano a mano. Avviso con due sedute nello stesso giorno o stessi muscoli in giorni consecutivi (48–72 ore).
- **Sedute diverse a rotazione** (aggiornato): almeno 3 sedute di fila sono sempre diverse, poi la rotazione si ripete. Full Body → A, B, C; Upper e Lower → Upper A, Lower A, Upper B, Lower B; Push, Pull e Legs sono già 3. Le varianti cambiano gli esercizi sugli stessi schemi motori (es. squat → goblet squat → leg press); ogni variante, quando torna, ha gli stessi esercizi per confrontare i carichi. Vale anche scegliendo il tipo seduta per seduta.
- **Progressione da una seduta all’altra** in 4 fasi distribuite sul numero di sedute: 1 adattamento (2 serie, 10–15 ripetizioni, RPE 5–6) · 2 progressione (2–3 serie, RPE 6–7) · 3 consolidamento (3 serie, RPE 7) · 4 ponte verso l’obiettivo (dall’anamnesi: forza 6–8 rip., ipertrofia 8–12, dimagrimento 10–15 con recuperi brevi; RPE 7–8). Rientro: fasi del rientro della fase 39. Già allenato: parte dalla fase 2. PAR-Q con un «Sì»: RPE 6–7; Over 55: mai oltre RPE 7. Gli esercizi restano gli stessi per tutto il ciclo (i carichi si confrontano); una seduta ripetuta nella stessa fase ha l’indicazione «+1 ripetizione o +2,5%».
- **Editor**: ogni seduta è una scheda con la sua data (campo «Data» accanto al nome, il titolo si aggiorna). La logica di lavoro ha calendario, fasi e regole.
- **Scheda salvata**: riquadro del ciclo con date e fasi e il pulsante **«⚡ Prepara la scheda completa dal …»**: apre il generatore con la data di inizio scelta (predefinita 2 giorni dopo l’ultima seduta) e l’obiettivo dell’atleta; la logica della scheda nuova ricorda il ciclo.
- **Link dell’atleta**: un solo link per tutto il ciclo, «🗓 Ciclo di N sedute dal … al …», si apre sulla prossima seduta da fare; in trasparenza i kg e le ripetizioni consigliati, calcolati dall’ultima seduta precedente con lo stesso esercizio (fase 66).
- Il ciclo non conta come scheda attiva: niente cambio scheda, scadenze o semafori (come le sedute singole, nello stesso gruppo dell’elenco).
- Dati: nella scheda `sing: 1`, `cyd` (date delle sedute), `ss.cy` (`ap`, `n`, `nx`), nelle sedute `dt` e `ph`. Regole di Firestore invariate. Fasi e dosaggi indicativi, da validare dal Personal Trainer.

## Fase 64: timer che non ferma la musica (nuovo)
Nel link dell’atleta, in fondo alla pagina, la scelta «⏱ Timer del recupero e degli esercizi a tempo» (si ricorda sul telefono):
- **🎵 Con la musica** (predefinita): Spotify o le altre app continuano a suonare. Durante il timer lo schermo resta acceso (Wake Lock, fino a 1 minuto dopo la fine) con il conto alla rovescia; negli ultimi 3 secondi 3 bip sopra la musica (iPhone: sessione audio «ambient», quindi niente bip con il tasto silenzioso; Android: anche una vibrazione). A telefono bloccato il timer non si vede.
- **🔒 Sulla schermata di blocco**: come la fase 61 (timer nel riquadro «In riproduzione» e bip anche a schermo spento), ma la musica va in pausa.
- Limite di iPhone e Android: sulla schermata di blocco c’è una sola app audio alla volta, quindi timer sulla schermata di blocco e musica insieme non sono possibili per una pagina web (servirebbe un’app nativa, per esempio con le Live Activity di iPhone).
- Dati: `sp_ltm` sul telefono (`mix` o `lock`). Regole di Firestore invariate.

## Fase 63: dispensa «Triathlon» (nuovo)
Dal libro «Triathlon. Regole, materiale, tecniche e allenamento» (Martina Dogana, Hoepli 2014, tabelle di Sergio Contin). **Dispense → «Triathlon»**: distanze e regole, la settimana del triathleta, nuoto (tecnica, codici A1–D, test di 2000/3000 m per il passo di soglia, acque libere), ciclismo (cadenza, SFR, scia e no-draft, test di Conconi), corsa (ritmi, andature, ripetute, test di Cooper e Léger), combinati e transizioni, periodizzazione, forza e stretching, alimentazione in gara.
- **Generatore**: con «triathlon», «Ironman» o «70.3» nel campo gara dell’anamnesi ci sono 4 split: **Triathlon sprint**, **olimpico**, **medio / 70.3** e **Ironman (dispensa)** (proposto prima quello della distanza scritta, olimpico se manca).
- **4 fasi dalla data della gara**: base (tecnica e aerobico), preparazione fondamentale, preparazione specifica, scarico pre-gara (1 settimana per sprint e olimpico, 2 per medio e Ironman). Mesociclo 3 + 1 fino allo scarico.
- **Sedute**: 4 in partenza (nuoto: tecnica e ripetute · bici: fondo, forza e ritmo · corsa + forza in palestra · combinato bici + corsa), 5 con il nuoto di soglia e acque libere, 6 con la corsa lunga. Dosi diverse per **livello** (i 3 livelli di partenza delle tabelle del libro) e per gruppo di distanza (scia ammessa o no-draft).
- **Forza**: 3–4 × 15–20 al 60–70% del massimale, recupero 1′, prima i posturali; circuito Y-T-W-L per la spalla (scelta dell’app).
- **Logica di lavoro**: distanza, fase, livello, intensità a nuoto e di corsa, zone di FC dell’atleta (220 − età, Karvonen con la FC a riposo), test, combinati, alimentazione.
- **Libreria**: 19 esercizi nuovi (348 in tutto): nuoto (tecnica, aerobico, soglia B1, veloci C–D, acque libere, pull-buoy), bici (fondo agile, SFR, variazioni, scatti di gruppo, lungo no-draft), corsa (fondo medio, ripetute brevi, salite, andature), combinato, mini-triathlon, enduro, transizioni. Filtro Sport «Triathlon».
- **Editor → + Aggiungi blocco**: Mini-triathlon, Combinato bici + corsa, Tecnica di nuoto, Forza del triathleta. **Glossario**: drafting, 70.3, zona cambio, brick, SFR, RPM, codici A–D, test di Olbrecht, Conconi e Léger, pull-buoy, andature.
- Duathlon e aquathlon non hanno un programma automatico. Dati e regole di Firestore invariati. Valori indicativi, da validare dal Personal Trainer.

## Fase 62: icona nella schermata Home dell’atleta senza credenziali (correzione)
Su iPhone alcune icone aggiunte da Safari («Condividi → Aggiungi alla schermata Home») aprivano la pagina di accesso del PT invece della scheda: Safari usava il manifest generico (`manifest.webmanifest`, che punta alla pagina iniziale) e l’app sulla schermata Home di iPhone non vede la memoria di Safari, quindi il codice della scheda andava perso.
- **Link dell’atleta su iPhone e iPad** (`#a=` e `#s=`): la pagina non dichiara il manifest, così Safari salva l’indirizzo completo con il codice e l’icona riapre sempre la scheda, il piano o la scheda test.
- **Android**: il manifest con l’indirizzo del link è pronto dal primo istante (prima si creava solo a scheda caricata).
- **Pagina di accesso**: pulsante «🏋️ Sei un atleta? Apri la tua scheda senza password». L’atleta incolla il link ricevuto dal PT, la scheda si apre e l’app lo ricorda: le volte dopo l’icona si apre direttamente sulla scheda.
- Chi ha già un’icona che apre la pagina di accesso: o la elimina e la riaggiunge da Safari dal link, o tocca il pulsante e incolla il link una volta.
Dati e regole di Firestore invariati.

## Fase 61: timer sulla schermata di blocco, esercizi a tempo (nuovo)
Nel link dell’atleta.
- **Recupero dopo il ✓**: il timer resta visibile anche con il telefono bloccato (iPhone: riquadro «In riproduzione» della schermata di blocco; Android: notifica multimediale), con nome dell’esercizio, serie successiva e barra del tempo che scorre. **3 bip negli ultimi 3 secondi** e un tono più lungo alla fine, anche a schermo spento. Dalla schermata di blocco: pausa = stop, avanti = +15 s.
- **Esercizi a tempo** (ripetizioni in secondi o minuti, es. «30 s», «30–45 s», «1 min», oppure plank, hollow hold, tenute isometriche, wall sit, dead hang): riquadro «⏱ Esercizio a tempo» con **Conto alla rovescia** (durata dalla scheda, regolabile a passi di 5 s, ricordata sul telefono) o **Cronometro** (bip leggero ogni 30 s). Dopo «▶ Avvia» ci sono 5 s per mettersi in posizione, con 3 bip e il «via»; il conto alla rovescia ha i 3 bip finali. A fine tempo (o con «Stop e segna» nel cronometro) i secondi vanno nella prima serie non fatta: l’atleta tocca ✓ e parte il recupero.
- **Spunta «🔒 Timer anche con lo schermo bloccato»** in fondo alla pagina: il timer usa un audio creato sul telefono, quindi mette in pausa la musica (dalla fase 64 è una delle due modalità, non più quella predefinita).
- Tecnica: file WAV generato al momento (silenzio + bip) e Media Session API; il browser sospende JavaScript a schermo bloccato, l’audio no. Serve il volume alto; su iPhone con l’app installata dalla schermata Home o in Safari. Dati: `AVS.tm` (scelta del timer per esercizio) sul telefono. Regole di Firestore invariate.

## Fase 60: dispensa «Allenamento al femminile» (nuovo)
Da guida-allenamento-femminile.pdf. **Dispense → «Allenamento al femminile»**: fisiologia, ciclo, glutei, perimenopausa, nutrizione, 13 fonti, esercizi in libreria (filtro Sport «Femminile»).

**Generatore → Impostazione: spunta «♀ Segui la dispensa «Allenamento al femminile»»** (non compare se nell’anamnesi il sesso è Uomo). Spenta: non cambia nulla. Si ricorda per l’atleta.
- **Esercizi**: in ogni seduta con le gambe un esercizio per vettore (hip thrust o simile · stacco rumeno, squat, Bulgarian · abduzioni), se compatibile con il profilo; attivazione con miniband. Complementari con recuperi di 45–90 s.
- **Focus glutei** (attivo con la spunta), **P.H.A.** (parte bassa e alta alternate), **Ritenzione / cellulite** (P.H.A. e 12′ di camminata inclinata a fine seduta).
- **Ciclo naturale**: dal primo giorno dell’ultimo ciclo e dalla durata l’app stima le fasi. Scheda di 4 settimane con lo scarico vicino a fine luteale (il macrociclo e le dispense degli sport restano prioritari). Settimana luteale: −35% di serie. Luteale e mestruale: RIR 2–3 e carichi fermi. Tabella nella scheda salvata, riquadro nel link dell’atleta.
- **Perimenopausa o menopausa**: fondamentali ad almeno il 70% 1RM, esclusi principianti, PAR-Q con un «Sì», ipertensione, scarico e adattamento.
- **Dispense degli sport e Over 55–70**: il loro programma resta prioritario; con la gara le serie non si riducono per il ciclo.
- **Editor → Impostazioni della scheda**: si aggiornano spunta e data del ciclo; gli esercizi si rifanno dal generatore.
- Il RIR 0–1 della fase tardo-follicolare resta agli isolamenti; sui fondamentali vale il margine della scheda (fase 59).

Dati: `fem` (on, cy, d, l, gl, pha, ed) nel cliente e nella scheda; la data del ciclo non va nel link, in stampa né nel PDF. Regole di Firestore invariate. Valori indicativi, da validare dal Personal Trainer.

## Fase 59: carico auto-adattivo dal RIR (nuovo)
Nel link dell’atleta, dopo il ✓ di ogni serie: «Quante ripetizioni potevi fare ancora?» (0–5+), facoltativo. L’app confronta il RIR reale con quello della scheda (dal carico target, altrimenti 10 − RPE).
- **Carico leggero** (almeno 2 ripetizioni sopra il RIR previsto): serie successiva +2,5%, +5% da 3 in su. Se il passo minimo dell’attrezzo supera il 5% consiglia più ripetizioni; con le ripetizioni già al massimo usa il passo minimo, fino al 10%.
- **Cedimento prematuro** (RIR 0 con margine previsto) su fondamentali e multiarticolari: serie successiva circa −5%, −10% con margine previsto di 3 o più o sotto il minimo di ripetizioni. I kg più alti già scritti nelle serie da fare si abbassano da soli. Negli isolamenti il carico resta.
- I kg proposti compaiono in trasparenza nelle serie da fare; ✓ li conferma.
- **Settimana seguente**: il «prossimo carico» tiene conto del RIR (leggero → sale; cedimento → resta o scende, anche se il range è chiuso). Senza RIR vale il doppio progressivo di prima.
- **Niente aumenti dal RIR** in scarico, nella settimana della gara, in attesa del parere medico; Over 55 sempre il gradino più basso (+2,5%, arrotondato al passo dell’attrezzo). Nessun consiglio sugli esercizi con un fastidio segnalato.
- **PT**: nei «Carichi segnati dall’atleta» la tabella «🎚 RIR previsto e reale» con esito e prossimo microciclo; il RIR esce anche in Excel e CSV.

Dati: campo `ri` nelle serie di `r/log`. Regole di Firestore invariate. Soglie indicative, da validare dal Personal Trainer.

## Fase 58: programmazione dinamica, macrociclo → mesociclo → microciclo (nuovo)
**🧭 Programmazione** (dettaglio atleta), tre livelli in una finestra:
1. **Macrociclo** di 6, 9 o 12 mesi: periodi preparatorio, agonistico e transitorio, divisi in mesocicli con un focus (adattamento anatomico, ipertrofia, forza massima, peaking, scarico). La proposta parte dalla data della gara; senza gara ipertrofia e forza si alternano; per i principianti niente forza massima. Periodo, focus e settimane si modificano; «⚡ Genera» apre il generatore su quel mesociclo.
2. **Mesociclo in corso**: scheda attiva, focus, settimana, scarichi, rivalutazione, 1RM stimato settimana per settimana.
3. **Microciclo**: la settimana (carico o scarico), le sedute, le serie per muscolo e l’avviso per i muscoli allenati meno di 2 volte.

Con un piano salvato il generatore usa il mesociclo in corso (precede la fase stagionale; le dispense degli sport e Over 55–70 restano prioritarie).
- **Volume per livello** nel generatore e nel rinnovo (sostituisce 10–20 per tutti): principiante 10–12 serie a settimana, intermedio 12–16, avanzato 16–20; muscoli prioritari fino a 4 in più. Colonna «Obiettivo» nella tabella del volume. Le serie non aumentano con PAR-Q «Sì», carico extra alto, adattamento, peaking, scarico o una sola seduta.
- **1RM dinamico**: il generatore usa il 1RM del diario (Epley, ultimi 60 giorni, scarichi esclusi) se supera il test o se il test ha più di 8 settimane.
- **RIR**: in ipertrofia isolamenti a RIR 0–1, fondamentali e multiarticolari a RIR 1–2.
- **📉 Stallo**: 1RM piatto per 3 settimane → avviso nella scheda salvata e semaforo giallo; un pulsante propone le varianti dello stesso schema motorio nell’editor.
- **🩹 Routine correttiva**: con un fastidio, le sostituzioni e il rinnovo aggiungono al riscaldamento 1–2 esercizi per la zona.
- **Rivalutazione**: ogni 12 settimane anche con 1–2 sedute a settimana (Over 55 al massimo 8).
- **Correzione**: con una fase del macrociclo attiva il generatore non preferisce più le macchine ai pesi liberi (resta per Over 55 e fragili).

Dati: nel cliente `prg` (da, m, bl); nella scheda `foc`. Regole di Firestore invariate. Valori indicativi, da validare dal Personal Trainer.

## Fase 57: niente numeri accanto alle voci (nuovo)
I numeri restano solo nello **«Stato atleti»** della colonna a sinistra. Sono tolti da: menu (Atleti, Cruscotto atleti, Cestino), Pagina iniziale (Atleti, Sport da combattimento, «N atleti in archivio», Cestino) e pagina Atleti (filtri di stato, «N clienti», titoli dei riquadri Scadenze e Fastidi, Backup → Cestino). Dati e regole di Firestore invariati.

## Fase 56: dispensa unica «Sport da combattimento», Cestino nel menu, date viola, scheda test tra le sedute singole, cardio integrativo a giornate (nuovo)
**📚 Dispensa unica «Sport da combattimento».** Nella pagina Dispense le schede «Judo agonistico», «Judo 12 settimane», «Judo 20/10» e «Sport da combattimento» sono riunite in un’unica dispensa **«Sport da combattimento»** in 4 parti (1 · Repertorio esercizi, valutazione e periodizzazione agonistica · 2 · Judo agonistico · 3 · Judo: stagione e 12 settimane · 4 · Metodo 20/10 con i 40 circuiti e il timer), con l’indice delle parti in alto e l’elenco unico degli esercizi in libreria. I collegamenti alle vecchie schede aprono la parte giusta.
- **Generatore**: per ogni sport da combattimento (judo, BJJ, lotta, sambo, MMA, pugilato, kickboxing, muay thai, karate, taekwondo) le sedute vengono dalla parte dello split scelto, ma esercizi, dosaggi e circuiti 20/10 si scelgono da tutte le parti insieme: un atleta di BJJ o di pugilato ha a disposizione anche gli esercizi delle parti judo, un judoka quelli del repertorio combattimento. Restano fuori gli esercizi sul tatami e, per gli sport di colpo, quelli con il judogi o le tecniche di presa del judo. La logica di lavoro lo scrive.

**🗑 Cestino nel menu a sinistra**, sotto «Dispense» (solo per il PT). Apre la stessa finestra di prima (ripristina, elimina definitivamente, svuota).

**Date nei riquadri viola** (elenco «Schede allenamento» dell’atleta):
- **Scheda con data di inizio**: a destra il riquadro viola con la data di inizio (es. «Inizio 11 dic 26»). Diventa **«● In corso»** solo quando l’atleta segna i primi carichi dal link (l’app lo controlla dal cloud aprendo l’elenco, la scheda o il cruscotto e ricorda la data di avvio). Un clic sul riquadro: «▶ Segna come iniziata» (per chi si allena in presenza, senza link) e «✓ Termina la scheda…». Se la data del cambio scheda passa senza che sia iniziata resta «Scaduta». Nello storico lo stato è «Inizio …».
- **Scheda test** dell’atleta di sport da combattimento: compare tra le **📅 Sedute singole** come «🧪 Scheda test · batteria funzionale», con il riquadro viola della data prevista (o della data in cui l’atleta ha svolto i test) e lo stato (da inviare, in attesa dei risultati, test svolti). Un clic apre la Scheda test.
- Anche le sedute singole hanno il riquadro viola con la data.

**🫀 Cardio integrativo a giornate** (sostituisce «giorni disponibili» e «mezzo» della fase 55). Con la spunta «L’atleta chiede di integrare la scheda con il cardio» si sceglie **quante volte a settimana** (1–6) e, per ogni giornata, **giorno**, **durata** e **tipologia di cardio** (automatica, corsa, bici / cyclette, air bike, vogatore, ellittica, nuoto, corda). Le giornate nuove sono proposte lontano dagli allenamenti di combattimento; scegliendo un giorno già usato le due giornate si scambiano.
- L’app sviluppa la **scheda di cardio da integrare alla preparazione atletica per tutte le settimane fino alla competizione**: il tipo di lavoro viene dalla fase di ogni settimana (generale: zona 2 e intervalli 1′/1′, principianti fartlek; speciale: intermittente 30/15 a serie da 4′ più zona 2, principianti 30″/30″; peaking: ritmo gara a tempo di round e rigenerante) e il **protocollo si adatta alla durata scelta** (numero di ripetizioni, serie o round). Il lavoro intenso va sulla giornata più adatta (mai nel giorno né la vigilia di randori, sparring o gara; se non c’è, zona 2 con l’avviso). Settimane di scarico −40% della durata; negli **ultimi 7 giorni prima della gara** una sola attivazione leggera di 20′, non negli ultimi 3 giorni. PAR-Q con un «Sì» o Over 55: niente sprint; fastidi a caviglia, ginocchio o anca: niente corsa né corda.
- **Editor**, menu «Settimana»: lo stesso piano settimanale (volte, giorni, durata, tipologia) ricalcola tutte le settimane; sotto restano le uscite della settimana modificabili una per una.
- Scheda salvata, stampa, PDF, Excel, CSV e link dell’atleta come nella fase 55; il riquadro riassuntivo mostra volte a settimana e giornate.

Dati: nella scheda `avv` (data di avvio, dai primi carichi dell’atleta o segnata dal PT); `cdi` diventa `{on, n, sl:[{g, dur, mz}]}` nella scheda e nel cliente (le schede della fase 55 con `gd` e `mz` vengono lette e convertite). Regole di Firestore invariate. Protocolli e durate sono indicativi e vanno validati dal Personal Trainer.

## Fase 55: cardio integrativo per gli sport da combattimento, su richiesta dell’atleta (aggiornato in fase 56: giornate scelte dal PT)
Vale con il programma settimana per settimana della fase 54 (split «Sport da combattimento», «Judo agonistico», «Judo: 12 settimane verso la gara»).
- **Generatore**, riquadro dello sport da combattimento → **«🫀 Cardio integrativo»**: spunta «L’atleta chiede di integrare la scheda con il cardio». Si indicano solo i **giorni disponibili** (Lun–Dom, predefiniti tutti) e, se si vuole, il **mezzo** (automatico, corsa, bici / cyclette, air bike, vogatore, ellittica, nuoto, corda). La scelta si ricorda per l’atleta.
- **Tipo di lavoro dalla fase di ogni settimana** (dispense combattimento, judo agonistico, judo 12 settimane, 20/10, corsa):
  - preparatorio generale: aerobico lungo in zona 2 (45′, dispensa judo) e intervalli aerobici 1′/1′ (principianti: fartlek leggero); terza uscita rigenerante solo con test cardio scarsi o calo di peso per la categoria;
  - preparatorio speciale: intermittente 30/15 con serie da 4′ (la durata dell’incontro; principianti 30″/30″) e zona 2;
  - peaking: ritmo gara a tempo di round (judo 4′, BJJ/MMA/sambo 5′, karate/taekwondo 2′, altri 3′; 20″ forte / 10″ attivo) e rigenerante;
  - settimana della gara: una sola attivazione leggera di 20′, non negli ultimi 3 giorni; zero lattato.
- **Giorni scelti dal sistema** tra quelli disponibili: il lavoro intenso mai nello stesso giorno né la vigilia di randori, sparring o gara e lontano dalle sedute di forza; la zona 2 nei giorni liberi o lontano dalla lezione; nel giorno dei pesi sempre dopo. Se non c’è un giorno adatto la settimana lo segnala.
- **Durata dal sistema**: livello (principiante −20%, avanzato +10%), +10′ di zona 2 con un calo di peso per la categoria, −40% nelle settimane di scarico; una uscita in meno con 5 o più allenamenti di sport o carico alto. PAR-Q con un «Sì» o Over 55: niente sprint massimali (3′ moderati / 2′ lenti). Fastidio o infortunio a caviglia, ginocchio o anca: niente corsa né corda (bici, ellittica o nuoto). A casa niente air bike.
- Ogni uscita: giorno e data, lavoro, mezzo, durata, intensità con la **FC di Karvonen**, «come si fa» e «quando».
- **Dove si vede**: riepilogo della settimana 1 nel generatore, tabella «🫀 Cardio integrativo della settimana» in ogni settimana del programma (generatore, scheda salvata, stampa e PDF), riquadro riassuntivo nella scheda salvata, logica di lavoro, righe nell’Excel e nel CSV, **link dell’atleta** («🫀 Il tuo cardio della settimana» per la settimana scelta).
- **Editor**, menu «Settimana»: spunta del cardio, mezzo, e per ogni uscita giorno, lavoro, mezzo, durata, intensità e descrizione; «+ Aggiungi uscita», «×», «↻ Ricalcola il cardio di tutte le settimane».
- Dati: nella scheda `cdi` (on, mz, gd) e in ogni settimana `pw.wk[].cd` (g, dt, k, t, mz, dur, int, pr, q) e `cdn`; nel cliente `cdi`. Regole di Firestore invariate. Protocolli, durate e regole dei giorni sono indicativi e vanno validati dal Personal Trainer.

## Fase 54: sport da combattimento, programma settimana per settimana fino alla gara (nuovo)
Vale con gli split **«Sport da combattimento: preparazione atletica in palestra»**, **«Judo agonistico»** e **«Judo: 12 settimane verso la gara»**.
- **Fase della preparazione automatica**: il menu «Fase della preparazione» sparisce; il sistema calcola la fase di **ogni settimana** dalle settimane che mancano alla gara e mostra la sequenza (es. «Settimane 1–6: preparatorio generale · 7–10: speciale · 11–12: peaking · 13: fight week»).
- **Tempistiche di programmazione**: solo **Data di inizio** e **Data della competizione** (presa dall’anamnesi, modificabile; salvando aggiorna la data della gara dell’atleta). Niente settimana di scarico né cambio scheda: la scheda arriva alla gara.
- **⚖️ Peso e categoria di gara** (al posto dell’obiettivo di dimagrimento): peso attuale (ultimo peso segnato o anamnesi), peso di gara da raggiungere e categoria. L’app calcola kg e % da perdere, kg a settimana fino alla gara e l’avviso sul ritmo (fino allo 0,5% a settimana sostenibile, fino all’1% impegnativo, oltre troppo rapido; oltre il 5% del peso calo da programmare con largo anticipo, niente disidratazione acuta). Il calo e la reidratazione restano a medico e nutrizionista (art. 348 c.p.).
- **🥋 Allenamenti settimanali di sport da combattimento**: righe con giorni (Lun–Dom), sport, tipo (tecnica, tecnica e randori/sparring, randori/sparring intenso, preparazione atletica con il maestro, gara o test), ora, durata, RPE e note. Riepilogo con allenamenti, minuti e carico (UA) e **giorni consigliati per la palestra** (mai la vigilia di randori, sparring o gara, giorni distanziati). Si ricordano per l’atleta.
- **📅 Programma settimana per settimana** dalla data di inizio alla gara: per ogni settimana fase, sedute ed esercizi.
  - Onda 3:1 nelle fasi di preparazione: carichi di base, +2,5%, +5%, poi scarico (volume −40%, intensità mantenuta); kg ricalcolati dal 1RM.
  - Sport da combattimento: sedute A e B alternate (A-B-A, poi B-A-B), 3 nel preparatorio generale, 2 dopo, una sola seduta PAP nella fight week con le date consigliate. Judo 12 settimane: le 20 sessioni ruotano nei blocchi.
  - Ogni settimana un **circuito 20/10 diverso** della dispensa judo a fine dell’ultima seduta (forza, core e mobilità nel generale; esplosività e agilità nello speciale; resistenza e potenza nel peaking; niente nella settimana della gara) e, per gli sport di presa, il circuito da proporre al maestro sul tatami.
  - Nel generatore la settimana 1 è modificabile; dopo il salvataggio l’**editor** ha il menu **«Settimana»** per modificare ogni settimana.
- **Scheda salvata, stampa, PDF, Excel, CSV**: tempistiche (inizio e gara), peso e categoria, tabella degli allenamenti di combattimento, tutte le settimane (in stampa e PDF tutte aperte); Excel e CSV con una riga per settimana e la colonna «Carichi fatti».
- **Link dell’atleta**: il menu delle settimane arriva alla gara con il nome della fase; ogni settimana mostra le sue sedute, il peso di gara e i suoi allenamenti di combattimento. I carichi segnati restano per settimana.
- Dati: nella scheda `pw` (settimane con fase e sedute), `gara`, `cbw` (pa, pg, cat), `cbs`; nel cliente `cbs`, `cbw`. Regole di Firestore invariate. Onde, circuiti e soglie del peso sono indicativi e vanno validati dal Personal Trainer.

## Fase 52: scheda test e scheda di preparazione atletica per gli sport da combattimento (nuovo)
**🧪 Scheda test dopo l’anamnesi.** Se nel campo gara o negli sport dell’anamnesi c’è uno sport da combattimento (judo, lotta, BJJ/grappling, MMA, pugilato, kickboxing, muay thai, karate, taekwondo, sambo), salvando l’anamnesi si apre da sola la **Scheda test** (la prima volta, finché l’atleta non ha test né una scheda test inviata; anche con «Salva e vai ai test» e con il passo «2. Test funzionali»). Si riapre dal dettaglio atleta → «🧪 Scheda test».
- **1 · Prepara la batteria**: data prevista, indicazioni per l’atleta, test in sequenza fissa da spuntare (mobilità: ASLR, Shoulder Mobility, bastone, Thomas, Sit-and-Reach · controllo motorio: Overhead Squat con il rialzo, Single Leg Squat · forza: plank, push-up, Air Squat, trazioni, 1RM stimato su squat, panca e stacco · cardio: Ruffier, Rockport, Cooper). Per i principianti niente 1RM; il Rockport è proposto solo ai principianti. Ogni test con la guida.
- **📤 Salva e invia all’atleta**: link personale (`#a=<codice>`, documento `link/<codice>` con `ty: 'tst'`) per WhatsApp, email o copia. L’atleta apre la sua scheda test sul telefono, senza password: vede solo nome, data e test, con «Come si fa» per ognuno, indica la **data in cui fa i test**, segna i risultati (anche un po’ alla volta: restano sul telefono) e preme «Invia i risultati al mio PT» (`link/<codice>/r/tst`). «Disattiva link» lo blocca.
- **🖨 Scheda test (PDF)**: la stessa batteria su carta, con gli spazi per i risultati. **✍ Inserisci tu i risultati**: apre la pagina dei test funzionali per compilarli in presenza.
- **2 · Risultati dell’atleta**: «↻ Controlla i risultati» (si controlla anche da solo all’apertura) mostra data e valori; **«Salva nei test e prepara la scheda →»** li salva nei test funzionali (con la data indicata dall’atleta; il test precedente va nello storico per il confronto prima/dopo, i test non rifatti restano con il valore di prima) e apre il generatore.

**🏋️ Scheda di preparazione atletica in palestra**, in aggiunta alle lezioni con il maestro: nel generatore lo split **«Sport da combattimento: preparazione atletica in palestra (dispensa)»** è già scelto per gli atleti di sport da combattimento (gli altri split, compresi quelli del judo, restano nel menu).
- Fasi dalla data della gara: **preparatorio generale** (oltre 7 settimane), **preparatorio speciale** (7–4), **agonistico e peaking** (ultime 3–2), **fight week** (ultimi 7 giorni); si cambiano a mano.
- Sedute dalle schede operative della dispensa: generale A (squat 4×5 all’80%, panca 4×6 al 78%, affondi, dip zavorrati, landmine rotations) e B (stacco 4×4 all’82%, trazioni zavorrate, military 4×6 al 75%, seal row, farmer’s carry); speciale A (power clean dai blocchi, superserie trap bar jump + drop jump, landmine press, sternum pull-up) e B (trap bar deadlift, panca esplosiva e circuito a tempo di round); peaking (richiamo neurale all’85%, lanci, pliometria, CMJ); fight week una sola seduta PAP.
- 3 sedute a settimana nel preparatorio generale, 2 nelle altre fasi (2 anche quando l’anamnesi indica 4 o più allenamenti di sport a settimana). Kg dal 1RM stimato (trap bar deadlift dallo stacco, panca esplosiva dalla panca); principianti e PAR-Q con un «Sì» lavorano a RIR.
- Logica di lavoro con la fase, la distribuzione rispetto alle lezioni (niente forza massima il giorno prima di randori o sparring), mezzi generali, speciali e specifici, regola di Kuznetsov, VBT e indicazioni per grappling o sport di colpo.

**Correzione**: dalla fase 51 per gli atleti di sport da combattimento il menu degli split del generatore poteva mostrare una voce vuota; ora c’è lo split della dispensa.

Dati: nel cliente `tbat` (data, test scelti, indicazioni, `atok`, `aoff`, `imp`, `done`); nei test `src: 'atleta'` quando arrivano dal link. Regole di Firestore invariate (il blocco `r/{doc}` accetta già il documento `tst`).

## Fase 51: sport da combattimento nella Yanagi Academy, dispensa e test funzionali (nuovo)
**🥊 Disciplina del gruppo** (Impostazioni del gruppo → «Disciplina»): Judo (predefinita, gruppi già creati invariati), Brazilian Jiu-Jitsu / grappling, Lotta, MMA, Pugilato, Kickboxing / Muay Thai, Karate / Taekwondo.
- I blocchi della seduta cambiano nome e contenuto: «Ukemi» diventa «Cadute, ponti e uscite d’anca» (grappling), «Footwork e difese» (sport di colpo) o «Footwork, cadute e sprawl» (MMA); «Tecnica e kumi-kata» diventa lotta per le prese, colpitori e sacco, oppure colpi, clinch e lotta; «Randori» diventa «Lotta a tempo» o «Sparring».
- Nuove modalità a tempo: sparring condizionato, sparring tecnico leggero, lotta a tempo, lotta a posizione (6 posizioni a rotazione sul timer), sparring MMA. Round di 3 min (karate 2, BJJ e MMA 5). Fuori dal judo il timer dice «Via», «Stop» e «Fine» invece di «Hajime», «Matte» e «Sore made».
- Focus dei giorni per disciplina (es. pugilato: forza e tecnica di colpo · rapidità, potenza e difese · resistenza e sparring). Il judogi entra nel materiale solo per judo e BJJ; nuovo materiale: trap bar, stazione ai cavi, sacco pesante, colpitori, protezioni.

**🏋️ Preparazione atletica dal repertorio** (dispensa «Repertorio esercizi e periodizzazione agonistica»), per tutte le discipline compreso il judo:
- Preparazione generale 50% forza massima / 50% esplosiva con gli esercizi **generali** (squat 4×5 @ 80%, panca 4×6 @ 78%, stacco 4×4 @ 82%, trazioni zavorrate, military, seal row, dip zavorrati, farmer’s carry, landmine rotations) e **speciali** (jump squat zavorrato, swing, box jump, lanci con la palla medica).
- Conversione 40/60: trap bar deadlift e front squat pesanti, power clean dai blocchi, superserie trap bar jump + drop jump, landmine press, sternum pull-up, panca esplosiva; più un esercizio **specifico** di transfer (uchi-komi con elastico, hip escape, colpi al sacco, ingressi alle gambe).
- Specificità e taper 30/70: richiamo neurale al 85% (2 ripetizioni), lanci, piegamenti pliometrici, drop jump, CMJ.
- Sedute C: circuito metabolico a tempo di round (swing, slam, sprawl o shadow boxing, tirate al cavo con asciugamano), 3–4 round da 3 min (5 per BJJ e MMA), recupero 1 min.
- **Fight week** (7 giorni prima della gara A): una sola seduta **PAP** a 4–5 giorni dalla gara (slam con palla da 3–4 kg, jump squat, 1 ripetizione al 75%), nelle altre solo mobilità e decompressione.
- Alternative automatiche senza pesi, trap bar, box o cavi e per Esordienti e Master (niente sovraccarichi né pliometria intensa).
- **Carichi indicativi per atleta** nella seduta: kg dal 1RM stimato (test del gruppo, altrimenti test individuale dell’archivio), arrotondati a 2,5 kg.

**🧪 Test funzionali del gruppo in sequenza fissa** (Atleti, test e infortuni → «+ Test»):
1. Mobilità e flessibilità: ASLR dx/sx, Shoulder Mobility dx/sx, rotazione con il bastone (cm), Thomas dx/sx, Sit-and-Reach.
2. Controllo motorio e stabilità: Overhead Squat con i compensi da spuntare (talloni, miglioramento con il rialzo sotto i talloni, valgo, busto avanti, iperlordosi, braccia, asimmetria), Single Leg Squat dx/sx.
3. Forza e resistenza: Plank, Push-up con variante, Air Squat in 60 s, trazioni (pull-up, chin-up o body row), 1RM stimato su squat, panca e stacco (Epley e Brzycki).
4. Cardio sub-massimali: Ruffier-Dickson, Rockport (VO₂max con età, sesso e peso), Cooper.
5. Solo judo e BJJ: Judogi Grip Strength Test; solo judo: SJFT con timer.
- Rivalutazione con il valore precedente accanto («prima: …») e variazioni nel registro; cadenza 6, 7 o 8 settimane come prima. Guida di ogni test in fondo alla pagina.
- **Indicazioni dai test** nella seduta (mobilità di caviglia, valgo, flessori, spalla, catena posteriore, core, asimmetrie, base aerobica) con gli atleti coinvolti; i correttivi comuni ad almeno un terzo del gruppo entrano da soli nel riscaldamento.
- Foglio «Test» dell’Excel con tutte le colonne; foglio «Gruppo» con la disciplina.

**📚 Dispensa «Sport da combattimento»** (Dispense, dopo «Judo 20/10») dalle due guide caricate: screening e limiti professionali, sequenza dei test con le formule, modello prestativo, tassonomia dei mezzi (Platonov, Kuznetsov, Vittori) e regola di Kuznetsov, matrice degli esercizi per pattern motorio, periodizzazione e ripartizione della forza, parametri di carico (VBT, intenzione concentrica, Valsalva), schede operative delle 4 fasi e schede A/B/C, nutrizione, idratazione e peso di categoria, checklist. Glossario: tassonomia dei mezzi, regola di Kuznetsov, PAP, fight week, VBT, clinch, hand fighting, sparring condizionato, Air Squat Test, rotazione con il bastone.

**Libreria**: 36 esercizi nuovi (329 in tutto): trap bar deadlift e jump, safety bar squat, good morning, split squat pliometrico, drop jump, CMJ, hip thrust balistico, snatch con manubrio, medball slam, trazioni e dip zavorrati, seal row, high pull, sternum pull-up, landmine rotations e rotational clean & press, woodchopper, rotazioni con elastico, collo con imbracatura, tirate esplosive al cavo con asciugamano, panca esplosiva con elastici, tenuta isometrica alla sbarra, hanging leg raise e 12 esercizi specifici (tipo «Speciale combattimento»: shadow boxing, sacco, colpitori, clinch, hand fighting, ingressi alle gambe, hip escape, difese e contrattacchi, transizioni, lotta a posizione, sparring condizionato, lotta a tempo). Filtro Sport «Combattimento». Nella Yanagi la sezione «Esercizi judo e combattimento» ha la matrice del repertorio. Nell’anamnesi individuale, con lotta, BJJ, MMA, pugilato, kickboxing, muay thai, karate o taekwondo nel campo gara, il generatore può proporre gli esercizi del repertorio.

**Test individuali**: nuove schede «Rotazione con il bastone» e «Air Squat Test (60 s)» e, nell’OSA, l’esito con il rialzo sotto i talloni.

Dati: nel gruppo `disc`; nei test del gruppo i nuovi campi (`aslrd`, `aslrs`, `shd`, `shs`, `bst`, `thd`, `ths`, `sr`, `oc`, `slsd`, `slss`, `pu`, `puv`, `as`, `pr`, `prv`, `rsk`/`rsr`, `rbk`/`rbr`, `rdk`/`rdr`, `p1`–`p3`, `rkt`, `rkf`, `sx`, `kg`, `cm`). I test e i gruppi già salvati restano validi. Regole di Firestore invariate. Dosaggi, percentuali e soglie sono indicativi e vanno validati dal preparatore.

## Fase 50: Cestino, prossimo carico, peso e misure, report mensile, app installabile (nuovo)
**🗑 Cestino (30 giorni)**
- Schede, sedute singole, piani alimentari e atleti eliminati non spariscono subito: vanno nel Cestino e si ripristinano per 30 giorni, poi vengono cancellati definitivamente (anche dal cloud e i link).
- Dopo ogni eliminazione compare un avviso con **«↺ Annulla»**. Il Cestino si apre da Pagina iniziale → Backup → «🗑 Cestino» e dal pulsante «🗑 Cestino · elementi ripristinabili» sotto i pulsanti grandi (c’è solo quando non è vuoto).
- Per ogni elemento: tipo, atleta, data dell’eliminazione e giorni rimasti; «↺ Ripristina», «Elimina definitivamente», «Svuota il Cestino».
- Finché una scheda o un piano è nel Cestino il link dell’atleta è disattivato (i carichi segnati restano); con il ripristino torna attivo. Un atleta torna con anamnesi, test, schede e piani.
- Dati: schede nel Cestino in «schede» con `uid: '__del'` (`duid`, `dts`, `daoff`; `dgr` per le schede di un atleta eliminato); atleta eliminato come record `dk: 'u'` con la copia in `ud`; piani in `u.ntr`. Cloud, dispositivo e backup come sempre.

**🎯 Prossimo carico consigliato** (pagina della scheda dell’atleta)
- Su ogni esercizio con carico e range di ripetizioni (es. 8–10) l’app applica il **doppio progressivo** all’ultima settimana segnata (saltando le settimane di scarico): tutte le serie al massimo del range → «Oggi prova 42,5 kg»; dentro il range → stessi kg, una ripetizione in più; sotto il minimo → stessi kg, e −5% se succede due volte di fila. Nella settimana di scarico circa il 10% in meno.
- Incrementi: 5 kg su squat e stacchi oltre 60 kg, 2,5 kg su bilanciere, macchine e cavi, 2 kg (1 sotto i 10) sui manubri, 4 kg sui kettlebell, 1 kg sugli isolamenti leggeri; Over 55 al massimo 2,5 kg.
- «Scrivi N kg nelle serie» compila le serie ancora da fare. A corpo libero suggerisce le ripetizioni. Niente suggerimento su esercizi a tempo, mobilità, cardio, core, trasporti, pliometria e su quelli con un fastidio segnalato.

**⚖️ Peso e misure**
- Nel link della scheda e del piano alimentare l’atleta segna peso, vita e fianchi (riquadro chiuso, si apre con un tocco), con la media degli ultimi 7 giorni. Arriva al PT in `link/<codice>/r/bw` (regole di Firestore invariate: il blocco `r/{doc}` lo accetta già).
- Dettaglio atleta → **«⚖️ Peso e misure»**: misure dell’atleta e del PT insieme, grafico con l’obiettivo, media settimanale, variazione, peso atteso secondo il ritmo di dimagrimento, «+ Aggiungi una misura», «Usa come peso dell’anamnesi». Nel dettaglio atleta la riga «Ultimo peso segnato».
- **Semafori** (giallo, solo con l’obiettivo di dimagrimento): peso non segnato da 14 giorni, calo più lento di metà del previsto nelle ultime 2 settimane o peso in aumento, calo oltre l’1,2% a settimana, obiettivo raggiunto.
- **Nutrizione**: nel riquadro dell’obiettivo l’ultimo peso segnato e «Usa N kg nel fabbisogno del piano». I record (forza relativa) usano l’ultimo peso segnato.
- Dati: voci del PT in `u.bw`; quelle dell’atleta lette dal cloud (copia sul dispositivo).

**📊 Report mensile** (dettaglio atleta e finestra «Peso e misure»)
- Mese a scelta (ultimi 12): in sintesi allenamenti in palestra rispetto a quelli previsti, altre attività, minuti, km, nuovi record e variazione di peso; tabella per settimana; record del mese con l’1RM stimato prima e dopo; peso e misure con grafico; prossimi obiettivi (cambio scheda, rivalutazione, gara, peso obiettivo con il traguardo, prossimi traguardi); nota del PT.
- «📄 Scarica PDF», «📤 Condividi il PDF», WhatsApp ed Email (il PDF si scarica e si allega), «Stampa / Salva PDF».

**📲 App installabile (PWA)**
- Nuovi file da caricare su GitHub accanto a `index.html`: `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`.
- L’app si installa sulla schermata Home (Android: «Installa»; iPhone: Safari → Condividi → «Aggiungi alla schermata Home»). Nella pagina dell’atleta c’è il riquadro «📲 Metti la scheda nella schermata Home»: l’icona riapre la sua scheda o il suo piano.
- Il service worker prende sempre la versione nuova dalla rete (al massimo 4 secondi di attesa) e senza internet apre l’ultima copia: la scheda si apre anche in palestra. Le librerie Firebase restano salvate. Quando arriva una versione nuova compare «Aggiorna». I dati di Firestore non passano dal service worker.

## Pagina iniziale (nuovo)
(Dalla fase 72 la Pagina iniziale è un cruscotto di lavoro: vedi «Fase 72». Questa descrizione resta per lo storico.) All’apertura l’app mostrava la **Pagina iniziale**: area a destra nera come la colonna di sinistra, con pulsanti viola grandi:
- **Atleti**: un clic apre la tendina con l’elenco in ordine di cognome e le etichette di scadenza; un clic sul nome apre l’atleta. Con più di 6 atleti c’è la ricerca. In fondo «Apri la pagina Atleti completa» (filtri, stato, scadenze, elimina).
- **Nuovo cliente**: apre l’anamnesi.
- **Elenco atleti ▾**: PDF, Excel, CSV.
- **Backup ▾** (solo per il PT): esporta, importa, carica nel cloud, esci.
- **Sport da combattimento**: un clic apre la tendina con gli atleti che hanno uno sport da combattimento nel campo gara e il loro stato («test da inviare», «in attesa dei test», «test del … · scheda da fare», «scheda in corso»); un clic sul nome apre la Scheda test. In fondo «+ Nuovo atleta» (anamnesi → scheda test → scheda) e «📖 Dispensa «Sport da combattimento»» (fase 53).
- **Yanagi Academy** è nella colonna di sinistra, sotto «Atleti», con lo stemma in bianco e nero (fase 53); nella barra in basso del telefono non c’è.
Nel menu la voce «Pagina iniziale» (su smartphone «Inizio») riporta qui; «Atleti» apre la pagina completa degli atleti.
L’elenco della tendina si aggiorna appena gli atleti sono caricati dal dispositivo e dal cloud e anche quando torni sull’app dopo almeno un minuto.

## Nuovo cliente: anamnesi
«+ Nuovo Cliente» apre la pagina «Anamnesi, obiettivi e stile di vita»: dati anagrafici e misure (data di nascita ed età calcolata, sesso, FC a riposo, peso, altezza, livello, circonferenze, certificato medico con data di scadenza, con BMI e rapporti vita/fianchi e vita/altezza calcolati), PAR-Q a 7 domande, stato di salute con **infortuni e traumi** (zona, lato, stato, «fermo fino al»), **condizioni frequenti** della dispensa Over 55–70, obiettivi a scelta multipla, gara o sport obiettivo, sport extra settimanali e **cardio** (vedi sotto) con stima del carico, gruppi muscolari prioritari e preferenza di split (la decisione finale spetta al Personal Trainer). Dal dettaglio atleta il pulsante «Anamnesi» riapre il modulo per modificarlo.

## Over 55–70 (dispensa Master) (nuovo)
Dalla «Dispensa tecnico-operativa: allenamento Over 55–70» (guida-allenamento-master-55-70.pdf).
- **Età**: nell’anamnesi la **data di nascita** è accanto all’età, che si calcola da sola. **Dai 55 anni** compare l’avviso «Over 55» e l’app applica la dispensa.
- **Regole Over 55** su ogni scheda: RIR 2–3 (mai cedimento sui multiarticolari), carichi fino all’85% 1RM, niente salti né esercizi balistici, isometrie di 20–30 s, al massimo 3 serie, respirazione senza apnea; la potenza si allena con la concentrica veloce. Principianti o fragili partono dalle macchine isotoniche.
- **Generatore**: split **«Over 55–70: Total Body multicomponente (dispensa)»** con i giorni A (forza base e stabilità) e B (equilibrio, potenza e mobilità) della scheda modello, 2–3 sedute. Fase 1 con le macchine (principianti o fragili, o TUG ≥ 10 s), fase 2 con manubri e cavi. Scarico nella 4ª settimana (volume −30/40%) e cambio scheda dopo 6 settimane per la rivalutazione.
- **Condizioni** (anamnesi, valgono a ogni età): ipertensione, osteoporosi, ernia o lombalgia, gonartrosi, impingement di spalla, sarcopenia. Escludono gli esercizi sconsigliati dal prontuario, favoriscono quelli consigliati e scrivono gli accorgimenti nella logica di lavoro (es. ipertensione: carichi al 60–70% 1RM).
- **Test**: Chair Stand (30 s), Arm Curl (30 s), Single Leg Stance (dx/sx) e Timed Up and Go, con i riferimenti della dispensa, inseriti dai 55 anni nei passi della sequenza fissa; i risultati orientano la scheda (es. TUG ≥ 10 s → equilibrio ogni seduta, niente salti).
- **Zone cardio**: con la FC a riposo, formula di Karvonen (FC max = 220 − età); senza, percentuale della FC max teorica.
- **Libreria**: 10 esercizi nuovi (box squat alla sedia, sit-to-stand, stacco sumo con kettlebell, shoulder press ai cavi sul piano scapolare, plank sulle ginocchia, abduzioni con elastico, equilibrio su cuscino propriocettivo, camminata su tapis roulant o all’aperto, step-up su gradino basso), filtro Sport «Over 55».
- **Dispense**: scheda «Over 55–70» con fisiologia, screening e test, prontuario delle patologie, macchine o pesi liberi, scheda modello, monitoraggio. Glossario: sarcopenia, dinapenia, Karvonen, doppio progressivo, Chair Stand, TUG, piano scapolare.

## Cardio settimanale (nuovo)
Nell’anamnesi, sezione sport extra, «+ Aggiungi cardio»: attività (camminata o corsa all’aperto, bici, tapis roulant, cyclette, ellittica, vogatore, nuoto…), giorni a settimana, durata, intensità (zona 1–2, 2–3, 3–4, intervalli), quando rispetto alla palestra, distanza, FC media e note.
- Entra nel **carico extra** (minuti × RPE) insieme agli sport: con carico alto la scheda toglie una serie ai complementari e un esercizio per seduta.
- **Generatore ed editor**: riquadro «Cardio della settimana» (modificabile, «Riprendi dall’anamnesi») e indicazioni nella logica di lavoro: minuti rispetto ai 150 dell’OMS (se bastano non si aggiunge aerobico in palestra), cardio prima dei pesi (interferenza), corsa e seduta gambe, cardio intenso con obiettivo forza o ipertrofia.
- Nella **scheda** (a schermo, stampa, PDF, Excel, CSV e link dell’atleta) con la zona di frequenza cardiaca.

## Cardio: km minimi, km massimi e velocità media (nuovo)
Ogni riga cardio (anamnesi, generatore, editor) ha il campo **«Km minimi a settimana»** (la «Distanza» resta quella di una uscita). Sotto la riga l’app calcola da sola:
- **Km massimi a settimana** per non andare in overtraining:
  - con almeno 2 settimane di attività nel diario (Garmin o segnate a mano): il più basso tra la media delle ultime 4 settimane × 1,3 (rapporto carico acuto/cronico) e l’ultima settimana + 10%;
  - senza storico: km minimi + 10% (principianti e Over 55), + 20% (intermedi), + 25% (avanzati);
  - niente aumenti con un infortunio o un fastidio a caviglia, ginocchio, anca o schiena (zona ferma: niente corsa) o con un carico totale della settimana alto (ACWR oltre 1,3, contando anche judo, palestra e sport);
  - se i km minimi superano il massimo sicuro, la progressione del 10% a settimana fino ai km minimi;
  - per uscita: km medi e uscita più lunga (corsa con 3 o più uscite: fino al 35% del totale).
- **Velocità media** da tenere nella zona di intensità scelta: dalle uscite registrate con l’orologio (velocità rispetto alla FC) quando ce ne sono almeno 2 nelle ultime 12 settimane, altrimenti dal VO₂max (test di Cooper o Rockport, oppure stima da età, sesso e livello). Corsa e camminata in km/h e passo al km, nuoto in min/100 m, vogatore in min/500 m. Sotto i 6,5 km/h di corsa suggerisce corsa e camminata alternate.
- **Zona di FC** con la FC a riposo **dall’orologio** (mediana degli ultimi 7 giorni importati) e la FC max più alta registrata dall’orologio se supera quella teorica; altrimenti anamnesi e 220 − età.
- Avviso se durata e velocità non bastano per i km minimi («servono circa N min per uscita») e km già fatti nella settimana.
- I calcoli escono anche nella logica di lavoro, nella tabella del cardio della scheda (stampa e PDF) e nel link dell’atleta.

## Diario attività e Garmin (nuovo)
Dal dettaglio atleta **«🗓 Diario attività»** (anche dal riquadro cardio di anamnesi, generatore ed editor): tutto quello che l’atleta fa durante la settimana, cardio, judo, palestra, sport.
- Ogni attività: giorno, **fascia oraria** (ora di inizio e di fine, la durata si calcola da sola), attività, km, FC media e massima, RPE, calorie, dislivello, note.
- Settimana per settimana (‹ ›): numero di attività, minuti, carico (minuti × RPE; senza RPE stimato dalla FC), minuti per cardio, judo, palestra e altri sport, km fatti rispetto a minimo e massimo di ogni cardio programmato, **ACWR** (zona sicura 0,8–1,3) e avviso per due sedute impegnative a meno di 6 ore.
- **⌚ Importa da Garmin**: CSV di Garmin Connect (Attività → Tutte le attività → Esporta CSV, in italiano o in inglese), file FIT (anche lo ZIP di «Esporta originale»), TCX e GPX, più file insieme. Le attività già importate non si duplicano. Il CSV giornaliero della FC a riposo va nella prontezza e nelle zone cardio.
- Il collegamento diretto all’account Garmin, senza file, richiede un server e l’autorizzazione di Garmin (Garmin Health API): con l’app su GitHub Pages i dati passano dai file esportati.
- **⏰ Apple Watch o Garmin automatico ogni sera (iPhone)** (nuovo): l’Apple Watch scrive da solo gli allenamenti in Salute, Garmin Connect lo fa attivando Salute nelle App collegate; un Comando rapido con automazione «Ora del giorno» alle 21:00 legge gli allenamenti degli ultimi 30 giorni e li invia, senza aprire il browser e anche con il telefono bloccato, al documento `link/<codice>/r/axs` (Firestore REST, metodo PATCH, campo `l` di testo: una riga per allenamento «tipo;inizio;fine;distanza;calorie;FC media;FC max;origine»; l’origine scrive «Apple Watch» o «Garmin» nel diario). Riconosce i tipi dell’app Allenamento (corsa e camminata indoor → tapis roulant, HIIT, arti marziali → judo…); lo stesso allenamento registrato da due orologi (stesso tipo, inizio entro 5 minuti) conta una volta. Le istruzioni passo passo e l’indirizzo da copiare sono nel link dell’atleta → «🗓 Le mie attività» → «⌚ Apple Watch o Garmin» → «⏰ Automatico ogni sera alle 21:00». All’apertura del link le attività entrano nel diario dell’atleta; il PT le vede nel Diario attività e nei semafori. Non si duplicano con quelle importate dai file Garmin (stessa data, ora e tipo); quelle eliminate dall’atleta non ricompaiono. Regole di Firestore invariate (il blocco `r/{doc}` accetta già il documento `axs`). Solo iPhone: su Android restano i file esportati.
- **Esporta CSV** del diario.
- **Link dell’atleta**: riquadro «🗓 Le mie attività della settimana» con «+ Segna un’attività» e «⌚ Importa da Garmin»; i km fatti si confrontano con minimo e massimo. Le attività arrivano al PT (`link/<codice>/r/ax`, stesse regole di Firestore di `r/log`) e contano come feedback nei semafori. Il PT può correggere o nascondere le voci dell’atleta.
- Dati: `u.ax` (voci del PT e importate) e `u.axh` (voci nascoste) nel cliente: cloud, dispositivo e backup JSON.

## Archivio: scadenze, schede e piani terminati (nuovo)
- **✓ Archivia** su ogni scadenza (riquadro «⚠ Scadenze» in home, dettaglio atleta, Cruscotto → Scadenzario): la scadenza è spuntata come gestita, sparisce da avvisi, semafori e promemoria e resta in archivio. Si ripristina con «↺ Ripristina».
- **Scheda terminata**: «✓ Terminata» sull’elenco schede, «✓ Segna come terminata» nella scheda salvata o nello storico. Si indicano l’ultimo giorno svolto e una nota (es. ciclo completato, interrotto per infortunio). La scheda passa nella sezione «🗄 Archivio · schede terminate» con il periodo in evidenza («Svolta dal 01/10 al 12/11/2026, 6 settimane»), resta apribile, stampabile ed esportabile e non conta più come scheda attiva (niente avvisi di cambio scheda). L’atleta, dal link, vede che è terminata. «↺ Riapri» la rimette attiva.
- **Piano alimentare terminato**: stesso funzionamento nella Sezione nutrizionale («Seguito dal … al …»).
- **Sfondo viola**: schede e piani alimentari terminati hanno lo sfondo viola nell’elenco, nello «🗄 Storico e archivio» e nella fascia «Scheda terminata» della scheda salvata, così si distinguono subito da quelli in corso. In stampa restano bianchi.
- **Pulsante «✓ Segna come terminata» / «✓ Segna come terminato»** (scheda salvata e storico) su sfondo giallo evidenziatore con testo nero, per vederlo subito.
- **Elenchi di schede e piani**: a destra di ogni scheda o piano attivo c’è il pulsante verde **«● In corso ▾»** («● Scaduta ▾» in arancione se la scheda ha superato il cambio). Un clic apre la tendina con **«✓ Termina la scheda…»** / **«✓ Termina il piano…»**, che apre la finestra con ultimo giorno svolto e nota. Le schede e i piani terminati hanno a destra l’etichetta gialla «✓ Terminata» / «✓ Terminato». Per riaprirli: «↺ Riapri» nella scheda salvata o nello «🗄 Storico e archivio».
- **🗄 Storico e archivio** nel dettaglio atleta: tutte le schede e i piani con stato (in corso, scaduta, terminata, sostituito) e periodo, le rivalutazioni con il confronto, le scadenze archiviate.
- Dati: nella scheda `term`, `fine`, `fnt`; nel piano gli stessi campi; nel cliente `dla` (scadenze archiviate).

## Rinnovo della scheda: rivalutazione, ritmo 3:1, RIR, volume e fasi di forza (nuovo)
Si aggiunge al rinnovo costruttivo («♻ Rinnova scheda»):
- **Rivalutazione in calendario**: principianti e intermedi ogni 6 settimane con 4 o più sedute a settimana, 8 fino a 3; avanzati ogni 12 (vedi «Rivalutazione prima del rinnovo»), contando dall’ultimo test (o dall’inizio del percorso). La data entra nelle scadenze, nei semafori e nello scadenzario; una data scritta a mano in «💼 Abbonamento e appuntamenti» ha la precedenza. Ogni nuovo salvataggio dei test conserva quello precedente (`testh`, con peso e circonferenze): nel rinnovo e nello storico c’è il confronto prima/dopo (antropometria, 1RM, test funzionali). Se il test non è stato rifatto nel ciclo, il rinnovo lo segnala con «🧪 Vai ai test».
- **Curva della forza**: 1RM stimato con Epley settimana per settimana dal diario dell’atleta, con lo stallo segnalato (già usato per gli esercizi «saturi»).
- **Ritmo carico-scarico 3:1**: durata del mesociclo nuovo 4, 8 o 12 settimane (8 consigliata, 12 con 1–2 sedute), scarico nelle settimane 4, 8 e 12 con volume −30/50% e intensità mantenuta. Nell’editor: «Ritmo carico / scarico» (solo la settimana indicata, 3:1, 2:1). Le settimane di scarico sono segnate in scheda, Excel e CSV; sul telefono dell’atleta le serie si riducono da sole del 40% circa.
- **RIR**: fondamentali e multiarticolari a RIR 1–2, cedimento (RIR 0) solo negli isolamenti, in forza e in ipertrofia.
- **Volume**: 10–20 serie a settimana per petto, dorso, deltoidi, quadricipiti, femorali e glutei (sinergici a metà): l’app aggiunge o toglie serie ai complementari e agli isolamenti e segnala quando serve un esercizio in più o una seconda seduta (multifrequenza 2–3 volte a settimana).
- **Fase di forza**: preparatoria / adattamento anatomico (50% forza massima, 50% esplosiva), specifica (40/60), rifinitura / peaking (30/70). La proposta viene dalla data della gara (oltre 16 settimane, 9–16, ultime 8) o dalla fase della scheda precedente; per chi non ha gara né obiettivo forza o preparazione atletica la ripartizione non si applica. La quota esplosiva diventa serie da 3–5 ripetizioni al 40–60% 1RM (Over 55: 30–50%) con concentrica alla massima velocità.
- Tutto è riportato nel resoconto e nella logica di lavoro della scheda nuova. Soglie e percentuali sono indicative e vanno validate dal Personal Trainer.

## Rinomina della scheda (nuovo)
«✏ Rinomina» accanto al titolo della scheda salvata, «✏» su ogni scheda dell’elenco e «✏ Rinomina» in alto nell’editor. Il nome cambia subito (anche nel link dell’atleta, nel PDF e nell’Excel); nell’editor le altre modifiche aperte restano da salvare.

## Allenamento a casa (nuovo)
Nel generatore (Impostazione) e nell’editor (Impostazioni della scheda): **«Dove si allena»** → «In palestra» oppure «A casa / solo alcuni attrezzi», con l’elenco da spuntare (manubri, kettlebell, bilanciere, panca, sbarra, elastici, miniband, TRX, fitball, step, palla medica, corda, foam roller, tappetino, cyclette, tapis roulant, vogatore, ellittica, cavi, macchine). Il corpo libero è sempre incluso.
- Selezione automatica, programmi delle dispense, «Varia», proposte, blocchi e riscaldamento usano solo esercizi eseguibili con quegli attrezzi; in libreria gli altri sono segnati «attrezzo non disponibile».
- La scelta è salvata nella scheda e ricordata come predefinita per l’atleta; compare in scheda, stampa ed Excel.

## Durata della seduta, cardio di fine seduta e obiettivo di dimagrimento (nuovo, fase 38)
- **Durata complessiva della seduta** richiesta dal cliente (minuti): nel generatore (Impostazione) e nell’editor (riquadro «⏱ Durata delle sedute»). Viene ricordata per l’atleta.
  - Tabella per seduta: riscaldamento, esercizi, defaticamento o cardio, totale stimato e differenza dalla durata richiesta (verde entro, rosso oltre, giallo con tempo libero), più le ore della settimana. Stima: circa 3,5 s per ripetizione, i recuperi indicati, il cambio di esercizio e 3 minuti di serie di avvicinamento sul primo fondamentale (le superserie recuperano a fine giro).
  - **⚖ Adatta le sedute alla durata**: se una seduta è troppo lunga toglie una serie prima a isolamenti e core, poi ai complementari, porta a 60 s i recuperi di isolamenti e core, poi toglie gli ultimi complementari (restano almeno 4 esercizi e i fondamentali, mai sotto 3 serie). Se avanza tempo aggiunge serie ai complementari (fino a 4, Over 55 fino a 3).
  - Nel generatore la proposta automatica è già adattata alla durata; cambiando durata o fine seduta la proposta si ricalcola finché non hai modificato le sedute a mano.
- **Cardio al posto del defaticamento**: nel riquadro «Fine seduta» scegli «🧘 Defaticamento» oppure «🏃 Cardio al posto del defaticamento», con tipologia (tapis roulant, cyclette, ellittica, vogatore, air bike, SkiErg, stair climber, all’aperto…), durata, intensità (zone 1–4 o intervalli), note e «poi 5 minuti di allungamento».
  - Proposta automatica dal profilo (infortuni agli arti inferiori → senza impatto; attrezzi di casa; obiettivo) entro il 35% della durata richiesta; «⏱ Usa il tempo che resta» riempie il tempo libero della seduta più lunga.
  - Indicazioni: zona di FC (Karvonen), protocollo a intervalli, minuti della settimana rispetto ai 150–300 dell’OMS, interferenza con forza e ipertrofia, Over 55.
  - Nella scheda salvata, stampa, PDF, Excel e link dell’atleta compare «Cardio di fine seduta». Il link mostra anche la durata della seduta.
- **🎯 Obiettivo di dimagrimento** (generatore e editor): si attiva da solo con l’obiettivo Dimagrimento o la fase primaverile del macrociclo, oppure con la spunta. Peso attuale, peso obiettivo (o kg da perdere), ritmo (automatico da BMI ed età, oppure 0,5 / 0,7 / 1% del peso a settimana) e data desiderata dal cliente.
  - L’app calcola: kg e % da perdere, BMI prima e dopo, **settimane necessarie e traguardo indicativo** per ogni ritmo, diet break di 1 settimana ogni 12 di deficit, deficit stimato in kcal al giorno, **tappe per scheda** con il peso atteso a ogni cambio scheda, verifica della data del cliente (con il peso realistico in quella data), avvisi (BMI obiettivo basso, obiettivo oltre il 15%, Over 55 non oltre 0,7%).
  - Il riepilogo entra nella logica di lavoro e nella scheda salvata (solo a schermo). Stime indicative, da validare con il professionista della nutrizione.
- Dati: nella scheda `dur`, `cdm` ('car'), `cdc` (cardio finale), `dim`; nel cliente `tdur`, `fin`, `dimo`. Regole di Firestore invariate.

## Sedute singole e rientro in palestra (nuovo, fase 39)
Pulsante **«📅 Seduta singola»** nel dettaglio atleta, nella pagina «Schede allenamento» dell’atleta e nell’editor: una giornata di allenamento a sé, costruita sulle richieste del cliente.
- **Impostazione**: giorno, approccio (su richiesta del cliente · rientro in palestra dopo una lunga pausa · seduta leggera / di recupero), tipo di seduta (Full Body, Upper, Lower, Push, Pull, Glutei e femorali…), durata complessiva, richieste del cliente (solo macchine e cavi, niente bilanciere, niente salti, niente esercizi a terra, più core, più mobilità, cardio al posto del defaticamento), muscoli da curare di più e note libere.
- **Rientro in palestra**: da quanto è fermo (3–6 mesi, 6–12 mesi, oltre 1 anno, mai allenato) e numero della seduta del rientro (proposto dalle sedute già fatte). Fasi: sedute 1–2 adattamento (2 serie, 12–15 ripetizioni, RPE 5–6, massimo 6 esercizi), 3–4 progressione (2–3 serie, RPE 6–7), dalla 5ª consolidamento (3 serie, RPE 7); chi è fermo da oltre un anno resta una seduta in più per fase. Macchine e movimenti guidati per primi, niente cedimento, salti o trasporti, kg tolti. La logica di lavoro spiega la progressione, i 48–72 ore di riposo, l’indolenzimento (DOMS) e quando passare ai test e alla scheda vera e propria.
- La proposta usa le regole del generatore (livello, PAR-Q, test, infortuni, attrezzi di casa), è adattata alla durata (nel rientro e nella seduta leggera non si aggiungono serie) e si apre nell’editor da controllare e salvare.
- **Non sostituisce la scheda in corso**: non conta come scheda attiva, non cambia scadenze, semafori e cambio scheda. Nell’elenco sta nel gruppo «📅 Sedute singole» (In programma / Svolta); si stampa, si esporta e si condivide con il link come le schede (l’atleta vede «Seduta del …»).
- Dati: nella scheda `sing: 1` e `ss` (approccio, numero e fermo del rientro, richieste, muscoli, note); nel cliente `ssap` e `ssfer`.

## Infortuni e traumi
Nell’anamnesi, «+ Aggiungi infortunio o trauma»: zona (cervicale, spalla, gomito, polso/mano, lombare, anca/inguine, ginocchio, caviglia/piede), lato, stato e **«Fermo fino al»** (tasto 📅 calendario, oppure +1/+2/+4/+6 settimane da oggi): la data la chiedi al cliente.
- **Acuto** e **In recupero**: la zona resta ferma. Tutti gli esercizi che la caricano sono esclusi e non entrano nella scheda, compresi rinforzo e mobilità della zona; il cliente allena il resto del corpo.
- **Fastidio**: vedi «Filtro di auto-sostituzione» sopra.
- **Pregresso**: tutti ammessi; quelli ad alto carico sono segnalati «cautela». Solo qui vengono favoriti rinforzo e mobilità della zona (es. lombare → dead bug, bird dog, hip thrust; spalla → face pull, elevazioni prone).
- **Scadenza**: la data «fermo fino al» è la scadenza per cambiare la scheda. Il generatore propone il cambio scheda in quella data (se arriva prima delle 6 settimane); l’editor la segnala con «Usa come cambio scheda»; l’atleta passa «In scadenza» 10 giorni prima e, a data superata, compare «Verifica infortunio». Gli esercizi restano esclusi finché non cambi lo stato in «Pregresso».
- **Blocco**: un esercizio escluso scritto a mano compare con l’etichetta rossa «escluso per infortunio»; al salvataggio la scheda non si salva finché non lo togli («Togli e salva»). In libreria il pulsante diventa «Escluso».
Le regole valgono per selezione automatica, libreria, blocchi, proposte del prossimo esercizio, «Varia», riscaldamento ed editor. Per i clienti già salvati, gli infortuni scritti nelle note vengono riconosciuti e proposti alla prossima apertura dell’anamnesi.

## Filtro di auto-sostituzione per fastidi e infortuni (nuovo)
Il filtro si attiva quando un fastidio arriva dall'anamnesi o dall'atleta durante la seduta.
- **Stato «Fastidio (dolore lieve, si allena)»** negli infortuni dell'anamnesi, tra «In recupero» e «Pregresso». Esclude gli esercizi ad alto carico per la zona. Con lombare o cervicale esclude anche **tutti i carichi assiali**: squat e stacchi con bilanciere, rematore con bilanciere, spinte sopra la testa, hack squat e multipower, trasporti e swing. Gli altri esercizi della zona restano con «cautela».
- **Varianti sicure vincolate**: al posto degli esercizi esclusi l'app propone macchine, cavi o esercizi con appoggio. Le varianti rispettano livello, PAR-Q, test, attrezzi di casa e infortuni. Esempi: squat → leg press, stacco → hip thrust, military → landmine press, rematore con bilanciere → low row, farmer walk → Pallof press.
- **Dove agisce**:
  - selezione automatica: con un fastidio, a parità di scelta vince la variante guidata;
  - programmi delle dispense: se l'alternativa della dispensa non va, si usa la variante sicura e la logica di lavoro scrive il motivo («carico assiale con fastidio»);
  - salvataggio: «🛡 Sostituisci con varianti sicure» accanto a «Togli e salva»;
  - editor: pulsante nell'avviso in alto;
  - scheda salvata: avviso «🛡 N esercizi non sono compatibili…», che apre l'editor con le sostituzioni già fatte.

  Serie, ripetizioni, RPE e recupero restano se l'esercizio nuovo è dello stesso tipo. Il riepilogo elenca ogni sostituzione e il motivo.
- **Segnalazione dall'atleta** (link della scheda): su ogni esercizio c'è «🩹 Fastidio o dolore in questo esercizio?», in alto «🩹 Segnala un fastidio o un dolore». Si indicano zona, lato, intensità da 1 a 10, quando e una nota.
  - Sul telefono gli esercizi che caricano la zona mostrano subito la **variante sicura** con la guida all'esecuzione, oppure «saltalo» se non ce n'è una con i suoi attrezzi. Con intensità 7 o più la zona è considerata ferma e compare l'invito a rivolgersi al medico. «È passato» chiude la segnalazione.
  - La segnalazione arriva al PT (`link/<codice>/r/fb`, stesse regole di Firestore della fase 21). Con il link «fotografia» resta sul telefono ed entra in «Invia i risultati al PT».
- **Lato PT**:
  - in home il riquadro «🩹 Fastidi segnalati dagli atleti»;
  - nella scheda salvata l'elenco delle segnalazioni con «🛡 Aggiungi all'anamnesi e sostituisci»: la zona va nell'anamnesi come fastidio (acuto se 7 o più) e si apre l'editor con le varianti già inserite, da controllare e salvare;
  - «Segna come gestito» chiude la segnalazione senza modifiche.
- Glossario: carico assiale, variante vincolata.

## Test funzionali
Dal dettaglio atleta («Test funzionali») o dai passi in alto (1. Anamnesi · 2. Test · 3. Scheda). Ogni test ha la guida espandibile «cos'è, a cosa serve, come eseguirlo».
**Sequenza fissa di esecuzione** (nuovo), sempre nello stesso ordine perché la fatica non alteri i risultati motori; in alto i 4 passi con il conteggio dei test compilati (es. «2/5»):
1. **Mobilità e controllo motorio**: Overhead Squat Assessment, ASLR, Shoulder Mobility, Test di Thomas (dx/sx), Sit-and-Reach (Over 55: TUG).
2. **Stabilità**: Single Leg Squat (dx/sx), Plank Test ventrale (secondi di tenuta in posizione corretta) (Over 55: Single Leg Stance).
3. **Forza e resistenza muscolare**: Push-up Test con la variante (sulle punte, sulle ginocchia, mani rialzate), Pull-up / Body Row, **stima del 1RM sub-massimale** con Epley (carico × (1 + ripetizioni/30)), Brzycki o diretto, per intermedi e avanzati (per i principianti resta chiusa: carichi da RPE e RIR) (Over 55: Chair Stand e Arm Curl).
4. **Cardiovascolari e di recupero (sub-massimali)**: Ruffier-Dickson, Rockport (usa peso, età e sesso dell'anamnesi), Cooper.
Sotto i 55 anni la batteria Over 55 resta in fondo, chiusa. I risultati sono salvati nel cliente e finiscono nel backup.

## Rivalutazione prima del rinnovo (nuovo)
- **«♻ Rinnova scheda»** (scheda salvata, editor, home, Cruscotto): se nel ciclo della scheda non c'è un test, prima si apre «🧪 Prima del rinnovo: rivalutazione» con la batteria nella sequenza fissa. «🧪 Fai la rivalutazione, poi rinnova» apre i test; «Salva test e rinnova la scheda →» salva e apre il rinnovo con i valori nuovi. «Rinnova senza test» resta possibile.
- **Modalità rivalutazione** (anche con «🧪 Nuova rivalutazione» nella pagina dei test): data di oggi, campi vuoti con il valore precedente accanto («prima: …», anche il 1RM), variante del push-up ripresa. I test non rifatti restano con il valore di prima (`test.cv`, fuori dal confronto prima/dopo); il test precedente va nello storico (`testh`).
- **Cadenza**: principianti e intermedi ogni 6–8 settimane (6 con 4 o più sedute a settimana, 8 fino a 3), avanzati ogni 12. Sostituisce la regola precedente (12 settimane con 1–2 sedute). La data compare nella pagina dei test, nelle scadenze, nei semafori e nello scadenzario; una data scritta a mano in «💼 Abbonamento e appuntamenti» ha la precedenza.

## Generatore di schede
Pagina intera, in ordine: impostazione (nome, **sedute a settimana**, **split**), pulsante **⚡ Genera proposta automatica**, **Logica di lavoro**, riquadro **Tempistiche di programmazione** (inizio, scarico nella 4ª settimana, cambio scheda dopo 6 settimane, tutto modificabile), warm-up, **sedute**, cool-down, volume settimanale, **legenda**.

- **Split**: Full Body, Upper/Lower, Push/Pull/Legs, **Push/Pull** (gambe incluse: spinta + quadricipiti / tirata + femorali), **Push/Pull solo parte alta**, **Upper/Lower + Full Body**, **Arnold split** (petto e dorso · spalle e braccia · gambe), Monofrequenza e **Personalizzato**: scegli il tipo di ogni seduta (Full Body, Upper, Lower, Push, Pull, Legs, Push + gambe, Pull + gambe, Petto e dorso, Spalle e braccia, Petto e tricipiti, Dorso e bicipiti, Spalle e core, Braccia, Glutei e femorali).
- **Tendina «⇅ Varia esercizio»** sotto ogni esercizio: da 5 a 8 alternative della libreria compatibili con livello, PAR-Q, test e infortuni (prima «stesso movimento», poi «stesso muscolo o pattern»), più «Altro dalla libreria…». Serie, ripetizioni, RPE e recupero restano se il tipo di esercizio è lo stesso.
- **Ogni esercizio è una scheda** che si legge per intero, senza scorrere in orizzontale: nome e tendina, serie, ripetizioni, RPE, recupero; carico target, pattern, muscolo; note esecutive a tutta larghezza; tasti ✦ ⇄ × sempre visibili.
- **Riscaldamento e defaticamento**: elenco di esercizi della libreria (massimo 10 minuti ciascuno) con dosaggio e minuti modificabili, tendina «Varia», «+ Aggiungi esercizio», «Libreria esercizi» e totale dei minuti (avviso oltre i 10).

- **Selezione automatica**: incrocia obiettivi multipli, sport o gara, gruppi prioritari, livello, PAR-Q, carico degli sport extra e test funzionali. Ai principianti propone di preferenza macchine e multiarticolari semplici (linee guida del manuale CSEN).
- **Prescrizione**: serie, ripetizioni, **RPE**, **carico target (%1RM / RIR)** con i kg (≈) calcolati dal 1RM stimato quando c'è, recupero.
- **Tabella per seduta**: esercizio, pattern, muscolo, serie, ripetizioni, RPE, carico target, recupero, note esecutive (postura e respirazione). Niente colonna Kg: i kg, se calcolati, sono nel carico target.

## Editor modulare interattivo (nuovo)
Voce **Editor schede** nel menu, oppure «Modifica nell'editor» da una scheda salvata, o «Editor scheda» dal dettaglio atleta.
- In alto gli **atleti come pulsanti**: un clic per passare da uno all'altro (se ci sono modifiche non salvate chiede conferma). Con più di 6 atleti compare la ricerca.
- Menu **Scheda** per scegliere quale scheda dell'atleta aprire; «+ Scheda vuota» o «⚡ Generatore».
- **Sedute come schede** (Seduta 1 · Upper A, Seduta 2 · Lower A…), più «+ Seduta», «Duplica seduta», «Elimina seduta».
- Esercizi a schede leggibili per intero (come nel generatore), con la tendina **«⇅ Varia esercizio»**.
- **Riscaldamento e defaticamento** come elenco di esercizi (massimo 10 minuti), con «Scrivi in automatico».
- **Celle modificabili** direttamente: esercizio, serie, reps, RPE, recupero, carico target, note, pattern, muscolo. Scrivendo un esercizio della libreria, le altre celle si compilano da sole.
- Righe: ↑ ↓ per riordinare, ⇄ per sostituire dalla libreria, × per togliere, SS per la superserie con la riga sopra.
- **+ Aggiungi esercizio**, **Libreria esercizi** e **+ Aggiungi blocco**: superserie (spinta + tirata, gambe, braccia), triserie/circuito, blocco esplosivo, core, finisher con trasporto, mobilità, blocco vuoto, oppure una **seduta completa** (Full Body, Upper, Lower, Push, Pull, Legs, Petto e tricipiti…). Gli esercizi sono scelti dal profilo dell'atleta.
- **Salva scheda** aggiorna la scheda esistente; **Salva come nuova** ne crea una copia. «Anteprima · Stampa · Excel» esporta anche le modifiche non ancora salvate.

## Rinnovo costruttivo della scheda (nuovo)
Quando la scheda scade (o dopo la seduta di rivalutazione con i test aggiornati) il pulsante **«♻ Rinnova scheda»** prepara la scheda nuova partendo da quella vecchia. Si trova nella scheda salvata, nell'editor («♻ Rinnova») e in home, accanto a ogni «Cambio scheda» nel riquadro delle scadenze. La scheda nuova si apre nell'editor, da controllare e salvare; quella vecchia resta nello storico (la nuova ricorda da quale viene).
1. **Schemi motori**, non singoli esercizi. Catene di rotazione:
   - spinta orizzontale: panca piana → panca inclinata manubri → dip alle parallele;
   - trazione orizzontale: rematore con bilanciere → pulley basso → rematore manubrio;
   - spinta verticale: military press → push press → lento manubri seduto;
   - trazione verticale: trazioni alla sbarra → lat machine presa supina → pullover ai cavi (pulldown a braccia tese);
   - accosciata: squat → hack squat → Bulgarian split squat;
   - cerniera d'anca: stacco da terra → stacco rumeno → hip thrust.
   Ogni esercizio ruota dentro il suo schema (o sullo stesso muscolo per i complementari), con lo stesso numero di esercizi per schema; lo stesso esercizio vecchio diventa lo stesso esercizio nuovo in tutte le sedute.
2. **Variazione**: dalla macchina ai pesi liberi o ai cavi, angolo della panca o presa diversi; con un'asimmetria nello screening (Single Leg Squat, Thomas o Shoulder Mobility diversi tra destra e sinistra) vince la variante monopodalica nell'accosciata e nella cerniera. Esercizi già usati nella scheda vecchia penalizzati.
3. **Mesociclo**: forza (4×6 all'80% 1RM, RIR 2) → ipertrofia (3×10–12, RIR 1–0) e viceversa, riconosciuto dalle ripetute medie dei fondamentali (scelta automatica o a mano). Kg calcolati dal 1RM quando c'è. Over 55: massimo 3 serie e RIR 2–3; principianti e PAR-Q con le regole di sempre.
4. **Diario degli ultimi 30 giorni** (dal link dell'atleta, serve il cloud):
   - fastidi segnalati → stato «fastidio» sulla zona: varianti vincolate e niente carichi assiali (spalla: shoulder press ai cavi sul piano scapolare, poi landmine press);
   - 1RM stimato con Epley piatto per 3 settimane (scarico escluso, crescita sotto l'1%) → esercizio **«saturo»**, sostituito.
5. **Regola 70/30**: circa il 30% degli esercizi resta, prima i big lift (squat, panca, stacco, trazioni) e poi gli altri fondamentali, se non saturi e compatibili con infortuni e fastidi. Il 1RM di riferimento (diario, poi test, poi carico della scheda con Epley) aumenta del 2,5% nella parte alta e del 5% nelle gambe; nota sul doppio progressivo. Il restante 70% ruota.
- **Date**: la scheda nuova parte alla data di cambio di quella vecchia (o oggi, se è già passata), con la stessa durata e la stessa settimana di scarico.
- **Resoconto**: tabella Prima → Dopo con la regola applicata (⚓ ancora, ↻ rotazione, 🛡 fastidio, ⛔ saturo, = invariato) e il motivo; lo stesso testo è nella logica di lavoro della scheda nuova.
- Condizionamento, tatami, mobilità ed esercizi non in libreria restano com'erano. Catene, soglie (30%, 1%, 3 settimane, +2,5/5%) e scelte delle varianti sono indicative e vanno validate dal Personal Trainer.

## Proposte del prossimo esercizio
Nell’editor e nel generatore, quando inserisci un esercizio (scritto, dalla libreria o da una proposta), sotto la riga compaiono 5 proposte:
1. **Antagonista**, già impostato in superserie (puoi togliere la spunta);
2. **Stesso muscolo**, di solito un complementare dopo un multiarticolare;
3. **Pattern complementare**, la variante che manca nella seduta (es. dopo la panca: spinta verticale o tirata);
4. **Core e stabilità**, scelto in base al pattern;
5. **Funzionale / correttivo**: mobilità dai test, rinforzo per l’infortunio, esercizio specifico dello sport, trasporto.
Ogni campo è modificabile (con l’elenco della libreria) e «⇄ Altra» propone un’alternativa della stessa tipologia. «+ Aggiungi» lo inserisce subito dopo e propone il successivo. Il tasto ✦ su una riga apre le proposte per quell’esercizio; la spunta «Proponi a ogni esercizio» le attiva o disattiva in automatico.

## Dispense di preparazione specifica: Hyrox e judo agonistico (nuovo)
Voce **Dispense** nel menu: le due dispense consultabili (modello prestativo, 4 fasi del macrociclo, mesociclo, microciclo tipo, stazioni o qualità specifiche, sedute tipo) e l’elenco dei loro esercizi in libreria con la guida completa.
- **Anamnesi**: se il campo «Gare, competizioni o sport» contiene «Hyrox» o «judo», il generatore usa il programma della dispensa. Il nuovo campo **«Data della gara obiettivo»** serve a calcolare la fase.
- **Generatore**: lo split proposto è **«Hyrox (dispensa)»** o **«Judo agonistico (dispensa)»**, con il menu **«Fase della preparazione»**. La fase si calcola dalle settimane che mancano alla gara e si può cambiare a mano:
  - Hyrox: Base (oltre 16 settimane), Build (9–16), Specific (3–8), Taper (ultime 2);
  - judo: Preparazione generale (oltre 16), Conversione (9–16), Specificità (4–8), Taper (ultime 3).
- **Sedute della dispensa** con i dosaggi di ogni fase:
  - Hyrox: forza gambe + stazioni, forza parte alta + catena posteriore, compromised running; con 4–6 sedute si aggiungono ripetute di corsa, corsa lunga in zona 2 e riposo attivo;
  - judo: forza massima e core, ipertrofia funzionale e presa, prevenzione e mobilità, potenza esplosiva e presa, circuito specifico, HIIT e aerobico in zona 2.
- **Profilo dell’atleta**: livello, PAR-Q, test e infortuni restano validi. Un esercizio non adatto viene sostituito con un’alternativa del profilo, e la logica di lavoro elenca le sostituzioni.
- **Date chiave**:
  - Hyrox: mesociclo 3+1 (cambio scheda dopo 4 settimane, scarico nella 4ª);
  - entrambi: cambio scheda anticipato all’inizio della fase successiva;
  - in Taper: niente scarico e cambio scheda alla data della gara.
- **Editor**, «+ Aggiungi blocco»: Compromised running (Hyrox), Stazioni Hyrox (burpee + wall ball), Blocco presa (judo), HIIT judo 15/15 e 30/15.
- Glossario con i termini delle dispense (compromised running, Roxzone, zona 2, VT2, EMOM, unbroken, tapering, RFD, kumi-kata, kuzushi, uchi-komi, randori, ukemi, golden score).
- I dosaggi che la dispensa non indica sono segnati «dosaggio indicativo» e vanno validati dal Personal Trainer.

## Judo: stagione agonistica e programma di 12 settimane (nuovo)
Dalla dispensa «Proposta di workout per il judo agonistico» (due scansioni, 30 pagine). La preparazione del judo è coperta su tre orizzonti:
- **Lungo periodo (stagione):** off-season (8–12 settimane), pre-season (6–8), in-season (16–24) e transizione (2–4), oltre al macrociclo di 24 settimane della prima dispensa.
- **Medio periodo (12 settimane verso la gara):** 20 sessioni in 6 blocchi da 2 settimane:
  1. Costruzione della base (sessioni 1–3);
  2. Sviluppo della potenza (4–6);
  3. Resistenza e tecnica (7–9);
  4. Picco di performance (10–12);
  5. Preparazione alla gara (13–18);
  6. Fase di picco (19–20).
- **Breve periodo:** «Mantenimento tra le gare» per le gare minori e «Transizione · recupero attivo» dopo la gara. La dispensa descrive questi due periodi senza sedute dettagliate, quindi le sedute sono costruite da me e segnate «dosaggio indicativo».

Nel generatore, con «judo» nel campo gara dell’anamnesi:
- **Programma proposto:** se la gara è entro 12 settimane (o passata da meno di 4) viene proposto per primo lo split **«Judo: 12 settimane verso la gara»**; altrimenti il macrociclo di 24 settimane. Entrambi restano nel menu.
- **Blocco:** si calcola dalla data della gara, con cambio scheda alla fine del blocco e nella fase di picco alla gara.
- **Sedute:** ogni seduta unisce palestra e tatami (uchi-komi, nage-komi, ne-waza, randori) con i dosaggi della dispensa: % 1RM con i kg dal massimale, % del peso corporeo e recuperi.

Altre novità:
- **Libreria:** 22 esercizi nuovi (randori, uchi-komi, nage-komi, ne-waza, sprint, corsa continua e a intervalli, circuiti pesi e cardio, battle rope, agilità, salti, power push-up, power clean, strappo, slancio…). Le indicazioni «Dalla dispensa Judo 12 settimane» sono anche sugli esercizi già presenti.
- **Pagina Dispense:** terza scheda «Judo 12 settimane».
- **Editor:** nuovo blocco «Lavoro sul tatami (judo)».
- **Glossario:** periodi della stagione, shiai, tori/uke, ne-waza/katame-waza, tokui-waza.

## Judo: il metodo di allenamento 20/10 (nuovo)
Dalla dispensa «Il metodo di allenamento 20/10» (due scansioni, 40 circuiti). Voce **Dispense** → quarta scheda **«Judo 20/10»**, dopo «Judo 12 settimane».
- **Il metodo**: dal protocollo Tabata (20" di lavoro e 10" di recupero per 8 cicli, 4 minuti) ai circuiti per il judo, che alterna picchi massimali a pause brevissime.
- **Struttura**: un giro è un passaggio su tutti gli esercizi, senza pause. 4 esercizi × 2 giri = 8 intervalli, 4:00 (il tempo dell'incontro di cadetti, juniores e seniores); 5 esercizi × 2 giri = 10 intervalli, 5:00; il circuito 25 ha 3 giri (7:30), come indica la dispensa. Circuiti per seduta, recupero tra i circuiti e sedute a settimana sono «dosaggio indicativo».
- **I 40 circuiti**, con filtro per obiettivo: forza e resistenza, resistenza cardiovascolare, esplosività e potenza, core e stabilità, agilità e velocità, mobilità ed equilibrio, tachi-waza, ne-waza, presa e kumi-kata, transizioni e lotta. Ogni circuito ha esercizi (con l'esercizio corrispondente in libreria), «Il perché del circuito», «Ottimo per», materiale e durata.
- **⏱ Avvia timer 20/10** su ogni circuito: lo stesso timer a schermo intero dei randori, con il nome dell'esercizio in grande, «Poi: …» nel recupero, voce, 3 bip negli ultimi 3 secondi e «Sore made» alla fine.
- **🖨 Stampa circuiti e diario (PDF)**: i circuiti filtrati e, su una pagina a parte, il diario settimanale della dispensa (giorno, numero di circuiti, nome, serie e ripetizioni per esercizio, appunti post sessione).
- **Editor**, «+ Aggiungi blocco» → **«Circuito 20/10 (judo)»**: scegli il circuito e i giri; gli esercizi entrano collegati in circuito (serie = giri, 20", recupero 10", RPE 9). Quelli non adatti al profilo (livello, PAR-Q, attrezzi, infortuni) non vengono inseriti e il messaggio li elenca.
- **Yanagi Academy**: nei blocchi «Riscaldamento atletico», «Preparazione atletica» e «Blocco libero» il pulsante **«⚡ Circuito 20/10»** aggiunge gli esercizi con il dosaggio e le indicazioni del circuito (minuti aggiornati); il blocco ha poi **«⏱ Timer 20/10»**, che usa gli esercizi del blocco.
- **Libreria**: 10 esercizi nuovi (mountain climber, Russian twist, bear crawl, scatti con cambio di direzione, skip sul posto, roll-out con la ruota, V-up, plank con tocco delle spalle, sprawl, superman); 59 esercizi della libreria hanno l'indicazione «Dalla dispensa Judo 20/10» con i numeri dei circuiti.
- **Glossario**: Tabata, circuito 20/10, sprawl, hairi-kata, kesa-, tate- e yoko-shiho-gatame, juji-gatame.

## Corsa su strada: 5 km, 10 km, mezza maratona e maratona (nuovo)
Dalla dispensa «Manuale metodologico di corsa su strada» (corsa-periodizzazione-programmazione.pdf). Voce **Dispense** → scheda «Corsa»: modello prestativo per distanza, sedute chiave, forza e prevenzione, 4 fasi, microciclo tipo, progressione dei carichi, esercizi in libreria.
- **Anamnesi**: se il campo gara contiene corsa, podismo, running, 5 km, 10 km, mezza maratona o maratona, il generatore usa il programma della dispensa (non vale se c'è anche «Hyrox»).
- **Generatore**: 4 split, **«Corsa 5 km (dispensa)»**, **«Corsa 10 km (dispensa)»**, **«Corsa mezza maratona (dispensa)»**, **«Corsa maratona (dispensa)»**; per primo quello della distanza scritta (10 km se manca). Fasi: Generale (costruzione), Specifica (ritmo gara), Rifinitura, Tapering, calcolate dalla data della gara:
  - 5 e 10 km: oltre 10 settimane, 10–5, 4–3, ultime 2;
  - mezza: oltre 12, 12–6, 5–4, ultime 3;
  - maratona: oltre 14, 14–7, 6–4, ultime 3.
- **Sedute** dal microciclo tipo: qualità (ripetute o tempo run) + forza 30 minuti, corsa rigenerante, corsa media / fartlek + mobilità, corsa facile + allunghi, lungo / prova di gara, riposo attivo + core. 5 sedute in partenza (1 = qualità + forza, 2 = + lungo, 3 = + corsa media, 4 = + rigenerante, 6 = + riposo attivo).
- **Sedute chiave** della dispensa nella fase Specifica: 5 km 10–12 × 400 m a RG − 5"; 10 km 6 × 1000 m a RG; mezza tempo run 12–14 km a RG + 5"/10"; maratona lungo progressivo di 32 km.
- **Date chiave**: scarico nella 4ª settimana e cambio scheda dopo 4 settimane (una settimana di scarico ogni 3–4 di carico); cambio anticipato all’inizio della fase successiva; in Tapering niente scarico e cambio alla data della gara.
- **Profilo**: con un infortunio a caviglia/piede la corsa passa a bici o ellittica; i principianti fanno fartlek al posto di ripetute, tempo run e medi; il lungo progressivo diventa lungo lento.
- **Editor**, «+ Aggiungi blocco»: Allunghi + ripetute, Forza e prevenzione podisti, Pliometria bassa e soleo.
- Glossario: VO₂max, soglia anaerobica, economia di corsa, ritmo gara, deriva cardiaca, tempo run, lungo lento / progressivo, fartlek, allunghi, stiffness tendinea, ground contact time.
- La dispensa non indica serie e ripetizioni della forza né la durata delle fasi (tranne il tapering): sono «dosaggio indicativo» e vanno validati dal Personal Trainer.

## Yanagi Academy: allenamenti di gruppo e squadra (judo)
Pulsante **Allenamento di gruppo o squadre** nella Pagina iniziale → tendina → **Yanagi Academy**, con due sezioni: **Gruppi e squadre** ed **Esercizi judo**, più il pulsante **⏱ Timer randori**.

**Gruppo** («+ Nuovo gruppo o squadra» → Impostazioni):
- **Fascia d’età e livello**: Bambini (6–8 anni), Ragazzi (9–12), Esordienti (13–14), Agonisti Cadetti / Juniores / Seniores, Master, Amatori, misto. Bambini e Ragazzi: giochi, percorsi funzionali e randori di studio. Esordienti e Master: niente sovraccarichi pesanti.
- **Giorni e orari**: giorni della settimana, ora di inizio e durata (da 1 a 3 ore).
- **Calendario gare stagionali**: più gare, ognuna con data, livello, luogo e priorità. **A** = obiettivo (la periodizzazione costruisce il picco); **B** = gara minore (le sedute dei 2 giorni prima sono di mantenimento, volume al 70%).
- **Attrezzi disponibili**: coni, cerchi, corde, materassi, palle, ostacoli, panca, cinture, elastici, palla medica, kettlebell, bilanciere e manubri, sbarra, fune, materassone. Servono per la preparazione atletica e per i percorsi.
- **Atleti**: quelli in archivio (spunta) e altri nomi scritti a mano.

**Periodizzazione automatica** (dalla prossima gara A): oltre 16 settimane *preparazione generale*, 9–16 *conversione*, 4–8 *specificità*, ultime 3 *taper*, poi 3 settimane di *transizione* (saltate se la gara A successiva è entro 8 settimane). Ogni 4ª settimana è di scarico (volume 60%, non nel taper).
- **Forza**: periodo preparatorio **50% forza massima · 50% esplosiva**; conversione 40/60; periodo agonistico **30% · 70%**. La ripartizione è fatta sulle serie della preparazione atletica.
- **Taper e supercompensazione**: volume all’80%, 70%, 60% nelle ultime 3 settimane e al 50% nella settimana della gara, intensità mantenuta.

**Calendario e sedute**: calendario del mese colorato per fase (gare A e B segnate), prossime sedute, riepilogo con la ripartizione della forza, alert infortuni.

**Builder della seduta** a blocchi temporali: Rei e accoglienza, Riscaldamento atletico, Ukemi, Preparazione atletica (o Percorso funzionale per i più giovani), Tecnica e kumi-kata, Randori, Defaticamento e saluto.
- Barra «Scansione della lezione» con orari di inizio e fine di ogni blocco e totale dei minuti.
- Ogni blocco: nome e minuti modificabili, ↑ ↓ per riordinare, × per togliere, esercizi con l’elenco della libreria; «+ Aggiungi blocco» (anche blocco libero).
- **Randori**: modalità Kakari randori (attacco continuo), Ne-waza randori situazionale (6 situazioni di partenza a rotazione), Tachi-waza randori libero, misto, randori di studio; round, durata, recupero, cambio coppia, golden score finale.
- **Timer acustico** a schermo intero: «Pronti», segnale e voce «Hajime» all’inizio, 3 bip negli ultimi 3 secondi, «Matte» al recupero, tono e scritta **CAMBIO COPPIA**, «Sore made» alla fine; pausa, salta, +15 s; lo schermo resta acceso dove il browser lo permette.
- **Percorso funzionale** (settore giovanile): trascina gli attrezzi nel percorso (sul telefono si toccano), riordina le stazioni trascinandole, scegli l’esercizio di ogni stazione, giri e tempi; il timer guida i cambi di stazione.
- **Stato della seduta**: programmata, svolta, annullata, presenti, **RPE medio del gruppo** e note.

**Carico e periodizzazione**: grafico e tabella settimana per settimana con fase, % forza massima/esplosiva, sedute, minuti, **carico previsto** (UA = minuti × RPE × volume) e **carico reale** (dalle sedute svolte con l’RPE). Segnala un aumento oltre il 30% rispetto alle ultime 4 settimane piene.

**Atleti, test e infortuni**:
- Per ogni atleta: **cintura**, categoria di peso, anno di nascita.
- **Alert infortuni**: gli infortuni dell’anamnesi (atleti in archivio) e quelli aggiunti nel gruppo compaiono nel gruppo, nella seduta e sul foglio tatami, con le varianti per zona (es. lombare: niente compressione assiale; spalla: niente cadute come uke su proiezioni di spalla) e l’avviso sotto ogni esercizio che carica la zona.
- **Batteria test**: Overhead Squat, Plank, Judogi Grip Strength Test (isometrico e dinamico), Special Judo Fitness Test (con timer e indice calcolato). Registro con il confronto con il test precedente.
- **Rivalutazione** ogni 6, 7 o 8 settimane: etichette «Test iniziale da fare», «Rivalutazione tra N gg», «scaduta»; il numero di test da fare compare anche sulla scheda del gruppo.

**Esercizi judo**: database con tre categorie, **generali** (condizionali), **speciali** (judogi, cintura, elastici, gambero) e **specifici** (ukemi, tachi-waza, ne-waza, randori), con ricerca e guida «come si esegue».

**Stampa ed esportazione**:
- **🖨 Foglio bordo tatami (A4)**: foglio ad alto contrasto con orari dei blocchi, esercizi e dosaggi, randori, alert infortuni, presenze con la cintura e righe per le note.
- «Stampa calendario / PDF» (A4 orizzontale) ed **Excel** con 4 fogli: Calendario (blocchi, forza, RPE, carico), Carico settimanale, Gruppo (gare, attrezzi, atleti con cintura) e Test.
- **🖨 Stampa seduta completa (PDF)** e **🖨 Programma completo (PDF)** (dal calendario, scegli il periodo: una seduta per pagina): ogni seduta dal rei al defaticamento, blocchi con orari, ogni esercizio con orario e minuti indicativi (≈), dosaggio, note e guida all’esecuzione, materiale, alert infortuni, presenze. «Scarica file» salva la pagina HTML.

**Stemma**: lo stemma della squadra è sul riquadro «Yanagi Academy» nella tendina «Allenamento di gruppo o squadre» della Pagina iniziale (un clic apre la sezione), accanto a «Yanagi Academy» in tutte le pagine della sezione e nelle stampe.

**Atleti non in archivio**: «+ Nuovo atleta» (in Impostazioni o in «Atleti, test e infortuni») con nome, cognome, età, categoria (proposta dall’età), peso, cintura e categoria di peso facoltativa. Gli stessi dati si modificano per tutti gli atleti del gruppo.

**Note del gruppo · materiale per la preparazione**: elenco del materiale necessario alle sedute in calendario (con il numero di sedute che lo usano) e di altro materiale utile; spunti quello che hai, il resto è segnato «da procurare» (anche nel calendario e su ogni seduta). Le sedute usano solo il materiale spuntato.

**Accesso condiviso: maestro e altro utente** (nuovo):
- In Impostazioni: «Maestro · condivisione» (nome, cognome, età, grado, telefono, **email**, Telegram) e **«Altro utente · condivisione»** (nome, cognome, età, grado cintura, telefono, **email**, qualifica: Personal Trainer o altro). L’email è quella con cui la persona entra nell’app.
- Salvando il gruppo con almeno una spunta, il gruppo diventa **condiviso** (copia nel cloud in `shared/<id gruppo>`). Togliendo le spunte e salvando, l’accesso viene ritirato.
- **«📤 Condividi accesso»** (calendario e seduta): per ogni persona **link dell’app** + **PDF** del programma completo (periodo a scelta) o della seduta + **Excel** del calendario, con Condividi i file, WhatsApp, Email, Telegram o «Copia messaggio e link».
- Chi riceve il link lo apre, accede con la sua email (la prima volta «Primo accesso: crea la password» e conferma l’email con il link ricevuto) e trova il gruppo nella Yanagi Academy con la **stessa visuale del PT**: calendario, sedute, carico, atleti, test e infortuni del gruppo. Può segnare sedute svolte, presenze, RPE e note, modificare le sedute e registrare i test: le modifiche arrivano anche al PT (sedute e test si uniscono voce per voce, vince la più recente). Non vede i clienti del PT, le schede né le anamnesi; non può cambiare la condivisione né eliminare il gruppo.
- Gli infortuni dall’anamnesi degli atleti in archivio si condividono solo con la spunta «Mostra anche gli infortuni…»; quelli aggiunti nel gruppo fanno parte del gruppo.

I gruppi (con gare, atleti, cinture, infortuni del gruppo, test, materiale e maestro) sono salvati nel cloud (`users/<UID>/gruppi`), sul dispositivo e nel backup JSON. I gruppi creati prima continuano a funzionare: la vecchia gara diventa la gara A e le sedute già modificate restano come erano. Contenuti, dosaggi, minuti, coefficienti di carico e riferimenti dei test sono indicativi e vanno adattati dal tecnico.

## Cruscotto atleti: semafori, scadenzario, template e macrociclo annuale (nuovo)
Voce **Cruscotto atleti** nel menu, sotto «Atleti» (su smartphone «Cruscotto»). Quattro sezioni:

**🚦 Semafori atleti** (risk management):
- 🔴 **Rosso**: scheda scaduta, certificato medico o abbonamento scaduti, «fermo fino al» superato (verifica infortunio), rivalutazione non fatta, oppure **nessun feedback da oltre 7 giorni**. Il feedback sono i carichi o le segnalazioni dal link dell’atleta (letti dal cloud, «↻ Aggiorna») oppure «Check-in fatto oggi». Con la spunta «Si allena in presenza» il feedback non conta.
- 🟡 **Giallo**: rivalutazione e cambio scheda, test funzionali, certificato, abbonamento o cambio di fase stagionale entro 5 giorni.
- 🟢 **Verde**: scheda attiva e feedback regolari. ⚪ Senza scheda.
- Riquadri cliccabili per filtrare, ricerca, motivi su ogni atleta e azioni rapide («♻ Rinnova», «💬 Messaggio» o «Sollecita», «✓ Check-in»).

**📆 Scadenzario e rinnovi**:
- Nel dettaglio atleta **«💼 Abbonamento e appuntamenti»**: tipo (mensile, bimestrale, trimestrale, semestrale, annuale, pacchetto lezioni, altro), inizio, scadenza (calcolata dal tipo), lezioni, importo, note, prossimo **colloquio di check-in** (data e ora), prossima **rivalutazione / test**, «si allena in presenza».
- Elenco «Scaduti o da fare», «Oggi e prossimi 7 giorni», «Prossimi 30 giorni»: abbonamenti, colloqui, check-in da prenotare (ogni 14–56 giorni, scelta in alto), rivalutazioni, cambi scheda, certificati, cambi di fase.
- Azioni: 💬 WhatsApp ed ✉ Email con il messaggio già scritto, «✓ Rinnovato» (sposta l’abbonamento al periodo successivo e tiene lo storico), «📅 Prenota», «✓ Fatto», «🧪 Test», «♻ Rinnova».
- **Promemoria**: «🔔 Attiva i promemoria su questo dispositivo» mostra una notifica al giorno, all’apertura dell’app, con le scadenze di oggi e gli atleti in rosso. **«📅 Esporta nel calendario (.ics)»** porta tutte le scadenze nel calendario del telefono con un promemoria il giorno prima e la mattina stessa (abbonamenti anche 7 giorni prima): gli avvisi arrivano anche ad app chiusa. Reimportando il file le scadenze si aggiornano.
- L’abbonamento entra anche nelle scadenze della home e nello stato «In scadenza».

**🧩 Template di mesociclo** (batch programming):
- «+ Nuovo template» da un **modello pronto** (Principiante Ipertrofia Full Body 3 giorni, Donna ginoide 4 giorni, Master 60+ Longevity, Intermedio Forza Upper/Lower, Adattamento anatomico, Forza e ipertrofia, Definizione, Travel / outdoor) o da una **scheda salvata** («🧩 Salva come template» nella scheda: restano esercizi e dosaggi, non i kg, il cardio e le note sull’atleta).
- **«👥 Assegna»**: data di inizio, atleti da spuntare (filtri: senza scheda attiva, principianti, Over 55, in rosso), dosaggi «del template» o «ricalcolati sul profilo». Per ogni atleta si crea una scheda salvata adattata: esercizi esclusi da infortuni e fastidi (varianti sicure), attrezzi, livello, PAR-Q o test sostituiti con alternative dello stesso movimento o muscolo (o tolti se non ce n’è una), kg dal suo 1RM, regole Over 55; principianti e PAR-Q con un «Sì» sempre ricalcolati. Date: durata del template, anticipate alla fine di uno stop per infortunio o all’inizio della fase stagionale successiva. Il riepilogo elenca le sostituzioni e apre ogni scheda nell’editor.

**📅 Stagioni e macrociclo** (periodizzazione annuale):
- Fasi standard da settembre ad agosto: **Autunno** (adattamento e ricondizionamento: 3×10–12 al 60–67% 1RM, mobilità e stabilità), **Inverno** (forza massima e ipertrofia: 4×5–8 al 75–85% 1RM), **Primavera** (definizione: 3×8–10 al 70–75%, recuperi brevi, superserie, finisher), **Estate** (mantenimento e Travel Gym: volume −30%, intensità mantenuta), **Fine estate** (ultime 2 settimane di agosto: transizione e scarico attivo).
- Per ogni atleta «📅 Macrociclo» (dettaglio atleta o sezione Stagioni): barra dei 12 mesi con le schede, date, obiettivi, «dove si allena» (palestra oppure outdoor / viaggio con gli attrezzi) e note di ogni fase. Le fasi si ripetono ogni anno. «Attiva il macrociclo standard per N atleti» lo attiva per tutti quelli senza.
- **Generatore**: nuovo menu «Fase del macrociclo annuale» (fase in corso, una fase a scelta, scheda da viaggio, nessuna). La fase decide obiettivi, prescrizioni, attrezzi e nome della scheda; per una fase futura la scheda parte dalla sua data; il cambio scheda si allinea all’inizio della fase successiva (in fine estate niente scarico). Le dispense Hyrox, judo e corsa hanno la precedenza.
- **🧳 Scheda da viaggio**: mare, montagna, hotel o solo corpo libero, attrezzi da spuntare, 1–4 settimane senza scarico; solo esercizi eseguibili con quegli attrezzi, prescrizioni di mantenimento. Non cambia gli attrezzi predefiniti dell’atleta.
- **Nutrizione**: un piano nuovo propone la fase calorica della stagione (primavera definizione, inverno ipertrofia, altrimenti mantenimento).
- Dati nel cliente (`mac`, `abb`, `ckp`, `ckpo`, `rival`, `pres`); i template sono nelle schede con atleta `__tpl`: cloud, dispositivo e backup come sempre. Le regole di Firestore non cambiano.
- Le notifiche push vere (anche ad app chiusa, senza calendario) e l’invio automatico dei messaggi agli atleti richiedono un server (Firebase Cloud Functions, piano a pagamento Blaze): qui i messaggi partono con un tocco da WhatsApp o email e gli avvisi arrivano dal calendario. Fasi, percentuali e soglie sono indicative e vanno validate dal Personal Trainer.

## Prontezza (wearable) e gamification (nuovo)
**⚡ Ready-to-Train Index** (Cruscotto atleti → «⚡ Prontezza» e pagina della scheda dell’atleta):
- **Check-in di prontezza** sul link della scheda («Fai il check-in di oggi»): ore e qualità del sonno, stress 1–5, indolenzimento 1–5, FC a riposo, HRV, passi. Il PT lo inserisce per chi si allena con lui («+ Check-in»).
- **Dati dello smartwatch** («⌚ Collega lo smartwatch»):
  - iPhone (Apple Watch o orologi che scrivono in Salute: Garmin, Oura, Polar…): un **Comando rapido** legge FC a riposo, HRV, sonno e passi da Salute e apre l’indirizzo `…#a=<codice>&hr=..&hrv=..&sh=..&stp=..`; i valori entrano nel check-in di oggi. Si può far partire ogni mattina con un’automazione.
  - Android, Garmin Connect, Oura, Polar o un foglio: **import CSV** (riconosce data, passi, FC a riposo, HRV, ore e punteggio del sonno). Anche il PT può importare un CSV per un atleta.
  - Il collegamento diretto agli account Garmin, Oura e Strava richiede un server (OAuth): non è possibile con un sito su GitHub Pages. Strava non fornisce sonno e HRV.
- **Indice 0–100**: HRV (30%) e FC a riposo (25%) rispetto alla media personale degli ultimi 28 giorni (servono 3 giorni; prima vale la FC a riposo dell’anamnesi), sonno (25%), stress (12%), indolenzimento (8%). Segnali: HRV sotto l’85% della media, FC a riposo +5 bpm, meno di 5 ore e mezza di sonno, stress 4–5.
- **Auto-regolazione della seduta di oggi**: 🟢 70+ come da scheda; 🟡 50–69 (o un segnale) −1 serie su complementari e isolamenti; 🔴 sotto 50, due segnali o FC +7 bpm: −1 serie per esercizio (minimo 1), RPE −1, niente cedimento né test massimali. Sul telefono le serie si riducono da sole («oggi 3 ⚡»); l’atleta può scegliere «Allenamento completo». Vale solo per oggi.
- Lato PT: indice, valori, segnali e andamento di 14 giorni per ogni atleta; «Prontezza bassa» nei semafori (giallo) e nel dettaglio atleta; il check-in dell’atleta conta come feedback.
- Dati: atleta in `link/<codice>/r/rt` (stesse regole di Firestore di `r/log`), PT in `u.rt`.

**🏆 Record, badge e classifiche** (Cruscotto atleti → «🏆 Record e classifiche» e «🏅 I tuoi traguardi» nella pagina dell’atleta):
- **Record personali**: 1RM stimato (Epley) dai kg e dalle ripetizioni segnati nel link, confrontato con i test 1RM e con le settimane precedenti di tutte le schede.
- **Badge**: primo allenamento, 10/25/50/100 allenamenti, primo record e 10 record, squat al peso corporeo e 1,5 ×, panca al peso corporeo, stacco 2 ×, 4/8/12/26 settimane consecutive di check-in (del PT o di prontezza), 7 giorni di prontezza di fila.
- **Celebrazione sul telefono dell’atleta** appena spunta la serie del record o raggiunge un traguardo (finestra 🎉, vibrazione), una sola volta.
- **PT**: «Nuovi traguardi» degli ultimi 30 giorni con «💬 Congratulati» (WhatsApp con il messaggio già scritto); **classifica** per allenamenti (30 giorni), settimane di check-in di fila, record del mese, forza relativa (big 3 / peso), traguardi; «📤 Condividi la classifica» (top 10, di default solo nome e iniziale). Un clic sull’atleta mostra badge e migliori 1RM.
- Il check-in «Fatto oggi» ora tiene lo storico (`u.ckh`). Senza cloud i carichi del link non arrivano al PT: contano check-in e prontezza.

## Sezione nutrizionale (nuovo)
Voce **Sezione nutrizionale** nel menu, sotto «Schede allenamento» (su smartphone «Nutrizione»). È facoltativa: il piano si crea per l’atleta quando serve, di solito dopo la scheda, e si può collegare a una sua scheda. Si apre anche dal dettaglio atleta («Sezione nutrizionale») e dalla scheda salvata («🥗 Piano alimentare»: apre il piano collegato o ne crea uno).
- **Impostazione**: titolo in stampa («Alimentazione SARA»), data, scheda collegata, «Redatto o validato da», esclusioni (vegetariano, vegano, senza latticini, glutine, pesce, uova, frutta a guscio) e note su allergie e gusti.
- **Fabbisogno**: peso, altezza, età e sesso dall’anamnesi (modificabili nel piano); metabolismo basale con Mifflin-St Jeor; livello di attività automatico dalle sedute della scheda, dagli sport extra e dal cardio (o scelto a mano); fase Ipertrofia (+10/15%, proteine 1,6–2,2 g/kg, grassi 0,8–1,2), Definizione (−15/25%, proteine 2,0–2,4, grassi 0,5–0,8 e almeno il 15–20% delle calorie), Forza massima o Mantenimento (100%). Carboidrati = calorie restanti, con avviso se escono dal riferimento della fase. Acqua 30–35 ml/kg (e 1 ml per kcal), proteine per pasto 0,25–0,40 g/kg con 1,5–3 g di leucina.
- **Ripartizione dei pasti** (ISS): colazione 20%, spuntino 5%, pranzo 25%, merenda o pre-allenamento 10%, post-allenamento 5%, cena 30%, più «Prima di dormire» (caseina 30–40 g). Pasti attivabili, percentuali e orari modificabili.
- **⚡ Genera lo schema dai riferimenti**: per ogni pasto opzioni «veloci» A, B, C e, a pranzo e cena, «Crea il tuo piatto» (scegli un carboidrato · aggiungi una proteina · condimento · arricchimenti), come lo schema del nutrizionista. Le grammature seguono calorie e proteine del pasto; le esclusioni sostituiscono gli alimenti (es. latte → bevanda di soia, carne → tempeh o seitan).
- **Modifica**: ogni alimento con quantità, testo in stampa facoltativo e alternativa «oppure»; «⚖ Equivalenze» porta le fonti del piatto agli stessi grammi di carboidrati o proteine della prima riga (60 g di riso ≈ 120 g di gnocchi ≈ 240 g di patate); «⚡ Adatta all’obiettivo del pasto»; calorie e macro di ogni opzione con il colore rispetto all’obiettivo. Gli alimenti non in elenco si aggiungono con i valori dell’etichetta.
- **Stampa e PDF**: foglio A4 con la tabella dei pasti come nella foto. **«🖨 Stampa · PDF»** (in fondo al piano, nel riquadro «Stampa e invio» e dopo il salvataggio) apre **«Cosa vuoi stampare?»**: *Solo il menu settimanale* (lunedì–domenica con le opzioni A e B, titolo e disclaimer), *Piano completo* (file intero) oppure *Personalizzata* con le sezioni da spuntare (fabbisogno e calorie, opzioni dei pasti, menu settimanale, indicazioni generali, indicazioni personalizzate, consigli di cucina fit, note). Poi «Anteprima · Stampa», «Scarica PDF» o «📤 Condividi PDF». La scelta resta nel piano (`P.ps`) e vale anche per il PDF inviato e per quello che l’atleta scarica dal link; il disclaimer esce sempre.
- **Ricette fit** (dalla «Dispensa pratica di cucina fit & varietà alimentare», nuovo): 14 ricette, cioè colazioni (pancake proteici all’avena, frullato banana e cacao, toast dolce alla ricotta), spuntini (yogurt greco bowl, snack salato, centrifugato), cucine dal mondo (fajita bowl Tex-Mex, wok di gamberi e soba, pita con hummus, farfalle alla crema di ricotta), pranzi e cene (tacchino al limone, merluzzo alla mediterranea, pesce spada e patate novelle) e pre-sleep ISSN.
  - Con la spunta «🍳 ricette fit» (attiva nei piani nuovi) «⚡ Genera lo schema» aggiunge a ogni pasto la sezione **«Ricette fit»**: 3 ricette a colazione, pranzo e cena, 2 negli spuntini, senza ripeterle tra i pasti finché ce ne sono altre.
  - In ogni pasto **«🍳 Aggiungi una ricetta fit»** apre il ricettario e inserisce la ricetta scelta.
  - Le grammature si adattano alle calorie del pasto. Con le esclusioni gli alimenti vengono sostituiti e il titolo dice la variante (es. «Merluzzo alla mediterranea · variante con tofu»).
  - Ogni ricetta ha il campo «Preparazione e spezie», che esce in stampa e nel PDF.
  - 12 alimenti nuovi: pasta integrale, soba, pita integrale, farro, riso venere, cacao amaro, ricotta magra, merluzzo, pesce spada, gamberi, mandorle, noci.
- **Menu settimanale** (nuovo): 7 giorni con un pasto preciso per ogni giorno, composto dalle opzioni dei pasti (veloci, ricette fit, alternative «oppure» e tutte le combinazioni di «Crea il tuo piatto», più legumi, uova e salmone a pranzo e cena se non esclusi), con le grammature di ogni pasto.
  - Varietà: mai lo stesso piatto nello stesso pasto due giorni di fila né a pranzo e cena; tra pranzi e cene pesce 2–3 volte, legumi almeno 2, carne rossa e salumi al massimo 2, uova al massimo 3 (riferimenti indicativi). Riepilogo con i conteggi e le calorie di ogni giorno (verde entro ±10%).
  - Giorni a schede (Lunedì… Domenica): ogni pasto si cambia dall’elenco, con «⇄ Altra» (a ogni tocco una proposta diversa) o modificando alimenti e grammature. «⚡ Genera lo schema» rifà anche il menu; «Rigenera il menu settimanale» rifà solo i 7 giorni.
  - In stampa e PDF la tabella «Menu settimanale»; spunta «In stampa solo il menu settimanale» per togliere le opzioni A, B, C.
- **Invio all’atleta** (nuovo): dopo il salvataggio «📤 Invia all’atleta (WhatsApp · email)» (anche «Salva e invia» nella barra in fondo). WhatsApp al numero dell’anamnesi, Email, Gmail, Condividi il PDF (telefono), Scarica PDF, Copia messaggio.
  - Con l’accesso al cloud il messaggio contiene il **link personale del piano** (`#a=<codice>`, documento `link/<codice>` con `ty: 'nut'`): l’atleta apre solo il suo piano, senza password, vede il menu del giorno (giorni a schede, «oggi» evidenziato), il piano completo e scarica il PDF. È sempre aggiornato: salvando il piano l’atleta vede la versione nuova. «Disattiva link» / «Riattiva link»; eliminando il piano il link viene cancellato.
  - Senza cloud il PDF si scarica e si allega con 📎 alla chat o all’email già aperte.
  - Le regole di Firestore non cambiano (blocco `link` della fase 21).
- **Piatto bilanciato e porzioni**: in «Crea il tuo piatto» la regola del piatto unico (carboidrati 25–35%, proteine 25–30%, verdure 35–50%, grassi 5–10%); tendina «Porzioni standard ISS». Spunta di stampa «consigli di cucina fit» (piatto bilanciato, cereali in batch, proteine pronte, spezie al posto del sale).
- **Disclaimer di compliance (art. 348 c.p.)**: il testo completo della specifica è nell’editor ed esce sempre in fondo alla stampa e al PDF.
- **Dispense**: nuova scheda «Cucina fit» con inquadramento normativo, porzioni ISS, piatto fit, cucine dal mondo, ricettario, pre-sleep e meal prep.
- **Dati**: nel cliente, campo `nut` (cloud, dispositivo e backup JSON). Le regole di Firestore non cambiano.
- Valori nutrizionali degli alimenti, scelte di sostituzione e modelli dei pasti sono indicativi. In Italia un piano alimentare personalizzato spetta a medico, dietista o biologo nutrizionista: la sezione serve a trascrivere e organizzare il loro piano o a dare indicazioni generali.

## Eliminare una scheda o un piano inserito per errore (nuovo, fase 44)
- **Schede e sedute singole**: pulsante **🗑** accanto a ✏ su ogni riga dell’elenco, **«🗑 Elimina scheda»** nella scheda salvata e **«🗑 Elimina»** in fondo all’editor (con modifiche non salvate chiede conferma). Resta anche «Elimina» in alto per eliminarne più di una insieme.
- **Piani alimentari**: pulsante **🗑** su ogni piano dell’elenco dell’atleta; resta «Elimina» in fondo al piano aperto.
- Prima di eliminare compare sempre la conferma con nome, atleta e data. Se la scheda ha il link dell’atleta, l’avviso dice che il link smette di funzionare e i carichi segnati vanno persi; per una scheda svolta suggerisce di segnarla come terminata invece di eliminarla.
- Eliminando una scheda, i piani alimentari collegati restano senza scheda collegata. Eliminando un piano, il suo link viene cancellato. Eliminazione dal dispositivo e dal cloud; non si può annullare (resta il backup JSON).

## Pagina dell’atleta più semplice (nuovo, fase 49)
Nella pagina della scheda che l’atleta apre dal link non ci sono più:
- il pulsante «⌚ Carica i dati dell’orologio» con «Come si esportano?», in alto, in «🗓 Le mie attività» e nella tendina «❤️ Cardio della settimana»;
- il pulsante «⌚ Apple Watch o Garmin» (import dei file, guida dal telefono, automatico ogni sera) e la riga «Orologio automatico attivo»;
- il riquadro «⚡ Prontezza di oggi» con «Fai il check-in di oggi» e «⌚ Collega lo smartwatch».
Le serie non si riducono più da sole in base alla prontezza (lo scarico della settimana di deload resta). L’atleta continua a segnare a mano le attività e le uscite di cardio. Lato PT non cambia niente: Diario attività, import Garmin dal PT, check-in e prontezza del PT restano. Dati e regole di Firestore invariati.

## Pulsante diretto «⌚ Carica i dati dell’orologio» per l’atleta (nuovo, fase 48)
- Nella pagina della scheda dell’atleta (link), in alto sotto la settimana, il pulsante giallo grande **«⌚ Carica i dati dell’orologio»**: un tocco apre subito la scelta dei file del telefono (CSV, FIT, ZIP, TCX o GPX di Garmin Connect, anche più insieme), senza finestre intermedie. Sotto compare l’esito («✓ Importate N attività…», «Queste attività erano già importate», oppure il motivo se il file non va).
- Accanto, «Come si esportano?» apre la guida (dal telefono passo passo, automatico con iPhone, guida completa).
- Lo stesso pulsante anche in «🗓 Le mie attività» e nella tendina «❤️ Cardio della settimana».
- Le attività vanno nel diario dell’atleta e arrivano al PT come prima (`link/<codice>/r/ax`); le uscite di cardio si aggiornano anche nel riepilogo della tendina. Regole di Firestore invariate.

## Import Garmin dal telefono dell’atleta: correzioni (nuovo, fase 47)
- **File selezionabili su iPhone e Android**: il selettore non limita più le estensioni (su iPhone i file .fit, .gpx e .tcx comparivano grigi e non si potevano scegliere). Il tipo si riconosce dal contenuto: un FIT o uno ZIP senza estensione (come capita scaricandoli dal telefono) viene letto lo stesso.
- **Pulsante in cima**: nella finestra «⌚ Apple Watch o Garmin» il pulsante giallo-bordato **«📥 Carica i file dell’orologio»** è il primo elemento, con l’esito subito sotto («✓ Importate N attività: le trovi in «🗓 Le mie attività» e arrivano al tuo PT»). Lo stesso nel Diario attività del PT.
- **Guida «📱 Dal telefono, passo passo»**: l’app Garmin Connect non esporta file; si apre connect.garmin.com nel browser (versione desktop) → Attività → Tutte le attività → Esporta CSV → si sceglie il file da Download. Poi l’opzione automatica per iPhone e la guida completa (chiusa).
- **CSV con data gg/mm/aaaa hh:mm**: l’ora è letta correttamente (prima diventava 12:00).
- **File delle attività scelto nel posto sbagliato** (riquadro prontezza): le attività vengono importate nel diario invece di dare errore.
- Lo stesso file si può riscegliere; le attività già presenti non si duplicano. Regole di Firestore invariate.

## «Cardio della settimana» come pulsante per segnare le uscite (nuovo, fase 46)
- Nella **pagina della scheda dell’atleta** (link) e nella **scheda salvata** dell’app del PT, «❤️ Cardio della settimana» è un **pulsante giallo**: un tocco apre la tendina (sotto il titolo il riepilogo della settimana: uscite, km, minuti).
- Nella tendina: il cardio programmato con i km fatti rispetto a minimo e massimo, la velocità e la FC consigliate; il modulo **«+ Segna un’uscita di cardio»** con giorno, **tipologia** (corsa, camminata, trekking, bici, tapis roulant, cyclette, ellittica, vogatore, nuoto, air bike, SkiErg, stair climber, corda, altro), **intensità** (zone 1–2, 2–3, 3–4, intervalli), ora di inizio, **durata**, **km**, **velocità media** (calcolata da km e durata, oppure scritta: allora si calcolano i km), **passo o ritmo** (min/km, min/100 m nel nuoto, min/500 m al vogatore), **FC media e massima**, RPE, dislivello, calorie e note; l’elenco delle uscite della settimana (‹ ›) con ✏ e ×.
- **Salvataggio**: dall’atleta nel suo diario (telefono e `link/<codice>/r/ax`, arriva al PT e conta come feedback); dal PT in `u.ax` (cloud, dispositivo e backup). Le uscite compaiono anche in «🗓 Le mie attività» e nel Diario attività e contano per km minimi e massimi, ACWR e semafori.
- In stampa, PDF ed Excel resta la tabella del cardio programmato. Nuovi campi delle attività: `vm` (velocità media km/h) e `zn` (intensità). Regole di Firestore invariate.

## Sezione nutrizionale: scelta evidente dello schema «Crea il tuo piatto» (nuovo, fase 45)
- Nel piano alimentare, **subito dopo il 📝 Questionario alimentare**, il riquadro giallo **«🍽 Tipo di schema del piano»** con due pulsanti grandi: **«Solo «Crea il tuo piatto»»** e **«Schema completo»** (quello attivo è giallo con ✓). Un clic rifà lo schema con le grammature dell’obiettivo della dieta (fase del piano). Il menu «Tipo di schema» in «Ripartizione dei pasti» resta e va di pari passo.
- Nell’elenco dei piani dell’atleta, accanto a «+ Nuovo piano», il pulsante giallo **«🍽 Nuovo piano · solo «Crea il tuo piatto»»** crea il piano direttamente in questa modalità (anche dopo il questionario applicato).
- Se mancano peso, altezza, età o sesso (e non sono scritte le calorie), il riquadro avvisa che le calorie non si calcolano e le grammature non seguono l’obiettivo.
- Dati invariati (`pm: 1` nel piano); regole di Firestore invariate.

## Sezione nutrizionale: piano solo «Crea il tuo piatto» (nuovo, fase 43)
- In «Ripartizione dei pasti» il menu **«Tipo di schema»**: *Completo* (opzioni veloci A, B, C, ricette fit e «Crea il tuo piatto», come prima) oppure **«Solo «Crea il tuo piatto» in ogni pasto»**. Scegliendolo lo schema si rifà da solo.
- Ogni pasto attivo diventa un piatto da comporre: **scegli una fonte di carboidrati · aggiungi una fonte proteica · condimento (o «completa con») · a tuo gusto puoi arricchire il piatto con aromi, spezie, verdure**. Colazione (avena, pane integrale, fette biscottate, cereali · yogurt greco, latte proteico, albume, fiocchi di latte, ricotta magra), spuntino e merenda, dopo l’allenamento, pranzo e cena (riso, pasta integrale, farro, quinoa, patate, pane · carne bianca, pesce, carne rossa magra, legumi, uova, tofu), prima di dormire (solo la fonte proteica).
- **Grammature dall’obiettivo della dieta**: calorie e proteine di ogni pasto vengono dalla fase (Dimagrimento, Definizione, Ricomposizione, Mantenimento, Forza, Ipertrofia). Proteina fino a 0,5 g/kg per pasto, condimento pari a una quota dei grassi del pasto (45% in dimagrimento e definizione, 60% in ipertrofia), verdure di pranzo e cena per fase (200 g dimagrimento/definizione, 150 ricomposizione, 120 mantenimento, 100 forza, 80 ipertrofia), carboidrati per le calorie che restano. Le alternative di ogni gruppo sono equivalenti (stessi grammi di carboidrati o di proteine), con porzioni massime realistiche (es. uova fino a 3, legumi fino a 250 g) e mezze porzioni per frutta e gallette.
- Cambiando la fase le grammature si ricalcolano. Nell’editor e in stampa compare la regola del piatto della fase («Come usare il piano»); le verdure minime escono come riga a sé.
- Il menu settimanale si compone dalle combinazioni dei piatti (i piatti del ricettario sono spenti in questa modalità e si possono riattivare).
- Dati: nel piano `pm: 1`; nelle sezioni `pm`, `cl` (etichetta del condimento). Regole di Firestore invariate.

## Sezione nutrizionale: dimagrimento collegato all’allenamento (nuovo, fase 42)
- **Fase «Dimagrimento (obiettivo di peso)»** nel piano alimentare: riquadro «🎯 Obiettivo di dimagrimento» (spunta o menu «Fase») con peso attuale, peso obiettivo o kg da perdere, ritmo (automatico da BMI ed età, oppure 0,5 / 0,7 / 1% a settimana) e data del cliente: gli stessi campi e calcoli della scheda (settimane, traguardo, diet break, tappe per scheda, avvisi).
- **Calorie dall’obiettivo**: TDEE − deficit del ritmo scelto (kg a settimana × 7.700 / 7), al massimo il 25% del TDEE; proteine e grassi come in Definizione. Con calorie scritte a mano l’app mostra il deficit reale e i kg a settimana che ne derivano.
- **Collegamento con la scheda** (spunta «Stesso obiettivo nella scheda di allenamento», attiva di default con una scheda collegata): salvando il piano l’obiettivo va nella scheda collegata; salvando la scheda (editor) va nel piano collegato in fase Dimagrimento. «↻ Riprendi l’obiettivo dalla scheda» nel piano e «↻ Riprendi dal piano alimentare» nel generatore e nell’editor quando i due obiettivi sono diversi.
- **Piano nuovo**: parte in fase Dimagrimento se la scheda collegata ha l’obiettivo di dimagrimento, o se l’atleta ha l’obiettivo Dimagrimento e un obiettivo di peso già salvato. Il generatore e una scheda nuova nell’editor attivano l’obiettivo di dimagrimento se il piano alimentare attuale è in fase Dimagrimento.
- **Stampa, PDF e link del piano**: sotto il fabbisogno la riga «Obiettivo: da … a … kg, circa … kg a settimana · traguardo indicativo».
- Il questionario con obiettivo «Definizione» non toglie la fase Dimagrimento.
- Dati: nel piano `dim` (pa, po, rt, dd, lk) e `fase: 'dim'`; nel cliente `dimo` (condiviso con la scheda). Regole di Firestore invariate.

## Sezione nutrizionale: questionario alimentare e menu A/B (nuovo, fase 35)
**📝 Questionario alimentare** (anamnesi nutrizionale in 6 blocchi) nel piano alimentare, sotto «Impostazione». Resta nel profilo dell’atleta (`u.nq`) e vale anche per i piani successivi; un piano nuovo lo applica da solo.
1. **Dati biometrici e salute**: sesso, età, peso e statura dall’anamnesi; % massa grassa (plicometria, BIA, stima) con la massa magra calcolata; terapie e farmaci, contraccettivi orali, farmaci che alterano metabolismo o ritenzione; allergie e intolleranze con diagnosi (celiachia, lattosio, proteine del latte, frutta a guscio, arachidi, crostacei, pesce, uova, soia).
2. **Lavoro, orari e allenamento**: lavoro sedentario, moderato o pesante (NEAT), turni, sveglia e ora di andare a letto (ore di sonno), quando ci si allena (mattina presto, pausa pranzo, tardo pomeriggio, sera), ora esatta, durata, giorni di allenamento.
3. **Abitudini e gusti**: onnivoro, vegetariano, vegano, pescetariano, keto/low-carb; alimenti non graditi e preferiti (dall’elenco degli alimenti) più testo libero; alcolici, caffè, bevande zuccherate, acqua bevuta oggi.
4. **Logistica e cucina**: pranzi fuori casa a settimana (schiscetta o bar/mensa), tempo per cucinare (meno di 15 minuti, 30 minuti, meal prep), strumenti (microonde, piastra, friggitrice ad aria, frullatore, forno).
5. **Storia alimentare e fame**: diete pregresse e risultati, momenti di fame (mattina, tardo pomeriggio, dopo cena, stress), gonfiore (legumi, latticini, pane e pasta, verdure crude, bevande gassate).
6. **Obiettivo del mesociclo**: definizione, ipertrofia, ricomposizione corporea, mantenimento.

Il riquadro **«Cosa cambia nel piano»** elenca le conseguenze; **«⚡ Applica al piano e rigenera»**:
- esclusioni (nuove: pescetariano, senza lattosio, crostacei, arachidi, soia, con alternative come latte e yogurt senza lattosio, bevanda di riso o d’avena), alimenti non graditi esclusi e preferiti più frequenti;
- fase dall’obiettivo (nuova fase **Ricomposizione corporea**: −5% del TDEE, proteine 2,0–2,4 g/kg), livello di attività con il NEAT (+0,1 moderato, +0,2 pesante);
- **orari dei pasti** dal risveglio, dal sonno e dall’allenamento: pasto pre-allenamento, post-allenamento solo se nessun pasto principale cade entro 90 minuti dalla fine, «Prima di dormire» se tra cena e sonno ci sono almeno 4 ore (o 2 con la fame dopo cena); digiuno notturno calcolato;
- menu settimanale: niente post-allenamento nei giorni di riposo, pranzi fuori casa dal lunedì (piatti da schiscetta, oppure da bar o mensa con l’indicazione per sceglierli), precedenza ai piatti sotto i 15 minuti, niente frullati senza frullatore, legumi meno frequenti con il gonfiore, merenda più proteica con la fame pomeridiana.
- **Indicazioni personalizzate** in stampa, PDF e link (spunta in «Stampa e invio»): acqua rispetto a quella bevuta oggi, alcol, caffè, bevande zuccherate, sonno, pasto pre-allenamento, fuori casa, poco tempo, fame, digestione, condizioni dell’anamnesi (ipertensione: sale; osteoporosi: calcio e vitamina D; sarcopenia: proteine a ogni pasto). Terapie, farmaci e diete pregresse restano solo al PT.

**📲 Fallo compilare all’atleta**: il messaggio (WhatsApp, email) contiene il link personale del piano; l’atleta vede solo il questionario (il piano resta nascosto), lo compila sul telefono e preme «Invia al mio PT» (`link/<codice>/r/nq`, stesse regole di Firestore di `r/log`). Nel piano compare «📝 L’atleta ha compilato il questionario» → «Usa le risposte dell’atleta» → «⚡ Applica al piano e rigenera» → salva o invia: il piano diventa visibile. Dal link l’atleta può anche aggiornare il questionario in seguito. Serve il cloud.

**Calcolo del fabbisogno**:
- con la massa grassa, in definizione e ricomposizione le proteine sono calcolate sulla massa magra (ISSN: 2,3–3,1 g/kg di FFM, proposta al centro), con la colonna «g/kg FFM» e il metabolismo con Katch-McArdle a confronto; in ipertrofia il riferimento è 1,4–2,2 g/kg;
- **Carboidrati**: «calorie restanti» (come prima), **«55–65% delle calorie»** (grassi di conseguenza, avviso sotto 0,5 g/kg) o **«Low-carb / chetogenica»** (al massimo 2 g/kg e 25% delle calorie; nel «Crea il tuo piatto» meno carboidrati e più olio).

**Menu settimanale con opzione A e B**: «Opzioni per pasto» 1 oppure 2 (predefinito nei piani nuovi). **Opzione A** mediterranea o classica, **opzione B** fit, veloce o dalle cucine del mondo; A e B dello stesso pasto sono sempre diverse e ognuna rispetta le regole di varietà. 31 piatti nuovi del ricettario (latte e cereali, fette biscottate e marmellata, panino integrale con bresaola, pasta al pomodoro e tonno, pasta e legumi, riso pollo e zucchine, frittata al forno con spinaci, pesce al forno con patate, zuppa di legumi, tagliata con rucola… overnight oats, poke bowl, curry di ceci, tofu saltato, wrap di pollo, toast con tacchino e spremuta…), spunta per escluderli; un piatto che perde la sua proteina principale per le esclusioni non viene proposto. **Pasto libero controllato** (domenica a cena o a pranzo, sabato a cena). Ogni opzione ha «⇄ Altra» ed elenco; in stampa e PDF tabella Pasto · Opzione A · Opzione B giorno per giorno; sul telefono dell’atleta le due opzioni affiancate (una sotto l’altra a schermo stretto). I piani già salvati restano a 1 opzione finché non la cambi.

## Libreria esercizi
390 esercizi (14 a casa con elastici della fase 78, 9 glutei della fase 77, 15 della fase 71, 4 della fase 70 per la corsa) (19 della fase 63 per il triathlon, 36 della fase 51 per gli sport da combattimento, vedi sopra). Ai 191 di base se ne aggiungono 82 dalle dispense (10 della dispensa Over 55–70 e 10 della dispensa judo 20/10, elencati sopra) (15 della corsa: ripetute brevi e medie, tempo run, medio progressivo, lungo lento e progressivo, corsa rigenerante, fartlek, allunghi, bici o ellittica, squat monopodalico al box, calf raise eccentrico e isometrico per il soleo, ankle hops, saltelli con la corda) (22 del programma judo di 12 settimane, elencati sopra, e 25 dalle prime due) e 20 del database judo della Yanagi Academy (ukemi, uchi-komi statico, dinamico e su ostacoli, nage-komi su materassone, renraku-waza, kaeshi-waza, kumi-kata, ribaltamenti dalla tartaruga, osaekomi-waza, uscite dalle immobilizzazioni, trazioni con la cintura, piegamenti con fascia elastica, gambero, tira e molla con la cintura, lanci con la palla medica). Quelli delle prime due dispense:
- **Hyrox**: SkiErg, vogatore, sled pull alla fune, sled drag, burpee broad jump, affondi con sandbag, rematore Pendlay, corsa a ritmo gara, ripetute a soglia, corsa lunga in zona 2;
- **judo**: gi pull-up, trazioni con asciugamano o fune, pinch grip, kumi-kata isometrico, landmine rotational press, squat jump con elastico, jump squat zavorrato, power clean da sospensione, Turkish get-up, Zercher carry, isometrie del collo, Y-T-W-L, uchi-komi con elastico, complex con bilanciere, air bike 30/15.

Tipi **Condizionamento** (ergometri, corsa, circuiti a tempo), **Speciale judo** e **Tatami (judo)**: non contano nel volume per muscolo e non entrano da soli nelle schede della palestra. Nella tendina «Varia» vengono prima gli esercizi dello stesso sport. Filtro **Sport** (Hyrox · Judo · Corsa). Legenda e libreria mostrano le indicazioni «Dalla dispensa…».

I 191 di base comprendono gli esercizi originali, il **repertorio del corso Personal Trainer CSEN** e 28 esercizi di **riscaldamento e defaticamento** (cardio leggero, mobilità, attivazione, allungamento, foam rolling) (petto, dorso, spalle, braccia, cosce, glutei, polpacci, addome). Organizzati per **pattern di movimento** (Push, Pull, Squat, Hinge, Carry, Isopush, Mobilità), con barra di ricerca e **filtri rapidi** per pattern, **tipo** (Base multiarticolare, Complementare di isolamento, Esplosivo, Core, Trasporto, Condizionamento, Mobilità, Riscaldamento) e **attrezzatura** (bilanciere, manubri, macchine, cavi, corpo libero, piccoli attrezzi). Avvisi «sconsigliato dai test», «sconsigliato dal PAR-Q», «livello superiore».

## Legenda e glossario
La legenda mostra solo i **nomi degli esercizi come pulsanti**: un clic apre la tendina con la spiegazione completa («Apri tutte» per aprirle insieme; in stampa e PDF escono tutte aperte). Per ogni esercizio: tipo e attrezzatura, scopo funzionale, muscoli target primari e secondari, postura e assetto iniziale, fase eccentrica e concentrica, respirazione, sicurezza. In fondo alla scheda c'è il pulsante **📖 Glossario dei termini tecnici** (1RM, RIR, RPE, superserie, MEV/MRV, deload, Valsalva, DOMS…): resta chiuso e si apre solo con un clic. In stampa e PDF esce solo se l'hai aperto.

## Invio di PDF ed Excel (aggiornato)
Alla fine del generatore **«Salva e invia PDF · Excel»**, nella scheda salvata **«📤 Invia PDF ed Excel»**, nell’editor **«📤 Invia PDF · Excel»**.
- **Il messaggio contiene sempre il link della scheda** («👉 Aprila da qui: …»), con WhatsApp al numero, Email, Gmail e Condividi i file.
- **PDF ed Excel arrivano con il link**: nella pagina della sua scheda l’atleta ha **«📄 Scarica il PDF»** e **«📊 Scarica l’Excel»**. I file si creano sul suo telefono, sono sempre quelli della versione salvata più recente e l’Excel ha già i carichi che ha segnato. Con «WhatsApp al numero» ed «Email» si apre la chat o l’email con il messaggio già scritto: basta premere Invia, senza allegare nulla.
- WhatsApp ed email non permettono a un sito di allegare file a un messaggio. Per questo i file stanno nel link. Se vuoi comunque mandarli come allegati: sul telefono **«Condividi i file»** (WhatsApp, Mail…), oppure **Scarica PDF** e **Scarica Excel**.
- Senza il link sempre aggiornato (niente accesso al cloud, scheda non salvata, regole di Firestore vecchie) la finestra lo dice: il messaggio ha il link «fotografia» e i file si scaricano per allegarli con 📎.
- Il **PDF** è creato nel browser (A4, testo selezionabile, intestazione e numeri di pagina); il glossario solo se spunti la casella. Numero di telefono ed email vengono dall’anamnesi (modificabili).

## Dati riservati al PT (nuovo, fase 41)
Le colonne **Pattern**, **Muscolo** e **RPE** e il **Volume settimanale per muscolo** si vedono solo a schermo nell’app del PT (generatore, editor, scheda salvata). Non escono in stampa, PDF, Excel, CSV, «Scarica HTML» né nella pagina dell’atleta aperta dal link (sul telefono niente RPE; anche il PDF e l’Excel che l’atleta scarica dal link ne sono privi). Nella legenda per l’atleta restano tipo e attrezzatura, senza il pattern. I dati restano nella scheda: nessuna modifica a cloud, backup o regole di Firestore.

## Esportazione della scheda
Dalla scheda salvata o dall'editor:
- **Stampa / Esporta PDF**: apre la stampa del browser; scegli «Salva come PDF» per un documento A4 senza menu, con legenda (e glossario, se aperto) su due colonne. Non escono sedute a settimana, split e logica di lavoro.
- **Esporta Excel (.xlsx)**: foglio «Scheda» con intestazione atleta (atleta, obiettivi, gara, date; senza livello, nome scheda, sedute a settimana e logica di lavoro) e colonne Seduta, Esercizio, Serie, Ripetizioni, Carico target, Recupero, Note, più «Sett. 1…N» (scarico segnato) per annotare i carichi settimana per settimana (già compilate con i carichi che l’atleta ha segnato dal link); fogli «Legenda esercizi» e «Glossario».
- **CSV** (separatore «;» per Excel in italiano) e **Scarica HTML**.
- **📲 Condividi con l’atleta**: link alla versione interattiva per smartphone (vedi sotto).

## Condivisione con l’atleta (link per smartphone) (aggiornato)
Dalla scheda salvata (o dall’editor) il pulsante **📲 Condividi con l’atleta** crea il **link personale** dell’atleta:
- **WhatsApp** apre direttamente la chat dell’atleta (se il telefono è nell’anamnesi) con il messaggio e il link; poi ci sono **Telegram**, **Altre app…**, **Copia link** e **Anteprima**.
- **Solo la sua scheda**: l’atleta apre il link in Safari o Chrome, senza password e senza installare nulla, e vede solo quella scheda: niente menu, niente altri atleti o schede, niente anamnesi, PAR-Q, infortuni, test o logica di lavoro. Il link (`#a=<codice>`) contiene un codice casuale di 24 caratteri: senza il link non si legge nulla, e dal link non si arriva ad altro (lo garantiscono le regole di Firestore qui sotto).
- **Carica i carichi usati**: per ogni serie segna **kg** e **ripetizioni** e tocca **✓** (parte il timer di recupero). I dati arrivano da soli al PT (riga «✓ Carichi inviati al tuo PT») e restano anche sul telefono; senza internet partono alla riapertura del link. Se l’atleta cambia telefono, ritrova i carichi già segnati.
- **Carichi della volta precedente in trasparenza** (nuovo): in ogni serie i campi kg e ripetizioni mostrano, in grigio chiaro e corsivo, quelli segnati nell’ultima settimana in cui l’atleta ha fatto quell’esercizio in quella seduta (se la settimana scorsa l’ha saltato, quella prima). Sopra le serie: «In trasparenza i kg e le ripetizioni della settimana N». Scrivendo, il valore vecchio sparisce; con ✓ su una serie vuota restano gli stessi kg della volta scorsa e le ripetizioni previste dalla scheda. Così l’atleta non deve cambiare settimana per rivedere i carichi.
- **Il PT li vede** nella scheda salvata, in alto: riquadro **«📈 Carichi segnati dall’atleta»** settimana per settimana (seduta, esercizio, serie fatte, ora dell’ultimo invio, «↻ Aggiorna»). Gli stessi carichi escono nelle colonne **«Sett. 1…N»** dell’Excel e del CSV.
- **Sempre aggiornato**: è un link per scheda. Se modifichi e salvi la scheda (anche dall’editor), l’atleta vede la versione nuova alla prossima apertura, senza mandare un nuovo link. «Salva come nuova» crea una scheda con un link diverso.
- **Disattiva link** (nella finestra di condivisione) blocca l’accesso; **Riattiva link** lo riapre. Eliminando la scheda il link viene cancellato.
- **Invia i risultati al PT** resta per mandare anche il riepilogo della seduta su WhatsApp.
- Serve l’accesso al cloud. Senza accesso, con una scheda mai salvata o se le regole di Firestore non sono aggiornate, la finestra lo dice e dà il link «fotografia» di prima (`#s=`): scheda nell’indirizzo e carichi solo sul telefono dell’atleta.
- Prima dell’invio la finestra controlla che il sito pubblicato sia aggiornato. Se apri l’app dal file sul computer, la prima volta chiede l’indirizzo del sito pubblicato (es. `https://tuonome.github.io/speaking/`).

## Elenco atleti (PDF, Excel, CSV)
In home il pulsante **Elenco atleti ▾** esporta tutti gli atleti in ordine di cognome, con la data di aggiornamento:
- **Stampa / Esporta PDF**: anteprima a schermo, poi «Stampa / Salva PDF» → «Salva come PDF». Foglio A4 orizzontale con cognome, nome, codice fiscale, data di nascita, età, telefono, email, città, certificato medico (con scadenza) e stato.
- **Esporta Excel (.xlsx)** e **CSV**: in più sesso, livello, obiettivi, gara o sport, data gara, numero e scadenza del documento.
I dati vengono dall’anamnesi («Contatti e dati personali»): i campi vuoti escono vuoti. È un file con dati personali: conservalo e invialo con cura.

## Stato degli atleti
Nell’elenco gli atleti non hanno pallini né iniziali: si legge subito il nome.

Calcolato dalla scheda più recente di ogni atleta (data di cambio scheda, o 6 settimane dall'inizio se manca):
- **Attivi**: cambio scheda non ancora raggiunto.
- **In scadenza**: cambio scheda, rivalutazione, fine dello stop medico per infortunio, scadenza del certificato medico o dell’abbonamento entro **10 giorni** o già superati (escluse le scadenze archiviate e le schede terminate). In home il riquadro «⚠ Scadenze entro 10 giorni» le elenca dalla più vicina (un clic sul nome apre l’atleta); ogni atleta ha l’etichetta precisa («Scheda tra 9 gg», «Stop infortunio tra 5 gg», «Certificato scaduto»…) e il dettaglio atleta mostra tutte le date.
- **Verifica infortunio**: la data «fermo fino al» è passata.
- **Check-in**: atleta attivo senza check-in da almeno 14 giorni.

## Pubblicazione su GitHub Pages
1. Carica `index.html` nella root del repository (il file, non lo zip). Dalla fase 50 carica accanto anche `manifest.webmanifest`, `sw.js` e le 4 icone PNG (senza questi file l’app funziona, ma non si installa e non si apre offline).
2. Settings → Pages → Deploy from a branch → main → / (root).

## Accesso e cloud (Firebase)
- All’apertura il sito chiede **email e password** (l’utente creato in Firebase → Authentication). «Password dimenticata?» manda un’email per sceglierne una nuova.
- Clienti, anamnesi, test e schede sono salvati su **Firestore** (progetto `speaking-bb3af`, percorso `users/<tuo UID>/utenti`, `users/<tuo UID>/schede` e `users/<tuo UID>/gruppi`; i gruppi Yanagi condivisi anche in `shared/<id gruppo>`): entrando con la stessa email da PC e telefono vedi gli stessi dati. Tornando sull’app dopo almeno un minuto, gli elenchi si aggiornano con le modifiche fatte altrove.
- Resta una copia sul dispositivo (IndexedDB) per aprire l’app anche senza rete. Le modifiche fatte offline partono da sole quando torna la connessione; lo stato è nel menu **Backup** («Dati sincronizzati», «modifiche in attesa»).
- **Primo accesso su un dispositivo che ha già dei clienti**: compare il riquadro «… non sono ancora nel cloud» con **Carica nel cloud** (si fa una volta sola). Si può fare anche da Backup → «Carica nel cloud i dati di questo dispositivo». I clienti già presenti nel cloud non vengono sovrascritti.
- **Backup solo per il PT**: il menu Backup (e «Importa backup») compare solo dopo l’accesso con la tua email. L’atleta, con il link della scheda, non vede né menu né Backup. Se il cloud non è raggiungibile, «Continua con i dati salvati su questo dispositivo» compare solo su un dispositivo in cui hai già fatto l’accesso (o con il file aperto dal computer); su un telefono qualsiasi l’app resta chiusa.
- **Esci** (menu Backup): «Esci» tiene la copia sul dispositivo; «Esci e cancella da questo dispositivo» è per un computer o telefono non tuo.
- Se Firebase non è raggiungibile (niente internet, oppure sito aperto dal file sul computer) puoi continuare con i dati salvati sul dispositivo: le modifiche vengono inviate al cloud al prossimo accesso.
- Le **foto dei documenti** restano solo sul dispositivo in cui le hai caricate.
- Il link per l’atleta (`#a=…`) non chiede l’accesso: legge dal cloud solo `link/<codice>` (la sua scheda) e scrive solo nei suoi documenti `link/<codice>/r/log` (carichi), `r/fb` (fastidi), `r/rt` (prontezza), `r/ax` (attività), `r/nq` (questionario alimentare) e `r/bw` (peso e misure, fase 50). Non può elencare gli altri link né leggere `users`. Il vecchio link «fotografia» (`#s=…`) non usa il cloud.
- Regole di Firestore da tenere pubblicate (**aggiornate in fase 21**: senza il blocco `link` il link dell’atleta resta «fotografia» e i carichi non arrivano; senza il blocco `shared` i gruppi non si condividono). Firebase → Firestore Database → Regole → incolla → Pubblica:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /shared/{gid} {
      allow read: if request.auth != null && (resource.data.owner == request.auth.uid
        || (request.auth.token.email_verified == true && request.auth.token.email in resource.data.members));
      allow create: if request.auth != null && request.resource.data.owner == request.auth.uid;
      allow update: if request.auth != null && (resource.data.owner == request.auth.uid
        || (request.auth.token.email_verified == true && request.auth.token.email in resource.data.members
            && request.resource.data.owner == resource.data.owner
            && request.resource.data.members == resource.data.members));
      allow delete: if request.auth != null && resource.data.owner == request.auth.uid;
    }
    match /link/{tok} {
      allow get: if true;
      allow list: if request.auth != null && resource.data.owner == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.owner == request.auth.uid;
      allow update: if request.auth != null && resource.data.owner == request.auth.uid
        && request.resource.data.owner == request.auth.uid;
      allow delete: if request.auth != null && resource.data.owner == request.auth.uid;
      match /r/{doc} {
        allow get: if true;
        allow create, update: if get(/databases/$(database)/documents/link/$(tok)).data.on == true
          && request.resource.data.keys().hasOnly(['l', 't', 'ts'])
          && request.resource.data.l is string && request.resource.data.l.size() < 300000;
        allow delete: if request.auth != null
          && get(/databases/$(database)/documents/link/$(tok)).data.owner == request.auth.uid;
      }
    }
  }
}
```
- **Invitati** (maestro, altro utente): l’account lo crea l’invitato con «Primo accesso: crea la password» dal link ricevuto (in Authentication → Settings deve restare permessa la creazione di account, come da impostazione predefinita). Deve confermare l’email: senza conferma le regole non mostrano il gruppo. Ogni account vede solo i propri dati e i gruppi condivisi con la sua email.
- Domini autorizzati (Authentication → Settings): `saradeny3-collab.github.io`.

## Dati
- **Backup → Esporta backup (JSON)** e **Importa backup (JSON)** (Unisci o Sostituisci) restano come copia di sicurezza; con l’accesso fatto, un backup importato va anche nel cloud.
- Piano gratuito Firebase (Spark): 1 GiB di dati, 20.000 scritture e 50.000 letture al giorno, più che sufficienti per un Personal Trainer.
- Il sito parte vuoto, senza dati di esempio.
- Sono dati personali e sanitari: tieni conto del GDPR, usa una password robusta e proteggi i file di backup.

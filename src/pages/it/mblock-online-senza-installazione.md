---
layout: ../../layouts/ItPost.astro
title: "mBlock online (ide.mblock.cc): programmare senza installare (tutorial)"
description: "mBlock online su ide.mblock.cc: Scratch e Python in Chrome senza installazione, USB mBot e salvataggio .mblock locale."
updated: "19 dicembre 2026"
heroImage: "/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp"
faqSchema:
  - question: "Lingua sbagliata?"
    answer: "Icona globo per cambiare lingua."
  - question: "Senza USB?"
    answer: "Blocchi visibili; upload richiede USB/mLink."
  - question: "Firefox basta?"
    answer: "No per WebSerial."
---

Alcuni link in questa pagina sono di affiliazione. Se acquisti tramite questi link, possiamo ricevere una commissione senza costi aggiuntivi. Controlla il prezzo del giorno sulla scheda del negozio.

<div class="callout-quick" style="border:2px solid #2563eb;border-radius:12px;padding:1rem 1.25rem;margin:0.75rem 0 1.5rem;background:#eff6ff;color:#1e293b;">
<p style="margin:0 0 0.5rem;font-weight:700;font-size:1.05rem;">Accesso diretto a mBlock online (gratuito, senza account obbligatorio)</p>
<ul style="margin:0 0 0.75rem;padding-left:1.2rem;">
  <li><strong>Editor web ufficiale:</strong> <a href="https://ide.mblock.cc/" rel="noopener noreferrer" target="_blank" style="font-weight:700;color:#1d4ed8;">Apri ide.mblock.cc nel browser</a> (preferisci <strong>Google Chrome</strong> o <strong>Microsoft Edge</strong>).</li>
  <li><strong>Lingua:</strong> clicca l’icona <strong>globo</strong> in alto a sinistra → scegli la lingua.</li>
  <li><strong>Salvataggio senza iscrizione:</strong> menu <strong>File → Salva sul computer</strong> (file locale <code>.mblock</code>).</li>
  <li><strong>Preferisci l’app completa offline?</strong> Vedi <a href="/it/scaricare-mblock-5-gratis/">Scaricare mBlock 5 gratis</a>.</li>
</ul>
</div>


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p>Aprite <strong>ide.mblock.cc</strong> in Chrome, scegliete il robot, USB per caricare; salvate come .mblock sul PC.</p>
</div><div class="ans-i"><img src="/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp" alt="mBlock online" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Punti chiave</h2>
<ul>
<li>Chrome o Edge per hardware Makeblock</li>
<li>File → Salva sul computer per backup .mblock</li>
<li>App desktop se spesso offline</li>
</ul>
</section>

<strong>mBlock online</strong> (gratuito su <strong>[ide.mblock.cc](https://ide.mblock.cc/)</strong>) permette di programmare con <strong>blocchi in stile Scratch 3</strong> e <strong>Python</strong> (sui dispositivi supportati) <strong>direttamente nel browser</strong>, senza installare il software desktop completo (~1 GB). È la soluzione ideale su un <strong>Chromebook</strong>, su un <strong>PC scolastico senza diritti amministratore</strong>, o per avviare un laboratorio in meno di 30 secondi.

![Interfaccia di mBlock online: scena con il panda, scheda dei dispositivi con il mBot selezionato e categorie di blocchi](/images/blog/tutoriels-mblock/mblock-en-ligne-vue-generale-it.webp)

*mBlock online con un nuovo progetto e il mBot aggiunto.*

<h2 id="passo-passo">1. Guida passo passo: aprire ide.mblock.cc in Chrome o Edge</h2>

Ecco come avviare una sessione su <strong>mBlock online</strong> in meno di un minuto:

1. <strong>Apri Chrome o Edge (versione recente)</strong> — Firefox e Safari spesso limitano l’accesso USB seriale (<strong>WebSerial</strong> / <strong>WebUSB</strong>). <strong>Google Chrome</strong>, <strong>Microsoft Edge</strong> e <strong>Chromium</strong> gestiscono nativamente la comunicazione con le schede robotiche.
2. <strong>Vai su `https://ide.mblock.cc/`</strong> — l’area di lavoro carica con la mascotte Panda.
3. <strong>Imposta la lingua dell’interfaccia</strong> — clicca l’icona <strong>globo</strong> in alto a sinistra della barra blu, poi scegli <strong>Italiano</strong> (o un’altra lingua). Le categorie (*Movimento, Aspetto, Eventi, Controllo, Sensori*) si aggiornano subito.
4. <strong>Scegli il bersaglio (Sprite o Dispositivi)</strong>:
   - Scheda <strong>Sprite (Oggetti)</strong>: crea un gioco o un’animazione a schermo come in Scratch, senza robot collegato.
   - Scheda <strong>Dispositivi (Devices)</strong>: programma un <strong>mBot</strong>, <strong>mBot2 (CyberPi)</strong>, <strong>mBot Ranger</strong>, <strong>Codey Rocky</strong>, <strong>Halocode</strong> o una scheda <strong>Arduino UNO / Mega</strong>.

<h2 id="collegare-mbot">2. Collegare un mBot o mBot2 in USB con mLink / WebUSB</h2>

Di default un browser è isolato dall’hardware del computer per sicurezza. Perché <strong>mBlock online (`ide.mblock.cc`)</strong> possa inviare il programma sul cavo USB del robot, coesistono due modalità:

### Passo A — Aggiungere il robot nella scheda Dispositivi

1. In basso a sinistra sotto la scena, apri la scheda <strong>Dispositivi</strong>.
2. Se *CyberPi* è mostrato per impostazione predefinita e usi un <strong>mBot classico (v1.1)</strong>, clicca <strong>+ Aggiungi</strong>, seleziona <strong>mBot</strong> nella libreria dispositivi e conferma con <strong>OK</strong>.
3. Per attivare le estensioni (matrice LED, servo, sensore ultrasonico…), clicca <strong>+ Estensione</strong> in fondo alla colonna dei blocchi (vedi [Installare i blocchi mBot](/it/installare-blocchi-mbot/)).

### Passo B — Stabilire il collegamento USB (mLink 2 o connessione Web diretta)

1. Collega il <strong>mBot</strong> in USB al computer e metti l’interruttore del robot su <strong>ON</strong>.
2. Clicca il pulsante blu <strong>Connetti</strong> in basso a sinistra di `ide.mblock.cc`.
3. Se il servizio <strong>mLink</strong> non è ancora attivo, mBlock online propone di avviare o scaricare <strong>mLink</strong> (ponte leggero di circa 60 MB per Windows, Mac, Linux o estensione Chromebook):
   - Su <strong>Chromebook</strong>, installa l’estensione ufficiale *mLink* dal Chrome Web Store.
   - Su <strong>Windows / Mac</strong>, se mLink è già presente, seleziona <strong>Mostra tutti i dispositivi collegabili</strong>, scegli la porta seriale (`COM3`, `COM4` o `/dev/tty.wchusbserial…`) e clicca <strong>Connetti</strong>.
4. Scegli infine la modalità in basso a sinistra:
   - <strong>Modalità Live</strong>: il programma gira in tempo reale con il cavo collegato (ideale per testare con la bandiera verde).
   - <strong>Modalità Carica (Upload)</strong>: il codice viene compilato e flashato nella memoria del mBot così funziona in autonomia una volta scollegato il cavo.

<h2 id="salvare-senza-account">3. Salvare e riaprire un file .mblock senza creare un account</h2>

In classe o a casa <strong>non è obbligatorio creare un account Makeblock</strong> (evita anche la raccolta di e-mail degli alunni):

- <strong>Per salvare il lavoro</strong>: clicca <strong>File</strong> (in alto a sinistra) → <strong>Salva sul computer</strong>. Il browser scarica un file `.mblock` in *Download* o su una chiavetta USB.
- <strong>Per riprendere un progetto</strong>: su `ide.mblock.cc`, clicca <strong>File → Apri dal computer</strong> e seleziona il file `.mblock`.
- <strong>Compatibilità totale</strong>: un file `.mblock` creato su `ide.mblock.cc` si apre allo stesso modo nell’app desktop [mBlock 5](/it/scaricare-mblock-5-gratis/), e viceversa.

![Menu File di mBlock online aperto, con i comandi per aprire e salvare sul computer](/images/blog/tutoriels-mblock/mblock-en-ligne-menu-fichier-it.webp)

*Dal menu File salvi e riapri un progetto senza account.*

<h2 id="confronto">4. Confronto: mBlock online vs mBlock 5 desktop</h2>

| Criterio | <strong>mBlock online (`ide.mblock.cc`)</strong> | <strong>mBlock 5 desktop (Windows / Mac)</strong> |
|---|---|---|
| <strong>Installazione richiesta</strong> | <strong>Nessuna</strong> (o piccolo ponte mLink ~60 MB per USB) | Installer completo (~380 MB di download, ~1 GB su disco) |
| <strong>Chromebook e PC bloccati</strong> | <strong>Perfettamente adatto</strong> | Non installabile su Chromebook |
| <strong>Funzionamento offline</strong> | No (serve caricare `ide.mblock.cc`) | <strong>100 % offline</strong> una volta installato |
| <strong>Programmazione a schermo (Scratch)</strong> | Immediata, zero configurazione | Immediata dopo l’installazione |
| <strong>Caricamento USB mBot / mBot2</strong> | Sì via Chrome/Edge + mLink | <strong>Molto stabile</strong> (driver CH340 incluso) |
| <strong>Aggiornamento firmware e Bluetooth</strong> | Più sensibile alle impostazioni del browser | <strong>Consigliato</strong> per ripristinare il programma predefinito |

Per confrontare anche l’app tablet <strong>mBlock Blockly</strong> e l’editor <strong>Python</strong>, consulta [Quale software mBlock scegliere](/it/software-mblock-quale-scegliere/).

<h2 id="problemi">5. Risoluzione problemi: perché il mBot non viene rilevato online?</h2>

1. <strong>Nessuna porta COM nella finestra Connetti</strong>:
   - Verifica che l’interruttore del mBot sia su <strong>ON</strong> e che usi un cavo USB con dati (alcuni cavi di ricarica telefono non hanno i fili dati).
   - Spunta <strong>Mostra tutti i dispositivi collegabili</strong>.
   - Se manca il driver seriale su Windows, installa il driver <strong>CH340</strong> via mLink o segui [Installare mBlock 5 su Windows](/it/installare-mblock-5-windows/).
2. <strong>Usi Firefox o Safari</strong>:
   - Apri `https://ide.mblock.cc/` in <strong>Google Chrome</strong> o <strong>Microsoft Edge</strong>.
3. <strong>Il Bluetooth si interrompe o rifiuta l’associazione</strong>:
   - Non associare mai il mBot prima nelle impostazioni Bluetooth di Windows: passa dal pulsante <strong>Connetti</strong> di mBlock. Dettagli: [Problemi Bluetooth mBlock](/it/mblock-bluetooth-problemi/).

<h2 id="robot-compatibili">6. Robot compatibili</h2>

I robot educativi Makeblock si programmano da `ide.mblock.cc`. Verifica nome della scheda e prezzo del giorno prima dell’acquisto:

- <strong>[Makeblock mBot (circa 8–12 anni)](/go/az-it-0ad7cc089e/)</strong> — classico delle scuole · blocchi Scratch e Arduino · [vedi prezzo su Amazon.it](/go/az-it-0ad7cc089e/)
- <strong>[Makeblock mBot2 CyberPi (circa 10–14 anni)](/go/az-it-069dc3af6b/)</strong> — schermo a colori, Wi‑Fi, batteria · blocchi e Python
- <strong>[Makeblock Codey Rocky (circa 6–12 anni)](/go/az-it-9e9361d066/)</strong> — pronto all’uso, matrice LED · Scratch e Python

<h2 id="faq">7. FAQ — mBlock online</h2>

### Come aprire mBlock online gratis?

Apri <strong>https://ide.mblock.cc</strong> in Chrome o Edge, poi clicca l’icona <strong>globo</strong> in alto a sinistra e scegli la lingua.

### Si può programmare un mBot reale con mBlock online?

Sì: collega il mBot in USB, clicca <strong>Connetti</strong> in basso a sinistra di `ide.mblock.cc` e usa il ponte <strong>mLink</strong> (o l’estensione Chromebook) per caricare il codice.

### Come salvare un progetto senza account?

Usa <strong>File → Salva sul computer</strong> per ottenere il file `.mblock` in locale.

### Quando preferire la versione PC/Mac da scaricare?

Quando lavori offline o devi aggiornare il firmware USB del mBot: segui [Scaricare mBlock 5 gratis](/it/scaricare-mblock-5-gratis/).

## Consigli per la classe con ide.mblock.cc

Su PC scolastici bloccati: segnalibro <strong>https://ide.mblock.cc/</strong> e installa solo l’estensione <strong>mLink</strong> Chromebook o il bridge leggero Windows/Mac quando serve l’USB. Chiedi agli alunni di salvare una copia .mblock su chiavetta o cloud a fine sessione — la cache del browser non è un backup.

Se più robot condividono l’aula, etichetta cavi USB e porte COM. In modalità Live, una sola scheda del browser dovrebbe possedere la porta seriale; chiudere o aggiornare spesso la libera.

Quando poi serve ripristino firmware offline o Upload frequenti senza Wi‑Fi, passa alla [guida di download desktop](/it/scaricare-mblock-5-gratis/) e tieni gli stessi file .mblock.

## Modalità Live vs Carica — quando usare quale

| Situazione | Preferisci |
|---|---|
| Debug dei blocchi con bandiera verde osservando i sensori | <strong>Live</strong> (cavo collegato) |
| Il robot deve muoversi da solo senza PC | <strong>Carica (Upload)</strong> |
| Aggiornare o ripristinare il firmware predefinito | meglio <strong>mBlock 5 desktop</strong> |
| Gioco Scratch rapido senza hardware | scheda Sprite — nessuna connessione |

Live è ideale per la prima lezione. Upload è l’obiettivo quando il programma è stabile.

## Schede prodotto (verifica il prezzo del giorno)

### Makeblock mBot (circa 8–12 anni)

Classico delle scuole · blocchi Scratch e poi Arduino. Controlla che l’annuncio sia il kit educativo Bluetooth/USB, non solo una scheda di ricambio.

- [Amazon.it — verifica prezzo](/go/az-it-0ad7cc089e/)

### Makeblock mBot2 CyberPi (circa 10–14 anni)

Schermo a colori, Wi‑Fi, batteria · blocchi e Python. Ideale quando un solo robot deve crescere con lo studente.

- [Amazon.it — verifica prezzo](/go/az-it-069dc3af6b/)

### Makeblock Codey Rocky (circa 6–12 anni)

Pronto all’uso · matrice LED espressiva · Scratch e Python.

- [Codey Rocky su Amazon.it — 147,90 € il 9 novembre 2026](/go/az-it-9e9361d066/)

Guide correlate: [Quale software mBlock](/it/software-mblock-quale-scegliere/), [Primi passi mBlock 5](/it/primi-passi-mblock-5/), [Problemi Bluetooth](/it/mblock-bluetooth-problemi/).

## Nota privacy per le scuole

mBlock online si può usare <strong>senza creare un account Makeblock</strong>. Preferisci <strong>File → Salva sul computer</strong> così i lavori restano sullo storage scolastico o su una chiavetta. Se la scuola impone gli account, segui la policy IT ed evita e-mail personali per gli alunni più piccoli.

Le richieste WebSerial / WebUSB sono dialoghi di sicurezza del browser: gli alunni devono accettarle solo per un robot collegato fisicamente.

## Flusso Chromebook (sintesi)

1. Apri Chrome → ide.mblock.cc  
2. Se serve USB, installa <strong>mLink</strong> dal Chrome Web Store  
3. Dispositivi → aggiungi mBot o mBot2 → Connetti  
4. Salva .mblock prima di chiudere la sessione Chromebook  

Così eviti l’app desktop da ~1 GB sui dispositivi gestiti.

## Prossimi passi dopo la connessione

Quando Live funziona, prova un test a un blocco: entrambi i LED RGB rossi per un secondo. Poi [Primi passi in mBlock 5](/it/primi-passi-mblock-5/) o [Installare blocchi mBot](/it/installare-blocchi-mbot/) se mancano estensioni. Per solo Bluetooth, leggi [Problemi Bluetooth](/it/mblock-bluetooth-problemi/) prima di cambiare l’associazione Windows.

*Autore: Emmanuel Sauvage.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Salvate ogni progetto come file .mblock sul PC — recuperate in un attimo dopo un aggiornamento di mBlock.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Lingua sbagliata?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Icona globo per cambiare lingua.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Senza USB?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Blocchi visibili; upload richiede USB/mLink.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Firefox basta?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No per WebSerial.</p></div></details></div></section>

<p><strong>Consiglio pratico:</strong> Salvate ogni progetto come file .mblock sul PC — recuperate in un attimo dopo un aggiornamento di mBlock.</p>

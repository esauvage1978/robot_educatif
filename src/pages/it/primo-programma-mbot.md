---
layout: ../../layouts/ItPost.astro
title: "Primo programma mBot in mBlock 5 (passo passo)"
description: "Primo programma mBlock 5 per mBot: all'avvio attendere il pulsante della scheda, poi suonare una nota. Guida per principianti con screenshot e file .mblock."
updated: "31 ottobre 2026"
schemaUpdated: "2026-10-31"
faqSchema:
  - question: "Qual è il primo programma mBot consigliato?"
    answer: "Uno script semplice in mBlock 5: all'avvio del mBot attendere il pulsante della scheda mCore, poi suonare una nota. Valida il caricamento senza logica complessa."
  - question: "Serve il cavo USB o il Bluetooth per questo tutorial?"
    answer: "L'USB è consigliato per il primo caricamento e gli aggiornamenti firmware. Il Bluetooth va bene per i test in Live con il PC; per scrivere il programma nel robot l'USB è più affidabile."
  - question: "Questo tutorial funziona con mBot2?"
    answer: "Blocchi e logica sono simili, ma la guida riguarda l'mBot classico (scheda mCore). Su mBot2 seleziona il dispositivo mBot2 in mBlock e consulta il confronto mBot vs mBot2 se i menu differiscono."
  - question: "Dove scaricare il file .mblock dell'articolo?"
    answer: "In fondo all'articolo: link diretto a premier_programme.mblock. Aprilo in mBlock 5 (File → Apri) per confrontarlo con il tuo script."
---
Alcuni link sono link di affiliazione <strong>Amazon.it</strong>: in caso di acquisto potremmo ricevere una commissione, senza costi aggiuntivi per te.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="la-risposta-in-30-secondi">La risposta in 30 secondi</h2>
<p>Apri mBlock 5 (software a blocchi Makeblock, vicino a Scratch), aggiungi il dispositivo mBot, costruisci: Quando il mBot si avvia → aspetta fino a (pulsante scheda premuto) → suona una nota. Salva, collega via USB, carica. All'avvio, una pressione sul pulsante fa suonare la nota. Aiuto connessione: [primi passi mBlock](/it/primi-passi-mblock-5/).</p>
</div>
<figure class="gt-answer__media"><img src="/capture/premier_programme/04-jouer-note-c4.png" alt="primo programma mbot" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

> <strong>Risposta diretta (ottobre 2026)</strong> — Apri <strong>mBlock 5</strong> (software a blocchi Makeblock, vicino a <strong>Scratch</strong>), aggiungi il dispositivo <strong>mBot</strong>, costruisci: <strong>Quando il mBot si avvia</strong> → <strong>aspetta fino a</strong> (pulsante scheda premuto) → <strong>suona una nota</strong>. Salva, collega via <strong>USB</strong>, <strong>carica</strong>. All'avvio, una pressione sul pulsante fa suonare la nota. Aiuto connessione: [primi passi mBlock](/it/primi-passi-mblock-5/).

Questo tutorial ti guida <strong>passo passo</strong> dal primo blocco in mBlock 5 fino al <strong>caricamento</strong> (invio del programma nella memoria del robot). Il programma resta volutamente <strong>semplice</strong>: all'avvio il mBot attende che premi il <strong>pulsante sulla scheda</strong>; poi riproduce una <strong>nota breve</strong>. L'obiettivo è imparare il <strong>flusso di lavoro</strong> (aprire il software → impilare i blocchi → salvare → collegare → testare → caricare), non ancora algoritmi avanzati.

<figure class="article-figure">
  <img src="/capture/premier_programme/04-jouer-note-c4.png" alt="Screenshot mBlock 5: programma mBot completo con blocco di avvio, attesa pulsante scheda e nota C4." width="960" height="540" loading="eager" decoding="async" />
  <figcaption>Programma finale in mBlock 5: tre blocchi annidati bastano per validare il caricamento. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

| Criterio | Dettaglio |
| --- | --- |
| <strong>Livello</strong> | Principiante (primo caricamento) |
| <strong>Durata</strong> | Circa 30–45 minuti (connessione + test) |
| <strong>Materiale</strong> | [mBot classico (mCore)](/it/mbot-il-mio-primo-robot-educativo/) carico, PC, cavo USB |
| <strong>Software</strong> | [mBlock 5](/it/installare-mblock-5-windows/), [blocchi mBot](/it/installare-blocchi-mbot/) |
| <strong>Risultato</strong> | Una nota dopo la pressione del pulsante, robot autonomo senza PC |

<aside class="article-callout" role="note">
<p><strong>mBot classico o mBot2?</strong></p>
<p>Questa guida assume un <strong>mBot con scheda mCore</strong>. L'<strong>mBot2</strong> usa un'altra scheda: i menu mBlock cambiano leggermente. Confronta entrambi in <a href="/it/mbot-vs-mbot2/">mBot vs mBot2</a> prima di acquistare o prestare un robot.</p>
</aside>

## Prima di iniziare

- Un [robot educativo mBot Makeblock](/it/mbot-il-mio-primo-robot-educativo/) con batterie cariche.
- [Installare mBlock 5](/it/installare-mblock-5-windows/) (o provare [mBlock online](/it/mblock-online-senza-installazione/)).
- Conoscere l'[interfaccia di mBlock 5](/it/primi-passi-mblock-5/) (sprite, modalità <strong>Dispositivo</strong>, area script).
- [Aggiungere i blocchi mBot](/it/installare-blocchi-mbot/) se manca la palette arancione.

In mBlock 5 passa alla modalità <strong>Dispositivo</strong> e seleziona l'<strong>mBot</strong> (scheda <strong>mCore</strong>). La <strong>mCore</strong> è la <strong>scheda principale</strong> del mBot: ospita il <strong>microcontrollore</strong> (piccolo processore che esegue il programma), il <strong>pulsante</strong> che userai, i connettori per <strong>motori</strong> e <strong>sensori</strong>, le interfacce <strong>USB</strong> (cavo verso il PC) e, se presente, <strong>Bluetooth</strong> (collegamento senza fili al computer).

## Costruire il programma

### 1. Punto di ingresso: all'avvio del robot

Inizia con <strong>Quando il mBot (mcore) si avvia</strong> (categoria <strong>mBot</strong> / eventi) — corrisponde ad <strong>accensione</strong> o <strong>reset</strong> della scheda.

<figure class="article-figure">
  <img src="/capture/premier_programme/01-bloc-demarrage-mbot.png" alt="Blocco arancione mBlock Quando il mBot (mcore) si avvia." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Blocco di avvio sul robot — senza di esso lo script non gira da solo. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

### 2. Aspettare un'azione

Sotto aggiungi <strong>aspetta fino a</strong> (<strong>Controllo</strong>). L'<strong>esagono</strong> attende una condizione <strong>vero/falso</strong>: finché è falsa, il programma <strong>resta</strong> in attesa.

<figure class="article-figure">
  <img src="/capture/premier_programme/02-attendre-jusqua.png" alt="Blocco mBlock aspetta fino a con spazio per una condizione." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Struttura di attesa: il robot prosegue solo quando la condizione diventa vera. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

### 3. Condizione: pulsante premuto

Nell'esagono: <strong>pulsante sulla scheda premuto?</strong> (<strong>Rilevamento</strong>). Premendo il pulsante sulla <strong>mCore</strong>, la condizione diventa vera.

<figure class="article-figure">
  <img src="/capture/premier_programme/03-appui-bouton-carte.png" alt="Condizione pulsante sulla scheda premuto dentro aspetta fino a." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Il pulsante è sulla scheda, non sul corpo del robot — individualo prima del test. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

### 4. Suonare una nota

Sotto <strong>aspetta fino a</strong>: <strong>suona la nota … per … battiti</strong> (<strong>Aspetto</strong> / suono). Qui <strong>C4</strong> e <strong>0,25 battiti</strong>.

<figure class="article-figure">
  <img src="/capture/premier_programme/04-jouer-note-c4.png" alt="Blocco suona la nota C4 per 0,25 battiti sotto aspetta fino a." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Feedback sonoro dopo la pressione. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

<strong>Risultato:</strong> all'avvio il robot attende; <strong>una pressione</strong> fa suonare la nota <strong>una volta</strong>. Senza un ciclo, l'azione non si ripete da sola.

```text
All'avvio del mBot:
  aspetta fino a (pulsante scheda premuto)
    suona la nota C4 per 0,25 battiti
```

## Salvare il progetto

Salva spesso: <strong>File → Salva sul computer</strong>, cartella e nome (<strong>estensione .mblock</strong>).

<figure class="article-figure">
  <img src="/capture/premier_programme/05-enregistrement-barre.png" alt="Barra strumenti mBlock con salvataggio." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Salvataggio da menu File o icona disco. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

<figure class="article-figure">
  <img src="/capture/premier_programme/06-save-destination.png" alt="Finestra nome file e cartella per .mblock." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Conserva una copia prima di ogni caricamento. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

I salvataggi successivi sono più rapidi con l'<strong>icona disco</strong> nella barra strumenti.

## Collegare il mBot al computer

Collega il robot in <strong>USB</strong> (cavo in dotazione) o prepara l'<strong>accoppiamento Bluetooth</strong>. Accendi il mBot. In mBlock clicca <strong>Connetti</strong>: compare l'elenco dispositivi.

<figure class="article-figure">
  <img src="/capture/premier_programme/07-connexion-dialogue.png" alt="Finestra Connetti mBlock con elenco dispositivi." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Lista vuota: controlla cavo USB e driver (vedi sotto). Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

Il chip <strong>CH340</strong> (a volte <strong>CP2102</strong>) è un convertitore <strong>USB-seriale</strong>: collega PC e <strong>mCore</strong>. Senza <strong>driver</strong> installato su Windows, macOS o Linux, <strong>Connetti</strong> resta vuoto. Installalo con la nostra [guida installazione mBlock 5](/it/installare-mblock-5-windows/) o dal sito del produttore del chip (nome nel gestore dispositivi). Usa un cavo <strong>dati</strong>, non solo ricarica.

Scegli <strong>USB</strong> o <strong>Bluetooth</strong> (etichette variabili).

<figure class="article-figure">
  <img src="/capture/premier_programme/08-choix-connexion-usb-bluetooth.png" alt="Scelta USB o Bluetooth." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Primo caricamento: preferisci USB. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

<figure class="article-figure">
  <img src="/capture/premier_programme/09-bluetooth-connecte.png" alt="Bluetooth connesso." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Bluetooth — comodo per la modalità Live. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

<figure class="article-figure">
  <img src="/capture/premier_programme/10-usb-connecte.png" alt="USB connesso." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>USB — consigliato per caricamento e firmware. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

<strong>Bluetooth</strong> per test <strong>Live</strong>; <strong>USB</strong> per <strong>firmware</strong> e <strong>caricamento</strong> affidabile. Vedi [problemi Bluetooth mBlock](/it/mblock-bluetooth-problemi/).

## Firmware

Aggiornamento <strong>solo in USB</strong>, batterie cariche. <strong>Non scollegare</strong> durante l'operazione.

<figure class="article-figure">
  <img src="/capture/premier_programme/11-firmware-a-jour.png" alt="mBlock: firmware aggiornato." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Non spegnere durante l'aggiornamento firmware. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

## Testare prima del caricamento

Clic sui blocchi nell'area script (o bandiera verde) per <strong>verificare</strong> il comportamento finché PC e mBot sono collegati. <strong>Test rapido:</strong> premi il pulsante — la nota suona una volta. I blocchi devono essere <strong>annidati</strong>, non solo vicini.

## Caricare il programma nel mBot

<strong>Carica</strong> / <strong>Scarica sul dispositivo</strong> — poi lo script gira <strong>senza</strong> computer.

<figure class="article-figure">
  <img src="/capture/premier_programme/12-televersement.png" alt="mBlock durante il caricamento." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Attendi la fine del trasferimento prima di spegnere. Screenshot mBlock 5 — Emmanuel Sauvage, Robotica educativa — ottobre 2026.</figcaption>
</figure>

Se il <strong>caricamento fallisce</strong>, mBlock mostra un errore (connessione persa, dispositivo non trovato): mantieni il robot <strong>alimentato</strong>, <strong>ricollega in USB</strong>, seleziona <strong>mBot (mCore)</strong>, controlla il programma <strong>blocco per blocco</strong> — tutto annidato sotto <strong>Quando il mBot si avvia</strong>. Salva, ritesta in <strong>Live</strong>, <strong>Carica</strong> di nuovo. Se il Bluetooth fallisce, passa all'USB e leggi [Bluetooth mBlock](/it/mblock-bluetooth-problemi/).

## Verifiche e risoluzione problemi

| Problema | Causa frequente | Cosa fare |
| --- | --- | --- |
| Elenco <strong>Connetti</strong> vuoto | Cavo solo ricarica, driver <strong>CH340</strong> assente | Cavo <strong>dati</strong>; driver USB-seriale — [installare mBlock](/it/installare-mblock-5-windows/) |
| Nessun suono dopo il caricamento | mBot2 selezionato, blocchi mal impilati | Scegli <strong>mBot mCore</strong>; verifica i tre blocchi annidati |
| Ok in Live, nulla scollegato | Programma non scritto nel robot | <strong>Carica</strong> fino al messaggio di fine |
| Caricamento fallisce spesso | Batterie basse, firmware in corso | Ricarica; completa l'aggiornamento <strong>firmware</strong> in USB |
| Menu diversi dalle immagini | Altro modello | [mBot vs mBot2](/it/mbot-vs-mbot2/) o [blocchi mBot](/it/installare-blocchi-mbot/) |

## File di progetto e passi successivi

- <strong>[Scarica `premier_programme.mblock`](/programmes/premier_programme.mblock)</strong> (file mBlock 5).

Per andare oltre: fai <strong>ripetere</strong> la melodia con <strong>ripeti</strong> / <strong>per sempre</strong> — testa man mano. Poi [LED RGB](/it/attivita-mbot-far-lampeggiare-led/) o [misurare distanze](/it/attivita-mbot-misurare-distanze/).

## Andare oltre con Scratch e mBlock

<strong>Scratch</strong> è il linguaggio a blocchi del MIT; <strong>mBlock 5</strong> aggiunge i blocchi <strong>mBot</strong>. Per proseguire:

- [mBlock vs Scratch](/it/mblock-vs-scratch/) — differenze prima di un libro o corso.
- [Attività Scratch: il quadrato](/it/attivita-scratch-il-quadrato/) — cicli senza robot.
- [10 progetti mBot gratis per la classe](/it/10-progetti-mbot-gratis-classe/) — progressione su più ore.
- [Progetti in un'ora](/it/progetti-mbot-un-ora/) — brevi follow-up dopo questo caricamento.

Libri generali su Scratch e robotica possono integrare questi tutorial del sito; inizia dalle attività mBot sopra, allineate al tuo hardware.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Tenete i passaggi essenziali e controllate il prezzo del giorno sulla scheda rivenditore prima di acquistare.</p>
<p><strong>Consiglio pratico:</strong> Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>
</section>

## FAQ

### Primo programma consigliato?

Attendere il <strong>pulsante scheda</strong>, poi <strong>suonare una nota</strong> — validi connessione, blocchi e caricamento.

### USB o Bluetooth?

<strong>USB</strong> per caricamento e firmware; <strong>Bluetooth</strong> per Live. Vedi [primi passi](/it/primi-passi-mblock-5/).

### mBot2?

Guida per <strong>mCore</strong>; su <strong>mBot2</strong> scegli il dispositivo giusto — [mBot vs mBot2](/it/mbot-vs-mbot2/).

### File .mblock?

<strong>[premier_programme.mblock](/programmes/premier_programme.mblock)</strong>

*Emmanuel Sauvage — aggiornato il 31 ottobre 2026.*

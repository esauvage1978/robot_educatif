---
layout: ../../layouts/ItPost.astro
title: "Programma mBot: far lampeggiare i LED (mBlock)"
description: "Tre attività mBlock sui LED RGB del mBot: rosso alternato, ciclo RGB e dissolvenza con variabili. Modalità Carica, controlli e risoluzione problemi."
updated: "31 ottobre 2026"
schemaUpdated: "2026-10-31"
faqSchema:
  - question: "Come faccio lampeggiare i LED del mBot in mBlock?"
    answer: "In mBlock 5 con dispositivo mBot: evento di avvio, ciclo, blocchi LED RGB (0–255) e attendi. Usa la modalità Carica (Upload) se il robot deve lampeggiare senza cavo USB."
  - question: "Perché un LED resta acceso dopo il programma?"
    answer: "Un LED acceso non si spegne da solo: imposta 0, 0, 0. Nell’attività 1 spegni un lato prima di accendere l’altro."
  - question: "Modalità Live o Carica per lampeggiare?"
    answer: "Live serve a testare con il PC collegato. Per una demo senza cavo: Carica (Upload); l’evento è di solito all’avvio del mBot invece della bandiera verde."
  - question: "Non trovo i blocchi LED mBot — cosa controllo?"
    answer: "Attiva l’estensione mBot (Dispositivo → mBot) e segui la guida installare blocchi mBot. Senza i blocchi arancioni non puoi regolare i LED RGB."
---
Alcuni link in questa pagina sono di affiliazione (Amazon.it). Se acquisti tramite questi link, possiamo ricevere una commissione senza costi aggiuntivi.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="la-risposta-in-30-secondi">La risposta in 30 secondi</h2>
<p>In mBlock 5 (software a blocchi Makeblock, simile a Scratch), impila avvio, ciclo, blocchi LED RGB e attendi sul mBot classico; carica in modalità Carica (Upload) se il robot deve lampeggiare senza cavo USB.</p>
</div>
<figure class="gt-answer__media"><img src="/images/lot1/mbot-premier-hero.webp" alt="attivita mbot far lampeggiare led" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

> <strong>Risposta diretta (ottobre 2026)</strong> — In <strong>mBlock 5</strong> (software a blocchi Makeblock, simile a <strong>Scratch</strong>), impila <strong>avvio</strong>, <strong>ciclo</strong>, blocchi <strong>LED RGB</strong> e <strong>attendi</strong> sul <strong>mBot classico</strong>; <strong>carica</strong> in modalità <strong>Carica (Upload)</strong> se il robot deve lampeggiare <strong>senza cavo USB</strong>.

Il [robot educativo mBot Makeblock](/it/mbot-il-mio-primo-robot-educativo/) ha <strong>due LED RGB</strong> sulla scheda <strong>mCore</strong> — la <strong>scheda elettronica principale</strong> del robot (microcontrollore, alimentazione, connettori). Ogni LED è un <strong>diodo luminoso (LED)</strong> che mescola <strong>rosso, verde e blu</strong> (<strong>RGB</strong>: *Red, Green, Blue*). Tre brevi programmi: lampeggio <strong>rosso alternato</strong>, ciclo <strong>rosso/verde/blu</strong>, poi <strong>dissolvenza progressiva</strong> con una <strong>variabile</strong>. Ideale dopo il [primo programma mBot](/it/primo-programma-mbot/) o le [idee progetto in un’ora](/it/progetti-mbot-un-ora/).

<figure class="article-figure">
  <img src="/images/lot1/mbot-premier-hero.webp" alt="Robot educativo mBot Makeblock classico, vista frontale, due LED RGB sulla scheda mCore." width="960" height="540" loading="eager" decoding="async" />
  <figcaption>Le due LED RGB si trovano a sinistra e a destra del pulsante centrale sulla mCore. Foto prodotto — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

<aside class="article-callout" role="note">
<p><strong>mBot classico o mBot2?</strong></p>
<p>Questo tutorial riguarda il <strong>mBot con scheda mCore</strong> (kit blu più diffuso). Il <strong>mBot2</strong> usa un’altra scheda e blocchi diversi in mBlock; i principi RGB restano simili. Prima dell’acquisto: <a href="/it/mbot-vs-mbot2/">mBot vs mBot2</a>.</p>
</aside>

<aside class="article-callout" role="note">
<p><strong>Prima dell’attività 1 — modalità Carica</strong></p>
<ol>
<li>Collega il mBot in <strong>USB</strong>, apri mBlock, <strong>Dispositivo</strong> → <strong>mBot</strong>.</li>
<li>Costruisci l’attività 1; prova in <strong>Live</strong> se serve (tempo reale con PC, cavo o Bluetooth).</li>
<li>Passa a <strong>Carica (Upload)</strong>, evento <strong>quando mBot avvia</strong> se disponibile.</li>
<li>Carica, scollega il cavo: il lampeggio deve continuare da solo (vedi <a href="/it/primi-passi-mblock-5/">primi passi mBlock</a> se i menu differiscono).</li>
</ol>
</aside>

| Criterio | Dettaglio |
| --- | --- |
| <strong>Livello</strong> | Principiante (cicli, attese); attività 3: intermedio (variabile) |
| <strong>Durata</strong> | Circa 30–60 minuti per le tre attività |
| <strong>Materiale</strong> | mBot carico, PC, cavo USB |
| <strong>Software</strong> | <a href="/it/installare-mblock-5-windows/">mBlock 5</a>, <a href="/it/installare-blocchi-mbot/">blocchi mBot</a> |
| <strong>Risultato atteso</strong> | LED che lampeggiano come descritto; attività 3: rampa colore fluida |

<aside class="article-callout" role="note">
<p><strong>Prerequisiti</strong></p>
<ul>
<li>Sapere aprire mBlock e selezionare il <strong>mBot</strong>.</li>
<li><a href="/it/installare-blocchi-mbot/">Installare blocchi mBot</a> se mancano i blocchi LED.</li>
<li>Opzionale: aver già <a href="/it/primo-programma-mbot/">caricato un programma</a>.</li>
</ul>
</aside>

## Materiale e software

- [Panoramica mBot](/it/mbot-il-mio-primo-robot-educativo/) · [Installare mBlock 5](/it/installare-mblock-5-windows/) · [Primi passi](/it/primi-passi-mblock-5/) · [Blocchi mBot](/it/installare-blocchi-mbot/) · [mBlock vs Scratch](/it/mblock-vs-scratch/)

<figure class="article-figure">
  <img src="/images/blog/installer-blocs-mbot/etape-04-palette-blocs-mbot.webp" alt="Screenshot mBlock 5: palette arancione blocchi mBot con categoria LED visibile." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>I blocchi LED compaiono nella palette arancione « mBot » dopo aver selezionato il dispositivo mBot. Screenshot mBlock 5 — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

Ogni componente <strong>R</strong>, <strong>G</strong>, <strong>B</strong> da <strong>0 a 255</strong>; <strong>0, 0, 0</strong> = <strong>spento</strong>. Non confondere questi <strong>LED laterali RGB</strong> con la <strong>matrice LED</strong> centrale (testo scorrevole): vedi [far scorrere un testo](/it/attivita-mbot-far-scorrere-testo/).

## 1. Un po’ di teoria

Nel [modello RGB](https://it.wikipedia.org/wiki/RGB), ogni componente va da <strong>0 a 255</strong>.

Esempi: rosso <strong>255 – 0 – 0</strong> · verde <strong>0 – 255 – 0</strong> · blu <strong>0 – 0 – 255</strong> · bianco <strong>255 – 255 – 255</strong> · spento <strong>0 – 0 – 0</strong>.

Circa <strong>16 milioni</strong> di colori (<strong>16.777.216</strong>).

## 2. Attività 1: lampeggio rosso alternato

<strong>Obiettivo:</strong> accendere i LED <strong>alternativamente sinistra e destra in rosso</strong>, <strong>10 volte</strong>, <strong>1 secondo</strong> ciascuno. Un LED acceso <strong>non</strong> si spegne da solo: <strong>0-0-0</strong>.

<figure class="article-figure">
  <img src="/images/lot3/leds-activite1-clignotement.webp" alt="Diagramma pedagogico dei blocchi mBlock per lampeggio rosso alternato dei LED del mBot" width="800" height="450" loading="lazy" decoding="async" />
  <figcaption>Sequenza blocchi attività 1 (ricostruire in mBlock 5). Diagramma — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

<strong>Pseudo-codice:</strong>

```text
quando mBot avvia
ripeti 10 volte
  LED sinistro rosso; LED destro spento
  attendi 1 s
  LED sinistro spento; LED destro rosso
  attendi 1 s
```

<strong>Criterio di successo:</strong> dieci cicli, rosso a sinistra poi a destra, senza entrambi accesi.

Salva come `led_lampeggio_01.mblock`.

<figure class="article-figure">
  <img src="/capture/premier_programme/12-televersement.png" alt="Screenshot mBlock 5: progresso o conferma dopo il caricamento del programma sul mBot." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Dopo un caricamento riuscito, scollega l’USB: il robot lampeggia da solo. Screenshot mBlock 5 — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

## 3. Attività 2: rosso, verde, blu

<strong>Obiettivo:</strong> <strong>rosso, verde e blu</strong> su <strong>entrambi</strong> i LED, <strong>10 cicli</strong>.

<figure class="article-figure">
  <img src="/images/lot3/leds-activite2-rgb.webp" alt="Diagramma pedagogico dei blocchi mBlock per ciclo rosso-verde-blu dei LED" width="800" height="450" loading="lazy" decoding="async" />
  <figcaption>Sequenza blocchi attività 2. Diagramma — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

<strong>Pseudo-codice:</strong>

```text
quando mBot avvia
ripeti 10 volte
  entrambi i LED rosso → attendi 1 s
  entrambi i LED verde → attendi 1 s
  entrambi i LED blu → attendi 1 s
```

<strong>Criterio di successo:</strong> entrambi i LED alternano rosso, verde e blu dieci volte con circa un secondo di pausa.

Salva come `led_rgb_ciclo.mblock`. Prossimo passo: [misurare distanze](/it/attivita-mbot-misurare-distanze/) o [rilevatore intrusione](/it/attivita-mbot-rilevatore-intrusione/).

## 4. Attività 3: visualizzazione progressiva

<strong>Obiettivo:</strong> aumentare progressivamente rosso, verde e blu da <strong>0 a 255</strong>. Variabile (es. `intensita`), partenza <strong>0</strong>, incremento <strong>1</strong>, ogni passo <strong>0,01 s</strong>.

<figure class="article-figure">
  <img src="/images/lot3/leds-activite3-progressif.webp" alt="Diagramma pedagogico della dissolvenza progressiva dei LED con variabile intensità" width="800" height="450" loading="lazy" decoding="async" />
  <figcaption>Attività 3: una variabile aumenta l’intensità colore. Diagramma — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

<strong>Pseudo-codice (fade rosso — ripetere per verde e blu):</strong>

```text
imposta intensita a 0
ripeti 255 volte
  cambia intensita di 1
  LED sinistro e destro = (intensita, 0, 0)
  attendi 0,01 secondi
```

Poi cicli con `(0, intensita, 0)` e `(0, 0, intensita)`. Esporta `led_fade_rgb.mblock`.

<strong>Criterio di successo:</strong> salita graduale della luminosità per ogni colore; mantieni <strong>0,01 s</strong> o regola leggermente.

### Blocco personalizzato

Tre parametri (passo, ritardo, indice colore <strong>0/1/2</strong>) evitano ripetizioni — utile nei [10 progetti mBot gratuiti per la classe](/it/10-progetti-mbot-gratis-classe/).

Conclusione: hai <strong>usato</strong> i LED RGB e visto <strong>cicli</strong>, <strong>variabili</strong> e <strong>blocchi personalizzati</strong> in mBlock.

## 5. Verifiche e risoluzione problemi

| Problema | Causa frequente | Cosa fare |
| --- | --- | --- |
| Nessun LED acceso | Non collegato / dispositivo sbagliato | USB, batterie, <strong>mBot</strong> in mBlock |
| Un LED resta acceso | Manca <strong>0, 0, 0</strong> | Spegni dopo ogni colore |
| Ok in Live, stop senza cavo | Non caricato | <strong>Carica</strong> e ricarica |
| Blocchi LED assenti | Libreria mBot off | <a href="/it/installare-blocchi-mbot/">Installare blocchi mBot</a> |
| Lampeggio troppo veloce / lento | Valore <strong>attendi</strong> errato | <strong>1 secondo</strong> per attività 1 e 2 |
| Colori spenti o sbagliati | RGB fuori range | Ogni componente <strong>0–255</strong> |

Problemi Bluetooth in Live? Usa l’<strong>USB</strong> e consulta [mBlock Bluetooth](/it/mblock-bluetooth-problemi/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Le tre attività LED coprono cicli, RGB e Upload. Passate alla misura delle distanze quando il lampeggio è stabile.</p>
<p><strong>Consiglio pratico:</strong> Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>
</section>

## FAQ

### Come lampeggiare i LED?

Impila avvio, ciclo, blocchi <strong>LED RGB</strong> e <strong>attendi</strong>, poi carica.

### Perché resta acceso?

Invia esplicitamente <strong>0, 0, 0</strong>.

### Live o Carica?

<strong>Live</strong> = test con PC; <strong>Carica</strong> = programma nel robot senza cavo.

## 6. Approfondire

- [Primo programma mBot](/it/primo-programma-mbot/)
- [Misurare distanze](/it/attivita-mbot-misurare-distanze/)
- [Tutorial mBlock](/en/tutorials/)
- [Rilevatore intrusione](/it/attivita-mbot-rilevatore-intrusione/)
- [Quale software mBlock scegliere?](/it/software-mblock-quale-scegliere/)

*Emmanuel Sauvage — aggiornato il 31 ottobre 2026.*

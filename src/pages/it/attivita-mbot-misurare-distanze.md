---
layout: ../../layouts/ItPost.astro
title: "Attività mBot: misurare le distanze (sensore a ultrasuoni)"
description: "Tutorial mBlock per principianti: sensore a ultrasuoni del mBot in Live, distanza sulla matrice LED con blocchi unisci. Upload, controlli e risoluzione problemi."
updated: "19 dicembre 2026"
schemaUpdated: "2026-10-31"
faqSchema:
  - question: "Come leggo la distanza del sensore a ultrasuoni del mBot in mBlock?"
    answer: "Crea una variabile, collega l'mBot, attiva la modalità Live, in un ciclo infinito assegna alla variabile la lettura del blocco ultrasuoni. Il valore appare in centimetri vicino allo sprite."
  - question: "Perché la matrice LED non accetta direttamente il numero?"
    answer: "Il sensore restituisce un numero; il blocco scorrimento testo vuole una stringa. Unisci distanza e unità, ad esempio unisci(distanza, \" cm\")."
  - question: "Modalità Live o Upload per questa attività?"
    answer: "Live mostra la variabile sul PC. Per la distanza senza cavo USB costruisci il programma a blocchi e carica in Upload."
  - question: "La misura resta a 0 o salta — cosa controllare?"
    answer: "Ostacolo tra circa 3 e 400 cm, superficie piana, USB o upload, blocchi mBot installati."
---

Alcuni link di questa pagina sono link di affiliazione (Amazon.it). Su acquisti idonei possiamo ricevere una commissione, senza costi aggiuntivi per te.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p>In <strong>mBlock 5</strong>, leggi l’<strong>ultrasuoni</strong> in una <strong>variabile</strong> in <strong>Live</strong>, <strong>unisci</strong> il numero con <code>" cm"</code> e <strong>carica</strong> il programma per mostrare la distanza sulla <strong>matrice LED</strong> senza cavo USB.</p>
</div><div class="ans-i"><img src="/images/models/makeblock-mbot-mcore.webp" alt="Robot Makeblock mBot con il sensore a ultrasuoni davanti" width="800" height="600" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Materiale per questa attività</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Makeblock</b></div>
<div><h3 class="pname">mBot</h3></div>
<div class="cmp-body">
<a href="/go/az-it-2b788b17eb/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/mbot.webp" alt="Makeblock mBot" width="600" height="600" loading="lazy" decoding="async" /></a>
</div>
<div class="cmp-foot"><span class="when">Verificato il 6 novembre 2026 su Amazon.it</span><a class="cta v" href="/go/az-it-2b788b17eb/" rel="sponsored nofollow noopener" target="_blank">Vedi su Amazon</a></div>
</article></div></div>
</section>

Questa attività in <strong>due tempi</strong> guida a:

1. <strong>Leggere la distanza</strong> del <strong>sensore a ultrasuoni</strong> dell'<a href="/go/az-it-2b788b17eb/" rel="sponsored nofollow noopener" class="affiliate-link">mBot Makeblock</a> e vederla <strong>sul computer</strong> (variabile + <strong>Live</strong>);
2. <strong>Visualizzare la distanza sulla matrice LED</strong> <strong>senza cavo</strong> (programma <strong>integrato sul robot</strong>), gestendo <strong>numero → testo</strong>.

Le etichette dei blocchi possono variare; la <strong>sequenza logica</strong> resta la stessa.

<aside class="article-callout" role="note">
<p><strong>mBot classico o mBot2?</strong></p>
<p>Questo tutorial riguarda l'<strong>mBot con scheda mCore</strong> e il modulo ultrasuoni RJ25 più comune. L'<strong>mBot2</strong> usa blocchi mBuild; i concetti (variabile, Live, unisci, matrice) restano simili. Prima dell'acquisto: <a href="/it/mbot-vs-mbot2/">confronto mBot vs mBot2</a>.</p>
</aside>

<aside class="article-callout" role="note">
<p><strong>Live e Upload — due modalità</strong></p>
<ol>
<li><strong>Live</strong>: lo script dialoga con il robot <strong>in tempo reale</strong> dal PC — ideale per vedere la variabile distanza sullo schermo.</li>
<li><strong>Upload</strong> (caricamento): il programma è <strong>salvato sulla scheda</strong> dell'mBot; senza cavo USB la matrice LED può mostrare la distanza da sola.</li>
<li>Prima testa in Live, poi adatta per <strong>quando mBot inizia</strong> in Upload (vedi <a href="/it/primi-passi-mblock-5/">primi passi mBlock</a>).</li>
</ol>
</aside>

| Criterio | Dettaglio |
| --- | --- |
| <strong>Difficoltà</strong> | Principiante (variabili, sensore); parte C opzionale: intermedio |
| <strong>Durata</strong> | Circa 45–75 minuti |
| <strong>Materiale</strong> | mBot carico, PC, cavo USB (Bluetooth opzionale) |
| <strong>Software</strong> | <a href="/it/installare-mblock-5-windows/">mBlock 5</a>, <a href="/it/installare-blocchi-mbot/">blocchi mBot</a> |
| <strong>Risultato</strong> | cm sul PC, poi circa <strong>`42 cm`</strong> sulla matrice |

<aside class="article-callout" role="note">
<p><strong>In classe</strong></p>
<p>In una lezione: <strong>misura reale</strong>, feedback su mBlock, poi lo stesso principio con un <strong>programma autonomo sul robot</strong> — sensore, variabile, tipi di dati, programma senza PC.</p>
</aside>

> <strong>Video</strong> — dimostrazione (audio in francese): [YouTube](https://www.youtube.com/watch?v=1smaSvnB7Aw). Attiva i <strong>sottotitoli automatici</strong> in italiano se disponibili.

## Materiale e software

- [mBot panoramica](/it/mbot-il-mio-primo-robot-educativo/) · [Installare mBlock 5](/it/installare-mblock-5-windows/) · [Primi passi](/it/primi-passi-mblock-5/) · [Blocchi mBot](/it/installare-blocchi-mbot/) · [mBlock vs Scratch](/it/mblock-vs-scratch/)

## 1. Prerequisiti

- [Robot educativo mBot](/it/mbot-il-mio-primo-robot-educativo/).
- [mBlock 5](/it/installare-mblock-5-windows/) e [interfaccia](/it/primi-passi-mblock-5/).
- [Blocchi mBot](/it/installare-blocchi-mbot/).
- Sapere [caricare un primo programma](/it/primo-programma-mbot/) (<strong>Upload</strong>).
- [Far scorrere un testo](/it/attivita-mbot-far-scorrere-testo/) sulla matrice (stessa logica per una <strong>stringa</strong>).

## 2. Il sensore a ultrasuoni

Misura la <strong>distanza</strong> con onde sonore e tempo di ritorno dopo la riflessione. Sul mBot classico è <strong>davanti</strong>; punta il robot verso l'ostacolo.

- <strong>Intervallo usuale</strong>: spesso <strong>circa 3–400 cm</strong> — troppo vicino o lontano, lettura <strong>poco affidabile</strong>.
- <strong>Usi</strong>: evitamento ostacoli, [rilevatore intrusione](/it/attivita-mbot-rilevatore-intrusione/), gioco « stop » a distanza fissa, ecc.

Il valore del blocco è in <strong>centimetri (cm)</strong> — verifica l'unità in mBlock.

## 3. Prima parte: distanza sullo schermo (Live)

<strong>Obiettivo</strong>: <strong>variabile</strong> aggiornata in ciclo, visibile <strong>vicino allo sprite</strong>.

1. Crea <strong>variabile</strong> con visualizzazione sulla scena.
2. Collega mBot (USB o <strong>Bluetooth</strong> — senza fili; vedi [Bluetooth mBlock](/it/mblock-bluetooth-problemi/) se si disconnette) e modalità <strong>Live</strong> — <strong>tempo reale</strong>, senza caricare tutto a ogni clic.
3. Ciclo <strong>ripeti all'infinito</strong> → lettura ultrasuoni → variabile (blocco « distanza / ultrasuoni » in <strong>mBot</strong> o <strong>Sensori</strong>).
4. Breve <strong>aspetta</strong> (decine di ms) stabilizza la lettura.

Avviando lo script (bandiera verde o pulsante Live), la variabile si aggiorna in <strong>cm</strong> finché l'ostacolo resta nel range valido.

<figure class="article-figure">
  <img src="/images/blog/tutoriels-mblock/distances-variable-boucle-it.webp" alt="Script mBlock: al clic sulla bandiera verde, un ciclo salva ogni 0,1 s la lettura del sensore a ultrasuoni nella variabile distance" width="542" height="220" loading="lazy" decoding="async" />
  <figcaption>Lo script della prima parte, da avviare in modalità Live. Spunta la variabile distance per vederla sulla scena.</figcaption>
</figure>

Progetto esempio: [distance_boucle_live.mblock](/capture/capteur/distance_boucle_live.mblock).

<strong>Controllo:</strong> foglio a <strong>40 cm</strong> — valore vicino a <strong>40</strong>. A <strong>42</strong> pronuncia « quarantadue centimetri » — stessa stringa sulla matrice.

## 4. Seconda parte: distanza sulla matrice LED

<strong>Obiettivo</strong>: robot <strong>solo</strong> con distanza sulla <strong>matrice LED</strong>, con <strong>scorrimento</strong> se serve — come [far scorrere un testo](/it/attivita-mbot-far-scorrere-testo/).

<figure class="article-figure">
  <img src="/capture/activite-mbot-faire-defiler-un-texte/2.1/photo_affichage_hel.webp" alt="Foto: parola sulla matrice LED dell'mBot." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Stessa matrice del testo scorrevole — mostrerai « 42 cm ». Foto: Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

Per mostrare solo il numero, il blocco di testo della matrice LED accetta direttamente una variabile:

1. Parti dal blocco di avvio del mBot e aggiungi un ciclo **per sempre**.
2. Imposta `distance` al valore **arrotondato** del sensore a ultrasuoni (porta 3).
3. Mostra `distance` sulla matrice LED (porta 1).
4. Attendi 0,2 s.

<figure class="article-figure">
  <img src="/images/blog/tutoriels-mblock/distances-affichage-matrice-it.webp" alt="Programma mBlock autonomo: un ciclo arrotonda la distanza a ultrasuoni e la mostra sulla matrice LED della porta 1 ogni 0,2 s" width="622" height="265" loading="lazy" decoding="async" />
  <figcaption>La versione semplice: il numero arrotondato, senza unità né scorrimento.</figcaption>
</figure>

Scarica questo programma mBlock: [distance_matrice_led.mblock](/capture/capteur/distance_matrice_led.mblock)

### 4.1 Numero vs testo

Il blocco <strong>scorrimento testo</strong> vuole una <strong>stringa</strong> (testo), es. `"42 cm"`. Il sensore restituisce un <strong>numero</strong>. In Scratch / mBlock serve <strong>unire</strong> testo.

### 4.2 Approccio A — Solo blocchi (consigliato)

Resta nella <strong>palette blocchi</strong> — tab <strong>Arduino</strong> non obbligatoria.

1. Leggi distanza in variabile.
2. <strong>Unisci</strong> / combina: `unisci(distanza, " cm")`.
3. Stesso blocco <strong>scorrimento</strong> dell'articolo testo.
4. <strong>Upload</strong> — cavo staccato, display attivo; evento <strong>quando mBot inizia</strong> se proposto.

<strong>Criterio di successo:</strong> ~<strong>42 cm</strong> dal muro → <strong>`42 cm`</strong> sulla matrice.

- <strong>Vantaggio</strong>: tutto in <strong>blocchi</strong> per gli studenti.
- <strong>Svantaggio</strong>: due procedure se mescoli testo libero e distanza — nominali (`scorri_distanza`, `scorri_messaggio`).

Salva `distanza_matrice.mblock` prima dell'approccio B.

### 4.3 Approccio B — Codice Arduino / C (opzionale)

Dopo l'approccio A. mBlock <strong>genera</strong> codice; modifica <strong>Arduino C</strong> (tab <strong>Codice</strong> / `</>`).

<strong>Passi tipici</strong>:

1. Programma <strong>a blocchi</strong> (ciclo, sensore, scroll).
2. Vista <strong>codice</strong>, <strong>copia tutto</strong>.
3. Tab <strong>Arduino</strong>, <strong>incolla</strong>, adatta la chiamata scroll — <strong>numero + unità</strong> in <strong>stringa</strong>.

```cpp
scorri_testo_N_N(String(distanza) + String(" cm"), 1);
```

<strong>Sicurezza</strong>: backup `.mblock`, ricarica, cavo e pile.

## 5. Estensioni

- Filtrare valori anomali; [rilevatore intrusione](/it/attivita-mbot-rilevatore-intrusione/).
- [Serie ultrasuoni ep. 1 (pagina FR, stessa logica)](/serie-capteur-ultrason-mbot-1-mesurer-distance/), [progetti in un'ora](/it/progetti-mbot-un-ora/) o [LED lampeggianti](/it/attivita-mbot-far-lampeggiare-led/).

## 6. Controlli e risoluzione problemi

| Problema | Causa frequente | Cosa fare |
|----------|-----------------|-----------|
| Variabile ferma | Live disattivato o mBot scollegato | USB, <strong>mBot</strong>, riavvia Live |
| <strong>0</strong> o valore assurdo | Fuori intervallo 3–400 cm | Superficie piatta 10–200 cm |
| Bluetooth instabile | Portata / pile | USB in classe; [Bluetooth mBlock](/it/mblock-bluetooth-problemi/) |
| Matrice vuota senza cavo | Non caricato | <strong>Upload</strong>; <strong>quando mBot inizia</strong> |
| Blocchi assenti | Libreria mBot off | [Installare blocchi](/it/installare-blocchi-mbot/) |
| Errore tipo | Numero invece di stringa | <strong>Unisci</strong> + `" cm"` |
| Valore che salta | Superficie inclinata / mano nel fascio | Superficie piana; mani lontane |

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Come leggo la distanza del sensore a ultrasuoni in mBlock?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Variabile, ciclo e blocco ultrasuoni in <strong>Live</strong> con la variabile visibile sulla scena.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Perché unire &quot; cm&quot; prima della matrice LED?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Lo scroll vuole <strong>testo</strong>; il sensore invia un <strong>numero</strong>.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Live o Upload?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p><strong>Live</strong> al PC; <strong>Upload</strong> senza cavo.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">La misura resta a 0 o salta — cosa controllare?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Ostacolo piatto a 10–200 cm, USB o upload, blocchi mBot installati, mani fuori dal fascio.</p></div>
</details>
</div>
</section>

## 7. Andare oltre

[Rilevatore intrusione](/it/attivita-mbot-rilevatore-intrusione/), [LED](/it/attivita-mbot-far-lampeggiare-led/), [primo programma](/it/primo-programma-mbot/), guide <strong>mBlock</strong> in sidebar.

<strong>Classe</strong>: [10 progetti mBot gratis](/it/10-progetti-mbot-gratis-classe/).

Hardware: <a href="/go/az-it-2b788b17eb/" rel="sponsored nofollow noopener" class="affiliate-link">mBot su Amazon.it</a> — verifica il prezzo del giorno.

*Partner Amazon — commissione possibile, senza costi aggiuntivi.*

*Emmanuel Sauvage — aggiornamento 31 ottobre 2026.*

<p><strong>Consiglio pratico:</strong> Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>

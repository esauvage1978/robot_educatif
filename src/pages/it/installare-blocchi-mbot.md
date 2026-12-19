---
layout: ../../layouts/ItPost.astro
title: "Installare i blocchi mBot in mBlock 5 (screenshot reali) (tutorial)"
description: "Blocchi arancioni mBot in mBlock 5: aggiungere dispositivo mBot/mBot2, screenshot e aiuto senza USB."
updated: "19 dicembre 2026"
schemaUpdated: "2026-10-31"
heroImage: "/images/blog/installer-blocs-mbot/etape-02-bibliotheque.webp"
faqSchema:
  - question: "Solo blocchi Scratch?"
    answer: "Ripetere Aggiungi → mBot → OK."
  - question: "mBot assente?"
    answer: "Aggiornare mBlock da mblock.cc."
  - question: "Tablet?"
    answer: "App mBlock."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p>In mBlock 5: <strong>Dispositivi → Aggiungi → mBot</strong>. Compaiono blocchi motori e sensori senza upload.</p>
</div><div class="ans-i"><img src="/capture/mblock_add_mbot.webp" alt="mBot in mBlock" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Punti chiave</h2>
<ul>
<li>mBot classico = <strong>mCore</strong>; mBot2 = <strong>CyberPi</strong></li>
<li>USB opzionale per questo passo</li>
<li>Ricliccare mBot se altro dispositivo attivo</li>
</ul>
</section>

Alcuni link in questa pagina sono di affiliazione. Se acquisti tramite essi, possiamo ricevere una commissione senza costi aggiuntivi per te. Verifica il prezzo su [Amazon.it](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21) — non inventiamo prezzi del giorno.

> <strong>Risposta diretta (ottobre 2026)</strong> — In <strong>mBlock 5</strong> (editor a blocchi Makeblock simile a <strong>Scratch</strong> del MIT): <strong>Dispositivi</strong> → <strong>Aggiungi (+)</strong> → <strong>mBot</strong> (kit classico <strong>mCore</strong>) o <strong>mBot2</strong> (<strong>CyberPi</strong>) → <strong>OK</strong>. Compare la palette <strong>arancione</strong> (motori, sensori, LED, buzzer). Senza questo passo restano solo i blocchi Scratch standard. Prima: [Installare mBlock 5 su Windows](/it/installare-mblock-5-windows/) o [Scaricare mBlock 5 gratis](/it/scaricare-mblock-5-gratis/). Poi: [Primi passi mBlock 5](/it/primi-passi-mblock-5/) e [Primo programma mBot](/it/primo-programma-mbot/).

<figure class="article-figure">
  <img src="/capture/mblock_add_mbot.webp" alt="Screenshot mBlock 5: libreria dispositivi con la tessera mBot nella griglia Makeblock." width="960" height="540" loading="eager" decoding="async" />
  <figcaption>Libreria dispositivi mBlock 5 — la tessera <strong>mBot</strong> (seconda riga) è il robot blu classico. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

| Criterio | Valore |
| --- | --- |
| <strong>Obiettivo</strong> | Mostrare i blocchi di comando mBot in mBlock 5 |
| <strong>Difficoltà</strong> | Principiante (configurazione software) |
| <strong>Tempo</strong> | 2–5 minuti |
| <strong>Materiale</strong> | PC con [mBlock 5](/it/installare-mblock-5-windows/); il robot può restare spento |
| <strong>Risultato</strong> | <strong>mBot</strong> in <strong>Dispositivi</strong>; categoria blocchi mBot visibile |

Per programmare l’[mBot educativo Makeblock](/it/mbot-il-mio-primo-robot-educativo/) serve <strong>registrare il modello</strong> nella libreria Makeblock. Non è un download separato: il <strong>dispositivo attivo</strong> carica motori, sensori e LED nella palette. Dubbi su desktop, browser o Python? Guida pilastro: [Quale software mBlock per mBot?](/it/software-mblock-quale-scegliere/).

## Quale dispositivo scegliere?

| Il tuo kit | Seleziona in mBlock | Non confondere con |
| --- | --- | --- |
| mBot blu, due motori, <strong>mCore</strong> | <strong>mBot</strong> | mBot2, Ranger |
| <strong>mBot2</strong>, <strong>CyberPi</strong> | <strong>mBot2</strong> o <strong>CyberPi</strong> | mBot v1 |
| Pack <strong>Ranger</strong> | <strong>mBot Ranger</strong> | mBot classico |

Menu diversi? Leggi [mBot vs mBot2](/it/mbot-vs-mbot2/).

## Prerequisiti

- <strong>mBlock 5</strong> installato — [Installare mBlock 5 su Windows](/it/installare-mblock-5-windows/).
- Conoscere l’interfaccia: [Primi passi con mBlock 5](/it/primi-passi-mblock-5/).
- <strong>USB</strong> / <strong>Bluetooth</strong> servono <strong>dopo</strong> per testare; non obbligatori solo per i blocchi.

<strong>Tablet / iPad:</strong> procedura per <strong>mBlock desktop</strong>. Sull’iPad usa l’app ufficiale mBlock.

## 1. Aprire la zona «Dispositivi»

Colonna sinistra → scheda <strong>Dispositivi</strong> (o <strong>Devices</strong> se l’UI è in inglese). Qui scegli <strong>quale robot</strong> programmi.

Etichette tipiche: <strong>Dispositivi</strong>, <strong>Aggiungi</strong>, <strong>Connetti</strong>, <strong>Live</strong> / <strong>Carica</strong>.

<figure class="article-figure">
  <img src="/capture/mblock_appareil.png" alt="Screenshot mBlock 5: pannello Dispositivi con pulsante Aggiungi (+)." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Pannello <strong>Dispositivi</strong> — <strong>Aggiungi (+)</strong> apre la libreria. Può comparire un altro robot (es. CyberPi). Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

Clic su <strong>Aggiungi</strong> (o <strong>+</strong>).

## 2. Scegliere mBot dall’elenco

Finestra <strong>Libreria dispositivi</strong>: <strong>mBot</strong>, <strong>mBot2</strong>, <strong>Ranger</strong>, <strong>CyberPi</strong>…

<figure class="article-figure">
  <img src="/capture/mblock_add_mbot.webp" alt="Screenshot mBlock 5: griglia libreria con icona mBot." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Tessera <strong>mBot</strong>. Usa <strong>Cerca</strong> se l’elenco è lungo. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

## 3. Confermare con OK

Seleziona <strong>mBot</strong> (o <strong>mBot2</strong>) → <strong>OK</strong>.

<figure class="article-figure">
  <img src="/capture/mblock_add_mbot_validation.webp" alt="Screenshot mBlock 5: mBot selezionato, pulsante OK attivo." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption><strong>mBot</strong> evidenziato prima di <strong>OK</strong>. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

## 4. Verificare i blocchi mBot

<strong>mBot</strong> compare in <strong>Dispositivi</strong> — clic per tenerlo <strong>attivo</strong>. Palette: <strong>avanti</strong>, <strong>matrice LED</strong>, <strong>ultrasuoni</strong> / <strong>linea</strong>, <strong>buzzer</strong>…

<figure class="article-figure">
  <img src="/capture/mbot_verification_bloc.webp" alt="Screenshot mBlock 5: mBot attivo e blocchi motore/LED nello script." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Con <strong>mBot</strong> attivo compaiono blocchi di movimento e LED. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

<strong>Verifica rapida:</strong> mBot selezionato · blocchi <strong>mBot</strong> / <strong>mCore</strong> · prosegui con [Primo programma mBot](/it/primo-programma-mbot/).

## Risoluzione problemi

| Sintomo | Causa | Azione |
| --- | --- | --- |
| Nessun <strong>mBot</strong> in lista | Versione vecchia / Lite | Aggiorna da [mblock.cc](https://www.mblock.cc/en-us/download/); disattiva Lite; riavvia |
| Solo Scratch | Nessun dispositivo Makeblock | <strong>Dispositivi → Aggiungi → mBot → OK</strong> |
| Blocchi spariti | Altro dispositivo attivo | Clic di nuovo su <strong>mBot</strong> |
| UI diversa | Modello sbagliato | [mBot vs mBot2](/it/mbot-vs-mbot2/) |
| Robot muto dopo | Connessione | [Bluetooth mBlock](/it/mblock-bluetooth-problemi/); prova <strong>USB</strong> |
| Senza installazione | Browser | [mBlock online](/it/mblock-online-senza-installazione/) |

<strong>Estensioni:</strong> <strong>Extension</strong> / <strong>+ Extension</strong> — [support.makeblock.com](https://support.makeblock.com).


## Prezzi indicativi (ottobre 2026)

[Makeblock mBot su Amazon.it](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21) — verifica mBot vs mBot2 sulla scheda prodotto.

---

<strong>Passo successivo:</strong> [Primo programma mBot](/it/primo-programma-mbot/).

*Revisione 31 ottobre 2026 — Emmanuel Sauvage.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Solo blocchi Scratch?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ripetere Aggiungi → mBot → OK.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">mBot assente?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Aggiornare mBlock da mblock.cc.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Tablet?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>App mBlock.</p></div></details></div></section>

<p><strong>Consiglio pratico:</strong> Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>

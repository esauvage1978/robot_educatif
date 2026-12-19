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

> **Risposta diretta (ottobre 2026)** — In **mBlock 5** (editor a blocchi Makeblock simile a **Scratch** del MIT): **Dispositivi** → **Aggiungi (+)** → **mBot** (kit classico **mCore**) o **mBot2** (**CyberPi**) → **OK**. Compare la palette **arancione** (motori, sensori, LED, buzzer). Senza questo passo restano solo i blocchi Scratch standard. Prima: [Installare mBlock 5 su Windows](/it/installare-mblock-5-windows/) o [Scaricare mBlock 5 gratis](/it/scaricare-mblock-5-gratis/). Poi: [Primi passi mBlock 5](/it/primi-passi-mblock-5/) e [Primo programma mBot](/it/primo-programma-mbot/).

<figure class="article-figure">
  <img src="/capture/mblock_add_mbot.webp" alt="Screenshot mBlock 5: libreria dispositivi con la tessera mBot nella griglia Makeblock." width="960" height="540" loading="eager" decoding="async" />
  <figcaption>Libreria dispositivi mBlock 5 — la tessera **mBot** (seconda riga) è il robot blu classico. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

| Criterio | Valore |
| --- | --- |
| **Obiettivo** | Mostrare i blocchi di comando mBot in mBlock 5 |
| **Difficoltà** | Principiante (configurazione software) |
| **Tempo** | 2–5 minuti |
| **Materiale** | PC con [mBlock 5](/it/installare-mblock-5-windows/); il robot può restare spento |
| **Risultato** | **mBot** in **Dispositivi**; categoria blocchi mBot visibile |

Per programmare l’[mBot educativo Makeblock](/it/mbot-il-mio-primo-robot-educativo/) serve **registrare il modello** nella libreria Makeblock. Non è un download separato: il **dispositivo attivo** carica motori, sensori e LED nella palette. Dubbi su desktop, browser o Python? Guida pilastro: [Quale software mBlock per mBot?](/it/software-mblock-quale-scegliere/).

## Quale dispositivo scegliere?

| Il tuo kit | Seleziona in mBlock | Non confondere con |
| --- | --- | --- |
| mBot blu, due motori, **mCore** | **mBot** | mBot2, Ranger |
| **mBot2**, **CyberPi** | **mBot2** o **CyberPi** | mBot v1 |
| Pack **Ranger** | **mBot Ranger** | mBot classico |

Menu diversi? Leggi [mBot vs mBot2](/it/mbot-vs-mbot2/).

## Prerequisiti

- **mBlock 5** installato — [Installare mBlock 5 su Windows](/it/installare-mblock-5-windows/).
- Conoscere l’interfaccia: [Primi passi con mBlock 5](/it/primi-passi-mblock-5/).
- **USB** / **Bluetooth** servono **dopo** per testare; non obbligatori solo per i blocchi.

**Tablet / iPad:** procedura per **mBlock desktop**. Sull’iPad usa l’app ufficiale mBlock.

## 1. Aprire la zona «Dispositivi»

Colonna sinistra → scheda **Dispositivi** (o **Devices** se l’UI è in inglese). Qui scegli **quale robot** programmi.

Etichette tipiche: **Dispositivi**, **Aggiungi**, **Connetti**, **Live** / **Carica**.

<figure class="article-figure">
  <img src="/capture/mblock_appareil.png" alt="Screenshot mBlock 5: pannello Dispositivi con pulsante Aggiungi (+)." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Pannello **Dispositivi** — **Aggiungi (+)** apre la libreria. Può comparire un altro robot (es. CyberPi). Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

Clic su **Aggiungi** (o **+**).

## 2. Scegliere mBot dall’elenco

Finestra **Libreria dispositivi**: **mBot**, **mBot2**, **Ranger**, **CyberPi**…

<figure class="article-figure">
  <img src="/capture/mblock_add_mbot.webp" alt="Screenshot mBlock 5: griglia libreria con icona mBot." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Tessera **mBot**. Usa **Cerca** se l’elenco è lungo. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

## 3. Confermare con OK

Seleziona **mBot** (o **mBot2**) → **OK**.

<figure class="article-figure">
  <img src="/capture/mblock_add_mbot_validation.webp" alt="Screenshot mBlock 5: mBot selezionato, pulsante OK attivo." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>**mBot** evidenziato prima di **OK**. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

## 4. Verificare i blocchi mBot

**mBot** compare in **Dispositivi** — clic per tenerlo **attivo**. Palette: **avanti**, **matrice LED**, **ultrasuoni** / **linea**, **buzzer**…

<figure class="article-figure">
  <img src="/capture/mbot_verification_bloc.webp" alt="Screenshot mBlock 5: mBot attivo e blocchi motore/LED nello script." width="960" height="540" loading="lazy" decoding="async" />
  <figcaption>Con **mBot** attivo compaiono blocchi di movimento e LED. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

**Verifica rapida:** mBot selezionato · blocchi **mBot** / **mCore** · prosegui con [Primo programma mBot](/it/primo-programma-mbot/).

## Risoluzione problemi

| Sintomo | Causa | Azione |
| --- | --- | --- |
| Nessun **mBot** in lista | Versione vecchia / Lite | Aggiorna da [mblock.cc](https://www.mblock.cc/en-us/download/); disattiva Lite; riavvia |
| Solo Scratch | Nessun dispositivo Makeblock | **Dispositivi → Aggiungi → mBot → OK** |
| Blocchi spariti | Altro dispositivo attivo | Clic di nuovo su **mBot** |
| UI diversa | Modello sbagliato | [mBot vs mBot2](/it/mbot-vs-mbot2/) |
| Robot muto dopo | Connessione | [Bluetooth mBlock](/it/mblock-bluetooth-problemi/); prova **USB** |
| Senza installazione | Browser | [mBlock online](/it/mblock-online-senza-installazione/) |

**Estensioni:** **Extension** / **+ Extension** — [support.makeblock.com](https://support.makeblock.com).


## Prezzi indicativi (ottobre 2026)

[Makeblock mBot su Amazon.it](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21) — verifica mBot vs mBot2 sulla scheda prodotto.

---

**Passo successivo:** [Primo programma mBot](/it/primo-programma-mbot/).

*Revisione 31 ottobre 2026 — Emmanuel Sauvage.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Verificate mBot vs mBot2 prima della lezione.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Solo blocchi Scratch?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ripetere Aggiungi → mBot → OK.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">mBot assente?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Aggiornare mBlock da mblock.cc.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Tablet?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>App mBlock.</p></div></details></div></section>


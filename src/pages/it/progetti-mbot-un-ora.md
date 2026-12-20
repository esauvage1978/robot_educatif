---
layout: ../../layouts/ItPost.astro
title: "Programmare mBot in 1 ora: idee di sfide e metodo"
description: "Programmazione mBot per una sessione di un’ora: piano minuto per minuto, 7 sfide (LED, ultrasuoni, percorso) e link ai tutorial passo passo per la classe."
updated: "19 dicembre 2026"
faqSchema:
  - question: "Quanto dura un workshop mBot?"
    answer: "45–60 min: 5 obiettivo, 30 codice, 10 robustezza, 5 demo."
  - question: "Cosa programmare in un'ora?"
    answer: "Semaforo LED, radar ultrasuoni, contatore intrusioni o percorso a tempi fissi."
  - question: "Prerequisiti?"
    answer: "mBlock installato, robot carico, USB testato prima."
heroImage: "/images/lot1/mbot-premier-hero.webp"
---

Cerchi un <strong>programma mBot</strong> (il robot educativo Makeblock programmabile a blocchi) che stia in <strong>un’ora</strong> di lezione, di club o a casa? Questa pagina dà prima il <strong>metodo</strong> (suddivisione minuto per minuto), poi un <strong>elenco di sfide</strong> pronte da lanciare, con link ai tutorial passo passo del sito.

Prerequisiti: <strong>mBlock</strong> installato, robot <strong>carico</strong> (o pile a posto) e [primi passi con mBlock](/it/primi-passi-mblock-5/) già fatti.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>45–60 minuti</strong> per sfida: piano minuti e 7 idee con link ai tutorial passo passo.</p>
</div><div class="ans-i"><img src="/images/lot1/mbot-premier-hero.webp" alt="Progetti mBot in un'ora" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Da verificare</h2>
<ul>
<li>Un criterio di successo</li>
<li>Demo 2 minuti a fine ora</li>
<li>USB/Bluetooth prima</li>
</ul>
</section>

## 1. Spezzare l’ora (un metodo che funziona)

| Minuti | Attività |
|---------|----------|
| 0–5 | Richiamo dell’obiettivo + <strong>criterio di riuscita</strong> («ci fermiamo quando…»). |
| 5–35 | Codice e <strong>test brevi</strong> (niente programma mostro da 80 blocchi). |
| 35–50 | <strong>Robustezza</strong>: cosa succede se si sposta il robot o l’ostacolo? |
| 50–60 | <strong>Demo</strong> di 2 minuti + una frase «cosa faremmo la prossima volta». |

Questa scaletta evita di passare tutta la sessione a cercare un bug senza mai mostrare un risultato.

## 2. Idee di sfide (programmazione mBot)

### Semaforo express (~30 min di codice)

Alternare <strong>rosso / verde</strong> (poi arancione se disponibile) sui LED con temporizzazioni — base: [far lampeggiare i LED](/it/attivita-mbot-far-lampeggiare-led/).

### Radar «stop» (~30 min)

<strong>Allerta</strong> (LED o matrice) quando la distanza misurata scende sotto una soglia — prolunga [misurare le distanze](/it/attivita-mbot-misurare-distanze/).

### Contatore di intrusioni (~35 min)

Combinare <strong>ultrasuoni + contatore + display</strong> — vedi [rilevatore di intrusione](/it/attivita-mbot-rilevatore-intrusione/).

### Sfida «un minuto di silenzio» (~25 min)

Il robot resta immobile finché non viene rilevato un <strong>suono</strong> oltre una soglia — <strong>solo se</strong> il tuo modello ha un microfono utilizzabile in mBlock (il mBot v1 classico non lo include di serie; mBot2 / CyberPi sì). Altrimenti sostituisci il trigger con il pulsante di bordo o con un sensore di linea.

### Mini scenario narrativo (~30 min)

Il robot «consegna» un messaggio sulla matrice o sui LED tra due spostamenti — ottimo per una <strong>restituzione orale</strong> in classe. Scorrimento sulla matrice: [far scorrere un testo](/it/attivita-mbot-far-scorrere-testo/).

### Percorso imposto senza pista nera (~35 min)

Programmare <strong>avanti / gira / indietro</strong> con durate fisse per uscire da un labirinto disegnato a terra col gesso — all’inizio non serve il seguilinea. Punto di partenza: [primo programma mBot](/it/primo-programma-mbot/).

### Semaforo + ultrasuoni combinati (~45–55 min)

Concatena la sequenza LED e la soglia di distanza se il gruppo procede spedito: il semaforo resta verde finché la via è libera e passa al rosso appena un ostacolo si avvicina sotto la soglia. Tieni la demo breve.

## Materiale utile (dopo le sfide)

Quando metodo e idee sono chiari, ecco il materiale più comune per questi laboratori. I prezzi Amazon cambiano: controlla la scheda il giorno dell’acquisto.

<strong>Makeblock mBot</strong> — circa 8–12 anni · Scratch e Arduino · montaggio rapido per un laboratorio · LED e sensore a ultrasuoni adatti alle sfide da 1 h · [Amazon.it](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21)

<strong>ELEGOO Penguin Bot</strong> (alternativa economica, non è un mBot) — circa 8–14 anni · Arduino C · robot bipede originale per laboratori di altro tipo · [Amazon.it](https://www.amazon.it/dp/B07GVD6GQH?tag=roboteducat0f-21)

## 3. Approfondimenti

- Presentazione del robot: [mBot, il mio primo robot educativo](/it/mbot-il-mio-primo-robot-educativo/).
- Accessori per dopo: [accessori mBot — da dove iniziare](/it/accessori-mbot-da-dove-iniziare/).
- Sequenza più lunga: [10 progetti mBot gratis per la classe](/it/10-progetti-mbot-gratis-classe/).

## 4. Trappole da evitare in 1 h

- Obiettivo <strong>troppo ampio</strong> («facciamo tutto») — preferisci <strong>una</strong> funzionalità ben finita.
- Dimenticare la <strong>demo finale</strong>: è lei che consolida l’apprendimento.
- Perdere 40 minuti su un cavo USB o sul Bluetooth: prova la connessione <strong>prima</strong> della sessione ([risolvere i problemi Bluetooth di mBlock](/it/mblock-bluetooth-problemi/) se serve).

## Link Amazon (affiliazione)

- [Makeblock mBot](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21)

*Partner Amazon — commissione possibile sugli acquisti idonei, senza costi aggiuntivi per te.*

<strong>Consiglio.</strong> Termina sempre con una <strong>demo di 2 minuti</strong> davanti a qualcuno: fissa l’obiettivo ed evita di complicare troppo il programma.

<strong>Da leggere anche</strong>: [miglior robot educativo 2026](/it/miglior-robot-educativo-2026/).

*Autore: Emmanuel Sauvage · aggiornato il 31 ottobre 2026.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quanto dura un workshop mBot?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>45–60 min: 5 obiettivo, 30 codice, 10 robustezza, 5 demo.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Cosa programmare in un'ora?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Semaforo LED, radar ultrasuoni, contatore intrusioni o percorso a tempi fissi.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Prerequisiti?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>mBlock installato, robot carico, USB testato prima.</p></div></details></div></section>

<p><strong>Consiglio pratico:</strong> Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>

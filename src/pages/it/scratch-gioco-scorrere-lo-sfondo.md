---
layout: ../../layouts/ItPost.astro
title: "Scratch: far scorrere uno sfondo con le frecce"
description: "Parte 1: disegnare un suolo più largo del palco e spostarlo di 5 pixel con le frecce, tre variabili e un fine corsa."
updated: "19 dicembre 2026"
faqSchema:
  - question: "A chi serve questo tutorial?"
    answer: "A chi segue Scratch: far scorrere uno sfondo con le frecce passo dopo passo su Robot Éducatif."
  - question: "Installare tutto insieme?"
    answer: "No: verificate ogni passaggio prima di andare avanti."
  - question: "Dove chiedere aiuto?"
    answer: "Leggete i link correlati o usate il modulo in fondo alla pagina."
heroImage: "/images/illustrations/scratch-creer-un-jeu-video-premiere-partie.webp"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>Scratch: far scorrere uno sfondo con le frecce</strong> — Parte 1: disegnare un suolo più largo del palco e spostarlo di 5 pixel con le frecce, tre variabili e un fine corsa.</p>
</div><div class="ans-i"><img src="/images/illustrations/scratch-creer-un-jeu-video-premiere-partie.webp" alt="Illustrazione di un bambino davanti a un gioco a piattaforme" width="960" height="540" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Punti da verificare prima di continuare</h2>
<ul>
<li>Leggere i prerequisiti del tutorial</li>
<li>Provare una versione minimale prima del progetto completo</li>
<li>Tenere un backup dei file</li>
</ul>
</section>


Questa è la prima parte di una serie. Costruisce il suolo di un gioco e lo fa scorrere con le frecce. Personaggio, piattaforme e salto non sono in questa pagina.

## 1. Prima

[Installa mBlock 5](/it/installare-mblock-5-windows/) oppure apri [Scratch](https://scratch.mit.edu/). Palco, sprite e categorie di blocchi: [interfaccia di mBlock 5](/it/primi-passi-mblock-5/). Il [quadrato](/it/attivita-scratch-il-quadrato/) è un primo script su uno sprite.

Più script possono stare sullo stesso sprite e girare insieme. L’area degli script mostra l’oggetto selezionato.

![Interfaccia di mBlock: palco con il panda, elenco degli oggetti, categorie di blocchi e area degli script](/images/blog/tutoriels-mblock/jeu-video-interface-mblock-it.webp)

*L’interfaccia di mBlock, con il palco, gli oggetti e le categorie di blocchi.*

## 2. Un suolo più largo del palco

Il suolo è uno <strong>sprite</strong>, non uno sfondo. Lo sfondo non ha la categoria <strong>Movimento</strong>, quindi non cambia x.

1. In <strong>Sprite</strong>, clicca <strong>aggiungi</strong>, poi <strong>Disegna</strong>.
2. Disegna una mattonella il cui sopra è di un solo colore su tutto il percorso.
3. Se ci sono più pezzi, <strong>converti in bitmap</strong> e poi il comando che fonde la selezione in una forma.
4. Duplica (Ctrl+C, Ctrl+V), allinea cinque copie, seleziona tutto (Ctrl+A) e fondi di nuovo.
5. Sposta il blocco sul bordo destro dell’area di disegno e aggiungi una mattonella. Nel percorso originale la larghezza passava allora a 841 pixel. Leggi il numero sul tuo schermo.
6. Ripeti fino a un costume di almeno 7 000 pixel. Il palco di Scratch è largo 480 pixel.

![Editor dei costumi di mBlock con una parte del suolo che supera su entrambi i lati l’area del palco](/images/blog/tutoriels-mblock/jeu-video-sol-editeur-costumes-it.webp)

*Il suolo dell’esempio nell’editor dei costumi: se ne vede solo una parte, perché è largo 7 000 pixel.*

## 3. Il programma

Il palco va da x = −240 a x = 240. La x dello sprite è il centro del costume. Freccia destra: il suolo va di 5 pixel a sinistra. Freccia sinistra: il contrario.

Crea tre variabili <strong>solo per questo sprite</strong>: `decor_largeur` (larghezza letta), `decor_debut` (x di partenza), `decor_fin` (x di fine).

Quando si clicca la bandiera verde:

1. porta `decor_largeur` a quella larghezza (7 000 nell’esempio);
2. porta `decor_debut` a `(decor_largeur / 2) − 240`;
3. porta `decor_fin` a `240 − (decor_largeur / 2)`;
4. vai a x: `decor_debut`, y: 0.

Con 7 000, l’inizio vale 3 260 e la fine −3 260. Il bordo sinistro del costume coincide allora con il bordo sinistro del palco. Questo conto non è stato rifatto in Scratch per questo aggiornamento. Se il suolo non parte a sinistra, il segno o la larghezza letta non corrispondono al costume.

![Script mBlock della bandiera verde: decor_largeur a 7000, calcolo di decor_debut e decor_fin, poi vai a x decor_debut y 0](/images/blog/tutoriels-mblock/jeu-video-variables-initialisation-it.webp)

*Lo script di avvio dello sprite Decor.*

Dentro <strong>ripeti per sempre</strong>:

- se <strong>freccia destra premuta</strong> e <strong>posizione x > decor_fin</strong>, <strong>cambia x di −5</strong>;
- se <strong>freccia sinistra premuta</strong> e <strong>posizione x < decor_debut</strong>, <strong>cambia x di 5</strong>.

Controllo: bandiera verde, il suolo è a sinistra. La freccia destra lo sposta e si ferma a `decor_fin`. La freccia sinistra lo riporta e si ferma a `decor_debut`.

![I due script delle frecce destra e sinistra in mBlock, accanto al palco con il suolo a x 3260](/images/blog/tutoriels-mblock/jeu-video-fleches-bornes-it.webp)

*Dopo la bandiera verde, il suolo è nella posizione di partenza. Ogni freccia ha il suo script.*

Scarica questo programma mBlock: [decor-defilement.mblock](/capture/jeu-video-partie1/decor-defilement.mblock)

## 4. Dopo

Esempi su [Scratch](https://scratch.mit.edu/). Su questo sito: [il quadrato](/it/attivita-scratch-il-quadrato/), [installare mBlock 5](/it/installare-mblock-5-windows/), [primo programma mBot](/it/primo-programma-mbot/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Un progetto finito in 30 minuti conta più di un tutorial infinito: esportate o condividete il link quando funziona.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">A chi serve questo tutorial?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>A chi segue Scratch: far scorrere uno sfondo con le frecce passo dopo passo su Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Installare tutto insieme?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No: verificate ogni passaggio prima di andare avanti.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Dove chiedere aiuto?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Leggete i link correlati o usate il modulo in fondo alla pagina.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Domande frequenti</h2>
<div class="ac-grid">
<a href="/it/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/it/domotica/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Domotica</h3></a>
<a href="/it/marchio-makeblock/"><img src="/images/products/mbot.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Makeblock</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Resta sul tema</h3><p>Tutorial di robotica educativa, Python e domotica su Robot Éducatif.</p></aside>

<p><strong>Consiglio pratico:</strong> Un progetto finito in 30 minuti conta più di un tutorial infinito: esportate o condividete il link quando funziona.</p>

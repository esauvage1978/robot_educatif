---
layout: ../../layouts/ItPost.astro
title: "Forza Quattro in Python: sei capitoli nel terminale"
description: "Forza Quattro nel terminale: griglia 6×7, gravità, turni, quattro in fila, pareggio, poi una partita contro un avversario casuale."
updated: "19 dicembre 2026"
heroImage: "/images/lot10/puissance4-ch6-terminal-session.webp"
faqSchema:
  - question: "Serve Pygame per questa serie Forza Quattro?"
    answer: "No. Tutto gira nel terminale con liste, cicli e if — solo Python 3."
  - question: "In che lingua sono i messaggi negli script?"
    answer: "Francese (Grille, Colonne) — il codice Python è neutro; le pagine IT spiegano i passi in italiano."
  - question: "Quanto dura l'intera serie?"
    answer: "Contate 20–40 minuti per capitolo, sei capitoli in totale."
---

Il file da scaricare è lo stesso della pagina francese, quindi i messaggi restano in francese.

Due giocatori fanno cadere le pedine nelle colonne. Il primo che ne allinea quattro vince. Il gioco si scrive in Python 3, nel terminale, senza Pygame e senza librerie aggiuntive.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>Sei capitoli</strong> costruiscono Forza Quattro nel terminale: griglia 6×7, visualizzazione, turni, vittoria, pareggio, poi menu con <strong>IA casuale</strong> — uno script eseguibile per passo.</p>
</div><div class="ans-i"><img src="/images/lot10/puissance4-ch6-terminal-session.webp" alt="Serie Forza Quattro Python" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

Servono le liste, i cicli `for` e `while`, e `if`. La serie ha sei capitoli. Ognuno finisce con uno script eseguibile e il capitolo successivo riparte da lì.

I messaggi dei file sono in francese (`Grille`, `Colonne`, `Ton choix`). Il Python è lo stesso in ogni lingua. Le immagini dei capitoli 1 e 6 mostrano proprio quell’output francese.

Conta da 20 a 40 minuti per capitolo. Alla fine del capitolo 6 si gioca in due, oppure un umano contro un avversario che sceglie a caso una colonna ancora libera. Quell’avversario non prevede le mosse.

## I sei capitoli

1. [La griglia 6×7](/it/forza-quattro-python-1-griglia/): caselle vuote, giocatori 1 e 2, e perché la riga 0 è in alto.
2. [Visualizzazione e gravità](/it/forza-quattro-python-2-visualizzazione/): stampare il tavoliere e far cadere la pedina nella casella libera più bassa.
3. [Turni](/it/forza-quattro-python-3-turni/): leggere una colonna e cambiare giocatore solo dopo una mossa valida.
4. [Quattro in fila](/it/forza-quattro-python-4-quattro-in-fila/): contare in quattro direzioni dall’ultima pedina.
5. [Pareggio](/it/forza-quattro-python-5-pareggio/): tavoliere pieno, e perché la vittoria si controlla prima.
6. [La partita completa](/it/forza-quattro-python-6-partita-completa/): menu, uscita con `q` e avversario casuale.

## Controllo

`python puissance4_chapitre_01.py` deve segnalare una griglia 6×7, l’ultima riga `[0, 0, 0, 1, 0, 0, 0]` e `False` per la griglia piena. Una riga diversa significa che la pedina di prova non è nella colonna di indice 3.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Serve Pygame?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — solo terminale e Python 3.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Lingua dell'output?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Francese nei file; spiegazione qui in italiano.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Durata?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Circa 20–40 minuti per capitolo.</p></div></details></div></section>

<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>

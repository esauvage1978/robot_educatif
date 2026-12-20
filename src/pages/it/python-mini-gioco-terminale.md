---
layout: ../../layouts/ItPost.astro
title: "Gioco Python al terminale: indovina il numero (mini-progetto)"
description: "Creare un gioco Python « indovina il numero » nel terminale: random, while, input, try/except. Codice completo, test e varianti."
updated: "19 dicembre 2026"
faqSchema:
  - question: "Come creare un gioco Python semplice?"
    answer: "Indovina il numero: random, input, while, try/except nel terminale."
  - question: "Serve un robot?"
    answer: "No — solo Python 3 sul PC."
  - question: "Quale lezione?"
    answer: "Lezione 10 della serie Python."
heroImage: "/images/lot2/python-plus-ou-moins-terminal.webp"
---

Alcuni link sono di affiliazione. Possiamo ricevere una commissione senza costi extra per te. Verificate prezzo e contenuto della scheda il giorno dell'ordine.

Vuoi un <strong>gioco in Python</strong> semplice, giocabile subito nel <strong>terminale</strong> (la finestra di testo dove lanci `python`)? Questo mini-progetto « indovina il numero » riprende <strong>`input`</strong>, <strong>`int`</strong>, <strong>`while`</strong>, <strong>`if` / `elif` / `else`</strong>, <strong>`random`</strong> e <strong>`try` / `except`</strong> ([gestione degli errori con try/except](/python-erreurs-debogage/)).

Salva lo script come `indovina_numero.py`, poi esegui:

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>Indovina il numero</strong> (1–100) con <code>random</code>, <code>while</code> e <code>try/except</code> — salva <code>indovina.py</code> e lancia <code>python indovina.py</code>.</p>
</div><div class="ans-i"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Mini-gioco Python terminale" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Da verificare</h2>
<ul>
<li>ValueError con abc</li>
<li>Contatore tentativi</li>
<li>File .py salvato</li>
</ul>
</section>


```bash
python indovina_numero.py
```


<strong>Percorso.</strong> È la <strong>lezione 10</strong> della serie Python. Se serve, rivedi [tipi e input](/it/python-tipi-e-input/) o [pathlib](/it/python-pathlib/). Panoramica completa: [corso Python](/programmation/python/).


## 1. Regole del gioco

- Il computer sceglie un <strong>numero segreto</strong> tra <strong>1</strong> e <strong>100</strong> (inclusi).
- Proponi <strong>interi</strong>; dopo ogni tentativo il programma risponde <strong>troppo piccolo</strong>, <strong>troppo grande</strong> o conferma la vittoria.
- Alla fine mostra <strong>quanti tentativi</strong> sono serviti.

## 2. Passi di progettazione (prima di scrivere tutto d’un fiato)

1. Estrarre il segreto con <strong>`random.randint(1, 100)`</strong>.
2. Inizializzare <strong>`tentativi = 0`</strong>.
3. Ciclo: leggere una proposta, <strong>incrementare</strong>, confrontare, <strong>`break`</strong> quando si vince.
4. Se l’input non è un intero, <strong>non crashare</strong>: `except ValueError`, messaggio chiaro, `continue`.

## 3. Soluzione di riferimento

```python
import random

segreto = random.randint(1, 100)
tentativi = 0

while True:
    try:
        proposta = int(input("Il tuo numero (1-100)? "))
    except ValueError:
        print("Inserisci un intero.")
        continue

    tentativi += 1
    if proposta < segreto:
        print("Troppo piccolo.")
    elif proposta > segreto:
        print("Troppo grande.")
    else:
        print(f"Vinto in {tentativi} colpo/i!")
        break
```

### Esempio di sessione

```text
Il tuo numero (1-100)? 50
Troppo piccolo.
Il tuo numero (1-100)? 75
Troppo grande.
Il tuo numero (1-100)? abc
Inserisci un intero.
Il tuo numero (1-100)? 62
Vinto in 3 colpo/i!
```

## 4. Test rapidi a mano

- Vincere in <strong>un</strong> colpo: il contatore mostra <strong>1</strong>.
- Digitare <strong>`abc`</strong>: messaggio, ciclo <strong>senza</strong> crash.
- Concatenare <strong>troppo piccolo</strong> poi <strong>troppo grande</strong>: continuare a guidare.

## Esercizi per andare oltre

1. <strong>Limite di tentativi</strong> (es. <strong>7</strong>): a esaurimento, mostra il <strong>segreto</strong> e « perso ».
2. <strong>Due livelli</strong>: intervallo <strong>1–50</strong> o <strong>1–200</strong>.
3. Salvare il <strong>miglior punteggio</strong> in <strong>`record.txt`</strong> — vedi [leggere e scrivere file di testo](/python-fichiers-texte/).
4. Mostrare un <strong>indizio</strong> ogni 5 tentativi.
5. <strong>Rigiocare</strong> con domanda sì/no alla fine.

## Dopo questo percorso

Altri giochi testuali: [impiccato](/programmation/pendu/), [battaglia navale](/programmation/bataille-navale/), [forza 4](/programmation/puissance-4/). Torna al [corso Python](/programmation/python/).

Libri di esercizi (link partner — Amazon.it):

- Progetti Python giochi
- Imparare Python 3 con esercizi

*Autore: Emmanuel Sauvage · aggiornato il 31 ottobre 2026.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Come creare un gioco Python semplice?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Indovina il numero: random, input, while, try/except nel terminale.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Serve un robot?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — solo Python 3 sul PC.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quale lezione?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Lezione 10 della serie Python.</p></div></details></div></section>

<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>

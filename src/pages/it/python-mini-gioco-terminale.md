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

Vuoi un **gioco in Python** semplice, giocabile subito nel **terminale** (la finestra di testo dove lanci `python`)? Questo mini-progetto « indovina il numero » riprende **`input`**, **`int`**, **`while`**, **`if` / `elif` / `else`**, **`random`** e **`try` / `except`** ([gestione degli errori con try/except](/python-erreurs-debogage/)).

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


**Percorso.** È la **lezione 10** della serie Python. Se serve, rivedi [tipi e input](/it/python-tipi-e-input/) o [pathlib](/it/python-pathlib/). Panoramica completa: [corso Python](/programmation/python/).


## 1. Regole del gioco

- Il computer sceglie un **numero segreto** tra **1** e **100** (inclusi).
- Proponi **interi**; dopo ogni tentativo il programma risponde **troppo piccolo**, **troppo grande** o conferma la vittoria.
- Alla fine mostra **quanti tentativi** sono serviti.

## 2. Passi di progettazione (prima di scrivere tutto d’un fiato)

1. Estrarre il segreto con **`random.randint(1, 100)`**.
2. Inizializzare **`tentativi = 0`**.
3. Ciclo: leggere una proposta, **incrementare**, confrontare, **`break`** quando si vince.
4. Se l’input non è un intero, **non crashare**: `except ValueError`, messaggio chiaro, `continue`.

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

- Vincere in **un** colpo: il contatore mostra **1**.
- Digitare **`abc`**: messaggio, ciclo **senza** crash.
- Concatenare **troppo piccolo** poi **troppo grande**: continuare a guidare.

## Esercizi per andare oltre

1. **Limite di tentativi** (es. **7**): a esaurimento, mostra il **segreto** e « perso ».
2. **Due livelli**: intervallo **1–50** o **1–200**.
3. Salvare il **miglior punteggio** in **`record.txt`** — vedi [leggere e scrivere file di testo](/python-fichiers-texte/).
4. Mostrare un **indizio** ogni 5 tentativi.
5. **Rigiocare** con domanda sì/no alla fine.

## Dopo questo percorso

Altri giochi testuali: [impiccato](/programmation/pendu/), [battaglia navale](/programmation/bataille-navale/), [forza 4](/programmation/puissance-4/). Torna al [corso Python](/programmation/python/).

Libri di esercizi (link partner — Amazon.it):

- Progetti Python giochi
- Imparare Python 3 con esercizi

*Autore: Emmanuel Sauvage · aggiornato il 31 ottobre 2026.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Ripassa input, cicli e gestione errori prima di giochi testuali più lunghi.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Come creare un gioco Python semplice?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Indovina il numero: random, input, while, try/except nel terminale.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Serve un robot?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — solo Python 3 sul PC.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quale lezione?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Lezione 10 della serie Python.</p></div></details></div></section>

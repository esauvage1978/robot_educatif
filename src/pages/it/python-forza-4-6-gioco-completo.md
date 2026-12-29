---
layout: ../../layouts/ItPost.astro
title: "Forza 4 in Python (6/6) — gioco completo e IA casuale"
description: "Menu due giocatori o umano vs IA casuale, download puissance4_chapitre_06.py, test da terminale e risoluzione problemi — serie Forza 4, ottobre 2026."
updated: "31 ottobre 2026"
schemaUpdated: "2026-10-31"
faqSchema:
  - question: "Come avvio il Forza 4 completo?"
    answer: "Scarica puissance4_chapitre_06.py, apri un terminale nella cartella, esegui python puissance4_chapitre_06.py e scegli 1 (due umani) o 2 (tu X vs IA O)."
  - question: "L’IA è forte?"
    answer: "No: sceglie una colonna legale a caso con random.choice. Base didattica; poi potrai bloccare allineamenti avversari."
  - question: "Servono i capitoli 1–5?"
    answer: "Sì per capire il codice. Il capitolo 6 riunisce tutte le funzioni; i capitoli 1–5 costruiscono griglia, gravità, vittoria e pareggio."
---

<section class="gt-answer"><div class="gt-answer__body"><h2 id="risposta-in-30-secondi">La risposta in 30 secondi</h2><p><strong>Capitolo 6/6</strong>: Forza 4 completo in terminale, menu due umani o vs <strong>IA</strong> (colonna casuale legale) — <code>puissance4_chapitre_06.py</code> dopo i capitoli 1–5.</p></div><figure class="gt-answer__media"><img src="/images/lot10/puissance4-ch6-terminal-session.webp" alt="Sessione completa" width="920" height="696" loading="eager" decoding="async" /></figure></section>

Alcuni link sono affiliati (<strong>Amazon.it</strong>). Verifica prezzo e disponibilità il giorno dell’acquisto.

<strong>In sintesi (ottobre 2026)</strong> — Ottieni <strong>Forza 4</strong> (quattro in fila su griglia <strong>6×7</strong>) nel <strong>terminale</strong> (finestra testo per `python …`): un <strong>menu</strong> propone <strong>due umani</strong> o <strong>tu (X) vs IA (O)</strong> con colonna <strong>casuale ma legale</strong>. Scarica <strong>`puissance4_chapitre_06.py`</strong>. Parti dal [capitolo 1 — griglia](/python-puissance-4-1-cahier-grille/). <strong>Prerequisito:</strong> [capitolo 5 — pareggio](/python-puissance-4-5-match-nul/).

<strong>Serie Forza 4 (6 parti)</strong> — [Hub](/programmation/puissance-4/) · [1](/python-puissance-4-1-cahier-grille/) · [2](/python-puissance-4-2-affichage-gravite/) · [3](/python-puissance-4-3-coup-alternance/) · [4](/python-puissance-4-4-quatre-alignes/) · [5](/python-puissance-4-5-match-nul/) · <strong>6 (questa pagina)</strong>

| Criterio | Dettaglio |
| --- | --- |
| <strong>Obiettivo</strong> | Menu, solo vs IA, uscita con `q` |
| <strong>Livello</strong> | Principiante (dopo parti 1–5) |
| <strong>Tempo</strong> | 30–60 min copiando; ~5 min solo download |
| <strong>Materiale</strong> | PC con <strong>Python 3</strong> |
| <strong>Risultato</strong> | Griglia, vittoria/pareggio, IA annuncia la colonna |

<figure class="article-figure">
  <img src="/images/lot10/puissance4-ch6-terminal-session.webp" alt="Terminale: menu, griglia ASCII X e O, mossa IA." width="920" height="696" loading="eager" decoding="async" />
  <figcaption>Sessione esempio dal script capitolo 6. Credit: Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

<strong>IA</strong> (*intelligenza artificiale* qui: il computer gioca da solo) usa il modulo <strong>`random`</strong> di Python.

## 1. Loop a due giocatori

Vedi [capitolo 5](/python-puissance-4-5-match-nul/) e [puissance4_chapitre_05.py](/downloads/puissance4/puissance4_chapitre_05.py). Passi precedenti: [visualizzazione](/python-puissance-4-2-affichage-gravite/), [alternanza](/python-puissance-4-3-coup-alternance/), [quattro allineati](/python-puissance-4-4-quatre-alignes/).

## 2. IA casuale

```python
import random

def choix_ia(grille):
    jouables = [c for c in range(COLONNES) if colonne_jouable(grille, c)]
    return random.choice(jouables)
```

Tu <strong>J1</strong> (`X`), IA <strong>J2</strong> (`O`). Dopo ogni mossa IA viene stampata la colonna.

## 3. Avvio e verifica

```bash
python puissance4_chapitre_06.py
```

Prova modi <strong>1</strong> e <strong>2</strong>, <strong>`q`</strong> per uscire. Basi: [liste](/python-listes-et-chaines/), [cicli](/python-boucles-for-while/), [if/else](/python-conditions-if-else/). Altri giochi testo: [impiccato](/programmation/pendu/), [battaglia navale](/programmation/bataille-navale/), [corso Python](/programmation/python/).

## 4. Download

<strong>[puissance4_chapitre_06.py](/downloads/puissance4/puissance4_chapitre_06.py)</strong> — capitoli [1](/downloads/puissance4/puissance4_chapitre_01.py)–[5](/downloads/puissance4/puissance4_chapitre_05.py). Messaggi utente in francese nello script originale.

## 5. Risoluzione problemi

| Sintomo | Causa | Azione |
| --- | --- | --- |
| `python` non trovato | Fuori <strong>PATH</strong> | Reinstalla Python 3 con PATH o `py` su Windows |
| Colonna rifiutata | Colonna piena | Messaggio atteso |
| IA ferma | Modo 1 | Riavvia con `2` |
| `empty sequence` | Nessuna colonna libera | Controlla pareggio |
| Caratteri strani | Codifica | Riga UTF-8 nel file |

## 6. Estensioni

- Bloccare <strong>tris</strong> avversario.
- <strong>Annulla</strong> con pila.
- [Serie Todo](/programmation/carnet-todo/).

[Hub serie](/programmation/puissance-4/) · [mini-gioco terminale](/it/python-mini-gioco-terminale/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><p>Giocate una partita intera, poi migliorate l’IA o collegate le funzioni ad altri progetti Python.</p>
<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq"><h2 id="gt-faq-title">FAQ</h2><details class="gt-fold gt-fold--faq"><summary>Avvio?</summary><p><code>python puissance4_chapitre_06.py</code></p></details><details class="gt-fold gt-fold--faq"><summary>IA forte?</summary><p>No, colonna legale casuale.</p></details><details class="gt-fold gt-fold--faq"><summary>Capitoli 1–5?</summary><p>Consigliati per capire il codice.</p></details></section>
<section class="gt-readalso rx rx-ra3" aria-labelledby="gt-readalso-title" data-pagefind-ignore="all"><h2 class="st" id="gt-readalso-title"><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-ti-robot" /></svg></span><span class="st-band">Da leggere anche</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks" /></svg></h2><div class="ac-grid"><a class="ac" href="/it/python-forza-4-1-griglia/"><div class="ac-cover"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Cap. 1" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Cap. 1</h3></div></a><a class="ac" href="/programmation/puissance-4/"><div class="ac-cover"><img src="/images/lot10/puissance4-ch6-terminal-session.webp" alt="Hub" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Hub</h3></div></a><a class="ac" href="/it/python-mini-gioco-terminale/"><div class="ac-cover"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Mini-gioco" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Mini-gioco</h3></div></a></div></section>

## Amazon (partner)

- <a href="/go/az-it-544bd1b424" rel="sponsored nofollow noopener" class="affiliate-link">Libri progetti e giochi Python su Amazon.it</a>

*Emmanuel Sauvage — 31 ottobre 2026.*

---
layout: ../../layouts/ItPost.astro
title: "Condizioni Python: if, elif, else — lezione 4 (20 esercizi)"
description: "Imparare if, elif, else in Python 3: confronti, and/or/not, menu e voti. 20 esercizi corretti, risoluzione problemi e prossimi passi del percorso terminale."
updated: "19 dicembre 2026"
faqSchema:
  - question: "A cosa serve if in Python?"
    answer: "if esegue un blocco solo se la condizione testata è vera. elif concatena altri test; else copre il caso restante. L'indentazione (4 spazi) delimita il blocco."
  - question: "Qual è la differenza tra if e elif?"
    answer: "Con if / elif / else viene scelto un solo blocco. Più if separati possono eseguirsi tutti se le rispettive condizioni sono vere."
  - question: "Perché il mio if non fa nulla dopo input()?"
    answer: "input() restituisce testo (str). Per confrontare numeri, converti con int() o float() come nella lezione 3; altrimenti 10 < \"2\" può sorprendere."
---

<section class="gt-answer"><div class="gt-answer__body"><h2 id="risposta-in-30-secondi">La risposta in 30 secondi</h2><p>In <strong>Python 3</strong>, <code>if</code>/<code>elif</code>/<code>else</code> scelgono il codice da eseguire; usate <strong>and</strong>/<strong>or</strong>/<strong>not</strong> e 4 spazi di indentazione; <code>int(input())</code> per i numeri.</p></div><figure class="gt-answer__media"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Terminale Python" width="920" height="520" loading="eager" decoding="async" /></figure></section>

<strong>Lezione 4</strong> del [corso Python](/programmation/python/). Si parte da [lezione 3 — tipi e input](/it/python-tipi-e-input/) (`int(input(...))`, ecc.). Poi: [lezione 5 — cicli](/python-boucles-for-while/) e il [mini-gioco « più o meno »](/it/python-mini-gioco-terminale/) che unisce condizioni e cicli.

| Informazione | Dettaglio |
| --- | --- |
| <strong>Obiettivo</strong> | Scrivere `if` / `elif` / `else` chiari e testare input da tastiera |
| <strong>Livello</strong> | Principiante (dopo variabili e `input`) |
| <strong>Durata</strong> | 45–90 min (lezione + 5–10 esercizi) |
| <strong>Materiale</strong> | PC con <strong>Python 3</strong> (interprete gratuito) |
| <strong>Prerequisiti</strong> | [Lezione 2 — variabili](/python-variables-affichage/), [lezione 3 — input](/it/python-tipi-e-input/) |
| <strong>Risultato atteso</strong> | Script pari/dispari, validazione voto, reazione a un menu |

![Terminale: troppo basso / troppo alto / vinto al gioco del numero](/images/lot2/python-plus-ou-moins-terminal.webp)

*Sessione ricostruita: lo stesso principio di confronto alimenta « più o meno » (esercizio 4) e il [mini-progetto terminale](/it/python-mini-gioco-terminale/). Credit: Emmanuel Sauvage, Robot Éducatif — ottobre 2026.*

Le <strong>condizioni</strong> decidono quale parte del programma gira. In Python un blocco legato a un `if` si riconosce dall’<strong>indentazione</strong> (di solito <strong>4 spazi</strong>): niente parentesi graffe `{}` come in <strong>C</strong> o <strong>Java</strong>.

## 1. Confronti e operatori logici

<strong>Confronti</strong>: `==` (uguale), `!=` (diverso), `<`, `>`, `<=`, `>=`.

<strong>Combinare</strong> test:

- <strong>`and`</strong>: entrambi devono essere veri.
- <strong>`or`</strong>: almeno uno vero.
- <strong>`not`</strong>: inverte il risultato.

```python
age = 14
if 10 <= age <= 18:   # forma pratica « tra » in Python
    print("Collège / lycée")
```

## 2. `if` / `else`

```python
note = int(input("Note sur 20 ? "))
if note >= 10:
    print("Validé")
else:
    print("À retravailler")
```

I <strong>`:`</strong> dopo la condizione sono obbligatori. La riga successiva <strong>deve</strong> essere indentata.

## 3. Concatenare con `elif`

Python prova le condizioni <strong>in ordine</strong> ed esegue il <strong>primo</strong> blocco la cui condizione è vera. Copri il caso « resto » con un <strong>`else`</strong> finale se serve.

```python
note = int(input("Note /20 ? "))
if note >= 16:
    mention = "Très bien"
elif note >= 14:
    mention = "Bien"
elif note >= 12:
    mention = "Assez bien"
elif note >= 10:
    mention = "Passable"
else:
    mention = "Insuffisant"
print(f"Mention : {mention}")
```

Se più `if` si susseguono <strong>senza</strong> `elif`, <strong>più</strong> blocchi potrebbero eseguirsi; con `elif` ne vince uno solo.

## 4. « Vero » o « falso » impliciti

Un valore « vuoto » può fungere da condizione:

```python
texte = input("Pseudo (Entrée = anonyme) ? ").strip()
if not texte:
    texte = "Invité"
print(f"Bonjour {texte}")
```

(`not texte` è vero per `""`, ma attenzione: `not "0"` è falso perché la stringa non è vuota.)

## 5. Annidamento (cenni)

Puoi mettere un `if` <strong>dentro</strong> un altro: mantieni l’indentazione coerente. Per casi complessi, le [funzioni](/python-fonctions/) (lezione 6) aiutano a spezzare il codice.

## 6. Verificare lo script

1. Salva `test_conditions.py` con uno degli esempi sopra.
2. Apri un terminale nella cartella (PowerShell, Prompt dei comandi o terminale integrato <strong>Thonny</strong> / <strong>VS Code</strong>).
3. Esegui `python test_conditions.py` e prova <strong>almeno</strong> un valore « vero » e uno « falso » per ogni ramo.
4. Se non compare nulla, controlla <strong>`:`</strong> dopo `if` / `elif` / `else` e l’<strong>indentazione</strong> della riga seguente.

## 7. Errori frequenti (risoluzione)

| Sintomo | Causa probabile | Correzione |
| --- | --- | --- |
| `IndentationError` | Nessuno spazio dopo `if:` | Indenta il blocco con 4 spazi (o tab coerente) |
| Confronto strano (`10 < "2"`) | `input()` senza `int()` | Converti: `n = int(input(...))` ([lezione 3](/it/python-tipi-e-input/)) |
| Più messaggi stampati | Più `if` invece di `elif` | Concatena con `elif` per una sola scelta |
| `SyntaxError` su `else` | `else` mal posizionato | `else` segue `if` / catena `elif`, stesso livello |
| `ValueError` su `int(input())` | Testo non numerico | Messaggio chiaro; più avanti [try / except](/python-erreurs-debogage/) |

## Esercizi (20)

Ogni esercizio riusa le <strong>condizioni</strong> della lezione (`if`, `elif`, `else`, `and`, `or`, `not`, confronti). Le <strong>soluzioni</strong> sono nascoste: clic su <strong>Mostra la soluzione</strong> per confrontare.

### Livello facile

<strong>Esercizio 1</strong> — Con `n = 8`, stampa `pair` o `impair` a seconda che `n % 2` valga `0` o meno. <span class="exo-badge exo-badge--simple">Facile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = 8
if n % 2 == 0:
    print("pair")
else:
    print("impair")</code></pre>
</div>
</details>

<strong>Esercizio 2</strong> — Chiedi un intero con `int(input(...))` e stampa se è <strong>strettamente positivo</strong>, <strong>strettamente negativo</strong> o <strong>zero</strong>. <span class="exo-badge exo-badge--simple">Facile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = int(input("Un entier ? "))
if n > 0:
    print("positif")
elif n < 0:
    print("négatif")
else:
    print("nul")</code></pre>
</div>
</details>

<strong>Esercizio 3</strong> — Due variabili `a = 3` e `b = 9`: stampa il <strong>maggiore</strong> usando solo `if` / `else` (senza `max`). <span class="exo-badge exo-badge--simple">Facile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">a = 3
b = 9
if a >= b:
    print(a)
else:
    print(b)</code></pre>
</div>
</details>

<strong>Esercizio 4</strong> — <strong>Più o meno (un tentativo)</strong>: `secret = 42`. Chiedi un intero; stampa `trop petit`, `trop grand` o `gagné`. <span class="exo-badge exo-badge--simple">Facile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">secret = 42
n = int(input("Nombre entre 1 et 100 ? "))
if n < secret:
    print("trop petit")
elif n > secret:
    print("trop grand")
else:
    print("gagné")</code></pre>
</div>
</details>

<strong>Esercizio 5</strong> — Chiedi una stringa; se dopo `strip()` è <strong>vuota</strong>, stampa `Erreur : pseudo vide`; altrimenti `Bienvenue,` e la stringa. <span class="exo-badge exo-badge--simple">Facile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = input("Pseudo ? ").strip()
if not s:
    print("Erreur : pseudo vide")
else:
    print("Bienvenue,", s)</code></pre>
</div>
</details>

<strong>Esercizio 6</strong> — `x = int(input(...))`: stampa `dans [0, 10]` se `0 <= x <= 10`, altrimenti `hors plage`. <span class="exo-badge exo-badge--simple">Facile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">x = int(input("Un nombre ? "))
if 0 <= x <= 10:
    print("dans [0, 10]")
else:
    print("hors plage")</code></pre>
</div>
</details>

<strong>Esercizio 7</strong> — `ok = True`: se `ok` è vero, stampa `OK`; altrimenti `KO` (`if ok:` senza `== True`). <span class="exo-badge exo-badge--simple">Facile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">ok = True
if ok:
    print("OK")
else:
    print("KO")</code></pre>
</div>
</details>

### Livello intermedio

<strong>Esercizio 8</strong> — Chiedi un <strong>età</strong> (`int`). Se `< 0` o `> 120`, stampa `âge improbable`; altrimenti se `age < 18` → `mineur`, else `majeur`. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">age = int(input("Âge ? "))
if age < 0 or age > 120:
    print("âge improbable")
elif age < 18:
    print("mineur")
else:
    print("majeur")</code></pre>
</div>
</details>

<strong>Esercizio 9</strong> — Chiedi un <strong>voto</strong> su 20 (`int`). `recalé` se `< 10`, `passable` se `< 12`, `bien` se `< 16`, else `très bien` (catena `elif`). <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">note = int(input("Note /20 ? "))
if note < 10:
    print("recalé")
elif note < 12:
    print("passable")
elif note < 16:
    print("bien")
else:
    print("très bien")</code></pre>
</div>
</details>

<strong>Esercizio 10</strong> — <strong>Menu</strong>: stampa `1 = Salut` e `2 = Au revoir`, chiedi scelta (`input`), stampa il messaggio; se non è `1` né `2` → `option inconnue`. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">print("1 = Salut")
print("2 = Au revoir")
c = input("Choix ? ")
if c == "1":
    print("Salut")
elif c == "2":
    print("Au revoir")
else:
    print("option inconnue")</code></pre>
</div>
</details>

<strong>Esercizio 11</strong> — Chiedi `a` e `b` (interi). Se `a == b` stampa `égaux`; altrimenti quale è maggiore. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">a = int(input("a ? "))
b = int(input("b ? "))
if a == b:
    print("égaux")
elif a > b:
    print("a est plus grand")
else:
    print("b est plus grand")</code></pre>
</div>
</details>

<strong>Esercizio 12</strong> — `n = int(input(...))`: con `and`, stampa `dans la plage` solo se `n` è <strong>≥ 10 e ≤ 20</strong>, altrimenti `dehors`. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = int(input("n ? "))
if n >= 10 and n <= 20:
    print("dans la plage")
else:
    print("dehors")</code></pre>
</div>
</details>

<strong>Esercizio 13</strong> — Chiedi `rep` (carattere o breve stringa). `oui` se `o`/`O` (dopo `strip()`), `non` se `n`/`N`, else `réponse inattendue`. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">rep = input("o/n ? ").strip()
if rep == "o" or rep == "O":
    print("oui")
elif rep == "n" or rep == "N":
    print("non")
else:
    print("réponse inattendue")</code></pre>
</div>
</details>

<strong>Esercizio 14</strong> — `x = int(input(...))`: `positif ou nul` se `x >= 0`; altrimenti <strong>`if` annidato</strong> per `négatif pair` o `négatif impair`. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">x = int(input("x ? "))
if x >= 0:
    print("positif ou nul")
else:
    if x % 2 == 0:
        print("négatif pair")
    else:
        print("négatif impair")</code></pre>
</div>
</details>

### Livello difficile

<strong>Esercizio 15</strong> — Chiedi una <strong>password</strong> (stringa). Lunghezza <strong>minore di 6</strong> → `trop court`; <strong>maggiore di 24</strong> → `trop long`; altrimenti `OK`. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">mdp = input("Mot de passe ? ")
if len(mdp) < 6:
    print("trop court")
elif len(mdp) > 24:
    print("trop long")
else:
    print("OK")</code></pre>
</div>
</details>

<strong>Esercizio 16</strong> — <strong>Voto</strong> su 20. Fuori da 0–20 → `note invalide`; altrimenti catena `elif` come in lezione (16+ → Très bien, …). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">note = int(input("Note /20 ? "))
if note < 0 or note > 20:
    print("note invalide")
elif note >= 16:
    print("Très bien")
elif note >= 14:
    print("Bien")
elif note >= 12:
    print("Assez bien")
elif note >= 10:
    print("Passable")
else:
    print("Insuffisant")</code></pre>
</div>
</details>

<strong>Esercizio 17</strong> — Tre interi `a`, `b`, `c`: stampa `tous égaux`, `deux égaux` o `tous différents`. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">a = int(input("a ? "))
b = int(input("b ? "))
c = int(input("c ? "))
if a == b == c:
    print("tous égaux")
elif a == b or a == c or b == c:
    print("deux égaux")
else:
    print("tous différents")</code></pre>
</div>
</details>

<strong>Esercizio 18</strong> — <strong>Età</strong> per tariffa ridotta: sotto 12 → `enfant`, 12–17 → `ado`, 18–64 → `adulte`, 65+ → `senior`; negativa o oltre 120 → `âge invalide`. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">age = int(input("Âge ? "))
if age < 0 or age > 120:
    print("âge invalide")
elif age < 12:
    print("enfant")
elif age <= 17:
    print("ado")
elif age <= 64:
    print("adulte")
else:
    print("senior")</code></pre>
</div>
</details>

<strong>Esercizio 19</strong> — Due risposte sì/no; `oui` (maiuscole/minuscole, dopo `strip()`) vale vero. `les deux` / `au moins un` / `aucun`. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">u = input("Premier oui/non ? ").strip().lower() == "oui"
v = input("Deuxième oui/non ? ").strip().lower() == "oui"
if u and v:
    print("les deux")
elif u or v:
    print("au moins un")
else:
    print("aucun")</code></pre>
</div>
</details>

<strong>Esercizio 20</strong> — Chiedi un <strong>intero</strong> `n`. `Fizz` se multiplo di 3, `Buzz` se di 5, `FizzBuzz` se entrambi, altrimenti `n` (`elif`, un solo messaggio). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = int(input("n ? "))
if n % 15 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    print("Fizz")
elif n % 5 == 0:
    print("Buzz")
else:
    print(n)</code></pre>
</div>
</details>

## Prossimi passi — lezione 5 e mini-progetto

Padroneggi i <strong>rami</strong>; la [lezione 5 — cicli for e while](/python-boucles-for-while/) <strong>ripete</strong> il codice (più tentativi al « più o meno », scorrere una lista). Prosegui con il [mini-gioco terminale](/it/python-mini-gioco-terminale/) che unisce `if`, `while` e `random`. Per la serie: [hub Python](/programmation/python/), [liste e stringhe](/python-listes-et-chaines/) (lezione 7), [impiccato](/programmation/pendu/) e [battaglia navale](/programmation/bataille-navale/). Ripassa l’input: [lezione 3](/it/python-tipi-e-input/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><p>Fate almeno cinque esercizi facili in terminale prima di aggiungere <code>while</code> nel mini-gioco.</p>
<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq"><h2 id="gt-faq-title">FAQ</h2><details class="gt-fold gt-fold--faq"><summary>A cosa serve if?</summary><p>Esegue un blocco se la condizione è vera.</p></details><details class="gt-fold gt-fold--faq"><summary>if vs elif</summary><p>Una catena elif sceglie un solo ramo.</p></details><details class="gt-fold gt-fold--faq"><summary>input() testuale</summary><p>Convertite con <code>int()</code> — lezione 3.</p></details></section>
<section class="gt-readalso rx rx-ra3" aria-labelledby="gt-readalso-title" data-pagefind-ignore="all"><h2 class="st" id="gt-readalso-title"><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-ti-robot" /></svg></span><span class="st-band">Da leggere anche</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks" /></svg></h2><div class="ac-grid"><a class="ac" href="/it/python-tipi-e-input/"><div class="ac-cover"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Tipi e input" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Tipi e input</h3></div></a><a class="ac" href="/it/python-mini-gioco-terminale/"><div class="ac-cover"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Mini-gioco" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Mini-gioco</h3></div></a><a class="ac" href="/python-boucles-for-while/"><div class="ac-cover"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Lezione 5" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Lezione 5</h3></div></a></div></section>

## Amazon (partner)

I prezzi su Amazon cambiano; controlla listino ed edizione prima dell’acquisto.

- <a href="/go/az-it-544bd1b424" rel="sponsored nofollow noopener" class="affiliate-link">Libri di progetti e giochi Python su Amazon.it</a>

*Emmanuel Sauvage — aggiornato il 31 ottobre 2026.*

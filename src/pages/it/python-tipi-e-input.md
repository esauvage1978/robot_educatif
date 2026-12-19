---
heroImage: "/images/illustrations/python-types-et-saisie.webp"
layout: ../../layouts/ItPost.astro
title: "Python 3 input: tipi e chiedere un valore (lezione 3)"
description: "Python input e tipi: int, float, str, bool, conversioni, strip(). 20 esercizi con soluzioni per chiedere un valore da tastiera."
updated: "19 dicembre 2026"
faqSchema:
  - question: "Come chiedere un valore in Python 3?"
    answer: "Usa input(\"messaggio\"). Restituisce sempre una stringa (str). Poi converti con int() o float() se devi calcolare."
  - question: "Perché input() restituisce testo e non un numero?"
    answer: "Perché la tastiera invia caratteri. \"12\" è testo; int(\"12\") dà il numero 12 per i calcoli."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><code>input()</code> restituisce sempre una <strong>str</strong>: usate <code>int()</code> o <code>float()</code> prima di calcolare.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-types-et-saisie.webp" alt="python-tipi-e-input.md" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Punti chiave</h2><ul><li><strong>int, float, str, bool</strong>.</li><li><strong>strip()</strong> sugli input.</li><li><strong>ValueError</strong> se la conversione fallisce.</li><li><strong>Esercizi</strong> con soluzioni.</li></ul></section>

Sai già usare variabili e stampa ([lezione 2 — variabili e stampa](/python-variables-affichage/)). Qui il programma <strong>reagisce</strong> alla tastiera. In <strong>Python 3</strong> tutto passa da <strong>`input()`</strong>: <strong>chiede un valore</strong>, attende Invio e restituisce <strong>sempre</strong> una stringa (`str`). Convertire bene in `int` o `float` è indispensabile prima delle [condizioni e if/else](/python-conditions-if-else/). Pratica: [mini-gioco al terminale](/it/python-mini-gioco-terminale/).

<strong>Lezione 3</strong> del percorso Python. Nessun robot necessario: basta il terminale o la console dell’editor.

![Console: input() restituisce str, poi int() per calcolare](/images/lot2/python-input-console.webp)

*Sessione in console: `input()` restituisce una stringa di testo, poi `int()` la converte in numero per calcolare.*

## 1. I tipi più utili all’inizio

Python manipola valori di <strong>tipi</strong> diversi. I primi quattro da padroneggiare:

| Tipo    | Ruolo breve             | Esempi          |
|---------|-------------------------|-----------------|
| `int`   | intero                  | `42`, `-3`, `0` |
| `float` | numero decimale         | `3.14`, `2.0`   |
| `str`   | testo                   | `"ciao"`, `'x'` |
| `bool`  | vero / falso            | `True`, `False` |

Per <strong>ispezionare</strong> il tipo durante l’apprendimento:

```python
x = 10
y = "10"
print(type(x), type(y))  # <class 'int'> <class 'str'>
```

## 2. Conversioni esplicite

- <strong>`int("42")`</strong> → `42`. Fallisce su `"3.5"` o `"dodici"` → <strong>`ValueError`</strong>.
- <strong>`float("3.5")`</strong> o <strong>`float("2")`</strong> → numero decimale.
- <strong>`str(2026)`</strong> → `"2026"` (per concatenare o costruire un messaggio).

Regola pratica: non appena vuoi <strong>calcolare</strong> a partire da un input, converti dopo `input()`.

## 3. `input()`: sempre testo

```python
risposta = input("Un intero? ")
n = int(risposta)
print(f"Il successivo è {n + 1}")
```

Gli spazi prima/dopo la digitazione sono spesso scomodi. Molti script iniziano con:

```python
testo = input("Città? ").strip()
```

`strip()` rimuove gli spazi (e i ritorni a capo invisibili) all’inizio e alla fine della stringa.

## 4. `bool` e confronti (anteprima)

I confronti (`==`, `<`, …) producono già un booleano. Puoi anche scrivere `bool(0)` → `False`, `bool(1)` → `True` (i dettagli arriveranno con la pratica degli `if`).

## 5. Trappola classica: mescolare testo e calcolo

`"3" + "5"` dà `"35"`. Per una somma:

```python
a = int(input("Primo numero? "))
b = int(input("Secondo numero? "))
print(a + b)
```

Se l’utente inserisce `3.5` mentre ti aspetti un `int`, <strong>`int()`</strong> solleva un errore. Puoi esercitarti con `try` / `except` nel [mini-gioco al terminale](/it/python-mini-gioco-terminale/); la lezione completa è [errori e debugging](/python-erreurs-debogage/).

## Esercizi (20)

Gli esercizi presuppongono che <strong>esegui lo script</strong> e digiti i valori richiesti nella console. Le <strong>soluzioni</strong> sono nascoste di default: apri <strong>Mostra la soluzione</strong> per confrontare.

### Livello semplice

<strong>Esercizio 1</strong> — Stampa con `print` i risultati di `type(7)` e `type("7")` (due valori su una riga o due `print`). <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">print(type(7), type("7"))</code></pre>
</div>
</details>

<strong>Esercizio 2</strong> — Chiedi un testo con `input("Il tuo nome? ")` (senza conversione), memorizza in `nome`, poi stampa `Ciao` seguito da virgola e `nome` con <strong>un solo</strong> `print` e virgole. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">nome = input("Il tuo nome? ")
print("Ciao,", nome)</code></pre>
</div>
</details>

<strong>Esercizio 3</strong> — Chiedi una frase con `input()`, concatena `.strip()` sulla stessa riga di `input`, stampa la stringa ripulita in un messaggio `Hai scritto: ...`. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">frase = input("Una frase: ").strip()
print(f"Hai scritto: {frase}")</code></pre>
</div>
</details>

<strong>Esercizio 4</strong> — Crea `s = "15"`, converti in intero con `int(s)`, stampa il risultato e il suo `type(...)`. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = "15"
n = int(s)
print(n, type(n))</code></pre>
</div>
</details>

<strong>Esercizio 5</strong> — Crea `t = "2.5"`, converti in `float`, stampa il valore moltiplicato per `2` (senza f-string: un solo `print` con virgola basta). <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">t = "2.5"
x = float(t)
print(x * 2)</code></pre>
</div>
</details>

<strong>Esercizio 6</strong> — Con `n = 2026`, stampa la stringa `"Anno: "` seguita da `str(n)` usando la <strong>concatenazione</strong> con `+`. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = 2026
print("Anno: " + str(n))</code></pre>
</div>
</details>

<strong>Esercizio 7</strong> — Chiedi <strong>due</strong> stringhe con due `input()` (`parola1`, `parola2`) e stampa la loro <strong>concatenazione diretta</strong> (senza spazio), per mostrare la trappola `"3"` + `"5"` → `"35"`. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">parola1 = input("Prima parola: ")
parola2 = input("Seconda parola: ")
print(parola1 + parola2)</code></pre>
</div>
</details>

### Livello intermedio

<strong>Esercizio 8</strong> — Chiedi un <strong>intero</strong> con `input`, converti con `int`, stampa `Il successivo è` seguito da `n + 1` (f-string). <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = int(input("Un intero? "))
print(f"Il successivo è {n + 1}")</code></pre>
</div>
</details>

<strong>Esercizio 9</strong> — Chiedi un numero <strong>decimale</strong> (`float`), stampa il suo <strong>doppio</strong> con una f-string. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">x = float(input("Un numero decimale? "))
print(f"Doppio: {x * 2}")</code></pre>
</div>
</details>

<strong>Esercizio 10</strong> — Chiedi <strong>due interi</strong>, stampa la <strong>somma</strong> e il <strong>prodotto</strong> su <strong>due righe</strong>. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">a = int(input("Primo intero? "))
b = int(input("Secondo intero? "))
print(f"Somma: {a + b}")
print(f"Prodotto: {a * b}")</code></pre>
</div>
</details>

<strong>Esercizio 11</strong> — Chiedi un <strong>nome</strong> (stringa) e un’<strong>età</strong> (`int`), poi stampa `… ha … anni` con una f-string. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">nome = input("Nome? ")
eta = int(input("Età? "))
print(f"{nome} ha {eta} anni")</code></pre>
</div>
</details>

<strong>Esercizio 12</strong> — Chiedi una temperatura in <strong>°C</strong> in `float`, calcola <strong>°F</strong> con `f = c * 9 / 5 + 32` e stampa arrotondato a <strong>1</strong> decimale con `round(f, 1)`. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">c = float(input("Temperatura °C? "))
f = c * 9 / 5 + 32
print(f"In °F: {round(f, 1)}")</code></pre>
</div>
</details>

<strong>Esercizio 13</strong> — Chiedi una stringa (senza convertirla in numero), stampa la sua <strong>lunghezza</strong> con `len(...)`. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">testo = input("Una parola o una frase: ")
print(len(testo))</code></pre>
</div>
</details>

<strong>Esercizio 14</strong> — Leggi nel codice una stringa che rappresenta un decimale (`s = "12.5"`), converti in `float`, stampa il <strong>triplo</strong>. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = "12.5"
x = float(s)
print(x * 3)</code></pre>
</div>
</details>

### Livello difficile

<strong>Esercizio 15</strong> — Chiedi <strong>tre interi</strong> in successione, calcola la <strong>somma</strong> e la <strong>media</strong> `(a+b+c)/3`, stampa entrambe con f-string. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">a = int(input("a? "))
b = int(input("b? "))
c = int(input("c? "))
somma = a + b + c
media = somma / 3
print(f"Somma: {somma}")
print(f"Media: {media}")</code></pre>
</div>
</details>

<strong>Esercizio 16</strong> — Chiedi un `float`, poi stampa il valore <strong>arrotondato a 2 decimali</strong> usando `round(x, 2)` <strong>dentro</strong> una f-string. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">x = float(input("Numero? "))
print(f"Valore arrotondato (2 dec.): {round(x, 2)}")</code></pre>
</div>
</details>

<strong>Esercizio 17</strong> — Chiedi una stringa, applica `.strip()`, converti in `int`, poi stampa il <strong>quadrato</strong> `n * n` con una f-string. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = int(input("Un intero (spazi ammessi): ").strip())
print(f"Quadrato: {n * n}")</code></pre>
</div>
</details>

<strong>Esercizio 18</strong> — Chiedi <strong>due</strong> numeri in `float`, calcola e stampa la <strong>media</strong> `(a+b)/2` con un messaggio chiaro. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">a = float(input("Primo numero? "))
b = float(input("Secondo numero? "))
m = (a + b) / 2
print(f"Media: {m}")</code></pre>
</div>
</details>

<strong>Esercizio 19</strong> — Chiedi un <strong>anno di nascita</strong> e l’<strong>anno corrente</strong> in interi (`int`), calcola un’<strong>età</strong> approssimativa `corrente - nascita` e stampala (senza gestire il giorno del calendario: semplificato di proposito). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">nascita = int(input("Anno di nascita? "))
corrente = int(input("Anno corrente? "))
eta = corrente - nascita
print(f"Età approssimativa: {eta} anni")</code></pre>
</div>
</details>

<strong>Esercizio 20</strong> — Concatena: `input` del <strong>nome</strong> con `.strip()`, `input` di un’<strong>altezza</strong> in metri in `float`, poi una <strong>f-string</strong> su <strong>una riga</strong> del tipo `Marco misura circa 1.72 m`. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">nome = input("Nome? ").strip()
altezza = float(input("Altezza in m? "))
print(f"{nome} misura circa {altezza} m")</code></pre>
</div>
</details>

## Continuazione del percorso

Il passo successivo è <strong>testare</strong> i valori convertiti (pari / dispari, menu, voti). Pratica: [mini-gioco con confronti](/it/python-mini-gioco-terminale/). Teoria: [condizioni e if/else](/python-conditions-if-else/). Per i file: [pathlib: percorsi e file](/it/python-pathlib/).

## Amazon (partner)

- Esercizi e problemi Python — verifica il prezzo attuale sulla scheda.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Come chiedere un valore in Python 3?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Usa input(\</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Perché input() restituisce testo e non un numero?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Perché la tastiera invia caratteri. \</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>

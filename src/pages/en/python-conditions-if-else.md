---
layout: ../../layouts/EnPost.astro
title: "Python conditions: if, elif, else — lesson 4 (20 exercises)"
description: "Learn if, elif and else in Python 3: comparisons, and, or, not, menus and grades. Twenty corrected exercises, plus the next steps in the terminal, for class."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/lot2/python-plus-ou-moins-terminal.webp"
faqSchema:
  - question: "What is if used for in Python?"
    answer: "if runs a block only when the tested condition is true. elif chains further tests; else covers the remaining case. Indentation (4 spaces) marks the block."
  - question: "What is the difference between if and elif?"
    answer: "With if / elif / else, only one block is chosen. Several separate if statements can all run if their conditions are true."
  - question: "Why does nothing happen after my if following input()?"
    answer: "input() returns text (str). To compare numbers, convert with int() or float() as in lesson 3; otherwise 10 < \"2\" can behave unexpectedly."
  - question: "When should I use elif instead of a second if?"
    answer: "Use elif when only one branch should run (grade bands, menus). Separate if statements can all execute if each condition is true."
---

Some links below are affiliate links. **Amazon.com** is the default shop; an **Amazon.com** link is included for US readers. Check today’s price — we do not invent local amounts.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>In <strong>Python 3</strong>, <code>if</code>, <code>elif</code>, and <code>else</code> pick which lines run from a true/false test. Compare with <code>==</code>, <code>!=</code>, <code>&lt;</code>, combine with <code>and</code>/<code>or</code>/<code>not</code>, and convert <code>input()</code> with <code>int()</code> before numeric tests. Twenty exercises below—no robot, only a terminal.</p>
</div>
<figure class="gt-answer__media"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Terminal higher-or-lower game illustrating Python if conditions" width="960" height="540" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Condition habits that stick</h2>
<ul>
<li><strong>Indentation:</strong> four spaces after every <code>if:</code> / <code>elif:</code> / <code>else:</code>—colons are mandatory.</li>
<li><strong>Numbers from input:</strong> <code>n = int(input(...))</code> before comparing (lesson 3).</li>
<li><strong>One winner:</strong> chain <code>elif</code> for menus and grade bands; avoid stacked unrelated <code>if</code> when you need exclusivity.</li>
<li><strong>Chaining ranges:</strong> <code>0 &lt;= age &lt;= 18</code> is idiomatic in Python.</li>
<li><strong>Next:</strong> <a href="/python-boucles-for-while/">lesson 5 loops</a> and the <a href="/en/python-mini-terminal-game/">higher-or-lower mini-game</a>.</li>
</ul>
</section>

**Lesson 4** of the [Python course](/programmation/python/). Build on [lesson 3 — types and input](/en/python-types-and-input/) (`int(input(...))`, etc.). Next up: [lesson 5 — loops](/python-boucles-for-while/), then the [terminal “higher or lower” mini-game](/en/python-mini-terminal-game/) which mixes conditions and loops.

| Information | Detail |
| --- | --- |
| **Goal** | Write readable `if` / `elif` / `else` and test keyboard input |
| **Level** | Beginner (after variables and `input`) |
| **Time** | 45–90 min (lesson + 5–10 exercises) |
| **Equipment** | PC with **Python 3** (free interpreter) |
| **Prerequisites** | [Lesson 2 — variables](/python-variables-affichage/), [lesson 3 — input](/en/python-types-and-input/) |
| **Expected result** | Scripts that print even/odd, validate a grade, react to a menu |

![Terminal: too low / too high / won in a higher-or-lower game](/images/lot2/python-plus-ou-moins-terminal.webp)

*Reconstructed session: the same comparison idea powers higher-or-lower (exercise 4) and the [terminal mini-project](/en/python-mini-terminal-game/). Credit: Emmanuel Sauvage, Educational Robotics — October 2026.*

**Conditions** decide which part of the program runs. In Python, a block that depends on an `if` is marked by **indentation** (usually **4 spaces**): no curly braces `{}` as in **C** or **Java**.

## 1. Comparisons and logical operators

**Comparisons**: `==` (equal), `!=` (not equal), `<`, `>`, `<=`, `>=`.

**Combine** tests:

- **`and`**: both must be true.
- **`or`**: at least one true.
- **`not`**: inverts the result.

```python
age = 14
if 10 <= age <= 18:   # handy “between” form in Python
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

The **`:`** after the condition is required. The next line **must** be indented.

## 3. Chaining with `elif`

Python tests conditions **in order** and runs the **first** block whose condition is true. Cover the “everything else” case with a final **`else`** when needed.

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

If several `if` statements follow **without** `elif`, **several** blocks could run; with `elif`, only one block “wins”.

## 4. Implicit “true” or “false”

An “empty” value can act as a condition:

```python
texte = input("Pseudo (Entrée = anonyme) ? ").strip()
if not texte:
    texte = "Invité"
print(f"Bonjour {texte}")
```

(`not texte` is true for `""`, but note: `not "0"` is false because the string is not empty.)

## 5. Nesting (overview)

You can put an `if` **inside** another: keep indentation consistent. For complex cases, [functions](/python-fonctions/) (lesson 6) help split the code.

## 6. Check your script

1. Save a file `test_conditions.py` with one of the examples above.
2. Open a terminal in that folder (PowerShell, Command Prompt, or the built-in terminal in **Thonny** / **VS Code**).
3. Run `python test_conditions.py` and try **at least** one “true” and one “false” value for each branch.
4. If nothing prints, check the **`:`** after `if` / `elif` / `else` and that the next line is **indented**.

## 7. Common errors (troubleshooting)

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `IndentationError` | No spaces after `if:` | Indent the block with 4 spaces (or one consistent tab) |
| Odd comparison (`10 < "2"`) | `input()` without `int()` | Convert: `n = int(input(...))` ([lesson 3](/en/python-types-and-input/)) |
| Several messages printed | Several `if` instead of `elif` | Chain with `elif` for a single choice |
| `SyntaxError` on `else` | `else` misplaced | `else` must follow an `if` / `elif` chain, same indentation level |
| `ValueError` on `int(input())` | Non-numeric text | Clear message to the user; later [try / except](/python-erreurs-debogage/) |

## Exercises (20)

Each exercise uses this lesson’s **conditions** (`if`, `elif`, `else`, `and`, `or`, `not`, comparisons). **Solutions** are hidden by default: click **Show the solution** to compare your code.

### Easy level

**Exercise 1** — With `n = 8`, print `pair` or `impair` depending on whether `n % 2` equals `0` or not. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = 8
if n % 2 == 0:
    print("pair")
else:
    print("impair")</code></pre>
</div>
</details>

**Exercise 2** — Ask for an integer with `int(input(...))` and print whether it is **strictly positive**, **strictly negative**, or **zero**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 3** — Two variables `a = 3` and `b = 9`: print the **larger** of the two using only `if` / `else` (no `max`). <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">a = 3
b = 9
if a >= b:
    print(a)
else:
    print(b)</code></pre>
</div>
</details>

**Exercise 4** — **Higher or lower (one guess)**: `secret = 42`. Ask for an integer; print `trop petit`, `trop grand`, or `gagné` according to the comparison. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 5** — Ask for a string; if, after `strip()`, it is **empty**, print `Erreur : pseudo vide`; otherwise print `Bienvenue,` followed by the string. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = input("Pseudo ? ").strip()
if not s:
    print("Erreur : pseudo vide")
else:
    print("Bienvenue,", s)</code></pre>
</div>
</details>

**Exercise 6** — `x = int(input(...))`: print `dans [0, 10]` if `0 <= x <= 10`, otherwise `hors plage`. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">x = int(input("Un nombre ? "))
if 0 <= x <= 10:
    print("dans [0, 10]")
else:
    print("hors plage")</code></pre>
</div>
</details>

**Exercise 7** — `ok = True`: if `ok` is true, print `OK`; otherwise print `KO` (use `if ok:` without `== True`). <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">ok = True
if ok:
    print("OK")
else:
    print("KO")</code></pre>
</div>
</details>

### Intermediate level

**Exercise 8** — Ask for an **age** (`int`). If `< 0` or `> 120`, print `âge improbable`; else if `age < 18` print `mineur`, else `majeur`. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 9** — Ask for a **grade** out of 20 (`int`). Print `recalé` if `< 10`, `passable` if `< 12`, `bien` if `< 16`, else `très bien` (`elif` chain). <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 10** — **Menu**: print `1 = Salut` and `2 = Au revoir`, ask for a choice (`input`), print the message; if it is neither `1` nor `2`, print `option inconnue`. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 11** — Ask for `a` and `b` (integers). If `a == b` print `égaux`; otherwise print which is larger (`a` or `b`). <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 12** — `n = int(input(...))`: with `and`, print `dans la plage` only if `n` is **≥ 10 and ≤ 20**. Otherwise print `dehors`. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = int(input("n ? "))
if n >= 10 and n <= 20:
    print("dans la plage")
else:
    print("dehors")</code></pre>
</div>
</details>

**Exercise 13** — Ask for a character or short string `rep`. Print `oui` if `rep` is `o` or `O` (after `strip()`), `non` if `n` or `N`, else `réponse inattendue`. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 14** — `x = int(input(...))`: print `positif ou nul` if `x >= 0`; otherwise use a **nested `if`** to print `négatif pair` or `négatif impair` from the parity of `x`. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

### Hard level

**Exercise 15** — Ask for a **password** (string). If its length is **strictly less than 6**, print `trop court`; else if **strictly greater than 24**, print `trop long`; else print `OK`. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 16** — Ask for a **grade** out of 20. If the grade is **outside 0 to 20**, print `note invalide`; otherwise chain `elif` for mentions as in the lesson (e.g. 16+ → très bien, 14+ → bien, 12+ → assez bien, 10+ → passable, else insuffisant). <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 17** — `a`, `b`, `c` = three integers entered. Print `tous égaux`, `deux égaux`, or `tous différents` as appropriate. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 18** — Ask for **age** for a reduced fare: under 12 → `enfant`, 12–17 → `ado`, 18–64 → `adulte`, 65+ → `senior`; if age is negative or over 120 → `âge invalide`. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 19** — Ask two yes/no answers; treat `oui` (any case, after `strip()`) as true. Print `les deux` if both true, `au moins un` if exactly one is, `aucun` otherwise. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 20** — Ask for an **integer** `n`. Print `Fizz` if a multiple of 3, `Buzz` if a multiple of 5, `FizzBuzz` if both, otherwise print `n` (use `elif` so only one message appears). <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

## Next in the track — lesson 5 and mini-project

You now control **branches**; [lesson 5 — for and while loops](/python-boucles-for-while/) **repeats** code (several guesses in higher-or-lower, walking a list). Continue with the [terminal “higher or lower” mini-game](/en/python-mini-terminal-game/) combining `if`, `while`, and `random`. To revisit the series: [Python programming hub](/programmation/python/), [lists and strings](/python-listes-et-chaines/) (lesson 7), [Hangman](/programmation/pendu/) and [Battleship](/programmation/bataille-navale/) if you enjoy text games. Refresh input with [lesson 3 — types and input](/en/python-types-and-input/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Complete at least five exercises from each difficulty band, then wire the same comparisons into the <a href="/en/python-mini-terminal-game/">higher-or-lower</a> project—if menus and grade chains work, you are ready for <strong>loops</strong> without re-learning comparisons.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Questions readers ask</h2>
<details class="gt-fold gt-fold--faq"><summary>What is if used for in Python?</summary><p><code>if</code> runs an indented block only when the test is true; <code>elif</code> and <code>else</code> cover the rest of the chain.</p></details>
<details class="gt-fold gt-fold--faq"><summary>if versus elif — which should I use?</summary><p><code>elif</code> when exactly one branch should win; separate <code>if</code> statements when several independent tests may all run.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Why does my numeric if never trigger?</summary><p><code>input()</code> returns text—wrap with <code>int()</code> or <code>float()</code> before comparing numbers.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Why do I get IndentationError?</summary><p>Every line in the block needs the same extra indent (usually four spaces) directly under the line that ends with <code>:</code>.</p></details>
</section>

## Amazon (affiliate)

Prices on Amazon change; check the listing and edition before buying.

- Python project and game books on Amazon.com

*Emmanuel Sauvage — updated 31 October 2026.*

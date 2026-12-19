---
title: "Python — conditions (if, elif, else)"
description: "Conditions Python : if, elif et else, opérateurs and, or et not, pour un menu ou une note. Vingt exercices corrigés, avec les solutions, prêtes à recopier."
pubDate: 2026-03-28
updatedDate: "2026-11-02"
heroImage: "../../assets/lot2/python-plus-ou-moins-terminal.webp"
faqSchema:
  - question: "Pourquoi l’indentation compte-t-elle après un if en Python ?"
    answer: "Sans accolades, Python détecte le bloc par l’indentation (souvent 4 espaces). Un mauvais retrait provoque IndentationError ou une branche qui ne s’exécute jamais."
  - question: "Comment tester plusieurs intervalles sans if imbriqués ?"
    answer: "Enchaînez elif ou utilisez la forme 10 <= age <= 18 pour une borne min et max sur une seule ligne."
  - question: "and et or : quelle priorité en Python ?"
    answer: "not lie plus fort que and, puis or. Ajoutez des parenthèses si la condition mélange plusieurs tests sur note, âge ou saisie."
  - question: "Que faire après cette leçon sur les conditions ?"
    answer: "Passez aux boucles for et while pour répéter un menu ou un jeu qui réutilise if et elif à chaque tour."
series: Python
seriesOrder: 4
tags: ["Python", "Programmation"]
relatedLinks:
  - title: "Leçon 3 — types et saisie"
    href: "/python-types-et-saisie/"
  - title: "Leçon 5 — boucles for et while"
    href: "/python-boucles-for-while/"
categories:
  - "Python"
  - "Programmation"
  - "Tutoriel"
  - "Débutant"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>En Python, <strong>if</strong>, <strong>elif</strong> et <strong>else</strong> choisissent quelle branche s’exécute selon une comparaison ou un test logique. Indentez le bloc (4 espaces), combinez avec <strong>and</strong> / <strong>or</strong>, puis enchaînez sur les boucles pour des menus répétés.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-conditions-if-else.webp" alt="Leçon Python — conditions if, elif et else" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Parcours Python (4/6) : quatre réflexes avant les vingt exercices corrigés.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Savoir convertir une saisie avec int(input(...)) comme en leçon 3 types et saisie.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">== vs =</h3><p class="gt-point__text">== compare ; = affecte. Un if note = 10 provoque une SyntaxError en Python 3.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">elif</h3><p class="gt-point__text">Un seul branchement s’exécute : ordonnez du cas le plus spécifique au plus général.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Tests</h3><p class="gt-point__text">Essayez note 9, 10 et 20 après chaque exercice pour vérifier chaque branche elif.</p></div>
</div>
</section>

Les **conditions** choisissent quelle partie du programme s’exécute. En Python, un bloc qui dépend d’un `if` est reconnaissable à **l’indentation** (généralement **4 espaces**) : pas d’accolades `{}` comme en C ou Java.

> **Parcours Python (4/6)** — [Sommaire du parcours](/programmation/python/) · [Leçon 3 — types et saisie](/python-types-et-saisie/) · [Leçon 5 — boucles](/python-boucles-for-while/)

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/python/">Parcours Python</a></nav>

Tu t’appuies sur les conversions vues en [leçon 3](/python-types-et-saisie/) (`int(input(...))`, etc.) pour comparer des nombres saisis au clavier.

## 1. Comparaisons et opérateurs logiques

**Comparaisons** : `==` (égal), `!=` (différent), `<`, `>`, `<=`, `>=`.

**Combiner** des tests :

- **`and`** : les deux doivent être vrais.
- **`or`** : au moins un vrai.
- **`not`** : inverse le résultat.

```python
age = 14
if 10 <= age <= 18:   # forme pratique « entre » en Python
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

Le **`:`** après la condition est obligatoire. La ligne suivante **doit** être indentée.

## 3. Enchaîner avec `elif`

Python teste les conditions **dans l’ordre** et exécute le **premier** bloc dont la condition est vraie. Pense à couvrir le cas « reste » avec un **`else`** final si besoin.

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

Si plusieurs `if` se suivent **sans** `elif`, **plusieurs** blocs pourraient s’exécuter ; avec `elif`, un seul bloc « gagne ».

## 4. « Vrai » ou « faux » implicites

Une valeur « vide » peut servir de condition :

```python
texte = input("Pseudo (Entrée = anonyme) ? ").strip()
if not texte:
    texte = "Invité"
print(f"Bonjour {texte}")
```

(`not texte` est vrai pour `""`, mais attention : `not "0"` est faux car la chaîne n’est pas vide.)

## 5. Imbrications (aperçu)

Tu peux mettre un `if` **dans** un autre : garde l’indentation cohérente. Pour des cas complexes, les [fonctions](/python-fonctions/) (leçon 6) aideront à découper le code.

## Exercices (20)

Chaque exercice reprend les **conditions** de la leçon (`if`, `elif`, `else`, `and`, `or`, `not`, comparaisons). Les **solutions** sont masquées par défaut : clique sur **Afficher la solution** pour comparer ton code.

### Niveau simple

**Exercice 1** — Avec `n = 8`, affiche `pair` ou `impair` selon que `n % 2` vaut `0` ou non. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = 8
if n % 2 == 0:
    print("pair")
else:
    print("impair")</code></pre>
</div>
</details>

**Exercice 2** — Demande un entier avec `int(input(...))` et affiche s’il est **strictement positif**, **strictement négatif** ou **nul**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 3** — Deux variables `a = 3` et `b = 9` : affiche le **plus grand** des deux en utilisant uniquement `if` / `else` (sans `max`). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">a = 3
b = 9
if a >= b:
    print(a)
else:
    print(b)</code></pre>
</div>
</details>

**Exercice 4** — **Plus ou moins (un essai)** : `secret = 42`. Demande un entier ; affiche `trop petit`, `trop grand` ou `gagné` selon la comparaison. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 5** — Demande une chaîne ; si, après `strip()`, elle est **vide**, affiche `Erreur : pseudo vide` ; sinon affiche `Bienvenue,` suivi de la chaîne. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = input("Pseudo ? ").strip()
if not s:
    print("Erreur : pseudo vide")
else:
    print("Bienvenue,", s)</code></pre>
</div>
</details>

**Exercice 6** — `x = int(input(...))` : affiche `dans [0, 10]` si `0 <= x <= 10`, sinon `hors plage`. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">x = int(input("Un nombre ? "))
if 0 <= x <= 10:
    print("dans [0, 10]")
else:
    print("hors plage")</code></pre>
</div>
</details>

**Exercice 7** — `ok = True` : si `ok` est vrai, affiche `OK` ; sinon affiche `KO` (utilise `if ok:` sans `== True`). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">ok = True
if ok:
    print("OK")
else:
    print("KO")</code></pre>
</div>
</details>

### Niveau intermédiaire

**Exercice 8** — Demande un **âge** (`int`). Si `< 0` ou `> 120`, affiche `âge improbable` ; sinon si `age < 18` affiche `mineur`, sinon `majeur`. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 9** — Demande une **note** sur 20 (`int`). Affiche `recalé` si `< 10`, `passable` si `< 12`, `bien` si `< 16`, sinon `très bien` (chaîne `elif`). <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 10** — **Menu** : affiche `1 = Salut` et `2 = Au revoir`, demande un choix (`input`), affiche le message ; si ce n’est ni `1` ni `2`, affiche `option inconnue`. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 11** — Demande `a` et `b` (entiers). Si `a == b` affiche `égaux` ; sinon affiche lequel est le plus grand (`a` ou `b`). <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 12** — `n = int(input(...))` : avec `and`, affiche `dans la plage` seulement si `n` est **≥ 10 et ≤ 20**. Sinon affiche `dehors`. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = int(input("n ? "))
if n >= 10 and n <= 20:
    print("dans la plage")
else:
    print("dehors")</code></pre>
</div>
</details>

**Exercice 13** — Demande un caractère ou une courte chaîne `rep`. Affiche `oui` si `rep` vaut `o` ou `O` (après `strip()`), `non` si `n` ou `N`, sinon `réponse inattendue`. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 14** — `x = int(input(...))` : affiche `positif ou nul` si `x >= 0`, sinon utilise un **`if` imbriqué** pour afficher `négatif pair` ou `négatif impair` selon la parité de `x`. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

### Niveau difficile

**Exercice 15** — Demande un **mot de passe** (chaîne). Si sa longueur est **< 6**, affiche `trop court` ; sinon si elle est **> 24**, affiche `trop long` ; sinon affiche `OK`. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 16** — Demande une **note** sur 20. Si **< 0** ou **> 20**, affiche `note invalide` ; sinon enchaîne un `elif` pour les mentions comme à la leçon (ex. `≥ 16` très bien, `≥ 14` bien, `≥ 12` assez bien, `≥ 10` passable, sinon insuffisant). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 17** — `a`, `b`, `c` = trois entiers saisis. Affiche `tous égaux`, `deux égaux` ou `tous différents` selon le cas. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 18** — Demande l’**âge** pour un tarif réduit : `< 12` → `enfant`, `12` à `17` → `ado`, `18` à `64` → `adulte`, `≥ 65` → `senior` ; si `< 0` ou `> 120` → `âge invalide`. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 19** — Demande deux réponses `oui` / `non` ; considère que `oui` (minuscules ou non, après `strip()`) vaut vrai. Affiche `les deux` si les deux sont vrais, `au moins un` si exactement une l’est, `aucun` sinon. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 20** — Demande un **entier** `n`. Affiche `Fizz` si multiple de 3, `Buzz` si multiple de 5, `FizzBuzz` si les deux, sinon affiche `n` (utilise `elif` pour qu’un seul message s’affiche). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

## Suite du parcours

Les [boucles](/python-boucles-for-while/) répètent des actions : par exemple plusieurs essais au « plus ou moins » ou parcourir une liste de notes.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Les conditions structurent presque tout programme interactif : note, menu, jeu. Avec des comparaisons claires, des elif bien ordonnés et une indentation régulière, les vingt exercices de cette leçon préparent directement les boucles et le mini-jeu du parcours Python.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Pourquoi l’indentation compte-t-elle après un if en Python ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Sans accolades, Python détecte le bloc par l’indentation (souvent 4 espaces). Un mauvais retrait provoque IndentationError ou une branche ignorée.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Comment tester plusieurs intervalles sans if imbriqués ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Enchaînez elif ou utilisez la forme 10 &lt;= age &lt;= 18 pour borner min et max sur une ligne.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">and et or : quelle priorité en Python ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>not, puis and, puis or. Mettez des parenthèses si vous mélangez plusieurs tests sur la même condition.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Que faire après cette leçon sur les conditions ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Leçon 5 : boucles for et while pour répéter un menu ou un jeu qui réutilise if et elif.</p></div>
</details>
</div>
</section>

## Amazon (partenaire)

- Algorithmique et Python débutant

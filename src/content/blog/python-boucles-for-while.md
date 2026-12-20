---
title: "Python : boucles for et while, range et break (cours)"
description: "range(début, fin, pas), parcourir une chaîne, while avec compteur, break et continue ; quand choisir for ou while ; 20 exercices avec solutions repliables."
pubDate: 2026-03-28
updatedDate: 2026-03-29
heroImage: "../../assets/blog-heroes/python-boucles-for-while.webp"
series: Python
seriesOrder: 5
tags: ["Python", "Programmation"]
relatedLinks:
  - title: "Leçon 4 — conditions"
    href: "/python-conditions-if-else/"
  - title: "Leçon 6 — fonctions"
    href: "/python-fonctions/"
categories:
  - "Python"
  - "Programmation"
  - "Tutoriel"
  - "Débutant"
faqSchema:
  - question: "À qui s'adresse ce tutoriel ?"
    answer: "Ce guide s'adresse aux débutants ou intermédiaires qui suivent Python : boucles for et while, range et break (cours) étape par étape sur le site Robot Éducatif."
  - question: "Faut-il tout installer d'un coup ?"
    answer: "Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite."
  - question: "Où trouver de l'aide ?"
    answer: "Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Le <strong>for</strong> parcourt une séquence (<code>range</code>, chaîne, liste) ; le <strong>while</strong> répète tant qu’une condition est vraie. Utilisez <code>break</code> pour sortir et <code>continue</code> pour passer au tour suivant — après les <a href="/python-conditions-if-else/">conditions</a>, c’est l’outil pour les menus et les jeux en boucle.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-boucles-for-while.webp" alt="Python : boucles for et while" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Parcours Python (5/6) : quatre réflexes avant les vingt exercices corrigés.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Maîtriser <code>if</code> / <code>elif</code> et l’indentation à 4 espaces (leçon 4).</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">while</h3><p class="gt-point__text">Modifiez le compteur dans le bloc, sinon boucle infinie involontaire.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">range</h3><p class="gt-point__text"><code>range(1, 11)</code> produit 1…10 : la borne de fin est exclue.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Tests</h3><p class="gt-point__text">Essayez un <code>for</code> sur une chaîne courte avant les exercices à rallonge.</p></div>
</div>
</section>

Les **boucles** répètent un bloc de code. Après les [conditions](/python-conditions-if-else/), c’est l’outil pour traiter **plusieurs** valeurs, **compter**, ou **réessayer** jusqu’à un bon résultat.

## 1. `for` et `range`

`range(n)` produit les entiers **de 0 à n - 1** :

```python
for i in range(5):
    print(i)   # 0 1 2 3 4
```

**Variantes** :

- `range(debut, fin)` : de `debut` inclus à `fin` **exclu**.
- `range(debut, fin, pas)` : avec un **pas** (positif ou négatif).

```python
for k in range(2, 8, 2):
    print(k)   # 2 4 6

for j in range(10, 0, -1):
    print(j)   # compte à rebours 10 → 1
```

Pour afficher de **1 à 10** inclus : `range(1, 11)`.

## 2. Parcourir une chaîne

Une chaîne est une suite de caractères ; `for lettre in mot:` en affiche un par un :

```python
mot = input("Un mot ? ")
for lettre in mot:
    print(lettre)
```

## 3. `while` : « tant que »

La boucle **continue** tant que la condition reste vraie. Il faut **modifier** quelque chose dans le bloc, sinon boucle **infinie** (à éviter si ce n’est pas voulu).

```python
n = 3
while n > 0:
    print(n)
    n -= 1    # équivalent à n = n - 1
print("Décollage !")
```

## 4. `break` et `continue`

- **`break`** : sort **tout de suite** de la boucle (souvent avec un `if` à l’intérieur).
- **`continue`** : saute le reste du tour **actuel** et repasse au test / à l’itération suivante.

```python
for i in range(10):
    if i == 3:
        continue
    if i == 7:
        break
    print(i)
```

## 5. `for` ou `while` ?

- Tu sais **combien** de tours (ou tu parcours une **liste** / une **chaîne**) → en général **`for`**.
- Tu arrêtes quand un **événement** arrive (bonne réponse, fichier lu, etc.) → souvent **`while`** avec une condition claire, ou **`while True`** + **`break`**.

## Exercices (20)

Chaque exercice reprend les **boucles** de la leçon (`for`, `range`, `while`, `break`, `continue`). Les **solutions** sont masquées par défaut : clique sur **Afficher la solution** pour comparer ton code.

### Niveau simple

**Exercice 1** — Avec un `for` sur `range(5)`, affiche les entiers **0** à **4** (un par ligne). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for i in range(5):
    print(i)</code></pre>
</div>
</details>

**Exercice 2** — Affiche les entiers de **1** à **10** inclus avec `range` (un par ligne). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for i in range(1, 11):
    print(i)</code></pre>
</div>
</details>

**Exercice 3** — Calcule avec un `for` la **somme** des entiers de **1** à **20** et affiche le résultat (variable `total` initialisée à `0`). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">total = 0
for i in range(1, 21):
    total += i
print(total)</code></pre>
</div>
</details>

**Exercice 4** — Parcours la chaîne `"code"` avec `for lettre in ...` et affiche chaque caractère sur sa propre ligne. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for lettre in "code":
    print(lettre)</code></pre>
</div>
</details>

**Exercice 5** — Avec un `while`, affiche **3**, **2**, **1**, **0** (une valeur par ligne), en partant de `n = 3` et en décrémentant jusqu’à afficher **0**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = 3
while n >= 0:
    print(n)
    n -= 1</code></pre>
</div>
</details>

**Exercice 6** — Affiche les **entiers pairs** de **0** à **10** inclus en utilisant `range` avec un **pas** de **2**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for i in range(0, 11, 2):
    print(i)</code></pre>
</div>
</details>

**Exercice 7** — Affiche les **carrés** des entiers **1** à **10** (une ligne par valeur : `1`, `4`, `9`, …). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for i in range(1, 11):
    print(i * i)</code></pre>
</div>
</details>

### Niveau intermédiaire

**Exercice 8** — Boucle `for i in range(15)` : affiche `i`, mais **`break`** dès que `i == 6` (tu ne dois pas afficher les valeurs après). <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for i in range(15):
    print(i)
    if i == 6:
        break</code></pre>
</div>
</details>

**Exercice 9** — Affiche les entiers **0** à **9** sauf **5** : utilise `continue` pour sauter cette valeur. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for i in range(10):
    if i == 5:
        continue
    print(i)</code></pre>
</div>
</details>

**Exercice 10** — Demande une **phrase** (chaîne) et compte combien de fois la lettre **`e`** ou **`E`** apparaît (boucle `for` sur les caractères). <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">phrase = input("Phrase ? ")
n = 0
for c in phrase:
    if c == "e" or c == "E":
        n += 1
print(n)</code></pre>
</div>
</details>

**Exercice 11** — Avec un `while`, **redemande** un entier tant qu’il n’est **pas** dans l’intervalle **1** à **10** inclus ; affiche ensuite `OK :` suivi de la valeur. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">n = int(input("Nombre entre 1 et 10 ? "))
while n < 1 or n > 10:
    n = int(input("Encore : "))
print("OK :", n)</code></pre>
</div>
</details>

**Exercice 12** — Calcule la **somme** des **multiples de 5** de **5** à **50** inclus (`5 + 10 + … + 50`) avec une boucle `for`. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">total = 0
for x in range(5, 51, 5):
    total += x
print(total)</code></pre>
</div>
</details>

**Exercice 13** — Calcule **6!** = `1 × 2 × … × 6` avec une boucle `for` (variable `p` initialisée à **1**). <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">p = 1
for k in range(1, 7):
    p *= k
print(p)</code></pre>
</div>
</details>

**Exercice 14** — Affiche un **compte à rebours** : **10**, **8**, **6**, … jusqu’à **0** (un nombre par ligne) avec `range` et un **pas négatif**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for x in range(10, -1, -2):
    print(x)</code></pre>
</div>
</details>

### Niveau difficile

**Exercice 15** — Affiche la **table de multiplication par 7** : une ligne par multiplicateur de **1** à **10** (`7 x 1 = 7`, …). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for m in range(1, 11):
    print(f"7 x {m} = {7 * m}")</code></pre>
</div>
</details>

**Exercice 16** — Boucle **`while True`** : à chaque tour, demande un mot ; si l’utilisateur tape **`stop`**, **quitte** la boucle avec `break` ; sinon affiche `encore`. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">while True:
    s = input("Mot (stop pour finir) ? ")
    if s == "stop":
        break
    print("encore")</code></pre>
</div>
</details>

**Exercice 17** — Affiche un **rectangle** de **5** lignes et **8** colonnes de caractères **`#`** en utilisant **deux boucles `for` imbriquées** (chaque ligne se termine par un saut de ligne). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for ligne in range(5):
    for col in range(8):
        print("#", end="")
    print()</code></pre>
</div>
</details>

**Exercice 18** — Demande une **chaîne** et affiche sa **version inversée** en la reconstruisant dans une boucle `for` (sans utiliser `[::-1]` ni `reversed`). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = input("Texte ? ")
inv = ""
for c in s:
    inv = c + inv
print(inv)</code></pre>
</div>
</details>

**Exercice 19** — Demande deux entiers **`x`** et **`n`** (positifs) et calcule **x à la puissance n** avec une boucle (sans l’opérateur `**`). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">x = int(input("x ? "))
n = int(input("n ? "))
p = 1
for _ in range(n):
    p *= x
print(p)</code></pre>
</div>
</details>

**Exercice 20** — **Plus ou moins** : entier secret **40** dans le code ; en boucle **`while`**, demande une proposition, affiche `trop petit`, `trop grand` ou `gagné` et **arrête** quand c’est bon. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">secret = 40
while True:
    t = int(input("Proposition ? "))
    if t < secret:
        print("trop petit")
    elif t > secret:
        print("trop grand")
    else:
        print("gagné")
        break</code></pre>
</div>
</details>

## Suite du parcours

Les [fonctions](/python-fonctions/) permettent de **nommer** un morceau de code réutilisable — par exemple `afficher_carrés(n)` ou `demander_nombre_positif()`.

## FAQ

### Quand utiliser `for` plutôt que `while` ?

`for` parcourt une séquence ou un `range` dont on connaît la fin. `while` sert quand on répète tant qu’une condition reste vraie, par exemple une saisie ou un jeu.

### Que fait `range(début, fin, pas)` ?

Il produit une suite d’entiers, la fin étant exclue. `range(1, 5)` donne 1, 2, 3, 4. Le pas peut être négatif pour compter à rebours.

### À quoi servent `break` et `continue` ?

`break` sort tout de suite de la boucle. `continue` saute le reste du tour et passe à l’itération suivante. À utiliser avec parcimonie, pour garder le code lisible.

### Peut-on boucler sur une chaîne ?

Oui : `for lettre in "python":` parcourt chaque caractère. C’est le même principe que pour une liste.

### Combien d’exercices y a-t-il dans cette leçon ?

Vingt exercices corrigés, du simple `range` jusqu’à une petite boucle de jeu. Les solutions sont repliées sous chaque énoncé.

## Amazon (partenaire)

- Python 3 exercices corrigés

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Suivez les étapes dans l’ordre, testez chaque modification, puis explorez les liens ci-dessous pour aller plus loin sans vous disperser.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">À qui s'adresse ce tutoriel ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ce guide s'adresse aux débutants ou intermédiaires qui suivent Python : boucles for et while, range et break (cours) étape par étape sur le site Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il tout installer d'un coup ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Où trouver de l'aide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a>
<a href="/python-variables-affichage/"><img src="/images/blog-thumbnails/python-variables-affichage.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Variables Python</h3></a>
<a href="/python-erreurs-debogage/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Erreurs et débogage</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>


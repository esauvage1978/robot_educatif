---
title: "Python — listes et chaînes de caractères"
description: "Listes et chaînes Python : indices, tranches, méthodes courantes, split et join. Vingt exercices corrigés pour manipuler du texte pas à pas, avec des exemples."
pubDate: 2026-03-28
updatedDate: "2026-11-02"
shareTitle: "Python — listes et chaînes de caractères"
shareDescription: "Listes et chaînes Python : indices, slicing, méthodes, split/join. 20 exercices avec solutions."
heroImage: "../../assets/programmation/bandeau-python.svg"
series: Python
seriesOrder: 7
tags: ["Python", "Programmation"]
relatedLinks:
  - title: "Leçon 6 — fonctions"
    href: "/python-fonctions/"
  - title: "Leçon 8 — fichiers texte"
    href: "/python-fichiers-texte/"
categories:
  - "Python"
  - "Programmation"
  - "Tutoriel"
  - "Intermédiaire"
faqSchema:
  - question: "Niveau simple"
    answer: "Exercice 1 — Crée `nombres = [3, 7, 1]` et affiche sa longueur avec `len`. <span class=\"exo-badge exo-badge--simple\">Simple</span>"
  - question: "Niveau intermédiaire"
    answer: "Exercice 8 — Pour `lettres = [\"a\", \"b\", \"c\", \"d\", \"e\"]`, affiche la tranche des indices 1 à 3 exclus (résultat attendu : `b` et `c`). <span class=\"exo-badge exo-badge--inter\">Intermédiaire</span>"
  - question: "Niveau difficile"
    answer: "Exercice 15 — À partir de `\"pomme,poire,banane\"`, obtiens une liste de trois fruits, puis réaffiche-les sur une ligne, séparés par ` | `, avec `join`. <span class=\"exo-badge exo-badge--hard\">Difficile</span>"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Python — listes et chaînes de caractères</strong> — Listes et chaînes Python : indices, tranches, méthodes courantes, split et join. Vingt exercices corrigés pour manipuler du texte pas à pas, avec des exemples.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-listes-et-chaines.webp" alt="Python — listes et chaînes de caractères" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points à vérifier avant de continuer</h2>
<ul>
<li>Relire les prérequis du tutoriel</li>
<li>Tester sur une petite version avant le projet complet</li>
<li>Garder une sauvegarde de vos fichiers</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Prix du jour · relevé novembre 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-fr-1d10774f85/" rel="sponsored nofollow noopener">mBot sur Amazon.fr</a> — robot programmable pour pratiquer entre les séances du tutoriel.</p>
</article>


Les **listes** regroupent plusieurs valeurs dans un **ordre** (souvent homogènes : des nombres, des noms…). Les **chaînes** (`str`, abréviation de *string* en anglais = « chaîne de caractères ») se manipulent aussi par **indices** et **tranches**, mais sont **immuables** : une méthode comme `lower()` renvoie une **nouvelle** chaîne plutôt que de « modifier sur place » la variable.

> **Parcours Python (7/10)** — [Sommaire du parcours](/programmation/python/) · [Leçon 6 — fonctions](/python-fonctions/) · [Leçon 8 — fichiers texte](/python-fichiers-texte/) · [Python intermédiaire — venv et pip](/python-inter-venv-pip/)

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/python/">Parcours Python</a> · Leçon listes et chaînes</nav>

**Pourquoi cette leçon compte** : presque tous les petits jeux (pendu, scores, pseudos) stockent leurs données dans des **listes** ou des **chaînes**. Savoir découper une phrase en mots (`split`) ou joindre des éléments (`join`) évite des boucles compliquées inutiles.

## Avant de commencer : rappels utiles

- Une **liste** se note entre crochets : `[1, 2, 3]`. On peut la **modifier** (`append`, `pop`).
- Une **chaîne** se note entre guillemets : `"Bonjour"`. On ne change pas les caractères « sur place » : on **crée** une nouvelle chaîne (`strip`, `replace`, `lower`).
- L’**indice** du premier élément est **0** ; **-1** désigne le **dernier** (valable pour listes et chaînes).

## 1. Listes : indices et tranches

L’index du **premier** élément est **0**. L’index **-1** désigne le **dernier**.

```python
scores = [12, 15, 9]
scores.append(18)
print(scores[0])       # 12
print(scores[-1])      # 18
print(scores[1:3])     # [15, 9] — tranche : indice 1 inclus, 3 exclu
```

**Quelques méthodes utiles** : `append(x)`, `pop()` (retire souvent le dernier), `insert(i, x)`, `len(scores)`.

## 2. Parcourir une liste

Avec une [boucle](/python-boucles-for-while/) :

```python
total = 0
for s in scores:
    total += s
print(total)           # ou directement sum(scores)
```

## 3. Chaînes : nettoyage et découpage

```python
s = "  Robot  "
print(s.strip().lower())       # "robot"
morceaux = "a,b,c".split(",")  # ['a', 'b', 'c']
print("-".join(morceaux))      # a-b-c
```

**Tester une sous-chaîne** : `if "bot" in s:`.

## 4. Inverser une chaîne

Deux approches courantes en début de parcours :

```python
mot = "Python"
print(mot[::-1])    # slicing : pas -1 → ordre inverse
```

Ou une boucle qui construit caractère par caractère.

## 5. Compréhension de liste (aperçu)

Façon compacte de construire une liste à partir d’une autre séquence :

```python
nombres = [1, 2, 3, 4, 5]
carres = [n * n for n in nombres]
```

Tu n’es pas obligé de t’en servir tout de suite ; garde l’idée pour alléger certaines boucles plus tard.

## Exercices (20)

Chaque exercice reprend les **listes** et **chaînes** de la leçon (indices, tranches, `append`, `split`, `join`, etc.). Les **solutions** sont masquées par défaut : clique sur **Afficher la solution** pour comparer ton code.

### Niveau simple

**Exercice 1** — Crée **`nombres = [3, 7, 1]`** et affiche sa **longueur** avec **`len`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">nombres = [3, 7, 1]
print(len(nombres))</code></pre>
</div>
</details>

**Exercice 2** — Avec **`scores = [10, 14, 9]`**, affiche le **premier** et le **dernier** élément (indices **`0`** et **`-1`**). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">scores = [10, 14, 9]
print(scores[0])
print(scores[-1])</code></pre>
</div>
</details>

**Exercice 3** — Part de **`xs = [1, 2]`**, ajoute **`5`** à la fin avec **`append`**, puis affiche la liste. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">xs = [1, 2]
xs.append(5)
print(xs)</code></pre>
</div>
</details>

**Exercice 4** — Calcule la **somme** des éléments de **`[4, 1, 3]`** avec une boucle **`for`** et une variable **`total`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">total = 0
for x in [4, 1, 3]:
    total += x
print(total)</code></pre>
</div>
</details>

**Exercice 5** — À partir de **`"a,b,c"`**, obtiens une **liste** de trois chaînes avec **`split(",")`** et affiche-la. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">parts = "a,b,c".split(",")
print(parts)</code></pre>
</div>
</details>

**Exercice 6** — Pour **`s = "  HELLO  "`**, affiche la chaîne en **minuscules** sans espaces au début ni à la fin (**`strip`** et **`lower`**). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = "  HELLO  "
print(s.strip().lower())</code></pre>
</div>
</details>

**Exercice 7** — Avec **`mots = ["un", "deux", "trois"]`**, affiche une seule ligne **`un / deux / trois`** en utilisant **`join`** avec **`" / "`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">mots = ["un", "deux", "trois"]
print(" / ".join(mots))</code></pre>
</div>
</details>

### Niveau intermédiaire

**Exercice 8** — Pour **`lettres = ["a", "b", "c", "d", "e"]`**, affiche la **tranche** des indices **1** à **3** exclus (résultat attendu : **`b`** et **`c`**). <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">lettres = ["a", "b", "c", "d", "e"]
print(lettres[1:3])</code></pre>
</div>
</details>

**Exercice 9** — Demande une **phrase** et affiche combien de fois la lettre **`a`** apparaît (minuscule uniquement), avec **`.count("a")`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">phrase = input("Phrase ? ")
print(phrase.count("a"))</code></pre>
</div>
</details>

**Exercice 10** — Demande une **chaîne** et affiche-la **à l’envers** avec le **slicing** **`[::-1]`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = input("Texte ? ")
print(s[::-1])</code></pre>
</div>
</details>

**Exercice 11** — Crée **`nombres = [1, 2, 3, 4, 5]`** puis une nouvelle liste **`carres`** avec une **compréhension** : le carré de chaque **`n`** dans **`nombres`**. Affiche **`carres`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">nombres = [1, 2, 3, 4, 5]
carres = [n * n for n in nombres]
print(carres)</code></pre>
</div>
</details>

**Exercice 12** — Part de **`xs = [10, 20, 30]`** : retire le **dernier** élément avec **`pop()`**, affiche l’élément retiré puis la liste mise à jour. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">xs = [10, 20, 30]
dernier = xs.pop()
print(dernier)
print(xs)</code></pre>
</div>
</details>

**Exercice 13** — Insère **`"x"`** à l’indice **0** dans **`["a", "b"]`** avec **`insert`**, puis affiche la liste. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">xs = ["a", "b"]
xs.insert(0, "x")
print(xs)</code></pre>
</div>
</details>

**Exercice 14** — Demande une **chaîne** `s` et un **mot** `m` ; affiche **`oui`** si **`m`** est **contenu** dans **`s`** (opérateur **`in`**), sinon **`non`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = input("Phrase ? ")
m = input("Mot ? ")
if m in s:
    print("oui")
else:
    print("non")</code></pre>
</div>
</details>

### Niveau difficile

**Exercice 15** — À partir de **`"pomme,poire,banane"`**, obtiens une **liste** de trois fruits, puis réaffiche-les sur **une ligne**, séparés par **` | `**, avec **`join`**. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">fruits = "pomme,poire,banane".split(",")
print(" | ".join(fruits))</code></pre>
</div>
</details>

**Exercice 16** — Liste **`notes = [12, 15, 9, 14]`** : calcule la **moyenne** (somme des éléments divisée par le nombre d’éléments), en **`float`**. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">notes = [12, 15, 9, 14]
moyenne = sum(notes) / len(notes)
print(moyenne)</code></pre>
</div>
</details>

**Exercice 17** — Compte combien de **voyelles** (**a, e, i, o, u** en minuscules) figurent dans une chaîne saisie (parcours **`for c in texte`** et test sur **`c.lower()`**). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">texte = input("Texte ? ")
voy = "aeiou"
n = 0
for c in texte:
    if c.lower() in voy:
        n += 1
print(n)</code></pre>
</div>
</details>

**Exercice 18** — Construis une **nouvelle liste** contenant uniquement les **pairs** de **`[1, 2, 3, 4, 5, 6]`** avec une **compréhension** (condition **`n % 2 == 0`**). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">pairs = [n for n in [1, 2, 3, 4, 5, 6] if n % 2 == 0]
print(pairs)</code></pre>
</div>
</details>

**Exercice 19** — Demande une phrase, découpe-la en **mots** avec **`split()`** (espaces), affiche le **nombre de mots**. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">phrase = input("Phrase ? ")
mots = phrase.split()
print(len(mots))</code></pre>
</div>
</details>

**Exercice 20** — Demande une **chaîne** et indique si c’est un **palindrome** (identique à l’envers), en comparant **`s`** et **`s[::-1]`** (tu peux passer **`s`** en minuscules pour ignorer la casse). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">s = input("Mot ou phrase ? ").strip().lower()
if s == s[::-1]:
    print("palindrome")
else:
    print("non")</code></pre>
</div>
</details>

## Suite du parcours

Lire et écrire des **fichiers texte** ([leçon 8](/python-fichiers-texte/)) permet de sauver des listes (scores, pseudos) sur le disque. Ensuite : [erreurs et débogage](/python-erreurs-debogage/) pour lire les messages quand un indice ou un type est incorrect.

## Ressources Python (partenaire)

Les recueils débutant et exercices Python sur Amazon.fr restent un complément ; le [parcours Python](/programmation/python/) enchaîne vers [fichiers texte](/python-fichiers-texte/) et les jeux console (listes = grilles et scores). Pour approfondir les structures : [Structures de données Python](/go/az-fr-7228657cbb/) (lien affilié).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Mémorisez trois réflexes : <strong>tranches</strong> <code>[début:fin]</code> sans copier toute la liste, <strong>join</strong> pour reconstruire une chaîne depuis une liste de mots, et <strong>ne pas modifier une liste pendant un for</strong> sur elle-même. Ces trois points couvrent 80 % des bugs des projets [Bataille navale](/programmation/bataille-navale/) et [Pendu](/programmation/pendu/).</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Niveau simple</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercice 1 — Crée `nombres = [3, 7, 1]` et affiche sa longueur avec `len`. <span class="exo-badge exo-badge--simple">Simple</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Niveau intermédiaire</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercice 8 — Pour `lettres = ["a", "b", "c", "d", "e"]`, affiche la tranche des indices 1 à 3 exclus (résultat attendu : `b` et `c`). <span class="exo-badge exo-badge--inter">Intermédiaire</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Niveau difficile</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercice 15 — À partir de `"pomme,poire,banane"`, obtiens une liste de trois fruits, puis réaffiche-les sur une ligne, séparés par ` | `, avec `join`. <span class="exo-badge exo-badge--hard">Difficile</span></p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a><a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter la domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>

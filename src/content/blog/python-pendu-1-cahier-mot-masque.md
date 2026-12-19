---
title: "Le pendu en Python (1/6) — cahier des charges et mot masqué"
description: "Règles du jeu, choisir un mot en dur, construire la chaîne affichée avec des tirets et mettre à jour quand une lettre est trouvée."
pubDate: 2026-03-29
updatedDate: "2026-11-02"
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
series: Le pendu
seriesOrder: 1
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Parcours Python"
    href: "/programmation/python/"
  - title: "Partie 2 — mots depuis un fichier"
    href: "/python-pendu-2-mots-depuis-fichier/"
categories:
  - "Python"
  - "Programmation"
  - "Pendu"
  - "Projet"
---
Le **pendu** est un jeu de lettres : l’ordinateur choisit un **mot secret** ; le joueur propose des **lettres**. Chaque bonne lettre révèle ses positions ; chaque **mauvaise** lettre consomme une **vie**. À zéro vie ou mot entièrement découvert, la partie s’arrête.

Cette série comporte **six articles** ; celui-ci pose les règles et le **noyau** sans fichier : mot fixe dans le code.

> **Série Le pendu (1/6)** — [Sommaire](/programmation/pendu/) · suite : [Partie 2 — mots depuis un fichier](/python-pendu-2-mots-depuis-fichier/)

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/pendu/">Série Pendu</a> · <a href="/programmation/python/">Parcours Python</a></nav>

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>On fixe un <strong>mot secret</strong> en majuscules, on affiche une chaîne de <code>_</code>, et on révèle les lettres trouvées — <strong>7 erreurs</strong> max avant défaite. Ce chapitre codifie le noyau sans fichier externe.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-pendu-1-cahier-mot-masque.webp" alt="Le pendu en Python (1/6) — cahier des charges et mot masqué" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier</h2>
<ul>
<li>Lettres déjà proposées : ignorez ou refusez sans pénalité — choisissez une règle</li>
<li>Mot masqué : une liste de caractères ou une chaîne reconstruite</li>
<li>Suite : chapitre 2 charge les mots depuis un fichier texte</li>
</ul>
</section>

Tu travailles dans un **terminal** (PowerShell, invite de commandes, ou terminal intégré de VS Code / Thonny) : tu lances chaque script avec `python nom_du_fichier.py`.

Exemple après une lettre trouvée :

![Exemple de sortie console — pendu chapitre 1](/images/blog/lot15/pendu-console-exemple.png)

*Capture pédagogique du rendu terminal pour ce tutoriel (exécution locale).*

## 1. Règles qu’on code

- Mot en **lettres majuscules** sans accent pour simplifier (tu pourras normaliser plus tard).
- **7 erreurs** max avant défaite (nombre classique du dessin du pendu).
- Une lettre déjà proposée ne doit **pas** être rejouée (ou on l’ignore sans pénalité — choisis et documente).

## 2. Représenter les lettres trouvées

Une astuce simple : construire une liste ou une chaîne du même **longueur** que le mot, avec `_` ou `-` pour les lettres inconnues.

```python
mot = "ROBOT"
masque = ["_"] * len(mot)  # ['_', '_', '_', '_', '_']
```

Quand le joueur propose `O` :

```python
for i, lettre in enumerate(mot):
    if lettre == "O":
        masque[i] = "O"
print(" ".join(masque))   # _ O _ O _
```

## 3. Lettres déjà essayées

Un **`set`** (ensemble) convient parfaitement : test d’appartenance en **O(1)** en moyenne.

```python
essayees = set()
c = input("Une lettre : ").strip().upper()
if len(c) != 1 or not c.isalpha():
    print("Une seule lettre.")
elif c in essayees:
    print("Déjà proposée.")
else:
    essayees.add(c)
```

## 4. Une itération de jeu (sans boucle infinie encore)

1. Afficher le masque et le nombre de vies restantes.
2. Lire une lettre valide.
3. Si la lettre est **dans** le mot, mettre à jour le masque ; sinon **vie - 1**.
4. Tester victoire (`'_' not in masque`) ou défaite (`vies == 0`).

## Exercices

1. Avec `mot = "CODE"`, simule à la main deux tours : `C` puis `X`.
2. Écris une fonction `mot_termine(masque)` qui retourne `True` si plus aucun `_`.
3. Compte combien de lettres **distinctes** contient `"BATAILLE"` (résultat attendu : 6).

## Suite

[Partie 2 — Charger une liste de mots depuis un fichier texte](/python-pendu-2-mots-depuis-fichier/). Exemple de fichier fourni sur le site : `/examples/mots-pendu.txt` (à copier à côté de ton script en local).

## Script complet du chapitre

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Pendu — Chapitre 1/6 : mot masque, une lettre, mise a jour (sans boucle infinie).
Lancer : python pendu_chapitre_01.py
"""

VIES_INIT = 7


def main():
    mot = "ROBOT"
    masque = ["_"] * len(mot)
    essayees = set()
    vies = VIES_INIT

    print("Mot :", " ".join(masque), "| Vies :", vies)
    c = input("Une lettre : ").strip().upper()
    if len(c) != 1 or not c.isalpha():
        print("Il faut une seule lettre A-Z.")
        return
    if c in essayees:
        print("Deja proposee.")
        return
    essayees.add(c)
    trouve = False
    for i, lettre in enumerate(mot):
        if lettre == c:
            masque[i] = c
            trouve = True
    if not trouve:
        vies -= 1
    print("Apres ce coup :", " ".join(masque), "| Vies :", vies)
    print("Essayees :", " ".join(sorted(essayees)))
    if "_" not in masque:
        print("Bravo, mot trouve !")
    elif vies <= 0:
        print("Perdu ! Le mot etait :", mot)


if __name__ == "__main__":
    main()
```

## Télécharger ce chapitre

**[pendu_chapitre_01.py](/downloads/pendu/pendu_chapitre_01.py)**

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points clés</h2>
<p class="gt-section-intro">Trois repères avant de passer à la suite.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Objectif du chapitre</h3><p class="gt-point__text">Lisez le script complet en fin d’article avant de modifier votre copie.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Tester tôt</h3><p class="gt-point__text">Exécutez le fichier après chaque section pour voir la sortie console.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Série</h3><p class="gt-point__text">Gardez les noms de variables identiques au chapitre suivant.</p></div>
</div>
</section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><p>Le mot masqué et la mise à jour par lettre sont le cœur du pendu : validez ce script en console avant d’introduire un fichier de mots en <a href="/python-pendu-2-mots-depuis-fichier/">partie 2</a>.</p></section>
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Prérequis ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Python 3.10+ et les leçons du parcours indiquées en tête d’article.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Combien de temps ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Comptez 30 à 45 minutes pour lire, coder et tester le script du chapitre.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Et la suite ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Suivez le lien « Suite » ou « Next » en fin d’article — chaque chapitre s’appuie sur le précédent.</p></div></details></div></section>



## Amazon (partenaire)

- Python — projets et jeux

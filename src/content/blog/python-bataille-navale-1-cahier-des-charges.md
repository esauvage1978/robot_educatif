---
title: "Bataille navale Python (1/6) : cahier charges données"
description: "Bataille navale Python (1/6) : règles simplifiées, grille 10×10, tailles des navires et structures de données — cahier des charges avant le code."
pubDate: 2026-03-29
updatedDate: "2026-10-13"
heroImage: "../../assets/lot2/python-input-console.webp"
faqSchema:
  - question: "Quelle taille de grille pour cette bataille navale console ?"
    answer: "10×10 cases, colonnes A–J et lignes 1–10 : assez grande pour cinq navires sans rallonger chaque partie à l’infini."
  - question: "Combien de navires et quelles longueurs ?"
    answer: "Cinq bateaux : longueurs 5, 4, 3, 3 et 2 cases — à placer sans chevauchement en partie 3."
  - question: "Liste de listes ou autre structure pour la mer ?"
    answer: "Une grille 2D de caractères (~ eau, X bateau) reste lisible à l’affichage console."
  - question: "Faut-il deux grilles par joueur ?"
    answer: "Oui : une grille défense et une grille radar pour les tirs — détaillé en chapitre 2."
series: Bataille navale
seriesOrder: 1
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Parcours Python (bases)"
    href: "/programmation/python/"
  - title: "Partie 2 — grille et affichage"
    href: "/python-bataille-navale-2-grille-et-affichage/"
categories:
  - "Python"
  - "Programmation"
  - "Bataille navale"
  - "Projet"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>On fixe le <strong>cahier des charges</strong> de la bataille navale console : grille <strong>10×10</strong>, cinq navires, deux grilles par joueur et symboles d’affichage — avant le code Python.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-bataille-navale-1-cahier-des-charges.webp" alt="Bataille navale Python — cahier des charges" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Chapitre 1 : quatre décisions avant le script téléchargeable.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Listes, boucles et input du parcours Python.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Règles</h3><p class="gt-point__text">Écrivez touche, coulé et victoire avant de coder les tirs.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Symboles</h3><p class="gt-point__text">Même alphabet ~ . X # sur tout le projet.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Script</h3><p class="gt-point__text">Le chapitre 1 valide constantes et nouvelle_grille().</p></div>
</div>
</section>

Ce projet s’étale sur **six articles**. Tu vas coder une **bataille navale** jouable au **terminal**, en réutilisant ce que tu as vu dans le [parcours Python](/programmation/python/) : listes, boucles, `input`, fonctions, conditions. Quand le jeu tourne, tu peux le porter sur un [mBot2 Makeblock](/go/az-fr-1aa86e758c/) ou un [Raspberry Pi 5](/go/az-fr-7dc730fd5d/) pour afficher la grille sur un écran ou piloter des LEDs.

**Niveau conseillé** : à l’aise jusqu’aux articles sur les [listes](/python-listes-et-chaines/) et idéalement les [fichiers](/python-fichiers-texte/) (optionnel pour sauvegarder une partie plus tard).

![Console Python](../../assets/programmation/python-terminal.svg)

## 1. Règles qu’on fixe pour le code

On se donne des règles **claires** (tu pourras les modifier ensuite) :

- Grille **10 × 10** (lignes `0` à `9`, colonnes `0` à `9`).
- Cinq navires, longueurs **5, 4, 3, 3, 2** cases (comme dans beaucoup de boîtes classiques).

Pourquoi **10×10** plutôt qu’une mer 8×8 ou 12×12 ? C’est le format des jeux de société les plus répandus : assez grand pour placer cinq navires sans les coller tous au centre, assez petit pour que la console reste lisible et qu’une partie à deux humains tienne en **20–30 minutes**. Une grille plus petite rend les tirs aléatoires trop meurtriers ; une plus grande rallonge les boucles `for` à chaque affichage sans apprendre davantage sur les listes 2D.
- Les bateaux sont **en ligne droite**, **horizontaux** ou **verticaux**, sans chevauchement, **sans** coller par le côté si tu veux la règle « case d’eau entre deux bateaux » — pour commencer, on autorise le **contact côte à côte** (plus simple à coder) ; tu pourras ajouter une condition « une case d’écart » plus tard.
- À chaque tour, un joueur annonce une case : **touché** ou **manqué** ; si **toutes** les cases d’un navire sont touchées, on annonce **coulé**.
- La partie s’arrête quand **tous** les navires d’un camp sont coulés.

## 2. Deux grilles par joueur

Chaque joueur manipule en pratique :

1. **Sa grille « défense »** : où sont **ses** bateaux et où l’adversaire a tiré (eau touchée ou navire touché).
2. **Sa grille « radar »** (souvent séparée) : ce qu’il sait sur la zone adverse — cases **pas encore jouées**, **à l’eau**, **touchées**.

Pour l’apprentissage, on représente les deux par des **listes de listes** (matrices), même taille que la mer.

## 3. Symboles (convention du projet)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Symbole</th>
<th scope="col">Grille défense (mes bateaux)</th>
</tr></thead><tbody>
<tr>
<td data-label="Symbole"><span class="td-val"><code>.</code></span></td>
<td data-label="Grille défense (mes bateaux)"><span class="td-val">eau vide</span></td>
</tr>
<tr>
<td data-label="Symbole"><span class="td-val"><code>#</code></span></td>
<td data-label="Grille défense (mes bateaux)"><span class="td-val">partie de navire <strong>non touchée</strong></span></td>
</tr>
<tr>
<td data-label="Symbole"><span class="td-val"><code>X</code></span></td>
<td data-label="Grille défense (mes bateaux)"><span class="td-val">navire <strong>touché</strong></span></td>
</tr>
<tr>
<td data-label="Symbole"><span class="td-val"><code>o</code></span></td>
<td data-label="Grille défense (mes bateaux)"><span class="td-val">tir adverse dans l’<strong>eau</strong> (manqué)</span></td>
</tr>
</tbody>
</table>
</div>

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Symbole</th>
<th scope="col">Grille radar (ce que je sais chez l’ennemi)</th>
</tr></thead><tbody>
<tr>
<td data-label="Symbole"><span class="td-val"><code>?</code></span></td>
<td data-label="Grille radar (ce que je sais chez l’ennemi)"><span class="td-val">case non encore ciblée</span></td>
</tr>
<tr>
<td data-label="Symbole"><span class="td-val"><code>O</code></span></td>
<td data-label="Grille radar (ce que je sais chez l’ennemi)"><span class="td-val">tir <strong>manqué</strong> (confirmé)</span></td>
</tr>
<tr>
<td data-label="Symbole"><span class="td-val"><code>X</code></span></td>
<td data-label="Grille radar (ce que je sais chez l’ennemi)"><span class="td-val">tir <strong>touché</strong> (au moins une partie de navire)</span></td>
</tr>
</tbody>
</table>
</div>

Le radar ne montre pas où sont les `#` cachés : seulement tes propres tirs.

## 4. Repérer un navire dans la mémoire

En plus de la grille, il est très pratique de stocker chaque bateau comme la **liste de ses coordonnées** `(ligne, colonne)`. Exemple pour un torpilleur vertical en `(2,3)`, `(3,3)` :

```python
torpilleur = [(2, 3), (3, 3)]
flotte = [
    [(0, 0), (0, 1), (0, 2), (0, 3), (0, 4)],  # longueur 5
    # ... autres bateaux
]
```

Quand l’adversaire tire sur `(2, 3)`, tu marques cette case comme touchée sur la grille **et** tu peux vérifier si **toutes** les cases de `torpilleur` sont touchées → **coulé**.

Nous implémenterons cette logique aux [parties 4 et 5](/python-bataille-navale-4-tirs-et-marques/).

## 5. Constantes utiles dès maintenant

Tu peux déjà créer un fichier `constantes.py` ou en-tête de ton futur `bataille.py` :

```python
TAILLE = 10
LONGUEURS_NAVIRES = [5, 4, 3, 3, 2]

VIDE = "."
NAVIRE = "#"
TOUCHE = "X"
MANQUE_DEFENSE = "o"

RADAR_INCONNU = "?"
RADAR_MANQUE = "O"
RADAR_TOUCHE = "X"
```

## 6. Ce que tu peux faire avant la partie 2

Sans encore afficher joliment la grille :

1. Crée une liste de listes `10 × 10` remplie de `VIDE`.
2. Vérifie avec un petit `print` d’une ligne (ou deux) que `len(grille) == 10` et `len(grille[0]) == 10`.

## Suite

[Partie 2 — Grille, affichage et coordonnées « style A1 »](/python-bataille-navale-2-grille-et-affichage/) : fonctions pour créer la mer, l’afficher au terminal et convertir `B7` en indices.

## Script complet du chapitre

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Bataille navale — Chapitre 1/6 : constantes et grilles vides (verification).
Lancer : python bataille_chapitre_01.py
"""

TAILLE = 10
LONGUEURS_NAVIRES = [5, 4, 3, 3, 2]

VIDE = "."
NAVIRE = "#"
TOUCHE = "X"
MANQUE_DEFENSE = "o"

RADAR_INCONNU = "?"
RADAR_MANQUE = "O"
RADAR_TOUCHE = "X"


def nouvelle_grille_defense():
    return [[VIDE for _ in range(TAILLE)] for _ in range(TAILLE)]


def nouvelle_grille_radar():
    return [[RADAR_INCONNU for _ in range(TAILLE)] for _ in range(TAILLE)]


def main():
    g = nouvelle_grille_defense()
    assert len(g) == TAILLE and len(g[0]) == TAILLE
    r = nouvelle_grille_radar()
    nb_inconnues = sum(row.count(RADAR_INCONNU) for row in r)
    assert nb_inconnues == TAILLE * TAILLE
    print("OK — grille defense", TAILLE, "x", TAILLE, "remplie de", repr(VIDE))
    print("OK — radar :", nb_inconnues, "cases", repr(RADAR_INCONNU))
    print("Navires a placer (longueurs) :", LONGUEURS_NAVIRES)


if __name__ == "__main__":
    main()
```

## Télécharger ce chapitre

**[bataille_chapitre_01.py](/downloads/bataille-navale/bataille_chapitre_01.py)** — même contenu que le bloc ci-dessus.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Ce chapitre fige grille, flotte et symboles avant l’affichage et les tirs. Téléchargez bataille_chapitre_01.py puis passez à la partie 2 pour dessiner la mer dans le terminal.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Quelle taille de grille pour cette bataille navale console ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>10×10, colonnes A–J : cinq navires sans partie interminable.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Combien de navires et quelles longueurs ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Cinq bateaux : 5, 4, 3, 3 et 2 cases.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Liste de listes ou autre structure pour la mer ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Grille 2D de caractères lisible à l’affichage.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Faut-il deux grilles par joueur ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Oui : défense et radar — chapitre 2.</p></div>
</details>
</div>
</section>

## Amazon (partenaire)

Des recueils « jeux en Python » ou le [livre structures de données](/go/az-fr-7228657cbb/) peuvent inspirer des variantes, mais la série [Bataille navale](/programmation/bataille-navale/) sur ce site suffit pour aller jusqu’au jeu complet en six chapitres. Pour relier le terminal au monde physique après la série, voir [robots programmables en Python](/robot-programmable-python/).

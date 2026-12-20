---
title: "Bataille navale Python (4/6) : tirs et marques grilles"
description: "Appliquer un tir sur la grille défense adverse, mettre à jour radar et défense ; interdire de rejouer la même case."
pubDate: 2026-03-29
updatedDate: 2026-11-02
series: Bataille navale
seriesOrder: 4
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 3 — placement"
    href: "/python-bataille-navale-3-placement-bateaux/"
  - title: "Partie 5 — coulé et victoire"
    href: "/python-bataille-navale-5-coule-et-victoire/"
categories:
  - "Python"
  - "Programmation"
  - "Bataille navale"
  - "Projet"
heroImage: "../../assets/programmation/bandeau-bataille-navale.svg"
faqSchema:
  - question: "À qui s’adresse ce tutoriel ?"
    answer: "Ce guide s’adresse aux débutants ou intermédiaires qui suivent Bataille navale Python (4/6) : tirs et marques grilles étape par étape sur Robot Éducatif."
  - question: "Faut-il tout installer d’un coup ?"
    answer: "Non : validez chaque étape avant de passer à la suite."
  - question: "Où trouver de l’aide ?"
    answer: "Relisez les leçons liées ci-dessous ou utilisez le formulaire en bas d’article."
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Bataille navale Python (4/6) : tirs et marques grilles</strong> — Appliquer un tir sur la grille défense adverse, mettre à jour radar et défense ; interdire de rejouer la même case.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-bataille-navale-4-tirs-et-marques.webp" alt="Bataille navale Python (4/6) : tirs et marques grilles" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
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


<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/bataille-navale/">Série Bataille navale</a> · Partie 4/6</nav>

> **Série Bataille navale (4/6)** — [Sommaire de la série](/programmation/bataille-navale/) · [Partie 3](/python-bataille-navale-3-placement-bateaux/) · [Partie 5](/python-bataille-navale-5-coule-et-victoire/)

Tu as une **flotte** posée sur une grille défense ([partie 3](/python-bataille-navale-3-placement-bateaux/)). Cet article décrit ce qui se passe quand un joueur **tire** sur une case `(ligne, colonne)`. Si tu débutes en Python, revois d’abord [listes et chaînes](/python-listes-et-chaines/) et [conditions if/else](/python-conditions-if-else/).

![Grille radar et défense après plusieurs tirs](/images/illustrations/python-bataille-navale-4-tirs-et-marques.webp)

## 1. Côté défenseur : mettre à jour *ma* grille

Rappel des symboles ([partie 1](/python-bataille-navale-1-cahier-des-charges/)) :

- `#` → `X` si un navire est touché à cette case.
- `.` → `o` si l’adversaire tire dans l’eau (sur *ta* grille on note le manqué).

```python
VIDE = "."
NAVIRE = "#"
TOUCHE = "X"
MANQUE_DEFENSE = "o"

def appliquer_tir_defense(grille_defense, ligne, col):
    cell = grille_defense[ligne][col]
    if cell == NAVIRE:
        grille_defense[ligne][col] = TOUCHE
        return "touche"
    if cell == VIDE:
        grille_defense[ligne][col] = MANQUE_DEFENSE
        return "manque"
    # déjà joué (# impossible si bien géré, X ou o = re-tir)
    return "deja"
```

En **jeu sérieux**, tu refuses un tir sur une case déjà `X` ou `o` : retourne `"deja"` **avant** de modifier, ou teste le radar du tireur.

## 2. Côté attaquant : mettre à jour le radar

Le radar ne connaît pas les `#` cachés : seulement `?`, `O`, `X`.

```python
RADAR_INCONNU = "?"
RADAR_MANQUE = "O"
RADAR_TOUCHE = "X"

def appliquer_tir_radar(grille_radar, ligne, col, resultat):
    if grille_radar[ligne][col] != RADAR_INCONNU:
        return False  # case déjà jouée côté attaquant
    if resultat == "touche":
        grille_radar[ligne][col] = RADAR_TOUCHE
    elif resultat == "manque":
        grille_radar[ligne][col] = RADAR_MANQUE
    else:
        return False
    return True
```

Le **défenseur** annonce `touche` / `manque` (et bientôt `coule` — [partie 5](/python-bataille-navale-5-coule-et-victoire/)) ; le **tireur** met à jour **son** radar en conséquence.

## 3. Enchaînement minimal dans une fonction `tour`

```python
def executer_tir(grille_defense_cible, grille_radar_tireur, ligne, col):
    if grille_radar_tireur[ligne][col] != RADAR_INCONNU:
        return "case_deja_jouee"

    etat = grille_defense_cible[ligne][col]
    if etat in (TOUCHE, MANQUE_DEFENSE):
        return "incoherent_defenseur"

    if etat == NAVIRE:
        grille_defense_cible[ligne][col] = TOUCHE
        appliquer_tir_radar(grille_radar_tireur, ligne, col, "touche")
        return "touche"

    grille_defense_cible[ligne][col] = MANQUE_DEFENSE
    appliquer_tir_radar(grille_radar_tireur, ligne, col, "manque")
    return "manque"
```

Adapte si tu préfères **ne pas** exposer l’état interne du défenseur au tireur (en vrai jeu papier, le défenseur répond sans montrer sa grille).

## 4. Règle « même joueur rejoue après touché » (option)

Version classique : après un **touché**, le même joueur **rejoue** jusqu’à un manqué. C’est une simple condition dans ta boucle de partie ([partie 6](/python-bataille-navale-6-jeu-complet/)) : si `executer_tir` retourne `touche`, ne pas changer de joueur.

## Exercices

1. Crée deux grilles mini **3×3** à la main, simule trois tirs et affiche défense + radar après chaque coup.
2. Écris une fonction `tir_valide(radar, ligne, col)` qui vaut `True` seulement si la case est encore `?`.
3. Provoque un tir **deux fois** sur la même case : ton programme doit refuser ou afficher un message clair.

## Pièges fréquents sur cette partie

- **Indices hors grille** : teste `0 <= ligne < TAILLE` avant d’accéder aux listes ; sinon `IndexError` au milieu de la partie.
- **Double tir** : sans `tir_valide`, un joueur peut rejouer la même case ; le radar ne bouge plus mais votre boucle de tour peut sembler « bloquée ».
- **Désynchronisation** : chaque tir doit mettre à jour la grille **défense** (côté cible) et le **radar** (côté tireur) dans la même fonction.
- **Règle touché** : si le même joueur rejoue après un touché, affichez-le dans le message de tour pour éviter les malentendus à deux sur un clavier.

## Suite

[Partie 5 — Détecter « coulé » et la fin de partie](/python-bataille-navale-5-coule-et-victoire/).

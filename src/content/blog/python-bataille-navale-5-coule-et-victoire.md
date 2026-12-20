---
title: "Bataille navale en Python (5/6) — coulé et victoire"
description: "Détecter un navire coulé et la victoire : parcourir la flotte, comparer les cases touchées, terminer la partie. Série console Python."
shareDescription: "Parcourir la flotte pour savoir si un navire est entièrement touché ; tester si tous les navires sont coulés."
pubDate: 2026-03-29
updatedDate: 2026-11-03
heroImage: "../../assets/blog-heroes/python-boucles-for-while.webp"
faqSchema:
  - question: "Quelle différence entre touché et coulé ?"
    answer: "Touché : une case du navire est X. Coulé : toutes les cases de ce navire sont X sur la grille défense."
  - question: "Dois-je parcourir toute la flotte à chaque tir ?"
    answer: "Pour cinq petits navires, oui — lisible. Plus tard un compteur par navire suffit."
  - question: "Qui gagne quand tous_coules est vrai ?"
    answer: "L’adversaire qui a tiré : votre flotte est entièrement détruite."
series: Bataille navale
seriesOrder: 5
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Hub bataille navale"
    href: "/programmation/bataille-navale/"
  - title: "Partie 4 — tirs"
    href: "/python-bataille-navale-4-tirs-et-marques/"
  - title: "Partie 6 — jeu complet"
    href: "/python-bataille-navale-6-jeu-complet/"
categories:
  - "Python"
  - "Programmation"
  - "Bataille navale"
  - "Projet"
---
<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/bataille-navale/">Série Bataille navale</a> · Partie 5/6 — coulé et victoire</nav>

> **Réponse directe** — Après un tir **touché** ([partie 4](/python-bataille-navale-4-tirs-et-marques/)), testez si **toutes** les cases du navire sont marquées `X` sur la grille **défense** (`navire_coule`). Si **chaque** navire de la flotte est coulé, la partie est perdue pour le défenseur (`tous_coules`).

Après un tir **touché**, il faut savoir si le navire est **coulé** (toutes ses cases sont `X` sur la grille défense) et si la **flotte entière** est détruite.

![Grille

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Après un tir <strong>touché</strong>, <code>navire_coule</code> vérifie toutes les cases du navire ; <code>tous_coules</code> termine la partie quand chaque navire de la flotte est coulé.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-bataille-navale-5-coule-et-victoire.webp" alt="Bataille navale : navire coulé et victoire" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="gt-points-title">Les points à vérifier</h2><ul><li>navire_contenant après un touché</li><li>Toutes les cases X pour coulé</li><li>tous_coules sur la flotte défense</li></ul></section>

![Grille
 avec un navire coulé et message de victoire](/images/illustrations/python-bataille-navale-5-coule-et-victoire.webp)

<p class="image-credit">Crédit : illustration du site — navire coulé sur grille océan</p>

## 1. Une flotte = liste de navires

Chaque navire est une **liste de coordonnées** `(ligne, col)` enregistrée au [placement](/python-bataille-navale-3-placement-bateaux/).

```python
TOUCHE = "X"

def navire_coule(grille_defense, coords_navire):
    for ligne, col in coords_navire:
        if grille_defense[ligne][col] != TOUCHE:
            return False
    return True
```

Juste après un tir qui touche, appelle `navire_coule` **uniquement** pour le navire qui **contient** cette case (voir §2).

## 2. Trouver quel navire a été touché

```python
def navire_contenant(flotte, ligne, col):
    for navire in flotte:
        if (ligne, col) in navire:
            return navire
    return None
```

Si `None`, soit erreur de logique, soit coordonnée hors navires (ne devrait pas arriver si le tir était sur `#` ou déjà `X` cohérent).

## 3. Message après le tir

```python
def resultat_tir_complet(grille_defense, flotte, ligne, col):
    # suppose : la case vient d'être marquée TOUCHE
    nav = navire_contenant(flotte, ligne, col)
    if nav is None:
        return "touche"  # ou erreur
    if navire_coule(grille_defense, nav):
        return "coule"
    return "touche"
```

En français oral : « touché » puis éventuellement « coulé ».

## 4. Partie terminée ?

Compte le nombre de navires coulés, ou vérifie que **chaque** navire est coulé :

```python
def tous_coules(grille_defense, flotte):
    for navire in flotte:
        if not navire_coule(grille_defense, navire):
            return False
    return True
```

Dès que `tous_coules` est vrai pour **ta** flotte, l’**adversaire** a gagné.

## 5. Optimisation (optionnelle)

Pour éviter de parcourir toute la flotte à chaque tir, tu peux maintenir un **compteur de cases touchées** par navire (dictionnaire `id_navire -> touches`). Pour 5 petits navires, le parcours direct suffit largement.

## Exercices

1. Construis à la main une flotte d’**un** torpilleur de 2 cases sur une grille 5×5 ; simule deux tirs sur la même navire et vérifie `navire_coule` après le second.
2. Ajoute un troisième tir sur une **autre** case du même navire (si mal placé) pour tester ta robustesse.
3. Écris `nombre_navires_coules(grille, flotte)` qui retourne un entier entre 0 et 5.

## Suite

[Partie 6 — Assembler la boucle de jeu (2 joueurs ou IA)](/python-bataille-navale-6-jeu-complet/) · [Hub bataille navale](/programmation/bataille-navale/) · [Parcours Python](/programmation/python/)

## Script complet du chapitre

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Bataille navale — Chapitre 5/6 : coule et flotte entiere.
Lancer : python bataille_chapitre_05.py
"""

import random

TAILLE = 10
VIDE = "."
NAVIRE = "#"
TOUCHE = "X"
MANQUE_DEFENSE = "o"
RADAR_INCONNU = "?"
RADAR_MANQUE = "O"
RADAR_TOUCHE = "X"
LONGUEURS_NAVIRES = [5, 4, 3, 3, 2]


def nouvelle_grille_defense():
    return [[VIDE for _ in range(TAILLE)] for _ in range(TAILLE)]


def nouvelle_grille_radar():
    return [[RADAR_INCONNU for _ in range(TAILLE)] for _ in range(TAILLE)]


def lettre_ligne(i):
    return chr(ord("A") + i)


def afficher_grille_lettres(grille, titre="Grille"):
    print(titre)
    print("    " + " ".join(str(c + 1) for c in range(TAILLE)))
    for i, ligne in enumerate(grille):
        print(f"{lettre_ligne(i):2}  " + "  ".join(cell for cell in ligne))


def parser_case(texte):
    texte = texte.strip().upper().replace(" ", "")
    if len(texte) < 2:
        raise ValueError("Trop court (ex. B7)")
    lettre = texte[0]
    chiffres = texte[1:]
    derniere = chr(ord("A") + TAILLE - 1)
    if not ("A" <= lettre <= derniere):
        raise ValueError(f"Ligne A–{derniere}")
    ligne = ord(lettre) - ord("A")
    colonne = int(chiffres) - 1
    if not (0 <= colonne < TAILLE):
        raise ValueError(f"Colonne 1–{TAILLE}")
    return ligne, colonne


def cases_libres(grille, cases):
    for ligne, col in cases:
        if not (0 <= ligne < TAILLE and 0 <= col < TAILLE):
            return False
        if grille[ligne][col] != VIDE:
            return False
    return True


def cases_navire(debut_ligne, debut_col, longueur, horizontal):
    coords = []
    for k in range(longueur):
        if horizontal:
            coords.append((debut_ligne, debut_col + k))
        else:
            coords.append((debut_ligne + k, debut_col))
    return coords


def placer_navire(grille, coords):
    for ligne, col in coords:
        grille[ligne][col] = NAVIRE


def essayer_placer(grille, debut_ligne, debut_col, longueur, horizontal):
    coords = cases_navire(debut_ligne, debut_col, longueur, horizontal)
    if not cases_libres(grille, coords):
        return None
    placer_navire(grille, coords)
    return coords


def placement_aleatoire(grille):
    flotte = []
    for L in LONGUEURS_NAVIRES:
        for _ in range(5000):
            h = random.choice([True, False])
            i = random.randrange(TAILLE)
            j = random.randrange(TAILLE)
            coords = essayer_placer(grille, i, j, L, h)
            if coords:
                flotte.append(coords)
                break
        else:
            raise RuntimeError("Placement aleatoire impossible.")
    return flotte


def executer_tir(grille_defense_cible, grille_radar_tireur, ligne, col):
    if grille_radar_tireur[ligne][col] != RADAR_INCONNU:
        return "deja"
    etat = grille_defense_cible[ligne][col]
    if etat in (TOUCHE, MANQUE_DEFENSE):
        return "incoherent"
    if etat == NAVIRE:
        grille_defense_cible[ligne][col] = TOUCHE
        grille_radar_tireur[ligne][col] = RADAR_TOUCHE
        return "touche"
    grille_defense_cible[ligne][col] = MANQUE_DEFENSE
    grille_radar_tireur[ligne][col] = RADAR_MANQUE
    return "manque"


def navire_coule(grille_defense, coords_navire):
    for ligne, col in coords_navire:
        if grille_defense[ligne][col] != TOUCHE:
            return False
    return True


def navire_contenant(flotte, ligne, col):
    for navire in flotte:
        if (ligne, col) in navire:
            return navire
    return None


def tous_coules(grille_defense, flotte):
    for navire in flotte:
        if not navire_coule(grille_defense, navire):
            return False
    return True


def message_apres_tir(grille_defense, flotte, ligne, col, code):
    if code != "touche":
        return code
    nav = navire_contenant(flotte, ligne, col)
    if nav is None:
        return "touche"
    if navire_coule(grille_defense, nav):
        return "coule"
    return "touche"


def demo_coule():
    random.seed(42)
    g = nouvelle_grille_defense()
    flotte = placement_aleatoire(g)
    r = nouvelle_grille_radar()
    for _ in range(80):
        if tous_coules(g, flotte):
            print("Toute la flotte est coulee.")
            break
        li = random.randrange(TAILLE)
        co = random.randrange(TAILLE)
        if r[li][co] != RADAR_INCONNU:
            continue
        code = executer_tir(g, r, li, co)
        msg = message_apres_tir(g, flotte, li, co, code)
        if code == "touche":
            print(lettre_ligne(li) + str(co + 1), "->", msg)
        if msg == "coule":
            print(">>> Un navire est coule !")
    afficher_grille_lettres(r, "Radar fin de demo")


def main():
    demo_coule()


if __name__ == "__main__":
    main()
```

## Télécharger ce chapitre

**[bataille_chapitre_05.py](/downloads/bataille-navale/bataille_chapitre_05.py)**

## Pour aller plus loin (sans matériel robot)

- [Conditions if/else en Python](/python-conditions-if-else/)
- [Listes et boucles for](/python-boucles-for-while/)
- [Hub programmation](/programmation/)
- [Robots programmables Python](/robot-programmable-python/) (guide achat, hors série console)

## Débogage rapide

Si un navire reste « à flot » alors que toutes ses cases sont marquées `X`, imprimez `navire_contenant(grille, li, co)` après chaque touché et vérifiez que `navire_coule` parcourt **toutes** les cases de la flotte, pas seulement la dernière. Si `tous_coules` ne se déclenche jamais, comptez combien de navires ont encore une case `#` sur la grille défense — souvent une case oubliée lors du placement manuel en partie 3. Un `assert navire_coule(...)` sur un torpilleur artificiel (deux cases) isole la logique avant d’enchaîner les tirs aléatoires de `demo_coule()`.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Validez <code>navire_coule</code> à la main sur un torpilleur de deux cases avant la <a href="/python-bataille-navale-6-jeu-complet/">partie 6</a>.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Touché vs coulé ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Une case X vs tout le navire.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Parcourir la flotte ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>OK pour cinq navires.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">tous_coules ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Victoire adverse.</p></div></details></div></section>
<p class="affiliate-footer">Liens partenaires (sidebar série) : <a href="/go/az-fr-1aa86e758c/">mBot2</a> · <a href="/go/az-fr-7dc730fd5d/">Raspberry Pi 5</a> · <a href="/go/az-fr-051fc1178c/">CyberPi</a></p>

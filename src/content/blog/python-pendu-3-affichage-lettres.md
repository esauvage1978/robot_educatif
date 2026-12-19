---
title: "Le pendu en Python (3/6) — affichage, lettres et pendu ASCII"
description: "Présenter clairement masque et vies ; tri des lettres essayées ; dessiner le pendu avec une liste de chaînes."
pubDate: 2026-03-29
updatedDate: 2026-03-28
heroImage: "../../../public/images/illustrations/python-pendu-3-affichage-lettres.webp"
series: Le pendu
seriesOrder: 3
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 2 — fichier de mots"
    href: "/python-pendu-2-mots-depuis-fichier/"
  - title: "Partie 4 — boucle de partie"
    href: "/python-pendu-4-boucle-partie/"
categories:
  - "Python"
  - "Programmation"
  - "Pendu"
  - "Projet"
faqSchema:
  - question: "Une lettre déjà jouée ?"
    answer: "Message court, pas de nouvelle erreur."
  - question: "Majuscules ?"
    answer: "Normalisez en .upper() pour la comparaison."
  - question: "Accents ?"
    answer: "Gardez le mot tel quel dans le fichier ; saisie en majuscules."

---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Affichez le mot masqué et les lettres essayées ; refusez les doublons avant la boucle de partie.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-pendu-3-affichage-lettres.webp" alt="python-pendu-3-affichage-lettres" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points">
<h2 id="points">Points clés à retenir</h2>
<ul>
<li><strong>Mot masqué</strong> avec underscores ou set de lettres trouvées.</li>
<li><strong>Lettres essayées</strong> affichées en ordre alphabétique.</li>
<li><strong>Doublons</strong> ignorés sans pénalité.</li>
<li><strong>Prépare</strong> la boucle victoire/défaite.</li>
</ul>
</section>
Une interface **terminal** lisible change tout : le joueur voit d’un coup d’œil le **mot masqué**, ses **vies** et les lettres **déjà jouées**. Ce court article ajoute aussi un **pendu ASCII** progressif (optionnel mais motivant).

![Console Python](../../assets/programmation/python-terminal.svg)

## 1. En-tête de tour

```python
def afficher_etat(masque, vies, essayees):
    print("\n" + " ".join(masque))
    print(f"Vies : {vies}")
    print("Lettres essayées :", " ".join(sorted(essayees)))
```

`sorted(essayees)` transforme l’ensemble en liste triée pour l’affichage.

## 2. Étapes du pendu (7 erreurs → 7 dessins)

Stocke **7** chaînes multilignes dans une liste `PENDU_ETAPES[0]` … `PENDU_ETAPES[6]` : à l’étape `k`, affiche `PENDU_ETAPES[k]` où `k = erreurs` (de 0 à 6). Tu peux commencer par un dessin minimal :

```python
PENDU_ETAPES = [
    "",
    " O ",
    " O\n | ",
    " O\n/| ",
    " O\n/|\\\n",
    " O\n/|\\\n/",
    " O\n/|\\\n/ \\",
]
```

Chaque chaîne peut utiliser des **sauts de ligne** `\n`. Teste avec `print(etape)`.

## 3. Cohérence erreurs / vies

Si tu pars de **7 vies** et qu’une erreur enlève 1 vie, le dessin à afficher peut être `PENDU_ETAPES[7 - vies]` (indices 0 à 6).

## Exercices

1. Dessine **à la main** sur papier les 7 étapes, puis transpose-les en chaînes.
2. Ajoute une **bordure** `===` autour de l’écran de jeu pour séparer les tours.
3. Masque le **nombre exact** de vies et affiche seulement une **barre** `█████░░` (5 blocs sur 7).

## Suite

[Partie 4 — Boucle principale et validation de la saisie](/python-pendu-4-boucle-partie/).

## Script complet du chapitre

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Pendu — Chapitre 3/6 : affichage et pendu ASCII (7 etapes).
Lancer : python pendu_chapitre_03.py
"""

import random
from pathlib import Path

BASE = Path(__file__).resolve().parent
CHEMIN_MOTS = BASE / "mots_pendu.txt"

PENDU_ETAPES = [
    "",
    " O ",
    " O\n | ",
    " O\n/| ",
    " O\n/|\\\n",
    " O\n/|\\\n/",
    " O\n/|\\\n/ \\",
]

VIES_MAX = 7


def charger_mots(chemin):
    with open(chemin, "r", encoding="utf-8") as f:
        lignes = f.read().splitlines()
    mots = [L.strip().upper() for L in lignes if L.strip()]
    if not mots:
        raise ValueError("Aucun mot dans le fichier.")
    return mots


def afficher_etat(masque, vies, essayees):
    erreurs = VIES_MAX - vies
    etape = min(erreurs, len(PENDU_ETAPES) - 1)
    if PENDU_ETAPES[etape]:
        print(PENDU_ETAPES[etape])
    print("\n" + " ".join(masque))
    print(f"Vies : {vies}")
    print("Lettres essayees :", " ".join(sorted(essayees)))


def main():
    try:
        mots = charger_mots(CHEMIN_MOTS)
    except FileNotFoundError:
        print("Place mots_pendu.txt a cote du script.")
        return
    secret = random.choice(mots)
    masque = ["_"] * len(secret)
    essayees = set()
    vies = VIES_MAX
    afficher_etat(masque, vies, essayees)
    print("(Demo : un seul affichage — la boucle arrive au chapitre 4.)")


if __name__ == "__main__":
    main()
```

## Télécharger ce chapitre

**[pendu_chapitre_03.py](/downloads/pendu/pendu_chapitre_03.py)** — avec **[mots_pendu.txt](/downloads/pendu/mots_pendu.txt)** dans le même dossier.

## Amazon (partenaire)

Des carnets d’exercices Python ou recueils de jeux console sont un complément optionnel ; la série complète [Pendu](/programmation/pendu/) sur ce site mène au projet jouable en six parties. Après l’affichage, enchaînez la [partie 4 — boucle de partie](/python-pendu-4-boucle-partie/).
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Vérifiez l’affichage console avant d’ajouter le compteur d’erreurs en partie 4.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Une lettre déjà jouée ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Message court, pas de nouvelle erreur.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Majuscules ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Normalisez en .upper() pour la comparaison.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Accents ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Gardez le mot tel quel dans le fichier ; saisie en majuscules.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>


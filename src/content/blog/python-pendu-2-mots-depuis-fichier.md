---
title: "Le pendu en Python (2/6) — mots depuis un fichier"
description: "Lire un fichier texte UTF-8, une ligne = un mot ; ignorer les lignes vides ; choisir un mot au hasard avec random."
pubDate: 2026-03-29
updatedDate: 2026-03-28
heroImage: "../../assets/programmation/bandeau-pendu.svg"
series: Le pendu
seriesOrder: 2
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 1 — cahier des charges"
    href: "/python-pendu-1-cahier-mot-masque/"
  - title: "Hub pendu (série 6 parties)"
    href: "/programmation/pendu/"
  - title: "Parcours Python"
    href: "/programmation/python/"
  - title: "Partie 3 — affichage et lettres"
    href: "/python-pendu-3-affichage-lettres/"
categories:
  - "Python"
  - "Programmation"
  - "Pendu"
  - "Projet"
faqSchema:
  - question: "À qui s’adresse ce tutoriel ?"
    answer: "Ce guide s’adresse aux débutants ou intermédiaires qui suivent Le pendu en Python (2/6) — mots depuis un fichier étape par étape sur Robot Éducatif."
  - question: "Faut-il tout installer d’un coup ?"
    answer: "Non : validez chaque étape avant de passer à la suite."
  - question: "Où trouver de l’aide ?"
    answer: "Relisez les leçons liées ci-dessous ou utilisez le formulaire en bas d’article."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Le pendu en Python (2/6) — mots depuis un fichier</strong> — Lire un fichier texte UTF-8, une ligne = un mot ; ignorer les lignes vides ; choisir un mot au hasard avec random.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-pendu-2-mots-depuis-fichier.webp" alt="Le pendu en Python (2/6) — mots depuis un fichier" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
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


Tu maîtrises le principe du [masque](/python-pendu-1-cahier-mot-masque/). Pour varier les parties, les mots viennent d’un **fichier** : une **ligne** = un **mot** (sans espaces). Tu réutilises la lecture de fichiers vue dans le [parcours fichiers](/python-fichiers-texte/) et le hub [pendu](/programmation/pendu/).

> **Réponse rapide** — Crée `mots.txt` (un mot par ligne), charge-le en **UTF-8**, filtre les lignes vides, puis `random.choice` pour tirer le mot secret. Fichier d’exemple : **`/examples/mots-pendu.txt`**.

![Terminal Python — illustration](/images/illustrations/python-pendu-2-mots-depuis-fichier.webp)

## 1. Format du fichier

Exemple (`mots.txt`) :

```text
ROBOT
PYTHON
LISTE
```

- Pas d’accents au début pour éviter les surprises d’encodage ; tu pourras ajouter `unicodedata` plus tard.
- Lignes vides : à **sauter** avec `strip()` et `if ligne:`.

## 2. Charger la liste

```python
def charger_mots(chemin):
    with open(chemin, "r", encoding="utf-8") as f:
        lignes = f.read().splitlines()
    mots = [L.strip().upper() for L in lignes if L.strip()]
    if not mots:
        raise ValueError("Aucun mot dans le fichier.")
    return mots
```

## 3. Choisir un mot au hasard

```python
import random

mots = charger_mots("mots.txt")
secret = random.choice(mots)
```

Sur ce site, un petit fichier d’exemple est disponible en statique : **`/examples/mots-pendu.txt`** — en local, copie-le dans ton dossier de travail ou adapte le chemin (voir [fichiers](/python-fichiers-texte/) et chemins relatifs).

## 4. Gestion d’erreur

Si le fichier **n’existe pas**, `FileNotFoundError` : entoure avec `try` / `except` ([erreurs](/python-erreurs-debogage/)) et affiche un message clair.

## Exercices

1. Compte le nombre de mots dans ton fichier après chargement.
2. Filtre les mots de moins de **3** lettres avant `random.choice`.
3. Demande le **chemin** du fichier avec `input()` au lancement.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Suivez les étapes dans l’ordre, testez chaque modification, puis explorez les liens ci-dessous pour aller plus loin sans vous disperser.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">À qui s’adresse ce tutoriel ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ce guide s’adresse aux débutants ou intermédiaires qui suivent Le pendu en Python (2/6) — mots depuis un fichier étape par étape sur Robot Éducatif.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il tout installer d’un coup ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : validez chaque étape avant de passer à la suite.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Où trouver de l’aide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Relisez les leçons liées ci-dessous ou utilisez le formulaire en bas d’article.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a><a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter la domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>

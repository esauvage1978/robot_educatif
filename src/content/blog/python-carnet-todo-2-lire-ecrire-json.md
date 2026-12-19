---
title: "Carnet Todo en Python (2/6) — lire et écrire du JSON"
description: "Carnet Todo Python (2/6) : lire et écrire taches.json avec json.load et json.dump, UTF-8, indent 2 et structure vide si le fichier manque."
pubDate: 2026-03-29
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
faqSchema:
  - question: "Que faire si taches.json n'existe pas encore ?"
    answer: "La fonction charger retourne une structure vide : prochain_id à 1 et liste taches vide, prête à recevoir des tâches."
  - question: "Pourquoi utiliser ensure_ascii=False et indent=2 dans json.dump ?"
    answer: "ensure_ascii=False garde les accents français dans le fichier ; indent=2 rend le JSON lisible à l'œil dans un éditeur de texte."
  - question: "Comment gérer un JSON mal formé ?"
    answer: "json.load lève JSONDecodeError : entourez avec try/except et repartez d'une base vide ou affichez un message clair à l'utilisateur."
series: Carnet Todo
seriesOrder: 2
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 1 — cahier des charges"
    href: "/python-carnet-todo-1-cahier-json/"
  - title: "Partie 3 — modèle de données"
    href: "/python-carnet-todo-3-modele-donnees/"
categories:
  - "Python"
  - "Programmation"
  - "Carnet Todo"
  - "Projet"
---
Le module **`json`** convertit entre **texte JSON** et **objets Python** (`dict`, `list`, `str`, `bool`, `int`, `float`, `None`).

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>json.load</strong> lit <code>taches.json</code> en UTF-8 ; si le fichier manque, retournez une structure vide. <strong>json.dump</strong> sauvegarde avec <code>ensure_ascii=False</code> et <code>indent=2</code>.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-1-cahier-json.webp" alt="Carnet Todo Python et fichier JSON" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

## 1. Charger

```python
import json
from pathlib import Path

def charger(chemin: Path):
    if not chemin.exists():
        return {"prochain_id": 1, "taches": []}
    with chemin.open("r", encoding="utf-8") as f:
        return json.load(f)
```

Si le fichier **n’existe pas**, retourne une structure **vide** prête à l’emploi.

## 2. Sauvegarder

```python
def sauvegarder(chemin: Path, data):
    with chemin.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
```

- **`ensure_ascii=False`** : conserve les **accents** français dans le fichier.
- **`indent=2`** : JSON **lisible** (lignes et retraits).

## 3. Erreurs possibles

- **JSON mal formé** : `json.JSONDecodeError` — tu peux afficher un message et repartir d’une base vide ([try/except](/python-erreurs-debogage/)).
- **Fichier verrouillé** ou disque plein : rare en exercice ; à garder en tête.

## 3 bis. `charger_securise` (fichier absent ou corrompu)

Pour le menu CLI des parties suivantes, centralisez la lecture :

```python
def charger_securise(chemin: Path) -> dict:
    if not chemin.exists():
        return {"prochain_id": 1, "taches": []}
    try:
        with chemin.open("r", encoding="utf-8") as f:
            return json.load(f)
    except json.JSONDecodeError:
        print("Fichier JSON illisible — nouvelle liste vide (sauvegarde l’ancien si besoin).")
        return {"prochain_id": 1, "taches": []}
```

Vous évitez qu’un `taches.json` édité à la main fasse planter tout le programme au démarrage.

## 4. pathlib (optionnel mais propre)

`Path("taches.json")` évite de mélanger les slash Windows/Unix ; `chemin.exists()` est explicite.

## Exercices

1. Crée `test.json` à la main, charge-le et affiche `type(data)`.
2. Sauvegarde un dictionnaire contenant une **liste de nombres** puis rouvre-le.
3. Simule un fichier **vide** : que fait `json.load` ? Entoure avec `try` / `except`.

## Suite

[Partie 3 — Modèle de données : ajouter une tâche, incrémenter l’id](/python-carnet-todo-3-modele-donnees/).

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points clés</h2>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">UTF-8</h3><p class="gt-point__text"><code>encoding="utf-8"</code> à l’ouverture en lecture et écriture.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Fichier absent</h3><p class="gt-point__text">Structure vide avec <code>prochain_id: 1</code> sans lever d’erreur.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">JSON invalide</h3><p class="gt-point__text"><code>charger_securise</code> + message utilisateur plutôt qu’un crash.</p></div>
</div>
</section>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Deux fonctions <code>charger</code> et <code>sauvegarder</code> suffisent pour toute la série Carnet Todo : testez-les avant d’ajouter le menu en partie 4.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Fichier absent ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Retournez prochain_id 1 et taches vide.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">ensure_ascii et indent ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Accents conservés et JSON indenté pour la lecture.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">JSON invalide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Attrapez JSONDecodeError et repartez d’une base vide.</p></div></details></div></section>

## Amazon (partenaire)

Les manuels « Python et données » ou JSON approfondissent le sujet, mais le [hub Carnet Todo](/programmation/carnet-todo/) et la leçon [fichiers texte](/python-fichiers-texte/) couvrent déjà l’essentiel pour ce projet. Un PC avec Python 3.10+ suffit ; aucun robot n’est nécessaire.

---
title: "Carnet Todo en Python (1/6) — cahier des charges et JSON"
description: "Pourquoi JSON ; structure du fichier : liste de tâches avec id, titre, fait ; objectifs du menu en ligne de commande."
pubDate: 2026-03-29
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
series: Carnet Todo
seriesOrder: 1
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Parcours Python"
    href: "/programmation/python/"
  - title: "Partie 2 — lire et écrire JSON"
    href: "/python-carnet-todo-2-lire-ecrire-json/"
categories:
  - "Python"
  - "Programmation"
  - "Carnet Todo"
  - "Projet"
---
Un **carnet Todo** en console, c’est un programme qui **ajoute**, **liste**, **coche** et **supprime** des tâches, avec une **sauvegarde** sur disque pour ne rien perdre quand tu fermes le terminal. Le format **JSON** est lisible par un humain, standard, et supporté par Python avec le module intégré **`json`**.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Pourquoi JSON ; structure du fichier : liste de tâches avec id, titre, fait ; objectifs du menu en ligne de commande.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-1-cahier-json.webp" alt="Carnet Todo en Python (1/6) — cahier des charges et JSON" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
## 1. Pourquoi JSON plutôt qu’un inventaire binaire ?

- Tu peux **ouvrir** le fichier dans un éditeur de texte et comprendre le contenu.
- Facile à **éditer** à la main en cas de besoin.
- Réutilisable plus tard pour une **appli web** ou un **mobile** qui lit le même fichier.

## 2. Structure proposée

Fichier `taches.json` :

```json
{
  "prochain_id": 3,
  "taches": [
    {"id": 1, "titre": "Finir le pendu", "fait": false},
    {"id": 2, "titre": "Courses", "fait": true}
  ]
}
```

- **`prochain_id`** : entier pour attribuer un **nouvel** `id` unique à chaque création.
- **`taches`** : liste d’**objets** (dictionnaires Python) avec au minimum `id`, `titre`, `fait`.

Tu pourras ajouter `date_creation` ou `priorite` dans une extension.

## 3. Fonctionnalités du menu (aperçu)

1. Lister les tâches (avec case à cocher visuelle `[ ]` / `[x]`).
2. Ajouter une tâche (saisie du titre).
3. Marquer comme faite / non faite (par **id**).
4. Supprimer une tâche (par **id**).
5. Quitter (sauvegarde automatique avant de sortir).

## 4. Prérequis

- [Fichiers texte](/python-fichiers-texte/) (ouverture, UTF-8).
- [Listes et dictionnaires](/python-listes-et-chaines/) — ici surtout des **dict** imbriqués.

## Exercices

1. Écris à la main un fichier JSON minimal avec **deux** tâches et valide-le sur [jsonlint.com](https://jsonlint.com) (outil en ligne).
2. Liste trois **autres** formats de sérialisation que tu connais ou as entendus (CSV, XML, etc.).
3. Réfléchis : pourquoi chaque tâche a un **`id`** plutôt que seulement un numéro de ligne ?

## Suite

[Partie 2 — Charger et enregistrer le fichier avec le module json](/python-carnet-todo-2-lire-ecrire-json/).

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points clés</h2>
<p class="gt-section-intro">Trois repères avant de passer à la suite.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Objectif du chapitre</h3><p class="gt-point__text">Lisez le script complet en fin d’article avant de modifier votre copie.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Tester tôt</h3><p class="gt-point__text">Exécutez le fichier après chaque section pour voir la sortie console.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Série</h3><p class="gt-point__text">Gardez les noms de variables identiques au chapitre suivant.</p></div>
</div>
</section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Carnet Todo en Python (1/6) </strong> — validez le script du chapitre, puis enchaînez avec la partie suivante du parcours.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Prérequis ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Python 3.10+ et les leçons du parcours indiquées en tête d’article.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Combien de temps ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Comptez 30 à 45 minutes pour lire, coder et tester le script du chapitre.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Et la suite ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Suivez le lien « Suite » ou « Next » en fin d’article — chaque chapitre s’appuie sur le précédent.</p></div></details></div></section>



## Amazon (partenaire)

- Python et données

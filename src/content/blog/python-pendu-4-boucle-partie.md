---
title: "Le pendu en Python (4/6) — boucle de partie et validation"
description: "while True avec conditions de sortie ; redemander une lettre invalide ; rejouer une partie sans redémarrer le script."
pubDate: 2026-03-29
updatedDate: 2026-11-02
heroImage: "../../assets/programmation/bandeau-pendu.svg"
series: Le pendu
seriesOrder: 4
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 3 — affichage"
    href: "/python-pendu-3-affichage-lettres/"
  - title: "Partie 5 — victoire et défaite"
    href: "/python-pendu-5-victoire-defaite/"
categories:
  - "Python"
  - "Programmation"
  - "Pendu"
  - "Projet"
faqSchema:
  - question: "À qui s’adresse ce tutoriel ?"
    answer: "Ce guide s’adresse aux débutants ou intermédiaires qui suivent Le pendu en Python (4/6) — boucle de partie et validation étape par étape sur Robot Éducatif."
  - question: "Faut-il tout installer d’un coup ?"
    answer: "Non : validez chaque étape avant de passer à la suite."
  - question: "Où trouver de l’aide ?"
    answer: "Relisez les leçons liées ci-dessous ou utilisez le formulaire en bas d’article."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Le pendu en Python (4/6) — boucle de partie et validation</strong> — while True avec conditions de sortie ; redemander une lettre invalide ; rejouer une partie sans redémarrer le script.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-pendu-4-boucle-partie.webp" alt="Le pendu en Python (4/6) — boucle de partie et validation" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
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


> **Réponse directe (novembre 2026)** — Enferme chaque partie dans une boucle `while True` avec `break` sur victoire ou défaite, et fais tourner `demander_lettre_valide()` jusqu’à obtenir **une seule lettre alphabétique jamais essayée**.

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/pendu/">Série Le pendu</a> · Partie 4/6 — boucle de partie</nav>

Tu as les **briques** ([masque](/python-pendu-1-cahier-mot-masque/), [fichier](/python-pendu-2-mots-depuis-fichier/), [affichage](/python-pendu-3-affichage-lettres/)). Il faut une **boucle** propre qui enchaîne les tours jusqu’à victoire ou défaite, sans laisser le programme planter sur une saisie bancale. Ce chapitre s’inscrit dans le [projet pendu en Python](/programmation/pendu/) (hub du parcours en six parties). Suite : [partie 5 — victoire et défaite](/python-pendu-5-victoire-defaite/).

![Boucle de jeu au pendu — illustration pédagogique](/images/illustrations/python-pendu-4-boucle-partie.webp)

## 1. Structure `while True` avec `break`

```python
while True:
    afficher_etat(masque, vies, essayees)
    if "_" not in masque:
        print("Gagné !")
        break
    if vies <= 0:
        print("Perdu ! Le mot était :", secret)
        break

    lettre = demander_lettre_valide(essayees)
    # ... mettre à jour masque / vies / essayees
```

`demander_lettre_valide` boucle **internement** jusqu’à obtenir une **nouvelle** lettre unique.

## 2. Fonction `demander_lettre_valide`

```python
def demander_lettre_valide(essayees):
    while True:
        c = input("Lettre ? ").strip().upper()
        if len(c) != 1 or not c.isalpha():
            print("Une seule lettre A-Z.")
            continue
        if c in essayees:
            print("Déjà essayée.")
            continue
        return c
```

## 3. Rejouer

Après `break`, demande `Rejouer ? (o/n)` : si oui, recharge un nouveau mot, réinitialise masque / vies / `essayees`, et relance une **nouvelle** boucle (ou place toute la partie dans une fonction `jouer_une_partie()` appelée dans une boucle externe).

## Exercices

1. Compte le **nombre de coups** (lettres valides jouées) et affiche-le en fin de partie.
2. Limite la **longueur** du mot secret entre 4 et 8 lettres en filtrant la liste chargée.
3. Mode **difficile** : seulement **5** vies — paramètre `vies_initiales` passé à `jouer_une_partie`.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Suivez les étapes dans l’ordre, testez chaque modification, puis explorez les liens ci-dessous pour aller plus loin sans vous disperser.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">À qui s’adresse ce tutoriel ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ce guide s’adresse aux débutants ou intermédiaires qui suivent Le pendu en Python (4/6) — boucle de partie et validation étape par étape sur Robot Éducatif.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il tout installer d’un coup ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : validez chaque étape avant de passer à la suite.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Où trouver de l’aide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Relisez les leçons liées ci-dessous ou utilisez le formulaire en bas d’article.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a><a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter la domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>

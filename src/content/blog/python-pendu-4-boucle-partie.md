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
  - question: "Pourquoi while True avec break au pendu ?"
    answer: "Chaque tour lit une lettre jusqu’à victoire ou vies épuisées ; break sort sans imbriquer plusieurs while."
  - question: "Compter une lettre déjà essayée comme essai ?"
    answer: "Non : demander_lettre_valide ne retourne qu’une lettre nouvelle ; seuls ces tours comptent comme coups."
  - question: "Rejouer sans redémarrer Python ?"
    answer: "Encapsulez la partie dans jouer_une_partie() et bouclez sur Rejouer ? (o/n) après break."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Chaque partie tourne dans un <strong>while True</strong> avec <strong>break</strong> sur victoire ou vies à zéro ; <code>demander_lettre_valide()</code> filtre saisies invalides et doublons avant mise à jour du masque.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-pendu-4-boucle-partie.webp" alt="Le pendu en Python (4/6) — boucle de partie et validation" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points à vérifier avant de continuer</h2>
<ul>
<li>Parties 1–3 du <a href="/programmation/pendu/">pendu</a> : masque, fichier de mots, affichage</li>
<li>Vérifier que <code>demander_lettre_valide</code> ne retourne jamais une lettre déjà dans <code>essayees</code></li>
<li>Tester <code>abc</code> et une lettre en double : le programme doit boucler sans crasher</li>
</ul>
</section>

> **Réponse directe** — Enfermez chaque partie dans une boucle `while True` avec `break` sur victoire ou défaite, et faites tourner `demander_lettre_valide()` jusqu’à obtenir **une seule lettre alphabétique jamais essayée**.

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

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>La boucle interne sur la saisie évite les plantages ; le <code>break</code> sur victoire ou défaite structure toute la partie. Enchaînez sur la <a href="/python-pendu-5-victoire-defaite/">partie 5</a> pour afficher les messages finaux et le score.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Pourquoi while True avec break au pendu ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Chaque tour lit une lettre jusqu’à fin de partie ; <code>break</code> sort proprement sans plusieurs <code>while</code> imbriqués.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Compter une lettre déjà essayée comme essai ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : seules les lettres nouvelles retournées par <code>demander_lettre_valide</code> comptent comme coups.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Rejouer sans redémarrer Python ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Placez la partie dans <code>jouer_une_partie()</code> et bouclez sur <code>Rejouer ? (o/n)</code>.</p></div></details>
</div></section>

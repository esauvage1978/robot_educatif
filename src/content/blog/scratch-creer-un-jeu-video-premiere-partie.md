---
title: "Créer un jeu sur Scratch : faire défiler un décor"
description: "Créer un jeu sur Scratch, partie 1 : dessiner un sol plus large que la scène et le faire défiler de 5 pixels avec les flèches, des variables et une borne."
pubDate: "2020-04-12"
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
updatedDate: "2026-11-12"
categories:
  - "Scratch"
  - "Activité"
  - "Jeu vidéo"
  - "À partir de 10 ans"
faqSchema:
  - question: "À qui s'adresse ce tutoriel ?"
    answer: "Ce guide s'adresse aux débutants ou intermédiaires qui suivent Créer un jeu sur Scratch : faire défiler un décor étape par étape sur le site Robot Éducatif."
  - question: "Faut-il tout installer d'un coup ?"
    answer: "Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite."
  - question: "Où trouver de l'aide ?"
    answer: "Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Créer un jeu sur Scratch : faire défiler un décor</strong> — Créer un jeu sur Scratch, partie 1 : dessiner un sol plus large que la scène et le faire défiler de 5 pixels avec les flèches, des variables et une borne.</p>
</div><div class="ans-i"><img src="/images/blog/lot11/scratch-3-interface.webp" alt="Créer un jeu sur Scratch : faire défiler un décor" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points à vérifier avant de continuer</h2>
<ul>
<li>Relire les prérequis du tutoriel</li>
<li>Tester sur une petite version avant le projet complet</li>
<li>Garder une sauvegarde de vos fichiers</li>
</ul>
</section>


Cette page est la première d’une série. Elle construit le sol d’un jeu, puis le fait défiler avec les flèches du clavier. Le personnage, les plateformes et le saut ne sont pas ici.

## 1. Avant de commencer

[Installer mBlock 5](/installer-mblock-5-sous-windows-10/), ou ouvrir [Scratch](https://scratch.mit.edu/). Avoir déjà vu la scène, le lutin et les catégories de blocs : [interface de mBlock 5](/premier-pas-avec-mblock-5/). L’[activité du carré](/activite-scratch-le-carre/) montre un premier script attaché à un lutin.

Plusieurs scripts peuvent vivre sur le même lutin, et ils tournent en parallèle. Le script affiché est celui de l’objet sélectionné (lutin ou arrière-plan).

## 2. Dessiner un sol plus large que la scène

Le sol est un **lutin**, pas un arrière-plan. L’arrière-plan n’a pas la catégorie **Mouvement**, donc il ne peut pas changer de x.

1. Dans **Objets** (ou **Sprites** si l’interface est en anglais), cliquez sur **ajouter**, puis **Peinture**.
2. Dessinez une dalle dont le dessus est d’une seule couleur sur tout le parcours.
3. S’il y a plusieurs morceaux, **convertir en bitmap** puis **vectoriser** pour n’en faire qu’un costume.
4. Dupliquez cette dalle (**Ctrl+C**, **Ctrl+V**), alignez cinq copies, sélectionnez tout (**Ctrl+A**) et fusionnez de nouveau.
5. Décalez ce bloc vers le bord droit de la zone de dessin et ajoutez une dalle. Dans la marche d’origine, la largeur passait alors à 841 pixels. Lisez le nombre affiché chez vous : c’est le vôtre.
6. Répétez jusqu’à un costume d’au moins 7 000 pixels de large. La scène Scratch fait 480 pixels : un sol plus court ne laisse presque rien à faire défiler.

## 3. Le programme

La scène va de x = −240 à x = 240. Le x du lutin est le centre du costume. Flèche droite : le sol part de 5 pixels vers la gauche. Flèche gauche : l’inverse.

### Trois variables

Dans **Variables**, créez trois variables **pour cet objet seulement** :

- `decor_largeur` : la largeur lue dans l’éditeur de costumes ;
- `decor_debut` : le x de départ ;
- `decor_fin` : le x de fin.

Quand le drapeau vert est cliqué :

1. mettre `decor_largeur` à cette largeur (7 000 dans l’exemple) ;
2. mettre `decor_debut` à `(decor_largeur / 2) − 240` ;
3. mettre `decor_fin` à `240 − (decor_largeur / 2)` ;
4. aller à x : `decor_debut`, y : 0.

Avec 7 000, le début vaut 3 260 et la fin vaut −3 260. Le bord gauche du costume coïncide alors avec le bord gauche de la scène. Ce calcul n’a pas été rejoué dans Scratch pour cette mise à jour : si le sol ne démarre pas à gauche, le signe ou la largeur lue ne correspond pas à votre costume.

### Flèches et bornes

Le bloc **et** n’exécute le mouvement que si les deux tests sont vrais. Dans **répéter indéfiniment** :

- si **flèche droite pressée** et **abscisse x > decor_fin**, **ajouter −5 à x** ;
- si **flèche gauche pressée** et **abscisse x < decor_debut**, **ajouter 5 à x**.

Contrôle : drapeau vert, le sol est à gauche. La flèche droite le décale, puis s’arrête quand x atteint `decor_fin`. La flèche gauche le ramène et s’arrête à `decor_debut`.

## 4. Continuer

Ouvrez des exemples sur [Scratch](https://scratch.mit.edu/). Sur ce site : [le carré](/activite-scratch-le-carre/), [installer mBlock 5](/installer-mblock-5-sous-windows-10/), [premier programme mBot](/mon-premier-programme-mbot/).

## FAQ

### Comment créer un jeu sur Scratch avec un décor qui défile ?

Commencez par le sol : dessinez un **lutin** plus large que la scène, au moins 7 000 pixels de large dans cette activité. Calculez ses positions de début et de fin avec des variables, puis déplacez-le de 5 pixels avec les flèches gauche et droite. Le personnage, les plateformes et le saut viennent ensuite.

### Pourquoi le sol est-il un lutin et non un arrière-plan ?

L’arrière-plan n’a pas la catégorie **Mouvement** : il ne peut pas changer de x. Un lutin, lui, se déplace vers la gauche quand on appuie sur la flèche droite, ce qui donne l’impression que le personnage avance.

### Comment empêcher le décor de sortir de la scène ?

Avec deux bornes calculées à partir de la largeur du sol : `decor_debut` pour le départ et `decor_fin` pour la fin. Le bloc **et** n’autorise le mouvement que si la flèche est pressée **et** que le sol n’a pas atteint la borne.

### Scratch ou mBlock pour cette activité ?

Les deux conviennent : mBlock reprend les blocs de Scratch, et l’activité utilise les mêmes catégories (Mouvement, Variables, Contrôle, Capteurs). Vous pouvez suivre les étapes dans [mBlock 5](/installer-mblock-5-sous-windows-10/) ou sur [Scratch](https://scratch.mit.edu/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Suivez les étapes dans l’ordre, testez chaque modification, puis explorez les liens ci-dessous pour aller plus loin sans vous disperser.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">À qui s'adresse ce tutoriel ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ce guide s'adresse aux débutants ou intermédiaires qui suivent Créer un jeu sur Scratch : faire défiler un décor étape par étape sur le site Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il tout installer d'un coup ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Où trouver de l'aide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a>
<a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter en domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>


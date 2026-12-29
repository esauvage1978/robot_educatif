---
title: "Activité Scratch : dessiner un carré, première leçon"
description: "Première activité Scratch : faire le tour d’un carré avec le lutin (avancer et tourner de 90°). Idéal pour découvrir les blocs de mouvement en 2026."
pubDate: "2020-04-10"
heroImage: "../../assets/lot1/scratch-carre-hero.png"
updatedDate: "2026-12-19"
categories:
  - "Activité"
  - "Scratch"
  - "À partir de 8 ans"
  - "mBlock"
faqSchema:
  - question: "Pourquoi mon lutin ne dessine-t-il pas de carré ?"
    answer: "Vérifiez l'angle de rotation : pour un carré, le lutin doit tourner de 90° à chaque coin. Vérifiez aussi que la distance parcourue est la même sur les quatre côtés."
  - question: "Comment dessiner un carré avec une boucle ?"
    answer: "Utilisez le bloc répéter 4 fois avec avancer de … pas puis tourner de 90°."
  - question: "Cette activité fonctionne-t-elle dans mBlock ?"
    answer: "Oui. mBlock reprend les blocs de mouvement de Scratch ; on peut ensuite programmer le mBot pour tracer le carré."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Placer le lutin en <strong>(−100, 100)</strong>, puis lui faire parcourir un carré de <strong>200 pas</strong> avec <strong>avancer</strong> + <strong>tourner de 90°</strong> (ou une boucle <em>répéter 4 fois</em>). Extension <strong>Stylo</strong> pour voir le tracé ; fichier modèle <a href="/capture/carre/carre.mblock">carre.mblock</a> fourni.</p>
</div><div class="ans-i"><img src="/images/illustrations/activite-scratch-le-carre.webp" alt="Activité Scratch : dessiner un carré, première leçon" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points à vérifier avant de continuer</h2>
<ul>
<li><a href="/installer-mblock-5-sous-windows-10/">mBlock 5</a> ou Scratch en ligne ; extension <strong>Stylo</strong> activée</li>
<li>Lutin au départ en <strong>direction 90°</strong> (regard vers la droite) pour la solution en boucle</li>
<li>Scène 480×360 : garder <strong>x</strong> entre −240 et +240, <strong>y</strong> entre −180 et +180</li>
</ul>
</section>


Première activité sur [Scratch](https://scratch.mit.edu/) / mBlock : déplacer le lutin autour d’un carré de **200 pas** de côté, d’abord avec des blocs « glisser à », puis avec une boucle.

## 1\. Prérequis

[Installer l’application mBlock 5](/installer-mblock-5-sous-windows-10/) ou scratch

S’être familiarisé avec l’[interface graphique de mBlock 5](/premier-pas-avec-mblock-5/)

## 2\. La scène en détail

La scène utilise un **plan à deux dimensions** : un **repère orthonormé** avec deux axes, **X** (horizontal) et **Y** (vertical).

Les coordonnées d’un point s’écrivent **(x, y)** : d’abord l’abscisse **x**, puis l’ordonnée **y**.

Le croisement des deux axes est l’**origine**, de coordonnées **(0, 0)** — au **centre** de la scène dans Scratch / mBlock.

![Scène mBlock avec repère et contrôles — capture tutoriel](/images/blog/premier-pas-mblock/mblock-scene-controles.png)

*La scène mBlock : le centre est (0, 0), l’axe horizontal est x, l’axe vertical est y.*

Sur une scène classique de 480 × 360 pixels, le lutin reste à l’écran si **x** reste entre **−240** et **+240**, et **y** entre **−180** et **+180**.

## 3\. Placement du lutin

Ensuite, placez le lutin aux coordonnées **(−100, 100)**.

![Placement du lutin aux coordonnées (−100, 100) dans mBlock / Scratch](/capture/carre/01-placement-lutin-moins100-100.png)

Vous pouvez **déplacer le lutin à la souris** sur la scène ou **saisir x et y** dans les champs prévus (panneau du lutin ou zone d’information selon la version).

![Saisie des coordonnées du lutin](/capture/carre/02-saisie-coordonnees-lutin.png)

## 4\. Le carré

Un carré a tous ses côté égaux et pour cette activité sa longueur est de 200 pas.

Sachant que le lutin est placé aux coordonnées (-100,100) quelles sont les coordonnées du carré ? la réponse sera donnée à la fin de ce chapitre.

Le fichier **[carre.mblock](/capture/carre/carre.mblock)** s’ouvre dans mBlock 5 (Fichier, puis Ouvrir). Il contient le script photographié ci-dessous.

![Script mBlock : quand espace est pressée, quatre blocs « glisser 1 seconde » vers (100, 100), (100, −100), (−100, −100) puis (−100, 100).](/capture/carre/03-scene-preparee-carre.png)

*Le script du fichier : espace, puis les quatre coins dans le sens des aiguilles d’une montre.*

Solution : Les coordonnées des quatre coins sont :

*   Point de départ : ( -100 , 100 )
*   Le coin en haut à droite : ( 100 , 100 )
*   celui en bas à droite : ( 100 , -100 )
*   et le dernier en bas à gauche : ( -100 , -100 )

Le lutin devra se déplacer en suivant ces lignes — à vous de programmer le parcours !

## 5\. Le programme

Quand on appuie sur la **barre espace**, le lutin parcourt les quatre côtés dans le **sens des aiguilles d’une montre** et revient au point de départ.

Les blocs sont rangés par couleur dans la colonne de gauche : bleu pour **Mouvement**, orange pour **Contrôle**, jaune pour **Événements**. Le bouton d’**extension**, en bas de cette colonne, ajoute la catégorie **Stylo**.

![Catégories de blocs dans mBlock 5](/images/blog/premier-pas-mblock/mblock-categories-blocs.png)

*Catégories de blocs. Le bouton d’extension, en bas, sert à ajouter le stylo.*

On assemble les blocs dans la zone de script, en les emboîtant les uns sous les autres. Un bloc laissé à côté des autres ne s’exécute pas.

![Zone de script vide de mBlock 5](/images/blog/premier-pas-mblock/mblock-zone-script.png)

*La zone de script, encore vide.*

### Vérifier

Appuyez sur la barre espace. Le parcours est bon si le lutin fait un tour complet, revient en (−100, 100), et si le stylo est baissé, si le trait forme un carré.

Un virage dans l’autre sens (↺ au lieu de ↻) envoie le lutin hors de la scène. Un bloc oublié dans la boucle laisse une forme ouverte. Si rien ne bouge, les blocs ne sont pas accrochés sous « quand la touche espace est pressée ».

### Solution avec les coordonnées

Le fichier **[carre.mblock](/capture/carre/carre.mblock)** contient le panda déjà placé en (−100, 100) et quatre blocs « glisser en 1 seconde à x: y: », dans cet ordre : (100, 100), (100, −100), (−100, −100), (−100, 100). Ouvrez-le avec mBlock 5, menu **Fichier**, puis **Ouvrir**.

### Solution avec le stylo et « répéter 4 fois »

Le lutin regarde à droite (direction 90). Il avance de 200 pas, tourne de 90° vers la droite, et recommence. Quatre quarts de tour font 360°.

```text
quand [espace] est pressée
effacer tout
aller à x: -100 y: 100
s'orienter à 90
stylo en position d'écriture
répéter 4 fois
    avancer de 200 pas
    tourner ↻ de 90 degrés
relever le stylo
```

![Script mBlock avec le stylo et une boucle répéter 4, à côté de la scène où le carré est tracé](/images/blog/tutoriels-mblock/carre-stylo-boucle-fr.webp)

*Le trait tracé par le stylo suit le carré repère de l’arrière-plan, avec un léger décalage.*

Les trois lignes après l’événement remettent le lutin au départ : on peut relancer le programme sans que l’ancien trait gêne.

## 6\. Aller plus loin

Changez la longueur du côté, par exemple 100 ou 150 pas. Pour un triangle équilatéral, répétez 3 fois et tournez de 120° (360 divisé par 3). Pour un hexagone, répétez 6 fois et tournez de 60°.

La suite sur un robot est le [premier programme mBot](/mon-premier-programme-mbot/). Pour choisir entre les deux logiciels, lisez [mBlock ou Scratch](/mblock-vs-scratch-lequel-choisir/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Validez d’abord la solution « glisser aux quatre coins », puis passez à <strong>répéter 4 fois</strong> (200 pas, 90°). Si le trait ne ferme pas le carré, contrôlez le sens de rotation (↻ 90°) et que l’extension Stylo est baissée avant la boucle.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Pourquoi mon lutin ne dessine-t-il pas de carré ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Vérifiez l'angle de rotation : pour un carré, le lutin doit tourner de 90° à chaque coin. Un angle de 60° ou de 120° donne un autre polygone. Vérifiez aussi que la distance parcourue est la même sur les quatre côtés.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Comment dessiner un carré avec une boucle ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Utilisez le bloc répéter 4 fois avec, à l'intérieur, « avancer de … pas » puis « tourner de 90° ». La boucle évite de recopier quatre fois les mêmes blocs.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Cette activité fonctionne-t-elle dans mBlock ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Oui. mBlock reprend les blocs de mouvement de Scratch ; on peut ensuite programmer le mBot pour tracer le carré.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a><a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter la domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>

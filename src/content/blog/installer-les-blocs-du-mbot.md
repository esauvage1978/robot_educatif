---
title: "Installer les blocs mBot dans mBlock 5 : guide pas à pas"
description: "Afficher les blocs orange mBot dans mBlock 5 : ajouter l’appareil mBot ou mBot2, captures réelles et dépannage sans câble USB."
pubDate: "2020-04-08"
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
updatedDate: "2026-10-28"
amazonPreset: mbot
categories:
  - "mBot"
  - "mBlock"
  - "Guide"
  - "Makeblock"
relatedLinks:
  - title: "Premiers pas avec mBlock 5"
    href: "/premier-pas-avec-mblock-5/"
  - title: "Installer mBlock 5 sous Windows"
    href: "/installer-mblock-5-sous-windows-10/"
  - title: "Mon premier programme mBot"
    href: "/mon-premier-programme-mbot/"
faqSchema:
  - question: "Blocs Scratch seulement ?"
    answer: "Refaites Ajouter → mBot → OK."
  - question: "mBot absent de la liste ?"
    answer: "Mettez mBlock à jour depuis mblock.cc."
  - question: "Tablette ?"
    answer: "App mBlock mobile — libellés différents."
---
<nav class="breadcrumb"

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Dans mBlock 5 : <strong>Appareils → Ajouter → mBot</strong> (ou mBot2). Les blocs moteurs et capteurs apparaissent sans téléverser de code.</p>
</div><div class="ans-i"><img src="/images/blog/installer-blocs-mbot/etape-02-bibliotheque.webp" alt="Bibliothèque mBot mBlock" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points clés à retenir</h2>
<ul>
<li>mBot classique = carte <strong>mCore</strong> ; mBot2 = <strong>CyberPi</strong></li>
<li>USB optionnel pour cette étape</li>
<li>Recliquez mBot si un autre appareil est sélectionné</li>
</ul>
</section>

 aria-label="Fil d'Ariane"><a href="/categorie/mbot/">Articles mBot</a></nav>

Pour programmer le [robot éducatif mBot](/go/az-fr-4f2f870ac3/) dans **mBlock 5**, il faut d’abord **charger les blocs spécifiques** au mBot : ce sont les blocs **orange** (moteurs, capteurs, buzzer, LED…). Sans cette étape, vous ne verrez que les blocs Scratch « classiques » et pas les commandes pour le robot.

Cette procédure est rapide : elle consiste à **déclarer le mBot comme appareil** dans la bibliothèque Makeblock, puis à valider. L’interface mBlock peut varier légèrement selon la version (5.x, langue, thème), mais le principe reste le même.

## Prérequis

- **mBlock 5** installé sur l’ordinateur. Si besoin, suivez [Installer mBlock 5 sous Windows 10](/installer-mblock-5-sous-windows-10/).
- Une idée de l’interface mBlock : [Premier pas avec mBlock 5](/premier-pas-avec-mblock-5/).
- Le **câble USB** (ou le dongle Bluetooth) si vous branchez le mBot plus tard ; pour **ajouter seulement les blocs**, la connexion du robot n’est pas toujours nécessaire — l’important est de sélectionner le bon **modèle d’appareil** dans la liste.

## 1. Ouvrir la zone « Appareils »

Dans la colonne de gauche, repérez la section **Appareils** (souvent en haut du panneau latéral). C’est là que l’on indique **quel robot** vous programmez, ce qui détermine **quels blocs** sont chargés dans la palette.

![Capture mBlock 5 : panneau latéral Appareils et bouton Ajouter](/images/blog/installer-blocs-mbot/etape-01-zone-appareils.png)

Cliquez sur **Ajouter** (ou **+**) pour ouvrir la **bibliothèque d’appareils** Makeblock.

## 2. Choisir le mBot dans la liste

Une fenêtre (ou panneau) liste les robots et cartes compatibles : **mBot**, **mBot 2**, **Ranger**, etc. **Sélectionnez le modèle qui correspond à votre kit** (mBot « classique » / mBot v1.x pour la plupart des kits bleus à deux moteurs).

![Capture mBlock 5 : bibliothèque d’appareils, ajout du mBot](/images/blog/installer-blocs-mbot/etape-02-bibliotheque.webp)

- Utilisez la **recherche** ou faites défiler la liste si vous ne voyez pas « mBot » tout de suite.
- Si vous utilisez plusieurs robots, vous pourrez ajouter d’autres appareils plus tard de la même manière.

## 3. Valider avec OK

Une fois **mBot** (ou le bon modèle) **mis en surbrillance**, confirmez avec **OK**.

![Capture mBlock 5 : mBot sélectionné, fenêtre de validation](/images/blog/installer-blocs-mbot/etape-03-mbot-selectionne.webp)

Fermez la fenêtre si un second clic sur **Annuler** ou **OK** est requis selon votre version.

## 4. Vérifier les blocs mBot

Après validation, le mBot apparaît dans **Appareils**, et la palette affiche une **catégorie de blocs orange** (ou équivalent) liée au mBot : **moteurs**, **capteurs de ligne / ultrason**, **LED**, **buzzer**, etc.

![Capture mBlock 5 : palette des blocs mBot (moteurs, capteurs, LED…)](/images/blog/installer-blocs-mbot/etape-04-palette-blocs-mbot.webp)

Dans l’onglet **Appareil** (ou équivalent), assurez-vous que le **mBot reste l’appareil actif** pour que les bons blocs restent visibles lorsque vous assemblez votre programme.

Ensuite, vous pouvez enchaîner avec [Mon premier programme mBot](/mon-premier-programme-mbot/) pour tester le robot sur la table.

## Dépannage rapide

- **Je ne vois pas « mBot » dans la liste** : mettez mBlock à jour, ou vérifiez que vous n’êtes pas en mode **Lite** / hors ligne qui limite certains appareils. Redémarrez mBlock après une mise à jour.
- **Les blocs disparaissent** : un autre appareil est peut‑être sélectionné ; recliquez sur **mBot** dans **Appareils**.
- **Extensions** : pour des capteurs ou kits supplémentaires, utilisez le gestionnaire d’**extensions** Makeblock (selon la version) pour ajouter des blocs complémentaires.

Pour aller plus loin sur le robot, voir aussi la présentation [mBot, mon premier robot éducatif](/mbot-mon-premier-robot-educatif/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Vérifiez le modèle (mBot vs mBot2) avant la séance : la mauvaise palette bloque toute la classe.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Blocs Scratch seulement ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Refaites Ajouter → mBot → OK.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">mBot absent de la liste ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Mettez mBlock à jour depuis mblock.cc.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Tablette ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>App mBlock mobile — libellés différents.</p></div></details></div></section>


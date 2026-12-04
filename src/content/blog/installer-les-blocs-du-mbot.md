---
title: "Installer les blocs mBot dans mBlock 5 : guide pas à pas"
description: "Ajouter le robot mBot comme appareil dans mBlock 5 pour afficher les blocs orange : moteurs, capteurs et LED. Guide pas à pas, avec captures d’écran."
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
---
> **Réponse directe (octobre 2026)** — Dans mBlock 5 : **+ Appareil** → choisissez **mBot** ou **mBot2** → les blocs capteurs/moteurs apparaissent. Sans cette étape, seuls les blocs Scratch standard sont visibles.

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/categorie/mbot/">Articles mBot</a></nav>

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

## FAQ

### Où sont les blocs du mBot dans mBlock ?

Les blocs propres au mBot (moteurs, capteurs, LED, buzzer) apparaissent dans la palette une fois l'appareil **mBot** ajouté dans la zone **Appareils**. Sans cet ajout, seules les catégories de blocs générales sont visibles.

### Les blocs du mBot sont-ils les mêmes pour le mBot2 ?

Non. Le mBot2 utilise une autre carte (CyberPi) et d'autres blocs. Ajoutez le bon appareil dans mBlock selon le robot que vous avez.

### Faut-il connecter le robot pour ajouter les blocs ?

Non. L'ajout de l'appareil dans mBlock suffit pour voir les blocs. La connexion USB ou Bluetooth n'est nécessaire que pour tester ou envoyer le programme au robot.

### Les blocs orange n’apparaissent pas, que vérifier ?

Vérifiez que l’appareil ajouté est bien **mBot** (et non mBot2 ou un autre modèle), puis rouvrez le projet. Sur certains PC, un redémarrage de mBlock 5 affiche la palette.

### Peut-on ajouter les blocs mBot dans le navigateur ?

Oui, sur l’IDE en ligne ide.mblock.cc. Il faut aussi y ajouter l’appareil mBot ; le téléversement se fait ensuite en USB ou via l’extension du navigateur.

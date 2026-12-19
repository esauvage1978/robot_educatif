---
title: "Mon premier programme mBot dans mBlock 5 : pas à pas"
description: "Premier programme mBlock 5 pour le mBot : bouton de la carte, LED RGB, boucle et connexion Bluetooth. Guide débutant, avec captures d’écran pour chaque étape."
pubDate: "2020-04-09"
heroImage: "../../assets/mbot/mbot-hero.png"
updatedDate: "2026-12-03"
categories:
  - "mBot"
  - "mBlock"
  - "Scratch"
  - "À partir de 8 ans"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Le premier programme utile attend un appui sur le bouton du mCore, joue une note, et prouve que mBlock voit le robot. Branchez en USB, ajoutez l’appareil mBot dans mBlock, empilez les blocs événement / attente / son, enregistrez puis téléversez après chaque test.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/mon-premier-programme-mbot.webp" alt="Premier programme mBot dans mBlock — blocs et connexion USB" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

> **Réponse directe (octobre 2026)** — Ouvrez mBlock, ajoutez **mBot**, connectez USB, glissez « avancer » sous « drapeau vert », **téléversez**, débranchez : le robot doit avancer. Sinon : port COM / mode Upload — [premiers pas](/premier-pas-avec-mblock-5/).

Ce tutoriel vous guide **pas à pas** : du premier bloc dans mBlock 5 jusqu’au **téléversement** dans le robot. Le programme reste volontairement **simple** : au démarrage, le mBot attend que vous appuyiez sur le **bouton de la carte** ; il joue alors une **note (mélodie courte)**. L’objectif est surtout de comprendre le **enchaînement** (ouvrir le logiciel → empiler les blocs → enregistrer → connecter → tester → envoyer dans le robot), pas encore d’algorithmique avancée. Si vous hésitez encore sur le kit à acheter, notre [comparatif robots programmables 2026](/meilleur-robot-programmable-enfant-2026/) résume mBot, mBot2 et alternatives par âge.

## Prérequis

- Avoir un [robot éducatif mBot (Makeblock)](/mbot-mon-premier-robot-educatif/).
- [Installer mBlock 5](/installer-mblock-5-sous-windows-10/) sur l’ordinateur.
- Avoir parcouru l’[interface de mBlock 5](/premier-pas-avec-mblock-5/) (lutins, appareil, zone de script).
- [Ajouter les blocs mBot](/installer-les-blocs-du-mbot/) si ce n’est pas déjà fait.

Pour un préado qui dépasse le simple Scratch, le [guide robot programmable 12 ans](/quel-robot-acheter-enfant-12-ans-guide-achat/) détaille aussi mBot2, Arduino et Raspberry Pi.

Dans mBlock 5, passez en mode **Appareil** et sélectionnez le **mBot** (carte mCore) comme cible, pour voir les blocs orange « mBot ».

## Construire le programme

### 1. Point d’entrée : au démarrage du robot

Un programme destiné à tourner **dans** le robot doit commencer par le bloc d’événement **« Lorsque le mBot (mcore) démarre »** (catégorie **mBot** / démarrage). C’est le déclencheur qui correspond au **mise sous tension** ou au **reset** de la carte.

![Bloc « Lorsque le mBot (mcore) démarre »](/capture/premier_programme/01-bloc-demarrage-mbot.png)

### 2. Attendre une action : le bouton carte

Sous ce bloc, ajoutez la structure **« attendre jusqu’à »** (catégorie **Contrôle**). Le **losange** à l’intérieur attend une **condition** vraie ou fausse : tant que la condition est fausse, le programme **reste** sur cette attente.

![Bloc « attendre jusqu’à »](/capture/premier_programme/02-attendre-jusqua.png)

### 3. Condition : bouton pressé

Dans le losange, insérez le bloc de **détection** **« sur appui du bouton Carte pressé ? »** (catégorie **Détection** / entrées). Ainsi, dès que l’utilisateur appuie sur le bouton présent sur la **carte mCore**, la condition devient vraie et la suite du script s’exécute.

![Condition « sur appui du bouton Carte pressé ? »](/capture/premier_programme/03-appui-bouton-carte.png)

### 4. Jouer une note

Enfin, sous « attendre jusqu’à », placez un bloc **« jouer la note … pendant … pulsations »** (catégorie **Afficher** / sons). Ici : **note C4** et **0,25 pulsation** — vous pouvez ensuite changer la note ou enchaîner plusieurs blocs pour une petite mélodie.

![Bloc « jouer la note C4 pendant 0,25 pulsations »](/capture/premier_programme/04-jouer-note-c4.png)

**Comportement obtenu :** au démarrage, le robot ne fait rien d’autre qu’attendre ; **un appui** sur le bouton carte déclenche **une fois** la note. Sans boucle, le programme ne répète pas l’action tout seul.

**Équivalent logique (pour lecture) :**

```text
Au démarrage du mBot :
  attendre jusqu’à (bouton carte pressé)
    jouer la note C4 pendant 0,25 pulsation
```

## Enregistrer le projet

Enregistrez souvent votre travail : **Fichier → Enregistrer sous…**, choisissez un dossier et un nom (extension **.mblock**).

![Barre d’outils — enregistrer](/capture/premier_programme/05-enregistrement-barre.png)

![Boîte de dialogue — nom et emplacement du fichier](/capture/premier_programme/06-save-destination.png)

Les enregistrements suivants sont plus rapides avec le **bouton disque** (enregistrement rapide) dans la barre d’outils.

## Connecter le mBot à l’ordinateur

Branchez le robot en **USB** (câble fourni) ou préparez le **jumelage Bluetooth** selon votre usage. Allumez le mBot (interrupteur **ON**).

Dans mBlock, cliquez sur **Connecter** : une fenêtre liste les appareils disponibles.

![Bouton Connecter — fenêtre de choix du robot](/capture/premier_programme/07-connexion-dialogue.png)

Vous pouvez choisir la **connexion USB** ou **Bluetooth** (libellés selon version et pilotes).

![Choix USB ou Bluetooth](/capture/premier_programme/08-choix-connexion-usb-bluetooth.png)

Quand la connexion est établie, l’interface l’indique (exemples ci-dessous : Bluetooth puis USB).

![Connexion Bluetooth établie](/capture/premier_programme/09-bluetooth-connecte.png)

![Connexion USB établie](/capture/premier_programme/10-usb-connecte.png)

Le **Bluetooth** est pratique pour **essayer** le programme en direct (mode **Live**) sans câble ; pour une **mise à jour du firmware** ou un **téléversement** fiable, le **USB** est en général recommandé.

## Microprogramme (firmware)

Si mBlock le propose, acceptez une **mise à jour du firmware** de la carte — **uniquement en USB**, robot branché et **piles chargées**. **Ne pas débrancher** le robot pendant l’opération.

![Firmware à jour](/capture/premier_programme/11-firmware-a-jour.png)

## Tester avant d’envoyer dans le robot

Une fois connecté, vous pouvez **cliquer sur les blocs** dans la zone de script (ou utiliser le drapeau vert selon l’interface) pour **vérifier** le comportement **tant que le câble ou le Bluetooth** relie le PC au mBot. Corrigez les blocs si le résultat n’est pas celui attendu.

## Téléverser le programme dans le mBot

Quand le test vous convient, utilisez **Téléverser** / **Télécharger vers l’appareil** (libellé variable selon la version) pour **écrire le programme dans la mémoire** du robot. Après coupure ou sortie de portée, le mBot pourra **rejouer** le script **sans** l’ordinateur.

![Téléversement du programme](/capture/premier_programme/12-televersement.png)

Si le téléversement **échoue**, un message d’erreur s’affiche : vérifiez la connexion, que le bon appareil est choisi, puis **repassez le script bloc par bloc** (blocs bien imbriqués, bloc de démarrage présent). Corrigez et réessayez.

## Fichier projet et poursuite

Vous pouvez **ouvrir directement** le projet décrit dans cet article :

- **[Télécharger `premier_programme.mblock`](/programmes/premier_programme.mblock)** (fichier mBlock 5).

Pour aller plus loin : faites **répéter** la mélodie tant que le bouton est maintenu, ou en boucle, en ajoutant des blocs **répéter** / **pour toujours** (attention aux comportements inattendus — testez au fur et à mesure).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Tant que ce mini-script réagit au bouton, la chaîne logiciel → carte → moteurs est saine. Ne passez au Bluetooth qu’après un téléversement USB réussi, et gardez le fichier .mblock pour repartir d’une base connue en classe.</p>
</section>

## FAQ

### Que fait ce premier programme mBot ?

Au démarrage du robot, le programme attend que le bouton de la carte soit pressé, puis joue une note. C'est un premier exemple simple de point d'entrée, d'attente et de condition.

### Faut-il connecter le mBot pour écrire le programme ?

Non. On peut construire le programme dans mBlock sans robot. La connexion USB ou Bluetooth sert à le tester et à le téléverser dans le mBot.

### USB ou Bluetooth pour la première fois ?

L'USB est souvent le plus simple pour tester. Si la connexion Bluetooth pose problème, voyez [dépannage Bluetooth mBlock](/mblock-bluetooth-erreurs-frequentes-depannage/).

### Le programme ne se lance pas sur le robot, que vérifier ?

Vérifiez que le bon appareil (mBot) est sélectionné dans mBlock, que le robot est connecté, et que le programme a bien été téléversé après la dernière modification. Le microprogramme (firmware) du robot peut aussi devoir être mis à jour depuis mBlock.

### Ce programme fonctionne-t-il aussi avec le mBot2 ?

Les idées (bouton, LED, boucle) restent les mêmes, mais l’appareil à ajouter dans mBlock est le mBot2 / CyberPi, avec d’autres blocs.

## Aller plus loin avec Scratch

Pour progresser en **Scratch** et en **logique de programme**, des ouvrages grand public ou pédagogiques sur Scratch et la robotique peuvent compléter les tutoriels du site ; commencez par les activités mBot et Scratch déjà publiées sur le blog.

**Pour la classe** : nos [10 projets mBot gratuits](/10-projets-mbot-gratuits-classe-faciles/) proposent une progression complète en 10 séances, avec fiches élèves et corrigés en PDF.

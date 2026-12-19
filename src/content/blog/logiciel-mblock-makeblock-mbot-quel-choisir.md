---
title: "mBlock 5, app ou Python : quel logiciel pour mBot ?"
description: "PC, tablette ou navigateur : quel logiciel Makeblock choisir pour mBot et mBot2 selon l'âge et le niveau ? Comparatif clair."
pubDate: "2026-03-30"
updatedDate: "2026-12-03"
heroImage: "../../assets/lot1/mblock-ide-hero.png"
amazonPreset: mbot
categories:
  - "mBlock"
  - "Makeblock"
  - "Installation"
  - "Programmation"
relatedLinks:
  - title: "mBlock en ligne (ide.mblock.cc)"
    href: "/mblock-en-ligne-programmer-sans-installer/"
  - title: "Installer mBlock 5 sous Windows"
    href: "/installer-mblock-5-sous-windows-10/"
  - title: "Télécharger mBlock 5 (lien officiel)"
    href: "/telecharger-mblock-5-gratuit-guide-2026/"
  - title: "mBlock ou Scratch : lequel choisir ?"
    href: "/mblock-vs-scratch-lequel-choisir/"
  - title: "Erreurs fréquentes Bluetooth / mBlock"
    href: "/mblock-bluetooth-erreurs-frequentes-depannage/"
---

![Interface de mBlock en ligne : scène, lutins, blocs et zone de script](/images/blog/guides-2026/mblock-online-wikimedia.png)

*Capture réelle de l’IDE mBlock en ligne ([ide.mblock.cc](https://ide.mblock.cc/)) — Matteo Ruffoni, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MblockOnline.png), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr).*

**Accès rapide**

- **En ligne :** [ide.mblock.cc](https://ide.mblock.cc/) dans Chrome ou Edge.
- **Sur PC :** [téléchargement officiel](https://www.mblock.cc/en-us/download/) + [guide Windows](/installer-mblock-5-sous-windows-10/).
- **Premier essai en 2 minutes :** lutin Panda, blocs « quand le drapeau vert est cliqué » puis « dire Bonjour ! », drapeau vert.

## Vue d’ensemble : trois « portes » vers le même univers

| | **Application (bureau)** | **mBlock Web (navigateur)** | **Python dans mBlock** |
| --- | --- | --- | --- |
| **Idéal si…** | vous **connectez** un robot (USB / Bluetooth), vous mettez à jour le **firmware**, vous voulez le **maximum de fiabilité**. | l’école **interdit** l’installation, atelier **ponctuel**, démo rapide. | les élèves **maîtrisent** déjà les blocs et passent à la **syntaxe** (collège / lycée). |
| **Limites** | nécessite **téléchargement** et parfois droits **admin** (Windows). | **Bluetooth** parfois **instable** selon navigateur et machine ; pas toujours le même confort que l’app. | dépend du **modèle** (mBot2, CyberPi, etc.) et de la **version** ; à réserver quand la **logique** des blocs est comprise. |

Ce n’est **pas** un choix unique pour la vie : beaucoup utilisent l’**app** à la maison ou au labo, et le **Web** sur les postes verrouillés.

Après ce tableau, si vous avez besoin d’un robot compatible, reportez-vous aux guides d’âge [8 ans](/quel-robot-acheter-enfant-8-ans-guide-achat/) et [10 ans](/quel-robot-acheter-enfant-10-ans-guide-achat/), au comparatif [mBot vs mBot2](/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/) et aux fiches produits plus haut sur cette page.

## 1. Application mBlock (Windows / macOS / Chromebook / mobile selon version)

**À privilégier** pour tout ce qui touche au **matériel réel** :

- **connexion** du robot en **USB** ou **Bluetooth** ;
- **téléversement** du programme dans la carte du robot ;
- **mise à jour du firmware** (souvent **impossible** ou déconseillée sans USB — voir la doc Makeblock pour votre modèle) ;
- **pilotes** et **stabilité** : moins de surprises qu’un navigateur qui change souvent.

**Sur ce site**, enchaînez les guides [installer mBlock 5 sous Windows](/installer-mblock-5-sous-windows-10/), puis [premiers pas avec mBlock 5](/premier-pas-avec-mblock-5/) pour reconnaître **Appareil**, **blocs**, **zone de script** et **connexion**.

## 2. Version navigateur sans installation (Chromebook et PC verrouillés)

La version **web** ([mBlock en ligne](https://ide.mblock.cc/) et équivalents selon période) est **très utile** quand :

- l’ordinateur de la classe **interdit** l’installation de logiciels ;
- vous faites un **atelier ponctuel** sans droits administrateur ;
- vous voulez montrer des **blocs** sans sortir le robot (scène à l’écran).

**Points de vigilance** : le **Bluetooth** peut être **plus capricieux** que dans l’application (droits du navigateur, pile, pilote). En cas de déconnexions ou d’appareil introuvable, suivez [dépannage Bluetooth / mBlock](/mblock-bluetooth-erreurs-frequentes-depannage/).

## 3. Python dans mBlock

Le passage à **Python** arrive souvent **après** une phase **blocs** : intérêt **pédagogique** (syntaxe, indentations, variables) et **continuité** avec l’enseignement secondaire. Ce n’est **pas** le même public ni le même rythme que le collage de blocs au début.

Selon **modèle** (**mBot2**, **CyberPi**, **Codey Rocky**, etc.) et **version** du logiciel, l’accès au mode texte et les **API** disponibles varient — lisez la doc du produit et testez sur **un** robot avant de généraliser en classe. Pour le contexte matériel : [mBot2](/mbot2-de-makeblock-le-robot-educatif-pour-apprendre-la-robotique/), [CyberPi](/decouvrez-makeblock-cyberpi-une-carte-de-developpement-electronique-polyvalente/).

## 4. Extensions et blocs mBot (moteurs, capteurs)

Sans **bonne configuration**, les blocs **moteurs** ou **capteurs** du **mBot** n’apparaissent pas : il faut **ajouter l’appareil** ou l’**extension** correspondante dans mBlock. Procédure pas à pas : [installer les blocs du mBot](/installer-les-blocs-du-mbot/).

## 5. Scratch officiel vs mBlock : ne pas tout mélanger

- **Scratch** ([site officiel](https://scratch.mit.edu/)) : projets **à l’écran**, partage en ligne, écosystème **généraliste**.
- **mBlock** : pensé pour l’**écosystème Makeblock** (robots, cartes, capteurs) avec des **blocs dédiés** et la **connexion** au matériel.

Pour un atelier **robot Makeblock**, on part presque toujours de **mBlock**, pas de Scratch seul.

## Connexion robot qui échoue ? Où chercher

Si le **robot n’apparaît pas**, si le **téléversement** s’arrête à mi-chemin ou si le **Bluetooth** se déconnecte en boucle, ne changez pas encore de logiciel : la cause est presque toujours **pilote USB**, **mode Upload / Live**, pile faible ou **appareil mBot non ajouté** dans mBlock. Commencez par le câble **USB** et le guide [premiers pas avec mBlock 5](/premier-pas-avec-mblock-5/) ; pour les erreurs radio ou navigateur, suivez [dépannage Bluetooth / mBlock](/mblock-bluetooth-erreurs-frequentes-depannage/). L’installation Windows (CH340, UAC, SmartScreen) est détaillée dans [installer mBlock 5 sous Windows](/installer-mblock-5-sous-windows-10/) et le fil [télécharger mBlock 5](/telecharger-mblock-5-gratuit-guide-2026/) ; si les blocs moteurs manquent, vérifiez [installer les blocs du mBot](/installer-les-blocs-du-mbot/) avant de repasser à Scratch.

## En résumé

Installez l’**application** sur la machine principale du projet robot ; gardez le **Web** pour les postes verrouillés ou les démos rapides ; n’ouvrez le **Python** que quand la **logique des blocs** est solide. Le logiciel n’est qu’un outil : le **projet** et la **compréhension** restent au centre — complétez avec [mBlock ou Scratch ?](/mblock-vs-scratch-lequel-choisir/) quand la question se pose encore.

## FAQ : quel logiciel mBlock choisir ?

### Peut-on utiliser mBlock sans rien installer ?

Oui. L'éditeur en ligne [ide.mblock.cc](https://ide.mblock.cc/) fonctionne dans Chrome ou Edge sans installation. C'est l'option la plus simple sur un ordinateur d'école verrouillé ou pour un atelier court.

### Application mBlock ou version web pour connecter le robot ?

Pour un vrai robot branché en USB ou en Bluetooth, l'application de bureau est en général plus fiable. La version navigateur peut avoir besoin de **mLink** pour parler au robot, et le Bluetooth peut être moins stable selon le navigateur et la machine.

### mBlock est-il gratuit ?

L'éditeur mBlock (application de bureau et version web) est gratuit. Certains services, extensions ou articles de la boutique peuvent être payants : vérifiez sur le site officiel de Makeblock avant de souscrire quoi que ce soit.

### Faut-il un compte mBlock ?

On peut essayer l'éditeur sans créer de compte. Un compte sert surtout à enregistrer les projets en ligne et à les retrouver sur un autre ordinateur.

### mBlock fonctionne-t-il avec mBot et mBot2 ?

Oui, les deux robots sont pris en charge, mais les blocs et les extensions diffèrent selon le modèle. Ajoutez d'abord le bon appareil dans mBlock, puis consultez [installer les blocs du mBot](/installer-les-blocs-du-mbot/) si les blocs moteurs ou capteurs n'apparaissent pas.

### Faut-il commencer par Python dans mBlock ?

Non. Commencez par les blocs jusqu'à ce que les séquences, les boucles et les conditions soient claires, puis passez à Python. Python est une bonne suite pour les collégiens qui maîtrisent déjà la logique des blocs.

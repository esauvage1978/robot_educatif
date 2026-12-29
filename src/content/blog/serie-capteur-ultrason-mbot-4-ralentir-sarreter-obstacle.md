---
title: "Capteur ultrason mBot (4/4) : avancer et s'arrêter"
description: "mBot avance et s'arrête devant un obstacle : capteur ultrason, conditions, variables d'état. Projet complet avec code Arduino."
pubDate: "2026-03-31"
updatedDate: "2026-03-31"
heroImage: "../../assets/mbot/mbot-hero.png"
amazonPreset: mbot
categories:
  - "Activité"
  - "mBot"
  - "mBlock"
  - "Capteur"
relatedLinks:
  - title: "Capteur ultrason mBot (3/4) : radar cadence selon distance"
    href: "/serie-capteur-ultrason-mbot-3-radar-recul-cadence-distance/"
  - title: "Mon premier programme mBot (téléversement)"
    href: "/mon-premier-programme-mbot/"
  - title: "Activité mBot : détecteur d’intrusion"
    href: "/activite-mbot-detecteur-dintrusion/"
  - title: "Installer les blocs du mBot"
    href: "/installer-les-blocs-du-mbot/"
faqSchema:
  - question: "Le robot tremble entre marche et arrêt : que faire ?"
    answer: "Augmentez DIST_STOP de quelques centimètres, montez VITESSE_MIN vers 30–40, ou ajoutez 0,05 s d’attente après la lecture ultrason. Un obstacle plat (livre) donne une mesure plus stable qu’une jambe de chaise."
  - question: "Faut-il téléverser à chaque changement de seuil ?"
    answer: "En mode live USB, non : testez les seuils à la volée. Téléversez une fois les valeurs validées pour que le robot garde le comportement sans câble."
  - question: "Quelle suite après cet épisode ?"
    answer: "Repassez sur l’épisode 3 pour le radar à recul, ou ajoutez une LED couleur selon la distance avant de composer un mini stationnement assisté."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Cet épisode ajoute une vitesse qui diminue quand l’ultrason lit moins de 50 cm, puis un arrêt net à 15 cm avec un bip. La boucle « pour toujours » lit la distance, recalcule la vitesse, et pilote les deux moteurs à la même valeur.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/serie-capteur-ultrason-mbot-4-ralentir-sarreter-obstacle.webp" alt="Série ultrason mBot — ralentir puis s’arrêter devant un obstacle" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<aside class="article-callout" role="note">
<p><strong>Objectif pédagogique</strong></p>
<p>Faire un vrai comportement robotique complet : une mesure (distance) influence une commande (vitesse moteurs), et on gère des <strong>seuils</strong> + une <strong>progression</strong> (ralentir → stop).</p>
</aside>

## Énoncé

Tu dois programmer le mBot pour qu’il :

1. **Avance en ligne droite**.
2. **Joue des sons** pendant qu’il avance (ou des bips) pour indiquer qu’il “surveille”.
3. **Ralentit** s’il y a un obstacle devant lui.
4. **S’arrête** si l’obstacle est trop proche.

Important : on veut une progression **douce** (pas juste “avance / stop”).  
On va donc calculer une vitesse à partir de la distance.

---

## 1) Définir des distances de référence (simple et efficace)

Tu peux partir sur :

- `DIST_STOP = 15` cm (en dessous : arrêt)
- `DIST_RALENTI = 50` cm (au-delà : vitesse normale)

Entre 15 et 50 cm, la vitesse diminue progressivement.

### Schéma (zone d’action)

```text
distance_cm :   0 ----- 15 ----------- 50 -------------------->
vitesse     :  stop  ralentit progressif     vitesse normale
```

---

## 2) Construire la logique

Variables conseillées :

- `distance_cm`
- `vitesse` (ex. de 0 à 100)

### 2.1 Mettre à jour la distance en continu

Comme dans les activités précédentes :

- on lit le capteur ultrason régulièrement
- on attend un tout petit peu

### 2.2 Calculer une vitesse “qui descend” quand on approche

On choisit une vitesse normale, par exemple :

- `VITESSE_MAX = 80`
- `VITESSE_MIN = 30` (une vitesse lente mais qui avance encore)

Règle simple :

- si `distance_cm >= 50` → `vitesse = 80`
- si `distance_cm <= 15` → `vitesse = 0` (stop)
- sinon → vitesse intermédiaire (entre 30 et 80)

#### Formule pédagogique (linéaire)

Entre 15 et 50 cm, on mappe la distance vers une vitesse :

`vitesse = VITESSE_MIN + (distance_cm - 15) × (VITESSE_MAX - VITESSE_MIN) / (50 - 15)`

(soit le même calcul avec le dénominateur **35**.)

Ça donne :

- proche de 15 cm → proche de `VITESSE_MIN`
- proche de 50 cm → proche de `VITESSE_MAX`

> Si tu ne veux pas de formule, tu peux aussi faire 3 paliers (vite / moyen / lent / stop), mais ici on vise “ralentit progressivement”.

---

## 3) Commander les moteurs pour avancer en ligne droite

Sur le mBot, avancer droit = mettre la **même vitesse** à gauche et à droite (ou utiliser un bloc “avancer” s’il existe).

Pseudo-logique globale :

```text
au démarrage
  pour toujours
    mettre distance_cm à (distance ultrason)

    si distance_cm <= 15
      mettre vitesse à 0
      arrêter les moteurs
      (jouer une note grave / bip long)
      attendre 0,1 s
    sinon
      si distance_cm >= 50
        mettre vitesse à 80
      sinon
        mettre vitesse à 30 + (distance_cm - 15) * (80 - 30) / 35

      avancer (moteur gauche = vitesse, moteur droit = vitesse)
      jouer une note courte (ou un bip) puis attendre un délai court
```

![Programme mBlock : arrêt jusqu’à 15 cm, vitesse 80 dès 50 cm et vitesse calculée entre 30 et 80 entre les deux](/images/blog/tutoriels-mblock/ultrason4-ralentir-arreter-fr.webp)

*« pas (distance_cm > 15) » équivaut à « <= 15 » et « pas (distance_cm < 50) » à « >= 50 ». La note grave remplace l’attente à l’arrêt.*

### 3.1 Sons : une règle simple

Tu peux faire très simple :

- un **bip court** toutes les 0,5 s quand ça avance normalement
- des bips plus rapides quand ça ralentit (optionnel, si tu veux mixer avec l’activité 3)
- un son différent quand il s’arrête

Pour rester lisible :

- son court
- puis `attendre` (ex. 0,5 s)

---

## 4) Tests (et réglages qui marchent vraiment)

- Commence en **USB** (plus fiable) puis téléverse.
- Teste avec un obstacle **plat** (livre).
- Si le robot “tremble” (avance / stop / avance) :
  - augmente `DIST_STOP` (15 → 18 cm)
  - ajoute un petit `attendre 0,05 s` après la lecture capteur
  - évite une vitesse trop basse : `VITESSE_MIN` 30–40 est souvent plus stable que 10

---

## 5) Liste des blocs (solution simple)

Blocs nécessaires (forme générale) :

- **Événement mBot** : `lorsque le mBot démarre`
- **Contrôle** : `pour toujours`
- **Variables** :
  - `mettre [distance_cm] à (...)`
  - `mettre [vitesse] à (...)`
- **Capteur mBot** : `distance (capteur ultrason) en cm`
- **Contrôle** : `si ... alors` / `sinon`
- **Opérateurs** :
  - comparaisons `<=`, `>=`
  - calculs `+`, `-`, `*`, `/` (pour la formule de vitesse)
- **Moteurs mBot** :
  - bloc “mettre vitesse moteur gauche/droit”
  - ou bloc “avancer à la vitesse ...” (selon version)
  - bloc “arrêter” (ou vitesse = 0)
- **Son / Buzzer** : `jouer la note (...) pendant (...) pulsations` (ou “jouer un son” équivalent)
- **Contrôle** : `attendre (...) secondes`

---

## Pour aller plus loin

- Ajouter une LED (vert/orange/rouge) selon la distance.
- En faire un “parking assist” complet : si obstacle détecté, reculer lentement puis stop.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Quand le robot ralentit puis s’arrête sans trembler, notez vos valeurs <code>DIST_SLOW</code> et <code>DIST_STOP</code> pour ce sol. Réutilisez ce schéma sur d’autres parcours, ou enchaînez avec les <a href="/idees-projets-mbot-rapides-une-heure/">défis mBot d’une heure</a>.</p>
</section>

## Questions fréquentes

### Le robot tremble entre marche et arrêt : que faire ?

Augmentez DIST_STOP de quelques centimètres, montez VITESSE_MIN vers 30–40, ou ajoutez 0,05 s d’attente après la lecture ultrason. Un obstacle plat (livre) donne une mesure plus stable qu’une jambe de chaise.

### Faut-il téléverser à chaque changement de seuil ?

En mode live USB, non : testez les seuils à la volée. Téléversez une fois les valeurs validées pour que le robot garde le comportement sans câble.

### Quelle suite après cet épisode ?

Repassez sur l’épisode 3 pour le radar à recul, ou ajoutez une LED couleur selon la distance avant de composer un mini stationnement assisté.

[← Épisode précédent](/serie-capteur-ultrason-mbot-3-radar-recul-cadence-distance/)


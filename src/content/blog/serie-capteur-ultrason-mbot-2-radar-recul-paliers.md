---
title: "Capteur ultrason mBot (2/4) : radar de recul (paliers)"
description: "Radar de recul mBot : 3 zones ultrason, bips cadence fixe (1s puis 0,25s). Activité guidée."
pubDate: "2026-03-31"
updatedDate: "2026-11-02"
heroImage: "../../assets/mbot/mbot-hero.png"
amazonPreset: mbot
categories:
  - "Activité"
  - "mBot"
  - "mBlock"
  - "Capteur"
relatedLinks:
  - title: "Capteur ultrason mBot (1/4) : mesurer une distance"
    href: "/serie-capteur-ultrason-mbot-1-mesurer-distance/"
  - title: "Capteur ultrason mBot (3/4) : radar amélioré (cadence selon distance)"
    href: "/serie-capteur-ultrason-mbot-3-radar-recul-cadence-distance/"
  - title: "Mon premier programme mBot (téléverser)"
    href: "/mon-premier-programme-mbot/"
  - title: "Dépannage Bluetooth / mBlock"
    href: "/mblock-bluetooth-erreurs-frequentes-depannage/"
---
<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Avec le capteur ultrason branché sur le port RJ25 du mBot, programme trois zones : au-delà de 70 cm silence, entre 35 et 70 cm un bip toutes les 1 s, en dessous de 35 cm un bip toutes les 0,25 s. Tu réutilises la variable `distance_cm` de la [partie 1](/serie-capteur-ultrason-mbot-1-mesurer-distance/) et tu ajoutes des blocs `attendre` pour respecter la cadence.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/serie-capteur-ultrason-mbot-2-radar-recul-paliers.webp" alt="serie capteur ultrason mbot 2 radar recul paliers" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/categorie/mbot/">Activités mBot</a> · Série capteur ultrason (2/4)</nav>

> **Réponse directe (novembre 2026)** — Avec le **capteur ultrason** branché sur le port **RJ25** du mBot, programme **trois zones** : au-delà de **70 cm** silence, entre **35 et 70 cm** un bip toutes les **1 s**, en dessous de **35 cm** un bip toutes les **0,25 s**. Tu réutilises la variable `distance_cm` de la [partie 1](/serie-capteur-ultrason-mbot-1-mesurer-distance/) et tu ajoutes des blocs **`attendre`** pour respecter la cadence.

Cette leçon fait partie du hub [activités mBot](/categorie/mbot/) et de la [série capteur ultrason](/serie-capteur-ultrason-mbot-1-mesurer-distance/) (épisode 2 sur 4). Si tu débutes sur mBlock, vois [Mon premier robot mBot](/mbot-mon-premier-robot-educatif/) et le [comparatif mBot vs mBot2](/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/).

![mBot Makeblock avec capteur ultrason sur le port avant](/images/products/mbot.webp)

*Photo produit : le capteur ultrason se branche sur le connecteur ultrason du châssis mBot (câble fourni dans le kit).*

<aside class="article-callout" role="note">
<p><strong>Objectif pédagogique</strong></p>
<p>Passer de « je mesure » à « je décide » : transformer une distance en <strong>comportement</strong> grâce à des <strong>conditions</strong> et du <strong>temps</strong> (attendre).</p>
</aside>

## Énoncé (radar de recul à 3 zones)

Tu dois programmer le mBot pour qu’il se comporte comme un **radar de recul** :

- **Si distance ≥ 70 cm** : il ne fait **rien** (silence).
- **Si 35 cm ≤ distance < 70 cm** : il joue une **note** toutes les **1 seconde**.
- **Si 0 cm ≤ distance < 35 cm** : il joue une **note** toutes les **0,25 seconde**.

> Ici on fait volontairement simple : même note, seulement la **cadence** change. Dans l’activité 3, on rendra la cadence “proportionnelle”.

---

## 1) Schéma de décision (à recopier au tableau)

```text
              distance_cm (capteur ultrason)
                         |
        +----------------+-----------------+
        |                                  |
   distance >= 70 ?                    non (donc < 70)
        |                                  |
     rien                              distance >= 35 ?
                                           |        |
                                         oui       non (donc < 35)
                                           |        |
                                   bip toutes      bip toutes
                                     1 s            0,25 s
```

![Programme mBlock du radar à trois zones : bip rapide sous 35 cm, bip lent sous 70 cm, silence au-delà](/images/blog/tutoriels-mblock/ultrason2-radar-trois-zones-fr.webp)

*mBlock n’a pas de bloc « >= » : cette version teste « < 70 » et inverse les branches. La logique reste la même.*

Télécharger ce programme mBlock : [ultrason2_radar_paliers.mblock](/capture/capteur/ultrason2_radar_paliers.mblock)

---

## 2) Construire le programme pas à pas

### 2.1 Garder la variable distance_cm

On réutilise la variable de l’activité 1 :

- `distance_cm`

Et on la met à jour en boucle :

- lire le capteur ultrason
- attendre un peu (ex. 0,05 à 0,2 s)

### 2.2 Attention au piège “je bip trop vite”

Si tu écris :

```text
si distance < 35 alors jouer une note
```

dans une boucle **pour toujours** sans temporisation, le robot va “biper” **le plus vite possible** (ça peut devenir un son quasi continu).

Donc ici, **le temps** fait partie du cahier des charges : on met un `attendre` différent selon la zone.

### 2.3 Une solution simple (logique)

Pseudo-logique (facile à traduire en blocs) :

```text
au démarrage
  pour toujours
    mettre distance_cm à (distance ultrason)
    si distance_cm >= 70
      attendre 0,1 s
    sinon
      si distance_cm >= 35
        jouer une note (ex. C4) pendant 0,25 pulsation
        attendre 1 s
      sinon
        jouer une note (ex. C4) pendant 0,25 pulsation
        attendre 0,25 s
```

> Pourquoi un `attendre` dans la zone “rien” ? Pour éviter de marteler le capteur à vitesse max et garder une boucle stable.

---

## 3) Tester (mode Live puis téléversement)

- **En Live** : approche lentement un livre devant le capteur et observe si les bips changent de rythme autour de ~70 cm et ~35 cm.
- **En autonome** : téléverse ensuite le programme (voir [Mon premier programme mBot](/mon-premier-programme-mbot/)).

---

## 4) Améliorations possibles (sans changer l’énoncé)

- Ajouter une **LED** (vert / orange / rouge) selon la zone.
- Filtrer les valeurs “impossibles” (ex. si la mesure vaut 0 ou très grande) en affichant “—” ou en gardant la dernière valeur connue.

---

## 5) Liste des blocs (solution simple)

Blocs typiques nécessaires :

- **Événement mBot** : `lorsque le mBot démarre` *(pour un programme autonome)*  
  ou `quand le drapeau vert est cliqué` *(pour tester en Live)*
- **Contrôle** : `pour toujours`
- **Variables** : `mettre [distance_cm] à (...)`
- **Capteur mBot** : `distance (capteur ultrason) en cm`
- **Contrôle** : `si ... alors` / `sinon` (conditions imbriquées)
- **Opérateurs** : `>=` (comparaisons) + nombres `70` et `35`
- **Son / Buzzer mBot** : `jouer la note (...) pendant (...) pulsations` *(ou bloc équivalent buzzer)*
- **Contrôle** : `attendre (1) s` et `attendre (0,25) s` (+ `attendre (0,1) s` côté silence)

---

## Étape suivante

Dans l’activité 3, on va garder l’idée du radar, mais au lieu de 2 cadences fixes (1 s / 0,25 s), on fera une **cadence qui dépend de la distance** : plus on est proche, plus ça bip vite.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Critère de réussite</h2>
<p>Le buzzer ralentit à <strong>1 s</strong> entre 35 et 70 cm, accélère à <strong>0,25 s</strong> en dessous de 35 cm, et se tait au-dessus de 70 cm. Si ce n’est pas le cas, vérifiez les seuils dans le bloc <code>si … alors</code> et la présence d’un <code>attendre</code> après chaque note.</p>
</section>

## FAQ rapide

**Le capteur affiche 0 cm en permanence** — Vérifie le branchement RJ25, retire les obstacles collés à la « trompe », teste en [Live mBlock](/mblock-bluetooth-erreurs-frequentes-depannage/) puis retéléverse.

**Les bips ne changent jamais de rythme** — Contrôle que tu compares bien `distance_cm` aux seuils **70** et **35**, et que chaque branche « bip » contient un bloc **`attendre`** (sinon la boucle enchaîne trop vite).

**mBot ou mBot2 ?** — L’activité fonctionne sur les deux avec le capteur ultrason Makeblock ; voir [mBot vs mBot2](/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/).

**Suite de la série** — [Activités mBot en une heure](/idees-projets-mbot-rapides-une-heure/) pour d’autres défis une fois les quatre épisodes ultrason terminés.

[← Épisode précédent](/serie-capteur-ultrason-mbot-1-mesurer-distance/) · [Épisode suivant →](/serie-capteur-ultrason-mbot-3-radar-recul-cadence-distance/)

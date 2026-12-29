---
title: "Capteur ultrason mBot (1/4) : mesurer une distance"
description: "Capteur ultrason mBot : principe (émission, écho), mesure en mode Live puis LED autonome. Bases pour projets avancés."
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
  - title: "Activité mBot : mesurer des distances (article historique)"
    href: "/activite-mbot-mesurer-des-distances/"
  - title: "Installer les blocs du mBot"
    href: "/installer-les-blocs-du-mbot/"
  - title: "Premiers pas avec mBlock 5"
    href: "/premier-pas-avec-mblock-5/"
  - title: "Capteur ultrason mBot (2/4) : radar de recul (paliers)"
    href: "/serie-capteur-ultrason-mbot-2-radar-recul-paliers/"
faqSchema:
  - question: "Pourquoi USB plutôt que Bluetooth au début ?"
    answer: "L’USB évite les problèmes de radio pendant l’apprentissage du capteur. Le dépannage Bluetooth vient ensuite."
  - question: "Quelle unité utilise mBlock ?"
    answer: "En général des centimètres (cm) sur le bloc ultrason du mBot classique."
  - question: "La mesure saute : que faire ?"
    answer: "Obstacle plat, mains éloignées du faisceau, petit délai d’attente dans la boucle."
  - question: "Cela fonctionne-t-il sur le mBot2 ?"
    answer: "Même principe (écho, variable) mais appareil mBot2 et blocs mBuild dans mBlock."
  - question: "Peut-on mesurer dans le noir ?"
    answer: "Oui : l’ultrason utilise le son, pas la lumière. Les surfaces molles ou inclinées restent instables."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Branchez le mBot dans mBlock, créez une variable <code>distance_cm</code> et lisez l’<strong>ultrason en mode Live</strong> : la valeur doit bouger quand vous approchez un livre à plat — base des trois épisodes suivants de la série.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/mbot.webp" alt="mBot avec capteur ultrason avant" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Matériel pour la série ultrason</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Makeblock</b></div>
<div><h3 class="pname">mBot</h3></div>
<div class="cmp-body">
<a href="/go/az-fr-1d10774f85/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/mbot.webp" alt="Makeblock mBot" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Capteur ultrason RJ25 à l’avant</li><li>Mode Live pour calibrer la variable</li><li>Suite : radar, cadence, freinage</li></ul></div>
</div>
<div class="cmp-foot"><span class="when">Relevé le 6 novembre 2026 sur Amazon.fr · 89,99 €</span><a class="cta v" href="/go/az-fr-1d10774f85/" rel="sponsored nofollow noopener" target="_blank">Voir sur Amazon</a></div>
</article></div></div>
</section>

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/categorie/mbot/">Activités mBot</a> · Série capteur ultrason (1/4)</nav>

<aside class="article-callout" role="note">
<p><strong>Objectif pédagogique</strong></p>
<p>Comprendre ce que mesure vraiment un capteur à ultrason, puis <strong>obtenir une distance fiable</strong> dans une variable. C’est la base des 3 activités suivantes (radar, cadence selon distance, freinage).</p>
</aside>

![Robot mBot avec capteur ultrason avant](/images/products/mbot.webp)

Cette série fait partie du parcours [programmation pour enfants](/programmation-enfant-a-quel-age-commencer/) et du guide [Mon premier robot mBot](/mbot-mon-premier-robot-educatif/).

## Ce que tu vas faire

- Brancher/configurer le **mBot** dans mBlock.
- Lire la distance du **capteur à ultrason** (en **cm**) dans une **variable**.
- Afficher la valeur en continu pour vérifier que la mesure « vit » quand on approche un obstacle.

## Prérequis

- Un [mBot](/mbot-mon-premier-robot-educatif/) (capteur ultrason à l’avant).
- mBlock installé et opérationnel : [installation](/installer-mblock-5-sous-windows-10/) puis [prise en main](/premier-pas-avec-mblock-5/).
- Les blocs du mBot sont visibles (blocs orange) : [installer les blocs du mBot](/installer-les-blocs-du-mbot/).

---

## 1) Comment fonctionne un capteur à ultrason (explication simple)

Un capteur à ultrason « voit » une distance en 3 étapes :

1. Il **émet** un son très aigu (ultrason), inaudible pour nous.
2. L’onde part, touche un obstacle, puis **revient** en **écho**.
3. La carte mesure le **temps** entre l’émission et le retour, puis calcule la distance.

### Schéma 1 — l’idée du « ping → écho »

```text
mBot (capteur)                                  Obstacle (mur, boîte…)
   [émet]  ─────────────── ultrason ───────────────►
   [reçoit] ◄────────────── écho ───────────────────
```

### Schéma 2 — temps de vol (aller + retour)

Si l’onde met `t` secondes pour faire l’aller-retour, alors :

`distance ≈ (vitesse du son × t) / 2`

- **Pourquoi /2 ?** Parce que `t` correspond à l’**aller + retour** (l’onde parcourt **deux fois** la distance à mesurer).
- **Vitesse du son** : environ **343 m/s** à **20 °C**. (Elle change un peu avec la température, mais pour nos activités on l’ignore.)

### Pratico-pratique (pour éviter les mesures “bizarres”)

- **Trop près** : sous ~**3 cm**, le capteur peut mal répondre (l’écho revient “trop tôt”).
- **Trop loin** : au-delà de quelques mètres, l’écho devient trop faible.
- **Obstacle mou** (rideau, pull, plante) : l’écho est absorbé → distance instable.
- **Obstacle incliné** : l’écho repart de côté → distance plus grande ou valeur qui saute.
- **Mesure utile** : vise une zone ~**5 cm à 200 cm** au début, avec un obstacle **plat** (livre, carton).

> Astuce classe : fais bouger une feuille A4 devant le capteur. Si la distance change bien, la chaîne “capteur → variable” est OK.

---

## 2) Activité : mesurer une distance (cm) dans mBlock

### 2.1 Créer une variable distance

Crée une variable nommée par exemple :

- `distance_cm`

Et affiche-la dans la scène (case à cocher de la variable).

### 2.2 Lire le capteur en boucle

Le principe : en continu, tu affectes à `distance_cm` la valeur renvoyée par le capteur.

Pseudo-logique :

```text
quand le drapeau vert est cliqué (ou en mode Live)
  pour toujours
    mettre distance_cm à (distance capteur ultrason en cm)
    attendre 0,1 s
```

![Script mBlock : au clic sur le drapeau vert, une boucle met la distance ultrason dans distance_cm puis attend 0,1 s](/images/blog/tutoriels-mblock/ultrason1-distance-boucle-fr.webp)

*Le script à lancer en mode Live, avec le mBot connecté.*

Télécharger ce programme mBlock : [ultrason1_distance_cm_boucle.mblock](/capture/capteur/ultrason1_distance_cm_boucle.mblock)

### 2.3 Live vs téléverser : lequel choisir ici ?

- **Mode Live** : idéal pour ce premier test, car tu vois tout de suite la valeur.
- **Téléverser** : on l’utilisera surtout quand on voudra que le robot “vive tout seul”.

---

## 3) Mini-diagnostic si ça ne marche pas

- **La valeur reste à 0 / ne bouge pas** : vérifie que le bon **appareil mBot** est sélectionné (blocs orange), et que le robot est **connecté** (USB conseillé pour dépanner).
- **Valeurs qui sautent** : augmente `attendre` (ex. 0,2 s), et teste avec un obstacle **plat**.
- **Toujours très grand** : l’obstacle est peut-être trop loin ou trop incliné.

---

## 4) Liste des blocs (solution simple)

Selon ta version de mBlock, les noms exacts varient un peu, mais la solution minimale utilise :

- **Événement** : `quand le drapeau vert est cliqué` *(ou un déclencheur équivalent en Live)*
- **Contrôle** : `pour toujours`
- **Variables** : `mettre [distance_cm] à (...)`
- **Capteur mBot** : bloc du type `distance (capteur ultrason) en cm`
- **Contrôle** : `attendre (0,1) secondes`

---

## Étape suivante

Dans l’activité suivante, tu vas transformer `distance_cm` en un **radar de recul** : plus tu es proche, plus le robot “bipe” vite.

[Épisode suivant →](/serie-capteur-ultrason-mbot-2-radar-recul-paliers/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<div class="rx"><article class="cmp-c v"><div class="feat"><p>Quand <code>distance_cm</code> réagit à un livre à 10–50 cm, enchaînez sur l’épisode 2 (radar à paliers) : toute la série repose sur cette lecture fiable.</p></div></article></div>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Pourquoi USB plutôt que Bluetooth au début ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>L’USB évite les soucis de radio pendant l’apprentissage. Voir ensuite le <a href="/mblock-bluetooth-erreurs-frequentes-depannage/">dépannage Bluetooth mBlock</a>.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Quelle unité utilise mBlock ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>En général des centimètres (cm) sur le bloc ultrason du mBot.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">La mesure saute : que faire ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Obstacle plat, mains éloignées, augmentez le <code>attendre</code> dans la boucle.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Cela fonctionne-t-il sur le mBot2 ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Même idée (écho, variable) avec l’appareil mBot2 et les blocs mBuild dans mBlock.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Peut-on mesurer dans le noir ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Oui : le capteur utilise le son. Les surfaces molles ou inclinées restent peu fiables.</p></div>
</details>
</div>
</section>

---
title: "mBot2 vs CyberPi : robot ou carte programmable Makeblock ?"
description: "mBot2 ou CyberPi : robot roulant complet ou carte Wi-Fi avec écran ? Prix, usages, programmation mBlock et schéma pour choisir en classe ou à la maison."
pubDate: "2026-03-30"
updatedDate: "2026-12-19"
heroImage: "../../assets/blog-heroes/hero-mbot-vs.webp"
categories:
  - "Comparatif"
  - "mBot 2"
  - "CyberPi"
  - "Makeblock"
relatedLinks:
  - title: "CyberPi : présentation"
    href: "/decouvrez-makeblock-cyberpi-une-carte-de-developpement-electronique-polyvalente/"
  - title: "mBot2 : robot éducatif"
    href: "/mbot2-de-makeblock-le-robot-educatif-pour-apprendre-la-robotique/"
  - title: "Raspberry Pi ou kit robot ado"
    href: "/raspberry-pi-ou-kit-robot-ado-guide/"
  - title: "Quel logiciel mBlock pour vos appareils"
    href: "/logiciel-mblock-makeblock-mbot-quel-choisir/"
faqSchema:
  - question: "Quelle différence entre le mBot2 et la CyberPi ?"
    answer: "Le mBot2 est un robot roulant complet pour parcours et capteurs au sol. La CyberPi est une carte avec écran et Wi-Fi pour objets connectés, mini-jeux et projets sans châssis."
  - question: "La CyberPi est-elle incluse dans le mBot2 ?"
    answer: "Oui : la CyberPi est la carte de commande du mBot2. Achetée seule, elle alimente d'autres montages Makeblock que le robot roulant."
  - question: "Peut-on programmer les deux avec mBlock ?"
    answer: "Oui — blocs Scratch puis Python dans mBlock 5, avec les extensions Makeblock adaptées à chaque appareil."
  - question: "Lequel choisir pour une classe ?"
    answer: "mBot2 pour la robotique mobile et les défis terrain ; CyberPi pour la logique, l'IoT et les interfaces sur table."
  - question: "Faut-il acheter les deux ?"
    answer: "Pas pour commencer : choisissez le besoin principal (rouler vs carte maker), puis complétez si le programme le justifie."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Le <strong>mBot2</strong> (~<strong>127 €</strong> relevé nov. 2026) est un <strong>robot qui roule</strong> : démo visible en cours, capteurs ligne/obstacles, storytelling « parcours réussi ». La <strong>CyberPi</strong> en <strong>kit seul</strong> (~<strong>46 €</strong>) est une <strong>carte programmable</strong> écran + Wi-Fi pour jeux, capteurs et IoT <strong>sans terrain</strong>. Même marque <a href="/marque-makeblock/">Makeblock</a>, même <strong>mBlock</strong> — objectif pédagogique différent.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/mbot2.webp" alt="Makeblock mBot2 avec carte CyberPi" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les trois questions qui tranchent</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Objectif visible</h3><p>mBot2 si l'élève veut montrer un <strong>déplacement</strong> filmable ; CyberPi si l'enjeu est un <strong>écran</strong>, un score ou un capteur sur table.</p></div>
<div class="gt-point"><h3>Budget</h3><p>Environ <strong>80 €</strong> séparent le robot complet du kit carte — sur dix postes, cela change une flotte entière.</p></div>
<div class="gt-point"><h3>Place</h3><p>Prévoyez un couloir ou un tapis pour le mBot2 ; la CyberPi tient sur un <strong>bureau</strong> sans sol libre.</p></div>
</div>
</section>

## Prix du 10 novembre 2026 (Amazon.fr)

Relevé du 10 novembre 2026, 06:14. Le [mBot2](https://www.amazon.fr/dp/B0919F9CKS?tag=manuso06-21) est à **127,48 €** (ASIN B0919F9CKS, fiche « 10 ans et plus »). Le [kit CyberPi](https://www.amazon.fr/dp/B0BBZY9L59?tag=manuso06-21) de ce même relevé est à **45,58 €** (ASIN B0BBZY9L59) : le titre de la fiche est un kit d'apprentissage, pas une carte nue isolée. Un autre pack peut afficher un autre montant.

## Tableau comparatif mBot2 vs CyberPi

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Critère</th>
<th scope="col">mBot2</th>
<th scope="col">CyberPi (kit seul)</th>
</tr></thead><tbody>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Forme</strong></span></td>
<td data-label="mBot2"><span class="td-val">Robot mobile aluminium + rails mBuild</span></td>
<td data-label="CyberPi"><span class="td-val">Carte + écran, sans châssis roulant</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Âge typique</strong></span></td>
<td data-label="mBot2"><span class="td-val">10–14 ans, collège / SNT</span></td>
<td data-label="CyberPi"><span class="td-val">10 ans+ maker, projet table</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Capteurs clés</strong></span></td>
<td data-label="mBot2"><span class="td-val">Ligne, ultrason, gyro intégrés au kit</span></td>
<td data-label="CyberPi"><span class="td-val">Micro, accéléromètre, ports pour modules</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Connectivité</strong></span></td>
<td data-label="mBot2"><span class="td-val">USB, Bluetooth, Wi-Fi via CyberPi embarquée</span></td>
<td data-label="CyberPi"><span class="td-val">Wi-Fi, IoT mBlock, LAN selon activité</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Programmation</strong></span></td>
<td data-label="mBot2"><span class="td-val">mBlock blocs → Python</span></td>
<td data-label="CyberPi"><span class="td-val">Idem — même logiciel</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Prix indicatif</strong></span></td>
<td data-label="mBot2"><span class="td-val">127,48 € (10 nov. 2026)</span></td>
<td data-label="CyberPi"><span class="td-val">45,58 € kit (10 nov. 2026)</span></td>
</tr>
</tbody>
</table>
</div>

## 1. Ce que le mBot2 fait particulièrement bien

- **Visible tout de suite** : le robot se déplace, évite, suit — idéal pour **motiver** un groupe ou une famille.
- **Scratch puis Python** dans une continuité souvent bien documentée pour la génération mBot2 — voir [l’article mBot2](/mbot2-de-makeblock-le-robot-educatif-pour-apprendre-la-robotique/).
- **Storytelling** : « notre robot a réussi le parcours » est un objectif **filmable** et **compris** par les non-initiés.
- **Évolution** : rails **mBuild**, bras, capteurs supplémentaires sans changer de carte.

## 2. Ce que la CyberPi fait particulièrement bien

- **Projets sans nécessiter un terrain** : interface, mini-jeux, capteurs, **Wi-Fi** — voir [CyberPi](/decouvrez-makeblock-cyberpi-une-carte-de-developpement-electronique-polyvalente/).
- **Orientation « maker »** : l’ado veut **bricoler** au-delà du simple « robot qui roule ».
- **Pont** vers des montages **Makeblock** ou des idées plus **proches de l’électronique** que du seul jeu.
- **Budget entrée** : une carte seule coûte moins cher qu’un robot complet si vous avez déjà un mBot2 (la carte est alors redondante).

## 3. Les deux dans la même année scolaire ?

Certaines structures enchaînent : **CyberPi** sur table pour la logique et les capteurs « abstraits », **mBot2** pour la mise en scène **mobile**. À la maison, le budget décide souvent : commencez par le **besoin principal** — **rouler et défier** (mBot2) ou **expérimenter** sur carte (CyberPi). Évitez d’acheter un kit CyberPi en plus si vous venez d’acquérir un mBot2 : la carte est **déjà dans le robot**.

## 4. Lien avec Raspberry Pi

Si l’ado veut surtout **Linux**, **serveur**, **Python hors robot**, lisez [Raspberry Pi ou kit robot](/raspberry-pi-ou-kit-robot-ado-guide/) : la CyberPi et le **Pi** ne jouent pas le même rôle, même si les mots « carte » et « Python » se croisent. Le Pi n’embarque pas mBlock ni les blocs Makeblock prêts à l’emploi.

## Liens Amazon (affiliation)

- [mBot2 Makeblock — 127,48 € le 10 novembre 2026](https://www.amazon.fr/dp/B0919F9CKS?tag=manuso06-21)
- [Kit CyberPi — 45,58 € le 10 novembre 2026](https://www.amazon.fr/dp/B0BBZY9L59?tag=manuso06-21)

*Partenaire Amazon — commission possible sur achats éligibles.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p><strong>mBot2</strong> pour la <strong>robotique mobile</strong> et les défis « sur le terrain » ; <strong>CyberPi seule</strong> pour la <strong>carte</strong> et des <strong>projets ouverts</strong> à petit budget. En cas de doute, demandez à l’élève ce qu’il veut montrer en premier : une <strong>vidéo de robot</strong> ou un <strong>objet / interface</strong> sur l’écran ?</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">FAQ</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quelle différence entre le mBot2 et la CyberPi ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Le mBot2 est un robot roulant complet, prêt à se déplacer et à relever des défis sur le terrain. La CyberPi est une carte programmable avec écran et Wi-Fi, pensée pour des projets ouverts plutôt que pour rouler.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">La CyberPi est-elle incluse dans le mBot2 ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Oui — c’est la carte de commande du mBot2. Un kit CyberPi seul sert à d’autres montages ; vérifiez la fiche avant un doublon inutile.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Peut-on programmer les deux avec mBlock ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Oui. mBlock prend en charge le mBot2 et la CyberPi, en blocs puis en Python.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Lequel choisir pour une classe ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>mBot2 pour la robotique mobile ; CyberPi pour objets connectés ou interfaces. Les deux peuvent se succéder dans une même année.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il acheter les deux ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Pas pour commencer. Choisissez mBot2 ou CyberPi seule selon le besoin, puis complétez si le programme le demande.</p></div></details>
</div>
</section>
---
title: "mBlock Bluetooth : mBot ne se connecte pas ? Solutions"
description: "mBlock ne voit pas le mBot en Bluetooth : USB, pilotes, appairage, portée et version du logiciel, dans l’ordre. Schéma de dépannage inclus pour la classe."
pubDate: "2026-03-30"
updatedDate: "2026-03-31"
heroImage: "../../assets/lot3/mblock5-download-hero.webp"
amazonPreset: mbot
faqSchema:
  - question: "Faut-il réussir en USB avant le Bluetooth mBlock ?"
    answer: "Oui : un téléversement USB prouve robot, câble et logiciel. Sans cette base, le Bluetooth masque souvent un autre problème."
  - question: "Le mBot est appairé Windows mais absent dans mBlock : que faire ?"
    answer: "Fermez les autres instances mBlock, supprimez l’appareil dans Paramètres Bluetooth, réappairez à un mètre du PC puis rouvrez mBlock."
  - question: "Pourquoi le Bluetooth échoue en classe de 30 élèves ?"
    answer: "Trop de liaisons simultanées et des interférences Wi-Fi ; gardez l’USB pour téléverser et limitez le sans-fil aux tests courts."
  - question: "mBlock navigateur ou application de bureau pour le Bluetooth ?"
    answer: "L’application bureau gère en général mieux la radio ; le navigateur peut bloquer l’accès Bluetooth selon la version."
categories:
  - "mBlock"
  - "Windows"
  - "FAQ"
  - "Installation"
relatedLinks:
  - title: "Installer mBlock 5 sous Windows 10"
    href: "/installer-mblock-5-sous-windows-10/"
  - title: "Premiers pas avec mBlock 5"
    href: "/premier-pas-avec-mblock-5/"
  - title: "Quel logiciel Makeblock choisir"
    href: "/logiciel-mblock-makeblock-mbot-quel-choisir/"
  - title: "Premier programme mBot"
    href: "/mon-premier-programme-mbot/"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Validez d’abord le <strong>USB</strong> (téléversement OK), mettez <strong>mBlock</strong> et le <strong>firmware</strong> à jour, puis vérifiez le Bluetooth du PC et un <strong>appairage propre</strong>. En atelier, gardez l’USB pour flasher et réservez le sans-fil aux tests de proximité.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp" alt="Dépannage Bluetooth mBlock et mBot" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Connexion sans-fil mBot : quatre étapes dans l’ordre pour ne pas perdre une heure de cours.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">USB d’abord</h3><p class="gt-point__text">Un sketch qui téléverse en filaire écarte un robot défectueux ou un mauvais port COM.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Une seule appli</h3><p class="gt-point__text">Fermez télécommandes et secondes fenêtres mBlock qui monopolisent la liaison radio.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Réappairage</h3><p class="gt-point__text">Supprimez l’ancien périphérique Bluetooth Windows avant de recréer l’appairage.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Environnement</h3><p class="gt-point__text">Proximité d’un mètre, piles chargées, moins de trente robots en BT simultané si possible.</p></div>
</div>
</section>

Le **Bluetooth** entre **mBlock** et un robot (**mBot**, **mBot2**, **Codey Rocky**…) est souvent la première source de frustration : la connexion **USB** marche, mais le **sans-fil** refuse. Les causes se regroupent en quelques familles : **logiciel**, **radio PC**, **appairage**, **environnement**. Voici un **ordre de vérification** qui évite de tout mélanger.

![Ordre de dépannage : USB → mBlock → PC → appairage → environnement](/images/blog/guides-2026/bluetooth-depannage-flow.svg)

## 1. Ordre recommandé (ne pas sauter d’étapes)

1. **Prouver le robot avec USB** : si le téléversement USB échoue, le Bluetooth n’est pas la priorité.
2. **Mettre à jour mBlock** (version compatible avec votre OS).
3. **Firmware** du robot selon la procédure Makeblock — un firmware ancien bloque parfois le Bluetooth.
4. **Bluetooth PC** : mode avion, touche **Fn**, pilotes.
5. **Réappairer** proprement dans Windows (supprimer l’ancien périphérique puis recréer).
6. **Proximité** et **interférences** (voir section 4).

## 2. Logiciel et firmware

- **mBlock** : installez depuis la source habituelle et vérifiez les **notes de version** pour votre modèle — voir [installation mBlock](/installer-mblock-5-sous-windows-10/) et [premiers pas](/premier-pas-avec-mblock-5/).
- **Firmware** : suivez la doc officielle pour **votre** robot ; après une mise à jour majeure, **redémarrer** robot et PC évite des états bizarres.

## 3. Bluetooth sur l’ordinateur

- Sur portable, le **mode avion** ou une **touche Fn** peut couper la radio sans affichage évident.
- Certaines **dongles Bluetooth** USB sont plus stables que la puce intégrée : si les échecs persistent, tester un **adaptateur Bluetooth 5** récent (recherches Amazon ci-dessous).

## 4. Appairage Windows

- Supprimer l’ancien appareil dans **Paramètres → Bluetooth** puis **réappairer** depuis zéro.
- Fermer les **autres applis** qui pourraient prendre le robot (télécommandes, secondes instances de mBlock).

## 5. Portée et interférences

- Tester **près de la machine** d’abord (environ 1 m), sans mur métallique entre le PC et le robot.
- Éloigner les périphériques **USB 3.0** qui peuvent brouiller certaines bandes 2,4 GHz (cas réels mais pas systématiques).

## 6. USB plutôt que Bluetooth pour quoi ?

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Situation</th>
<th scope="col">Recommandation</th>
</tr></thead><tbody>
<tr>
<td data-label="Situation"><span class="td-val">Atelier scolaire, <strong>30 élèves</strong></span></td>
<td data-label="Recommandation"><span class="td-val">USB pour <strong>téléverser</strong> ; Bluetooth pour <strong>tests</strong> si la salle le permet.</span></td>
</tr>
<tr>
<td data-label="Situation"><span class="td-val"><strong>Compétition</strong> ou démo</span></td>
<td data-label="Recommandation"><span class="td-val">USB ou configuration <strong>éprouvée</strong> la veille — pas de première connexion BT le jour J.</span></td>
</tr>
<tr>
<td data-label="Situation"><span class="td-val">Dépannage</span></td>
<td data-label="Recommandation"><span class="td-val"><strong>Toujours</strong> valider en USB avant d’accuser le robot.</span></td>
</tr>
</tbody>
</table>
</div>

## 7. Lien avec le choix du logiciel

La version **navigateur** de mBlock peut se heurter à des **limitations Bluetooth** selon le navigateur — voir [quel logiciel mBlock choisir](/logiciel-mblock-makeblock-mbot-quel-choisir/).

## Liens Amazon (affiliation)

- [mBot Makeblock](https://www.amazon.fr/dp/B07XR98YYQ?tag=manuso06-21) — 89,99 € sur Amazon.fr le 9 novembre 2026. Le dépannage ci-dessus se fait d'abord avec le câble USB déjà fourni dans le kit.

*Partenaire Amazon — commission possible sur achats éligibles.*

---

**En pratique** : **USB d’abord** pour prouver que le robot répond ; **Bluetooth ensuite** avec mBlock à jour et appairage propre — voir aussi [installation mBlock](/installer-mblock-5-sous-windows-10/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Le Bluetooth mBlock devient fiable quand l’USB a déjà prouvé le couple robot–ordinateur, que le logiciel et le firmware sont à jour, et que l’appairage Windows est refait proprement. En classe, téléversez en filaire et gardez le sans-fil pour des tests courts à proximité du poste.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Faut-il réussir en USB avant le Bluetooth mBlock ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Oui : un téléversement USB prouve robot, câble et logiciel. Sans cette base, le Bluetooth masque souvent un autre problème.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Le mBot est appairé Windows mais absent dans mBlock : que faire ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Fermez les autres instances mBlock, supprimez l’appareil dans Paramètres Bluetooth, réappairez près du PC puis rouvrez mBlock.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Pourquoi le Bluetooth échoue en classe de 30 élèves ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Trop de liaisons simultanées ; gardez l’USB pour téléverser et limitez le sans-fil aux tests courts.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">mBlock navigateur ou application de bureau pour le Bluetooth ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>L’application bureau gère en général mieux la radio ; le navigateur peut bloquer l’accès Bluetooth selon la version.</p></div>
</details>
</div>
</section>

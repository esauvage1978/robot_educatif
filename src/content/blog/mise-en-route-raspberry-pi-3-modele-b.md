---
title: "Mise en route Raspberry Pi 3 : installation complète"
description: "Mise en route d’un Raspberry Pi 3 modèle B : carte, Imager, Wi-Fi, SSH, premier démarrage et accès à distance. Photos du montage, du carton au premier boot."
pubDate: "2020-05-01"
updatedDate: "2026-12-03"
heroImage: "../../assets/blog-heroes/hero-raspberry.webp"
amazonPreset: raspberry
categories:
  - "Raspberry Pi"
  - "Linux"
  - "Tutoriel"
  - "À partir de 12 ans"
relatedLinks:
  - title: "Comparatif Pi 3 / 4 / 5"
    href: "/raspberry-pi-3-vs-4-vs-5-comparatif-2026/"
  - title: "Raspberry Pi 4 : quelle mémoire ?"
    href: "/raspberry-pi-4-quelle-version-memoire-acheter/"
  - title: "Raspberry Pi 5 : quelle mémoire ?"
    href: "/raspberry-pi-5-quelle-version-memoire-acheter/"
  - title: "Raspberry Pi ou kit robot pour ado"
    href: "/raspberry-pi-ou-kit-robot-ado-guide/"
faqSchema:
  - question: "À qui s'adresse ce tutoriel ?"
    answer: "Ce guide s'adresse aux débutants ou intermédiaires qui suivent Mise en route Raspberry Pi 3 : installation complète étape par étape sur le site Robot Éducatif."
  - question: "Faut-il tout installer d'un coup ?"
    answer: "Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite."
  - question: "Où trouver de l'aide ?"
    answer: "Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Mise en route Raspberry Pi 3 : installation complète</strong> — Mise en route d’un Raspberry Pi 3 modèle B : carte, Imager, Wi-Fi, SSH, premier démarrage et accès à distance. Photos du montage, du carton au premier boot.</p>
</div><div class="ans-i"><img src="/images/blog-thumbnails/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp" alt="Mise en route Raspberry Pi 3 : installation complète" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points à vérifier avant de continuer</h2>
<ul>
<li>Carte microSD fiable (16 Go minimum) et alimentation 5 V / 2,5 A</li>
<li>Préparer Wi‑Fi et SSH dans Raspberry Pi Imager si vous démarrez sans écran</li>
<li>Pour un <strong>projet robot</strong> neuf en 2026, comparer Pi 3B+ déjà en main vs <a href="/raspberry-pi-3-vs-4-vs-5-comparatif-2026/">Pi 4 / Pi 5</a> (USB 3, RAM)</li>
</ul>
</section>


Le **Raspberry Pi 3 Modèle B** (2016) reste une entrée abordable dans l’écosystème **Linux embarqué**, la **programmation** (Python, C…) et les **projets GPIO** (LED, capteurs, petits robots de bureau). Ce n’est plus le modèle le plus récent, mais la **démarche de mise en route** est la même pour beaucoup de cartes Pi : **carte microSD**, **Raspberry Pi OS**, **réseau**, **mises à jour**, puis **accès distant** (SSH, VNC).

Ce tutoriel vous guide **pas à pas** ; il met à jour l’ancienne dénomination **Raspbian** (aujourd’hui **Raspberry Pi OS**) et intègre les **options modernes** d’Imager (Wi‑Fi, SSH, utilisateur) pour éviter un écran au premier boot.

## 1. Rappel : ce qu’est un Raspberry Pi 3 Modèle B

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Élément</th>
<th scope="col">Détail utile</th>
</tr></thead><tbody>
<tr>
<td data-label="Élément"><span class="td-val"><strong>Processeur</strong></span></td>
<td data-label="Détail utile"><span class="td-val">Broadcom BCM2837, quadricœur <strong>~1,2 GHz</strong> (ARMv8, mode 32 bits courant)</span></td>
</tr>
<tr>
<td data-label="Élément"><span class="td-val"><strong>Mémoire</strong></span></td>
<td data-label="Détail utile"><span class="td-val"><strong>1 Go</strong> de RAM LPDDR2</span></td>
</tr>
<tr>
<td data-label="Élément"><span class="td-val"><strong>Réseau</strong></span></td>
<td data-label="Détail utile"><span class="td-val">Ethernet <strong>100 Mbit/s</strong>, Wi‑Fi <strong>802.11n</strong>, <strong>Bluetooth 4.1</strong></span></td>
</tr>
<tr>
<td data-label="Élément"><span class="td-val"><strong>USB</strong></span></td>
<td data-label="Détail utile"><span class="td-val">4 ports USB 2.0</span></td>
</tr>
<tr>
<td data-label="Élément"><span class="td-val"><strong>Vidéo</strong></span></td>
<td data-label="Détail utile"><span class="td-val">HDMI <strong>pleine taille</strong> (pas de micro-HDMI comme sur Pi 4/5)</span></td>
</tr>
<tr>
<td data-label="Élément"><span class="td-val"><strong>Stockage</strong></span></td>
<td data-label="Détail utile"><span class="td-val"><strong>Carte microSD</strong> (système d’exploitation)</span></td>
</tr>
<tr>
<td data-label="Élément"><span class="td-val"><strong>GPIO</strong></span></td>
<td data-label="Détail utile"><span class="td-val">40 broches (compatible nombre de châssis et « HAT »)</span></td>
</tr>
</tbody>
</table>
</div>

*En pratique* : pour du **multimédia 4K**, du **desktop** très fluide ou du **USB 3**, un **Pi 4** ou **Pi 5** est plus confortable ; pour **apprendre**, **domotique légère**, **serveur** modeste ou **robotique** à petite échelle, un Pi 3 peut encore suffire — surtout si vous l’avez déjà sous la main. Si vous montez un **châssis robot neuf** (caméra, plusieurs moteurs, vision OpenCV), un [Raspberry Pi 5](/raspberry-pi-5-quelle-version-memoire-acheter/) ou au minimum un [Pi 4](/raspberry-pi-4-quelle-version-memoire-acheter/) évite les goulots RAM et USB du Pi 3 ; le [comparatif Pi 3 / 4 / 5](/raspberry-pi-3-vs-4-vs-5-comparatif-2026/) résume les écarts. Pour « robot tout-en-un sans Linux », voir [Raspberry Pi ou kit robot pour ado](/raspberry-pi-ou-kit-robot-ado-guide/).

**Illustration (carte réelle)** — Raspberry Pi 3 Modèle B :

![Raspberry Pi 3 Model B, vue de dessus — connecteurs USB, Ethernet, GPIO](/images/blog/raspberry-pi3-mise-en-route/raspberry-pi-3-model-b-sven-petersen-cc-by-sa-4.webp)

*Photo : [Sven.petersen](https://commons.wikimedia.org/wiki/File:9815_-_Raspberry_Pi_3.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons.*

## 2. Matériel nécessaire

- **La carte** Raspberry Pi 3 Modèle B.
- **Carte microSD** : 16 Go ou plus, **classe A1/A2** ou marque fiable ; 32 Go reste un bon compromis.
- **Alimentation** : **5 V** en **micro-USB**, courant **≥ 2,5 A** recommandé (sous-alimentation = écrans étranges ou redémarrages).
- **Écran + clavier + souris** (facultatif si vous préparez tout avec **Imager** en mode « sans écran »).
- **Câble réseau** ou Wi‑Fi ; pour le premier démarrage, le **filaire** évite une étape de dépannage.

Schéma des **branchements courants** (alimentation, HDMI, zone SD) :

![Schéma des branchements usuels Raspberry Pi 3 Modèle B](/images/blog/raspberry-pi3-mise-en-route/connexions-pi3.svg)

## 3. Préparer la carte SD avec Raspberry Pi Imager

L’outil officiel **Raspberry Pi Imager** écrit **Raspberry Pi OS** (ou une autre image) sur la microSD depuis un PC Windows, macOS ou Linux.

1. Téléchargez **Imager** sur la page officielle : [https://www.raspberrypi.com/software/](https://www.raspberrypi.com/software/)
2. Installez-le, insérez la **microSD** (adaptateur USB si besoin).
3. Lancez Imager ; enchaînez les étapes **Choisir l’OS** → **Choisir le stockage** → **Écrire** (en anglais : *CHOOSE OS → CHOOSE STORAGE → WRITE*).

![Flux logique : OS, stockage, écriture, puis insertion dans le Pi](/images/blog/raspberry-pi3-mise-en-route/imager-etapes.svg)

### 3.1 Quel OS choisir pour un Pi 3 ?

- **Raspberry Pi OS (32-bit)** : le plus **documenté** et **léger** pour cette carte.
- **Raspberry Pi OS (64-bit)** : possible sur Pi 3, parfois un peu plus **gourmand** en RAM ; à tester selon votre usage.

Évitez de surcharger avec un bureau trop lourd si vous visez surtout **serveur** ou **robotique** : l’image **Lite** (sans bureau graphique) est idéale pour SSH uniquement.

### 3.2 Options avancées (très recommandé)

Avant d’écrire sur la carte, ouvrez l’**icône en forme d’engrenage** (*Advanced options*) dans Imager. Vous pouvez souvent :

- définir le **nom d’hôte** (ex. `raspberrypi.local`) ;
- activer **SSH** et une **authentification par mot de passe** ou par **clé** ;
- configurer le **Wi‑Fi** (SSID + mot de passe) ;
- créer un **compte utilisateur** et un **mot de passe** (sur les images récentes, le couple historique `pi` / `raspberry` n’est **plus** le défaut imposé — tout se paramètre ici ou au premier démarrage).

C’est ce qui permet un premier boot **sans écran** : la carte joint le réseau, SSH est prêt, vous vous connectez depuis un autre PC.

### 3.3 Écrire et finaliser

- Confirmez bien que le **disque sélectionné** est votre **microSD** (tout le contenu sera effacé).
- Attendez la fin de l’écriture et de la **vérification** si proposée.
- Retirez la carte proprement, insérez-la **dans le Pi** (contacts vers le haut, côté « court » de la carte selon le boîtier).

## 4. Premier démarrage et assistant

1. Branchez **d’abord** l’écran et le clavier si vous les utilisez, puis l’**alimentation** micro-USB.
2. Au premier lancement, un **assistant** (selon version) peut demander : **pays**, **langue**, **fuseau horaire**, **mot de passe** du compte, mise en **plein écran** HDMI, **Wi‑Fi**, **mises à jour** logicielles.

**Conseil** : acceptez les **mises à jour** proposées à la fin de l’assistant, ou faites-les manuellement (section suivante).

Si vous aviez tout pré-réglé dans Imager et que vous êtes en **SSH** uniquement, cet assistant peut être minimal ou déjà contourné — selon l’image exacte.

## 5. Mettre à jour le système (indispensable)

Ouvrez un terminal sur le Pi (ou une session SSH) :

```bash
sudo apt update
sudo apt full-upgrade -y
sudo reboot
```

Cela aligne **Raspberry Pi OS** et les paquets sur les correctifs de sécurité. Réessayez régulièrement sur une machine exposée au réseau.

## 6. Activer SSH et VNC après coup

Si vous n’avez pas activé SSH dans Imager :

- Menu **Préférences** → **Raspberry Pi Configuration** (ou `sudo raspi-config`) → onglet **Interfaces** :
  - **SSH** : **Activé** pour la console à distance ;
  - **VNC** : **Activé** pour le bureau graphique à distance (serveur **RealVNC** intégré à Raspberry Pi OS avec bureau).

Redémarrez si demandé. Pour vous connecter en VNC depuis un autre PC, utilisez **VNC Viewer** (client officiel) avec l’**adresse IP** du Pi ou `raspberrypi.local` (mDNS).

## 7. Se connecter en SSH depuis Windows

1. Sur le Pi : notez l’**adresse IP** (`hostname -I` ou menu réseau).
2. Sous Windows 11, **OpenSSH** est souvent disponible : ouvrez **PowerShell** ou **Terminal** et tapez `ssh utilisateur@adresse_ip` (remplacez par votre utilisateur créé à l’installation).
3. Sinon, **PuTTY** reste un client graphique courant pour SSH.

**Sécurité** : changez le mot de passe par défaut, et préférez à terme une **clé SSH** plutôt qu’un mot de passe sur Internet.

## 8. Transférer des fichiers : plutôt SFTP que « FTP classique »

Avec **SSH** activé, vous avez déjà **SFTP** (SSH File Transfer Protocol) : même **port 22**, chiffrement intégré.

- **FileZilla** : protocole **SFTP**, hôte = IP du Pi, utilisateur / mot de passe (ou clé), port **22**.
- Pas besoin d’installer **vsftpd** pour un usage familial ou pédagogique ; le **FTP** non chiffré (port 21) est aujourd’hui **déconseillé** sur un réseau non maîtrisé.

*(L’ancienne version de cet article détaillait **vsftpd** : elle reste possible pour des besoins très spécifiques, mais SFTP couvre la quasi-totalité des cas « envoyer un fichier au Pi ».)*

## 9. Dépannage express

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Symptôme</th>
<th scope="col">piste</th>
</tr></thead><tbody>
<tr>
<td data-label="Symptôme"><span class="td-val"><strong>Éclair jaune</strong> (éclair sur fond couleur) en coin d’écran</span></td>
<td data-label="piste"><span class="td-val">Souvent <strong>sous-alimentation</strong> ou câble micro-USB trop fin — tester une <strong>alim 5 V / 2,5 A</strong> de qualité.</span></td>
</tr>
<tr>
<td data-label="Symptôme"><span class="td-val">Écran noir au boot</span></td>
<td data-label="piste"><span class="td-val">Vérifier <strong>HDMI</strong>, parfois brancher <strong>après</strong> l’allumage ; essayer une autre résolution dans <code>raspi-config</code>.</span></td>
</tr>
<tr>
<td data-label="Symptôme"><span class="td-val">Pas d’IP / pas de Wi‑Fi</span></td>
<td data-label="piste"><span class="td-val">Câble Ethernet pour le test ; vérifier SSID / mot de passe saisis dans <strong>Imager</strong> ; routeur qui accepte le Pi.</span></td>
</tr>
<tr>
<td data-label="Symptôme"><span class="td-val">SSH « connection refused »</span></td>
<td data-label="piste"><span class="td-val">SSH non activé : brancher un écran une fois ou remonter la carte avec Imager (options avancées).</span></td>
</tr>
</tbody>
</table>
</div>

## 10. Pi 3 et suite du projet

Une fois la **base système** stable, vous pouvez enchaîner vers des **projets code** (Python, GPIO), des **serveurs** (web, petit NAS, VPN maison), ou comparer avec un **robot éducatif tout-en-un** si l’objectif est surtout la **mécanique** et un parcours **guidé** — voir notre [comparatif Raspberry Pi ou kit robot pour ado](/raspberry-pi-ou-kit-robot-ado-guide/).

## Si la carte n'est pas déjà sur le bureau

Le tutoriel ci-dessus part d'un **Raspberry Pi 3 Modèle B** déjà en main. Deux fiches du relevé Amazon.fr du 9 novembre 2026, 6 h 14 :

- [Raspberry Pi 5 4 Go](https://www.amazon.fr/dp/B0CK3L9WD3?tag=manuso06-21) — 140,82 €. C'est la carte actuelle si vous partez de zéro, pas un Pi 3 et pas une carte mémoire. Le choix 4 Go ou 8 Go est dans [quelle mémoire pour le Pi 5](/raspberry-pi-5-quelle-version-memoire-acheter/).
- [Alimentation officielle 5 V 2,5 A micro-USB pour le Raspberry Pi 3](https://www.amazon.fr/dp/B01CO1HZJ6?tag=manuso06-21) — 20,99 €. Elle sert au Pi 3 de ce tutoriel. Le Pi 5 utilise une autre alimentation, 27 W en USB-C, décrite sur [la page Raspberry Pi](https://www.raspberrypi.com/products/27w-power-supply/).

Aucune carte microSD ni aucun livre n'a de fiche vérifiée ici. *Partenaire Amazon — commission possible sur un achat éligible.*

---

**En résumé** : **Raspberry Pi Imager** + **Raspberry Pi OS**, **options avancées** pour SSH/Wi‑Fi, **mises à jour** `apt`, puis **SSH** et **VNC** selon vos besoins — vous avez une base saine pour tout ce qui vient après sur un **Raspberry Pi 3 Modèle B**.

## FAQ

### Quelle carte microSD pour un Raspberry Pi 3 ?

Une carte microSD de bonne qualité, de classe 10 ou A1, d'au moins 16 Go suffit pour Raspberry Pi OS. Une carte de marque connue limite les erreurs d'écriture et les corruptions.

### Faut-il un écran et un clavier pour démarrer un Raspberry Pi 3 ?

Non, si vous préparez la carte avec Raspberry Pi Imager et renseignez le Wi-Fi et SSH dans les options avancées. Vous pouvez alors vous connecter à distance depuis un autre ordinateur. Un écran et un clavier restent utiles pour le premier dépannage.

### Le Raspberry Pi 3 peut-il faire tourner Home Assistant ?

Oui, Home Assistant s'installe sur un Raspberry Pi 3, mais les développeurs de Zigbee2MQTT conseillent au moins un Raspberry Pi 4. Pour un usage confortable et évolutif, un Pi 4 ou un Pi 5 est préférable.

### Que faire si le Raspberry Pi 3 ne démarre pas ?

Vérifiez l'alimentation (chargeur adapté au Pi 3), réécrivez la carte SD avec Imager et essayez une autre carte si le voyant d'activité ne clignote pas. Le détail est dans la section « Dépannage express » plus haut.

### Le Raspberry Pi 3 suffit-il encore en 2026 ?

Oui pour apprendre Linux, le GPIO et des petits serveurs. Pour Home Assistant chargé, un NAS ou de la vision, un Pi 4 ou un Pi 5 est nettement plus confortable. Le Pi 3 reste un excellent laboratoire.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Sur un <strong>Pi 3 Modèle B</strong>, enchaînez Imager (SSH/Wi‑Fi si besoin), <code>apt full-upgrade</code>, puis SSH ou VNC : une fois le réseau stable, vous pouvez attaquer GPIO ou Python sans réécrire la carte SD chaque semaine. Gardez ce tutoriel comme référence d’installation ; pour un nouvel achat robotique, croisez avec le <a href="/raspberry-pi-3-vs-4-vs-5-comparatif-2026/">comparatif des cartes Pi</a>.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">À qui s'adresse ce tutoriel ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ce guide s'adresse aux débutants ou intermédiaires qui suivent Mise en route Raspberry Pi 3 : installation complète étape par étape sur le site Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il tout installer d'un coup ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Où trouver de l'aide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a>
<a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter en domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>


---
layout: ../../../layouts/DomotiqueHub.astro
title: "Home Assistant : installation, Zigbee et projets Raspberry Pi"
description: "Home Assistant pas à pas : Raspberry Pi 5, Green, Zigbee2MQTT ou ZHA, secours électrique et projets capteurs (CO2, porte, présence, météo) avec code complet."
pubDate: 2026-10-23
category: home-assistant
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "Green ou Raspberry Pi 5 pour débuter ?"
    answer: "Le Green est prêt à l'emploi. Le Pi 5 convient si vous bricolez déjà et voulez réutiliser la carte pour des capteurs."
  - question: "Faut-il Zigbee2MQTT ou ZHA ?"
    answer: "Les deux fonctionnent. Notre comparatif explique selon votre clé USB et vos marques de capteurs."
  - question: "Ces tutoriels supposent quelle version de HA ?"
    answer: "Les guides sont mis à jour pour les versions récentes du superviseur ; vérifiez la date en tête d'article."
  - question: "Peut-on tout faire sans cloud ?"
    answer: "Oui pour les intégrations locales documentées. Certaines marques cloud restent optionnelles."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="la-reponse-en-30-secondes">La réponse en 30 secondes</h2>
<p>Cette rubrique regroupe <strong>tout pour installer et faire vivre Home Assistant</strong> : matériel (Green ou Pi 5), radio Zigbee, secours électrique et projets capteurs sur Raspberry Pi avec code prêt à copier. Choisissez une ligne du tableau selon votre objectif du jour — pas besoin de tout lire d'un coup.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Installation Home Assistant sur Raspberry Pi 5" width="960" height="540" /></figure>
</section>

Tout ce qu'il faut pour installer Home Assistant, le relier à vos appareils et le faire travailler avec un Raspberry Pi. Les tutoriels contiennent le code complet et les schémas de câblage lorsque le projet est matériel.

## L'essentiel en un tableau

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Guide</th>
<th scope="col">Type</th>
<th scope="col">Ce que vous obtenez</th>
</tr></thead><tbody>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/domotique/home-assistant-raspberry-pi-5-installation/">Installer Home Assistant sur Raspberry Pi 5</a></span></td>
<td data-label="Type"><span class="td-val">tutoriel</span></td>
<td data-label="Ce que vous obtenez"><span class="td-val">un serveur HA fonctionnel, pas à pas</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/domotique/raspberry-pi-5-nvme-serveur-domotique-home-assistant-zigbee2mqtt/">Pi 5 + SSD NVMe, Docker, Zigbee2MQTT</a></span></td>
<td data-label="Type"><span class="td-val">projet</span></td>
<td data-label="Ce que vous obtenez"><span class="td-val">stack Mosquitto + Zigbee2MQTT + Home Assistant sur NVMe</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/domotique/home-assistant-green-vs-raspberry-pi-5/">Home Assistant Green vs Raspberry Pi 5</a></span></td>
<td data-label="Type"><span class="td-val">comparatif</span></td>
<td data-label="Ce que vous obtenez"><span class="td-val">quel matériel choisir, caractéristiques officielles</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/domotique/home-assistant-zigbee2mqtt-ou-zha/">Zigbee2MQTT ou ZHA</a></span></td>
<td data-label="Type"><span class="td-val">comparatif</span></td>
<td data-label="Ce que vous obtenez"><span class="td-val">quelle intégration Zigbee utiliser</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/domotique/secours-electrique-home-assistant-onduleur-station/">Secours électrique : onduleur ou station</a></span></td>
<td data-label="Type"><span class="td-val">guide</span></td>
<td data-label="Ce que vous obtenez"><span class="td-val">calcul d'autonomie et arrêt propre</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/domotique/raspberry-pi-capteur-co2-scd41-home-assistant/">Capteur CO2 SCD41 sur Raspberry Pi</a></span></td>
<td data-label="Type"><span class="td-val">projet</span></td>
<td data-label="Ce que vous obtenez"><span class="td-val">mesure de CO2 remontée dans HA</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/domotique/raspberry-pi-capteur-ouverture-porte-notification/">Capteur d'ouverture de porte</a></span></td>
<td data-label="Type"><span class="td-val">projet</span></td>
<td data-label="Ce que vous obtenez"><span class="td-val">notification smartphone à l'ouverture</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/domotique/raspberry-pi-detecteur-presence-pir-eclairage/">Détecteur de présence PIR</a></span></td>
<td data-label="Type"><span class="td-val">projet</span></td>
<td data-label="Ce que vous obtenez"><span class="td-val">lumière qui s'allume au passage</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/domotique/raspberry-pi-station-meteo-bme280-historique/">Station météo BME280</a></span></td>
<td data-label="Type"><span class="td-val">projet</span></td>
<td data-label="Ce que vous obtenez"><span class="td-val">température, humidité, pression et historique</span></td>
</tr>
</tbody>
</table>
</div>

## Notre meilleur choix

**Pour débuter : le Home Assistant Green**, prêt à l'emploi. **Pour bricoler : le Raspberry Pi 5**, qui sert aussi aux projets capteurs ci-dessus. Le détail est dans notre [comparatif Green vs Pi 5](/domotique/home-assistant-green-vs-raspberry-pi-5/).

## Parcours conseillé sans vous disperser

Semaine 1 : installation sur Pi ou Green et sauvegarde. Semaine 2 : clé Zigbee et deux capteurs (ouverture + température). Semaine 3 : une automatisation documentée dans HA, pas seulement dans l'application du fabricant. Les projets CO2 ou météo peuvent attendre si votre priorité est la sécurité (porte, fuite) — tout reste local tant que les intégrations le permettent.

Si vous hésitez entre **Zigbee2MQTT** et **ZHA**, lisez le comparatif avant d'acheter des piles de capteurs incompatibles avec la stack choisie. Le dongle USB compte autant que le logiciel : voir [meilleur dongle Zigbee](/domotique/meilleur-dongle-zigbee-home-assistant/).

## Projets Raspberry Pi et alimentation

Les guides capteurs supposent un Pi déjà sous Home Assistant OS ou une installation supervisée équivalente. Câblage I2C pour le BME280 et le SCD41, GPIO pour le PIR — chaque article précise les broches pour éviter les conflits avec l'écran officiel. Le guide secours électrique explique comment estimer l'autonomie UPS et ordonner l'arrêt propre : utile avant d'ajouter un disque SSD externe.

Pour aller plus loin : rubriques [Projets ESP32](/domotique/rubrique/esp32/) et [Guides d'achat](/domotique/rubrique/guides-achat/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p><strong>Installez d'abord, choisissez Zigbee ensuite, ajoutez un seul projet capteur à la fois.</strong> Cette rubrique reste la colonne vertébrale de nos tutoriels domotique : tout y ramène vers HA local, sans abonnement obligatoire.</p>
</section>

## Questions fréquentes

### Green ou Raspberry Pi 5 pour débuter ?

Green si vous voulez un boîtier silencieux sans monter la carte. Pi 5 si vous avez déjà l'habitude de Raspberry et des projets GPIO.

### Zigbee2MQTT ou ZHA ?

ZHA intégré est plus simple au départ ; Zigbee2MQTT suit parfois les appareils exotiques plus vite. Le comparatif détaille les compromis.

### Faut-il Nabu Casa ?

Non pour l'usage local. Utile seulement pour l'accès distant facile sans configurer VPN.

### Les projets sont-ils compatibles ESPHome ?

Les capteurs sur ESP32 sont dans la rubrique ESP32 ; ici nous restons sur GPIO/I2C branchés au Pi.
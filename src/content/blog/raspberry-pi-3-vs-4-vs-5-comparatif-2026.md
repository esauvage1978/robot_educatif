---
title: "Raspberry Pi 3 vs 4 vs 5 : quel modèle acheter en 2026"
description: "Raspberry Pi 3, 4 ou 5 : tableau comparatif (processeur, RAM jusqu'à 16 Go, USB 3, PCIe, alimentation), quel modèle pour quel projet et lequel acheter en 2026."
pubDate: "2026-03-30"
updatedDate: "2026-10-13"
heroImage: "../../assets/blog-heroes/hero-raspberry.webp"
amazonPreset: raspberry
categories:
  - "Raspberry Pi"
  - "Comparatif"
  - "Guide"
  - "À partir de 12 ans"
relatedLinks:
  - title: "Raspberry Pi 5 : 4 Go ou 8 Go ?"
    href: "/raspberry-pi-5-quelle-version-memoire-acheter/"
  - title: "Kit Raspberry Pi 5 complet"
    href: "/kit-raspberry-pi-5-complet/"
  - title: "Mise en route Raspberry Pi 3"
    href: "/mise-en-route-raspberry-pi-3-modele-b/"
  - title: "Raspberry Pi ou kit robot pour ado"
    href: "/raspberry-pi-ou-kit-robot-ado-guide/"
---

Entre le **[Raspberry Pi](/marque-raspberry-pi/) 3 Modèle B**, le **Pi 4 Modèle B** et le **Pi 5**, l’écart n’est pas qu’une question de **prix** : **USB 3**, **Ethernet véritablement gigabit**, **double sortie vidéo**, puis sur le Pi 5 **PCIe** et des **barrettes jusqu’à 16 Go**, changent la faisabilité de beaucoup de projets. Ce comparatif résume les **fiches techniques**, donne des **fourchettes de prix** indicatives et aide à **trancher** selon votre scénario.

**En bref :** le **Pi 5** est le meilleur choix pour un nouveau projet (bien plus rapide, PCIe, jusqu'à 16 Go de RAM), le **Pi 4** reste valable si vous le trouvez moins cher, et le **Pi 3** ne se justifie que pour des projets très légers ou si vous en avez déjà un. Voir les prix du moment : [Raspberry Pi 5](https://www.amazon.fr/dp/B0CK3L9WD3?tag=manuso06-21), Raspberry Pi 4, [kits Raspberry Pi 5](https://www.amazon.fr/dp/B07YD2LT9D?tag=manuso06-21) (liens affiliés Amazon). Pour un premier projet d'enfant, un [kit robot Arduino](/meilleur-robot-educatif-arduino-kit-choisir/) est souvent plus simple ; voir aussi nos guides [robot pour 10 ans](/quel-robot-acheter-enfant-10-ans-guide-achat/) et [robot pour 12 ans](/quel-robot-acheter-enfant-12-ans-guide-achat/).

## 1. La gamme en un clin d’œil

Plusieurs familles de cartes coexistent chez Raspberry Pi (Zero, Pico, format clavier Pi 400, etc.). La photo ci-dessous illustre **l’écart de taille** entre plusieurs de ces plateformes — le **Pi 5** y figure à côté du **Pi 1**, du **Pi 400**, du **Zero 2 W** et du **Pico**.

![Plusieurs cartes Raspberry Pi alignées pour comparaison de format](/images/blog/raspberry-pi-comparatif-2026/gamme-pi-opt.jpg)

*Photo : [SimonWaldherr](https://commons.wikimedia.org/wiki/File:Raspberry_Pi_1,_Pi_5,_Pi_400,_Zero_2_and_Pico.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons.*

## 2. Tableau technique Pi 3 B vs Pi 4 B vs Pi 5

Les valeurs ci-dessous correspondent aux **références courantes** publiées par Raspberry Pi et à la littérature technique consolidée (fiches produit, documentation communautaire). Les fréquences exactes peuvent évoluer avec les **révisions firmware**.

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Critère</th>
<th scope="col"><strong>Pi 3 Modèle B</strong></th>
<th scope="col"><strong>Pi 4 Modèle B</strong></th>
<th scope="col"><strong>Raspberry Pi 5</strong></th>
</tr></thead><tbody>
<tr>
<td data-label="Critère"><span class="td-val"><strong>SoC</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val">Broadcom <strong>BCM2837</strong></span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val">Broadcom <strong>BCM2711</strong></span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">Broadcom <strong>BCM2712</strong></span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>CPU</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val">Quad <strong>Cortex-A53</strong> ~<strong>1,2 GHz</strong></span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val">Quad <strong>Cortex-A72</strong> ~<strong>1,8 GHz</strong></span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">Quad <strong>Cortex-A76</strong> ~<strong>2,4 GHz</strong></span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>GPU / vidéo</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val">VideoCore IV, HDMI <strong>1080p</strong> typique</span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val">VideoCore VI, <strong>2 × micro HDMI</strong> 4K (cadences selon usage)</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val"><strong>VideoCore VII</strong>, <strong>2 × micro HDMI</strong> 4K60 (HDMI 2.1 selon doc.)</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>RAM disponible</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val"><strong>1 Go</strong> LPDDR2</span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val"><strong>1 / 2 / 4 / 8 Go</strong> LPDDR4-3200</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val"><strong>1 / 2 / 4 / 8 / 16 Go</strong> LPDDR4X-4267</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Ethernet</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val">~<strong>100 Mbit/s</strong> (via USB interne)</span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val"><strong>Gigabit</strong> (puce séparée)</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val"><strong>Gigabit</strong></span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Wi‑Fi / BT</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val">Wi‑Fi <strong>n</strong>, BT <strong>4.1</strong></span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val">Wi‑Fi <strong>ac</strong>, BT <strong>5.0</strong></span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">Wi‑Fi <strong>ac/n</strong>, BT <strong>5.0</strong></span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>USB</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val">4 × <strong>USB 2.0</strong></span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val"><strong>2 × USB 3.0</strong> + <strong>2 × USB 2.0</strong></span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val"><strong>2 × USB 3.0</strong> + <strong>2 × USB 2.0</strong></span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Stockage</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val">microSD</span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val">microSD</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">microSD <strong>+ contrôleur plus rapide</strong> (modes SD étendus)</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>PCIe</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val">Non</span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val">Non</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val"><strong>PCIe 2.0 ×1</strong> (extensions NVMe via cartes « HAT+ », etc.)</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>Alimentation</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val"><strong>Micro-USB 5 V</strong> (≈ 2,5 A recommandés)</span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val"><strong>USB-C 5 V</strong> (≈ <strong>3 A</strong> pour usage typique)</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val"><strong>USB-C</strong>, chargeur <strong>5 V / 5 A</strong> recommandé pour charge pleine ; options PD</span></td>
</tr>
<tr>
<td data-label="Critère"><span class="td-val"><strong>GPIO</strong></span></td>
<td data-label="**Pi 3 Modèle B**"><span class="td-val">40 broches</span></td>
<td data-label="**Pi 4 Modèle B**"><span class="td-val">40 broches</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">40 broches</span></td>
</tr>
</tbody>
</table>
</div>

![Schéma pédagogique : USB 3, génération CPU et RAM max](/images/blog/raspberry-pi-comparatif-2026/pi3-pi4-pi5-axes.svg)

### Points qui changent vraiment le quotidien

- **Pi 3** : facile à trouver d’occasion, très **documentation** pour débuter — mais **1 Go de RAM** et **pas d’USB 3** limitent navigateur, compilation et transferts disque.
- **Pi 4** : **USB 3** + **vrai Gigabit** = NAS modeste, serveur, desktop correct dès **4 Go**.
- **Pi 5** : **CPU plus récent**, **jusqu’à 16 Go** de RAM, **PCIe** pour accélérer le stockage ou des accélérateurs — mais **budget**, **dissipation thermique** et **alimentation** plus exigeants.

## 3. Déclinaisons « mémoire » (résumé)

- **Pi 3 B** : une seule déclinaison **1 Go** (hors Pi 3 A+, Pi 3 B+ variantes inchangées sur la RAM de ce tableau comparatif « grand public »).
- **Pi 4 B** : **1, 2, 4 et 8 Go** — voir [Raspberry Pi 4 : quelle mémoire acheter ?](/raspberry-pi-4-quelle-version-memoire-acheter/).
- **Pi 5** : **1, 2, 4, 8 et 16 Go** (le **16 Go** s’appuie sur des révisions SoC / DRAM plus récentes) — voir [Raspberry Pi 5 : quelle mémoire acheter ?](/raspberry-pi-5-quelle-version-memoire-acheter/).

## 4. Prix : à vérifier chez le vendeur

Les prix des Raspberry Pi **bougent souvent** (ruptures, marges revendeur, TVA, promotions) : comparez le prix chez le vendeur au moment de l'achat. Quelques repères pour comparer les offres :

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Modèle</th>
<th scope="col">Commentaire</th>
</tr></thead><tbody>
<tr>
<td data-label="Modèle"><span class="td-val"><strong>Pi 3 B</strong> (neuf / stock résiduel)</span></td>
<td data-label="Commentaire"><span class="td-val">Souvent <strong>moins cher</strong> d'occasion ; attention aux arnaques « trop belles ».</span></td>
</tr>
<tr>
<td data-label="Modèle"><span class="td-val"><strong>Pi 4 B</strong> (2 / 4 / 8 Go typiques)</span></td>
<td data-label="Commentaire"><span class="td-val">Prix selon la quantité de mémoire. Le <strong>1 Go</strong> existe au catalogue historique mais <strong>peut être introuvable</strong> ou peu pertinent neuf.</span></td>
</tr>
<tr>
<td data-label="Modèle"><span class="td-val"><strong>Pi 5</strong> <strong>1 Go</strong></span></td>
<td data-label="Commentaire"><span class="td-val">Entrée de gamme « officielle » quand disponible.</span></td>
</tr>
<tr>
<td data-label="Modèle"><span class="td-val"><strong>Pi 5</strong> <strong>2 Go</strong></span></td>
<td data-label="Commentaire"><span class="td-val">Bon compromis <strong>serveur léger</strong> / <strong>petit desktop</strong>.</span></td>
</tr>
<tr>
<td data-label="Modèle"><span class="td-val"><strong>Pi 5</strong> <strong>4 Go</strong></span></td>
<td data-label="Commentaire"><span class="td-val">Usage <strong>bureau</strong> / dev <strong>standard</strong>.</span></td>
</tr>
<tr>
<td data-label="Modèle"><span class="td-val"><strong>Pi 5</strong> <strong>8 Go</strong></span></td>
<td data-label="Commentaire"><span class="td-val">Multi-tâches, <strong>VM légères</strong>, compilation.</span></td>
</tr>
<tr>
<td data-label="Modèle"><span class="td-val"><strong>Pi 5</strong> <strong>16 Go</strong></span></td>
<td data-label="Commentaire"><span class="td-val">Modèles récents ; prix <strong>très volatil</strong> selon stock.</span></td>
</tr>
</tbody>
</table>
</div>

*Vérifiez toujours la **fiche vendeur**, la **révision** de la carte et les **accessoires** inclus (absence d’alimentation officielle, coût du dissipateur sur Pi 5, etc.).*

## 5. Quel Raspberry choisir selon le cas d’usage ?

**Rester sur un Pi 3** quand : vous **réutilisez du matériel**, vous ciblez un **projet très léger** (GPIO, sonde, petit script), ou vous acceptez un environnement qui **râle** dès que le navigateur ou les compilations grossissent — voir encore notre [mise en route Raspberry Pi 3](/mise-en-route-raspberry-pi-3-modele-b/).

**Passer au Pi 4** quand : vous voulez un **NAS DIY modeste**, un **serveur** avec du **débit**, du **branchement disque USB 3**, ou un **poste Linux** utilisable au quotidien **sans exploser le budget** du Pi 5.

**Monter au Pi 5** quand : vous avez besoin de **marge CPU**, de **8 Go ou plus** (idéalement **16 Go** pour certains workloads « edge »), ou du **bus PCIe** ; prévoir **refroidissement actif** et **bonne alimentation**.

**Pour la domotique Home Assistant** : le **Pi 5 4 Go** est idéal avec un dongle Zigbee. Alternative clé en main : **Home Assistant Green**. Voir notre [guide complet domotique](/domotique/) et le [tuto installation Home Assistant sur Pi 5](/domotique/home-assistant-raspberry-pi-5-installation/).

**Pour un ado hésitant entre « carte nue » et robot** : reprenez aussi [Raspberry Pi ou kit robot pour ado](/raspberry-pi-ou-kit-robot-ado-guide/) — la question est souvent **pédagogie** / **motivation**, pas seulement le brut MIPS.

## 6. Prolongements

- Guide mémoire **Pi 4** : [/raspberry-pi-4-quelle-version-memoire-acheter/](/raspberry-pi-4-quelle-version-memoire-acheter/)
- Guide mémoire **Pi 5** : [/raspberry-pi-5-quelle-version-memoire-acheter/](/raspberry-pi-5-quelle-version-memoire-acheter/)
- Première installation (écrit autour du Pi 3 mais transposable) : [mise en route Imager / SSH](/mise-en-route-raspberry-pi-3-modele-b/)

## Liens Amazon (affiliation)

- [Raspberry Pi 5, 4 Go](https://www.amazon.fr/dp/B0CK3L9WD3?tag=manuso06-21), 140,82 € le 9 novembre 2026
- [Raspberry Pi 5, 8 Go](https://www.amazon.fr/dp/B0CK2FCG1K?tag=manuso06-21), 209,09 € le même jour
- [Raspberry Pi 4 Model B](https://www.raspberrypi.com/products/raspberry-pi-4-model-b/), page officielle : aucune carte Pi 4 n'est dans le relevé Amazon.fr du 9 novembre 2026
- [Alimentation officielle 27 W](https://www.raspberrypi.com/products/27w-power-supply/)

*Partenaire Amazon — commission possible sur achats éligibles.*

---

**En bref** : **Pi 3** = **référence historique** utile mais **serrée** ; **Pi 4** = un bon compromis réseau et USB pour beaucoup de projets ; **Pi 5** = **plafond performance et RAM**, au prix de la **complexité thermique** et du **coût**.

## FAQ

### Faut-il encore acheter un Raspberry Pi 3 en 2026 ?

Seulement si vous en avez déjà un, ou pour un usage très léger. Pour un achat neuf, le Pi 4 ou le Pi 5 restent plus raisonnables, surtout dès qu’il y a de l’USB 3 ou plusieurs programmes.

### Pi 4 ou Pi 5 pour un premier projet ?

Le Pi 4 reste un bon compromis réseau et USB. Le Pi 5 gagne en puissance et en RAM, mais demande l’alimentation 27 W, un peu plus d’attention à la chaleur, et un budget plus élevé.

### Quelle alimentation pour le Pi 5 ?

L’alimentation officielle 27 W, ou un chargeur USB-C de qualité qui fournit vraiment 5 V et 5 A. Une alim de Pi 4 peut démarrer la carte, puis montrer ses limites dès qu’un port USB tire du courant.

### 4 Go ou 8 Go de RAM ?

4 Go suffisent pour un premier robot ou un serveur léger. 8 Go (ou plus sur le Pi 5) deviennent utiles dès qu’une caméra ou plusieurs services tournent en même temps.

### Le Pi 5 remplace-t-il un ordinateur ?

Pour le web, le code et un peu de bureautique, oui, avec écran, clavier et une carte microSD correcte. Pour un jeu récent ou un montage vidéo lourd, non.

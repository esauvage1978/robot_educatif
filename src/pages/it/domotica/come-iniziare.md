---
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "Hub subito?"
    answer: "Opzionale — il Wi-Fi parte con l’app del produttore."
  - question: "Chiavetta Zigbee?"
    answer: "Quando aggiungete sensori a batteria o controllo locale."
  - question: "Home Assistant?"
    answer: "Ottimo per controllo locale — Green o Raspberry Pi 5."
layout: ../../../layouts/ItPost.astro
title: "Domotica per principianti: da dove iniziare nel 2026?"
description: "Un primo piano domotico concreto per appartamenti e case in Italia: Wi-Fi, Zigbee, Thread e Matter spiegati, cosa comprare per primo e quali regole elettriche rispettare."
updated: "17 novembre 2026"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p>Partite da <strong>un bisogno concreto</strong>: presa, sensore o hub — Wi-Fi subito, Zigbee locale.</p>
</div><div class="ans-i"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="come-iniziare.md" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Punti chiave</h2><ul><li><strong>Tre domande</strong> prima dell’acquisto.</li><li><strong>Affitto</strong>: solo dispositivi da spina.</li><li><strong>Protocolli</strong> spiegati semplice.</li><li><strong>Piano</strong> passo passo.</li></ul></section>

Alcuni link sono di affiliazione (`/go/`).

<div class="article-toc" role="navigation" aria-label="Sommario">
<p class="article-toc-title">Sommario</p>
<ul>
<li><a href="#domande">Tre domande</a></li>
<li><a href="#protocolli">Protocolli</a></li>
<li><a href="#elettrico">Norme elettriche</a></li>
<li><a href="#percorso">Percorso</a></li>
</ul>
</div>

Una casa smart non deve per forza cominciare con una grande centralina e un fine settimana di cablaggi. Questa guida propone un percorso passo dopo passo che funziona tanto in un **appartamento in affitto** quanto in una **casa di proprietà**, e indica i punti a cui fare attenzione in Italia: **prese, marcatura e chi può mettere mano all'impianto**.

## 1. Tre domande prima del primo acquisto {#domande}

1. **Cosa volete automatizzare per primo?** Luci, riscaldamento, un avviso quando la lavatrice ha finito, oppure la misura dei consumi? Partite da un bisogno reale.
2. **Vi piace smanettare?** I dispositivi Wi-Fi funzionano subito con un'app; Zigbee e Home Assistant offrono il controllo locale, ma richiedono un po' di configurazione.
3. **Siete in affitto o proprietari?** In affitto conviene restare su **dispositivi a spina** e sensori a batteria, che non lasciano tracce.

## 2. I protocolli spiegati in modo semplice {#protocolli}

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Protocollo</th>
<th scope="col">Punti di forza</th>
<th scope="col">Limiti</th>
<th scope="col">Ideale per</th>
</tr></thead><tbody>
<tr>
<td data-label="Protocollo"><span class="td-val"><strong>Wi-Fi (2,4 GHz)</strong></span></td>
<td data-label="Punti di forza"><span class="td-val">nessuna centralina, app semplice</span></td>
<td data-label="Limiti"><span class="td-val">consuma di più, spesso dipende dal cloud del produttore</span></td>
<td data-label="Ideale per"><span class="td-val">la prima presa o lampadina smart</span></td>
</tr>
<tr>
<td data-label="Protocollo"><span class="td-val"><strong>Zigbee 3.0</strong></span></td>
<td data-label="Punti di forza"><span class="td-val">consuma poco, rete mesh, funziona in locale</span></td>
<td data-label="Limiti"><span class="td-val">serve un coordinatore USB o una centralina</span></td>
<td data-label="Ideale per"><span class="td-val">sensori, prese, valvole termostatiche</span></td>
</tr>
<tr>
<td data-label="Protocollo"><span class="td-val"><strong>Thread</strong></span></td>
<td data-label="Punti di forza"><span class="td-val">mesh, basso consumo, basato su IP</span></td>
<td data-label="Limiti"><span class="td-val">per ora meno dispositivi</span></td>
<td data-label="Ideale per"><span class="td-val">dispositivi a batteria pensati per durare</span></td>
</tr>
<tr>
<td data-label="Protocollo"><span class="td-val"><strong>Matter</strong></span></td>
<td data-label="Punti di forza"><span class="td-val">un unico standard per Apple Casa, Google Home, Alexa e SmartThings</span></td>
<td data-label="Limiti"><span class="td-val">ancora in evoluzione; passa per Wi-Fi o Thread</span></td>
<td data-label="Ideale per"><span class="td-val">comprare senza legarsi a una marca</span></td>
</tr>
</tbody>
</table>
</div>

## 3. Le basi elettriche in Italia {#elettrico}

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col">Italia</th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">Spine e prese</span></td>
<td data-label="Italia"><span class="td-val">tipo L (10 A e 16 A) e Schuko tipo F; molte prese recenti accettano entrambe</span></td>
</tr>
<tr>
<td><span class="td-val">Tensione di rete</span></td>
<td data-label="Italia"><span class="td-val">230 V, 50 Hz</span></td>
</tr>
<tr>
<td><span class="td-val">Marcatura</span></td>
<td data-label="Italia"><span class="td-val">CE (conformità UE)</span></td>
</tr>
<tr>
<td><span class="td-val">Interruttori e relè da incasso</span></td>
<td data-label="Italia"><span class="td-val">i lavori sull'impianto fisso vanno affidati a un elettricista qualificato, nel rispetto della norma CEI 64-8</span></td>
</tr>
</tbody>
</table>
</div>

**Regola pratica:** comprate sempre i dispositivi a spina nella **versione adatta alle vostre prese**. Un adattatore da viaggio non è una soluzione sicura a lungo termine, soprattutto con carichi importanti come una stufetta.

## 4. Un percorso passo dopo passo {#percorso}

**Passo 1: iniziare con il Wi-Fi, senza centralina.** Una o due prese smart con misura dei consumi bastano per programmare una lampada e scoprire quanto consumano davvero i vostri apparecchi. Shelly propone prese in versioni per i diversi paesi: la [Shelly Plug S Gen3](https://www.shelly.com/it/products/shelly-plug-s-gen3) è un modello europeo con controllo locale.

**Passo 2: aggiungere una centralina.** Per il controllo locale installate [Home Assistant](https://www.home-assistant.io/) su un **Home Assistant Green** già pronto oppure su un **Raspberry Pi 5**: confronto in [Home Assistant Green vs Raspberry Pi 5](/it/domotica/home-assistant-green-vs-raspberry-pi-5/).

**Passo 3: aggiungere un coordinatore Zigbee e i primi sensori.** I sensori di temperatura, apertura e movimento costano poco e durano mesi con una pila a bottone. Vedete [la miglior chiavetta Zigbee per Home Assistant](/it/domotica/miglior-chiavetta-zigbee-home-assistant/), la [matrice compatibilità](/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/) e <a href="/go/az-it-6673efde6d/" rel="sponsored nofollow noopener">SONOFF ZBDongle-E su Amazon.it</a>.

**Passo 4: ampliare dove serve.** Moduli dietro gli interruttori (lavoro da elettricista, vedi [Shelly Gen4: quale modulo scegliere](/it/shelly-gen4-quale-modulo-scegliere/)), valvole termostatiche, un robot aspirapolvere o sensori ESP32 fatti in casa.

## 5. Errori da evitare

- Comprare dispositivi che richiedono cinque app diverse: preferite **Matter** o **Zigbee**, così tutto finisce nello stesso posto.
- Usare una presa economica senza marcatura per una stufetta o un bollitore: controllate il **carico massimo** e la **marcatura CE**.
- Ricablare da soli gli interruttori della luce senza la qualifica necessaria.

**Prossima lettura:** [Prese smart per l'Italia](/it/domotica/prese-smart/), [domotica in affitto](/it/domotica/domotica-affitto-senza-lavori/) e [protocolli Zigbee / Matter](/it/domotica/protocolli-domotica-zigbee-wifi-thread-matter/).

## FAQ {#faq}

### Serve un permesso in affitto?

No per spine smart e sensori a batteria; impianto fisso solo con proprietario ed elettricista.

### Home Assistant o Homey mini?

Home Assistant è flessibile; Homey integra più radio. Confronto: [Home Assistant, Jeedom, Homey](/it/domotica/home-assistant-jeedom-homey-quale-sistema/).

### Da quale scheda ESP32 partire?

DevKitC classico per ESPHome — vedi [quale scheda ESP32](/it/domotica/quale-scheda-esp32-domotica/).

[Tutte le guide alla domotica](/it/domotica/)
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Una presa smart e un’automazione battono dieci scatole mai configurate.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Hub subito?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Opzionale — il Wi-Fi parte con l’app del produttore.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Chiavetta Zigbee?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Quando aggiungete sensori a batteria o controllo locale.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Home Assistant?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ottimo per controllo locale — Green o Raspberry Pi 5.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>


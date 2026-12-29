---
layout: ../../layouts/ItPost.astro
title: "mBlock Bluetooth: il mBot non si connette (soluzioni)"
description: "mBot, mBot2 o Codey Rocky non si collegano in mBlock? Controlla USB, firmware, Bluetooth del PC, associazione, distanza e interferenze, in quest’ordine. Prima il cavo USB."
updated: "19 dicembre 2026"
---

<section class="gt-answer"><div class="gt-answer__body"><h2 id="risposta-in-30-secondi">La risposta in 30 secondi</h2><p>Se <strong>mBlock</strong> non collega in <strong>Bluetooth</strong>: <strong>USB</strong> prima, mBlock e <strong>firmware</strong> aggiornati, radio PC, nuova associazione, test a un metro.</p></div><figure class="gt-answer__media"><img src="/images/models/makeblock-mbot-mcore.webp" alt="mBot mCore" width="960" height="540" loading="eager" decoding="async" /></figure></section>

Il <strong>Bluetooth</strong> tra <strong>mBlock</strong> e un robot (<strong>mBot</strong>, <strong>mBot2</strong>, <strong>Codey Rocky</strong>) è spesso il primo intoppo: con il cavo USB funziona, senza filo no. Le cause stanno in pochi gruppi: <strong>software</strong>, <strong>radio del PC</strong>, <strong>associazione</strong> e <strong>ambiente</strong>. L’ordine qui sotto evita di mescolare tutto.

## 1. L’ordine da seguire

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Passo</th>
<th scope="col">Controllo</th>
<th scope="col">Perché</th>
</tr></thead><tbody>
<tr>
<td data-label="Passo"><span class="td-val">1</span></td>
<td data-label="Controllo"><span class="td-val"><strong>Provare il robot via USB</strong></span></td>
<td data-label="Perché"><span class="td-val">se il caricamento USB fallisce, il Bluetooth non è il problema</span></td>
</tr>
<tr>
<td data-label="Passo"><span class="td-val">2</span></td>
<td data-label="Controllo"><span class="td-val"><strong>Aggiornare mBlock</strong></span></td>
<td data-label="Perché"><span class="td-val">serve una versione adatta al sistema</span></td>
</tr>
<tr>
<td data-label="Passo"><span class="td-val">3</span></td>
<td data-label="Controllo"><span class="td-val"><strong>Aggiornare il firmware del robot</strong></span></td>
<td data-label="Perché"><span class="td-val">un firmware vecchio può bloccare il Bluetooth</span></td>
</tr>
<tr>
<td data-label="Passo"><span class="td-val">4</span></td>
<td data-label="Controllo"><span class="td-val"><strong>Bluetooth del PC</strong></span></td>
<td data-label="Perché"><span class="td-val">modalità aereo, tasto Fn, driver</span></td>
</tr>
<tr>
<td data-label="Passo"><span class="td-val">5</span></td>
<td data-label="Controllo"><span class="td-val"><strong>Associare di nuovo</strong></span></td>
<td data-label="Perché"><span class="td-val">togliere il vecchio dispositivo, poi associare</span></td>
</tr>
<tr>
<td data-label="Passo"><span class="td-val">6</span></td>
<td data-label="Controllo"><span class="td-val"><strong>Distanza e interferenze</strong></span></td>
<td data-label="Perché"><span class="td-val">provare prima a circa 1 m</span></td>
</tr>
</tbody>
</table>
</div>

## 2. Software e firmware

Installa mBlock dal sito ufficiale e leggi le note della versione del tuo modello: [installare mBlock 5](/it/installare-mblock-5-windows/). Aggiorna il firmware seguendo la documentazione Makeblock <strong>del tuo</strong> robot. Dopo un aggiornamento importante, riavvia il robot e il PC.

## 3. Bluetooth sul computer

Su un portatile, la <strong>modalità aereo</strong> o un <strong>tasto Fn</strong> può spegnere la radio senza un avviso chiaro. Se i tentativi restano vuoti, un adattatore USB Bluetooth recente può essere più stabile del chip integrato. Questa pagina non indica un modello.

## 4. Associazione in Windows

Se Windows è in italiano, apri <strong>Impostazioni</strong>, poi <strong>Bluetooth e dispositivi</strong>. Rimuovi il vecchio dispositivo e associa di nuovo. Chiudi le altre app che possono tenere il robot (telecomandi, una seconda finestra di mBlock). I nomi dei menu seguono la lingua di Windows.

## 5. Distanza e interferenze

Prova <strong>vicino al computer</strong> (circa 1 m), senza un muro metallico in mezzo. Allontana i dispositivi <strong>USB 3.0</strong>: possono disturbare alcuni collegamenti a 2,4 GHz. Non è sistematico.

## 6. USB o Bluetooth?

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Situazione</th>
<th scope="col">Scelta</th>
</tr></thead><tbody>
<tr>
<td data-label="Situazione"><span class="td-val">Aula</span></td>
<td data-label="Scelta"><span class="td-val">USB per <strong>caricare</strong> il programma; Bluetooth per le prove se la stanza lo consente</span></td>
</tr>
<tr>
<td data-label="Situazione"><span class="td-val">Gara o dimostrazione</span></td>
<td data-label="Scelta"><span class="td-val">USB, oppure un collegamento <strong>provato il giorno prima</strong></span></td>
</tr>
<tr>
<td data-label="Situazione"><span class="td-val">Ricerca del guasto</span></td>
<td data-label="Scelta"><span class="td-val"><strong>sempre</strong> verificare via USB prima di incolpare il robot</span></td>
</tr>
</tbody>
</table>
</div>

Prima l’<strong>USB</strong>, per vedere se il robot risponde. Poi il <strong>Bluetooth</strong>, con mBlock aggiornato e un’associazione pulita. Il passo successivo è il [primo programma mBot](/it/primo-programma-mbot/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><p><strong>USB prima</strong>, poi Bluetooth; al primo successo passate al <a href="/it/primo-programma-mbot/">primo programma</a>.</p>
<p><strong>Consiglio pratico:</strong> Salvate ogni progetto come file .mblock sul PC — recuperate in un attimo dopo un aggiornamento di mBlock.</p>
</section>
<section class="gt-faq"><h2 id="gt-faq-title">FAQ</h2><details class="gt-fold gt-fold--faq"><summary>USB o Bluetooth?</summary><p>USB per firmware e primo upload.</p></details><details class="gt-fold gt-fold--faq"><summary>Robot sbagliato in mBlock</summary><p>mBot2/CyberPi vs mCore.</p></details><details class="gt-fold gt-fold--faq"><summary>Bluetooth instabile</summary><p>Pile AA e <a href="/it/installare-mblock-5-windows/">mBlock 5</a> aggiornato.</p></details></section>
<section class="gt-readalso rx rx-ra3" aria-labelledby="gt-readalso-title" data-pagefind-ignore="all"><h2 class="st" id="gt-readalso-title"><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-ti-robot" /></svg></span><span class="st-band">Da leggere anche</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks" /></svg></h2><div class="ac-grid"><a class="ac" href="/it/primo-programma-mbot/"><div class="ac-cover"><img src="/images/products/mbot2.webp" alt="Primo programma" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Primo programma</h3></div></a><a class="ac" href="/it/installare-mblock-5-windows/"><div class="ac-cover"><img src="/images/illustrations/installer-mblock-5-sous-windows-10.webp" alt="mBlock 5" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>mBlock 5</h3></div></a><a class="ac" href="/it/mbot-vs-mbot2/"><div class="ac-cover"><img src="/images/models/makeblock-mbot2.webp" alt="mBot vs mBot2" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>mBot vs mBot2</h3></div></a></div></section>

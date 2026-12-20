---
layout: ../../layouts/ItPost.astro
title: "Raspberry Pi 3 kit: messa in funzione e installazione del sistema"
description: "Raspberry Pi 3 Model B: hardware con micro-USB, Imager, Raspberry Pi OS a 32 bit, Wi‑Fi, SSH e risoluzione dei problemi. Tutorial per principianti."
updated: "19 dicembre 2026"
faqSchema:
  - question: "A chi serve questo tutorial?"
    answer: "A chi segue Raspberry Pi 3 kit: messa in funzione e installazione del sistema passo dopo passo su Robot Éducatif."
  - question: "Installare tutto insieme?"
    answer: "No: verificate ogni passaggio prima di andare avanti."
  - question: "Dove chiedere aiuto?"
    answer: "Leggete i link correlati o usate il modulo in fondo alla pagina."
heroImage: "/images/blog-thumbnails/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>Raspberry Pi 3 kit: messa in funzione e installazione del sistema</strong> — Raspberry Pi 3 Model B: hardware con micro-USB, Imager, Raspberry Pi OS a 32 bit, Wi‑Fi, SSH e risoluzione dei problemi. Tutorial per principianti.</p>
</div><div class="ans-i"><img src="/images/blog-thumbnails/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp" alt="Raspberry Pi 3 kit: messa in funzione e installazione del sistema" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Punti da verificare prima di continuare</h2>
<ul>
<li>Leggere i prerequisiti del tutorial</li>
<li>Provare una versione minimale prima del progetto completo</li>
<li>Tenere un backup dei file</li>
</ul>
</section>


Alcuni link in questa pagina sono di affiliazione. Se acquisti tramite questi link, possiamo ricevere una commissione senza costi aggiuntivi. Controlla il prezzo del giorno sulla scheda del negozio.

Il <strong>Raspberry Pi 3 Model B</strong> (2016) resta un ingresso accessibile nell’ecosistema <strong>Linux</strong> e dei <strong>sistemi embedded</strong> (schede a basso consumo), nella <strong>programmazione</strong> (Python, C…) e nei progetti <strong>GPIO (General Purpose Input/Output — pin per sensori/attuatori)</strong> (LED, sensori, piccoli robot da tavolo). Non è più il modello più recente, ma la <strong>procedura di avvio</strong> è la stessa per molte schede Pi: <strong>scheda microSD</strong>, <strong>Raspberry Pi OS</strong>, <strong>rete</strong>, <strong>aggiornamenti</strong>, poi <strong>accesso remoto</strong> (<strong>SSH</strong>, Secure Shell: un terminale a distanza; <strong>VNC</strong>, Virtual Network Computing: un desktop a distanza).

Questo tutorial ti guida <strong>passo dopo passo</strong>. Aggiorna il vecchio nome <strong>Raspbian</strong> (oggi <strong>Raspberry Pi OS</strong>) e integra le <strong>opzioni moderne</strong> di Imager (Wi‑Fi, SSH, utente) per evitare spesso uno schermo al primo avvio.

Confronto: [Pi 3 vs 4 vs 5](/it/raspberry-pi-3-vs-4-vs-5/). RAM: [Pi 4 quale RAM](/it/raspberry-pi-4-quale-ram/), [Pi 5 quale RAM](/it/raspberry-pi-5-quale-ram/).

## 1. Promemoria: cos’è un Raspberry Pi 3 Model B

| Elemento | Dettaglio utile |
|------|----------------|
| <strong>Processore</strong> | Broadcom BCM2837, quad-core <strong>~1,2 GHz</strong> (ARMv8, spesso modalità 32 bit) |
| <strong>Memoria</strong> | <strong>1 GB</strong> di RAM LPDDR2 |
| <strong>Rete</strong> | Ethernet <strong>100 Mbit/s</strong>, Wi‑Fi <strong>802.11n</strong>, <strong>Bluetooth 4.1</strong> |
| <strong>USB</strong> | 4 porte USB 2.0 |
| <strong>Video</strong> | HDMI <strong>a dimensione piena</strong> (non micro-HDMI come su Pi 4/5) |
| <strong>Archiviazione</strong> | <strong>Scheda microSD</strong> (sistema operativo) |
| <strong>GPIO</strong> | 40 pin (compatibile con molti case e <strong>HAT</strong> = scheda di espansione sui pin GPIO) |

*In pratica*: per <strong>multimedia 4K</strong>, un <strong>desktop</strong> molto fluido o <strong>USB 3</strong>, un <strong>Pi 4</strong> o <strong>Pi 5</strong> è più comodo; per <strong>imparare</strong>, <strong>domotica leggera</strong>, un <strong>server</strong> modesto o <strong>robotica</strong> su piccola scala, un Pi 3 può ancora bastare — soprattutto se lo hai già.

<strong>Illustrazione (scheda reale)</strong> — Raspberry Pi 3 Model B:

![Raspberry Pi 3 Model B, vista dall’alto — connettori USB, Ethernet, GPIO](/images/blog/raspberry-pi3-mise-en-route/raspberry-pi-3-model-b-sven-petersen-cc-by-sa-4.webp)

*Foto: [Sven.petersen](https://commons.wikimedia.org/wiki/File:9815_-_Raspberry_Pi_3.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons.*

## 2. Materiale necessario

- La <strong>scheda</strong> Raspberry Pi 3 Model B.
- <strong>Scheda microSD</strong>: 16 GB o più, <strong>classe A1/A2</strong> o marca affidabile; 32 GB resta un buon compromesso.
- <strong>Alimentazione</strong>: <strong>5 V</strong> in <strong>micro-USB</strong>, corrente <strong>≥ 2,5 A</strong> consigliata (sottoalimentazione = schermi strani o riavvii).
- <strong>Schermo + tastiera + mouse</strong> (facoltativi se prepari tutto con <strong>Imager</strong> in modalità senza schermo).
- <strong>Cavo di rete</strong> o Wi‑Fi; per il primo avvio, il <strong>cablato</strong> evita un passo di risoluzione problemi.

Schema dei <strong>collegamenti comuni</strong> (alimentazione, HDMI, zona SD):

![Schema dei collegamenti abituali Raspberry Pi 3 Model B](/images/blog/raspberry-pi3-mise-en-route/connexions-pi3.svg)

## 3. Preparare la scheda SD con Raspberry Pi Imager

Lo strumento ufficiale <strong>Raspberry Pi Imager</strong> scrive <strong>Raspberry Pi OS</strong> (o un’altra immagine) sulla microSD da un PC Windows, macOS o Linux.

1. Scarica <strong>Imager</strong> dalla pagina ufficiale: [https://www.raspberrypi.com/software/](https://www.raspberrypi.com/software/)
2. Installalo, inserisci la <strong>microSD</strong> (adattatore USB se serve).
3. Avvia Imager; segui <strong>CHOOSE OS → CHOOSE STORAGE → WRITE</strong>.

![Flusso logico: OS, archiviazione, scrittura, poi inserimento nel Pi](/images/blog/raspberry-pi3-mise-en-route/imager-etapes.svg)

### 3.1 Quale OS scegliere per un Pi 3?

- <strong>Raspberry Pi OS (32-bit)</strong>: il più <strong>documentato</strong> e <strong>leggero</strong> per questa scheda.
- <strong>Raspberry Pi OS (64-bit)</strong>: possibile su Pi 3, a volte un po’ più <strong>esigente</strong> in RAM; da testare secondo l’uso.

Evita un desktop troppo pesante se punti soprattutto a <strong>server</strong> o <strong>robotica</strong>: l’immagine <strong>Lite</strong> (senza interfaccia grafica) è ideale per solo SSH.

### 3.2 Opzioni avanzate (molto consigliate)

Prima di scrivere sulla scheda, apri l’<strong>icona a forma di ingranaggio</strong> (*Advanced options*) in Imager. Spesso puoi:

- definire il <strong>nome host</strong> (es. `raspberrypi.local`);
- attivare <strong>SSH</strong> e autenticazione per <strong>password</strong> o <strong>chiave</strong>;
- configurare il <strong>Wi‑Fi</strong> (SSID, il nome della tua rete Wi‑Fi, + password);
- creare un <strong>account utente</strong> e una <strong>password</strong> (sulle immagini recenti, la coppia storica `pi` / `raspberry` <strong>non è più</strong> il default imposto — tutto si imposta qui o al primo avvio).

È ciò che consente un primo boot <strong>senza schermo</strong>: la scheda entra in rete, SSH è pronto, ti colleghi da un altro PC.

### 3.3 Scrivere e finalizzare

- Conferma che il <strong>disco selezionato</strong> sia davvero la tua <strong>microSD</strong> (tutto il contenuto sarà cancellato).
- Attendi la fine della scrittura e della <strong>verifica</strong> se proposta.
- Estrai la scheda correttamente, inseriscila <strong>nel Pi</strong> (contatti verso l’alto, lato «corto» secondo il case).

## 4. Primo avvio e assistente

1. Collega <strong>prima</strong> schermo e tastiera se li usi, poi l’<strong>alimentazione</strong> micro-USB.
2. Al primo avvio, un <strong>assistente</strong> (secondo la versione) può chiedere: <strong>paese</strong>, <strong>lingua</strong>, <strong>fuso orario</strong>, <strong>password</strong> dell’account, <strong>schermo intero</strong> HDMI, <strong>Wi‑Fi</strong>, <strong>aggiornamenti</strong> software.

<strong>Consiglio</strong>: accetta gli <strong>aggiornamenti</strong> proposti alla fine dell’assistente, oppure falli manualmente (sezione successiva).

Se avevi tutto preimpostato in Imager e sei solo in <strong>SSH</strong>, questo assistente può essere minimo o già aggirato — secondo l’immagine esatta.

## 5. Aggiornare il sistema (indispensabile)

Apri un terminale sul Pi (o una sessione SSH):

```bash
sudo apt update
sudo apt full-upgrade -y
sudo reboot
```

Questo allinea <strong>Raspberry Pi OS</strong> e i pacchetti alle patch di sicurezza. Ripeti regolarmente su una macchina esposta in rete.

## 6. Attivare SSH e VNC in seguito

Se non hai attivato SSH in Imager:

- Menu <strong>Preferenze</strong> → <strong>Raspberry Pi Configuration</strong> (o `sudo raspi-config`) → scheda <strong>Interfaces</strong>:
  - <strong>SSH</strong>: <strong>Enabled</strong> per la console remota;
  - <strong>VNC</strong>: <strong>Enabled</strong> per il desktop grafico remoto (server <strong>RealVNC</strong> integrato in Raspberry Pi OS con desktop).

Riavvia se richiesto. Per collegarti in VNC da un altro PC, usa <strong>VNC Viewer</strong> (client ufficiale) con l’<strong>indirizzo IP</strong> del Pi o `raspberrypi.local` (mDNS).

## 7. Collegarsi in SSH da Windows

1. Sul Pi: annota l’<strong>indirizzo IP</strong> (`hostname -I` o menu rete).
2. Su Windows 11, <strong>OpenSSH</strong> è spesso disponibile: apri <strong>PowerShell</strong> o <strong>Terminal</strong> e digita `ssh utente@indirizzo_ip`.
3. Altrimenti, <strong>PuTTY</strong> resta un client grafico comune per SSH.

<strong>Sicurezza</strong>: cambia la password di default e preferisci a lungo termine una <strong>chiave SSH</strong> piuttosto che una password su Internet.

## 8. Trasferire file: meglio SFTP che il «FTP classico»

Con <strong>SSH</strong> attivo hai già <strong>SFTP</strong> (SSH File Transfer Protocol): stessa <strong>porta 22</strong>, cifratura inclusa.

- <strong>FileZilla</strong>: protocollo <strong>SFTP</strong>, host = IP del Pi, utente / password (o chiave), porta <strong>22</strong>.
- Non serve installare <strong>vsftpd</strong> per un uso familiare o didattico; il <strong>FTP</strong> non cifrato (porta 21) è oggi <strong>sconsigliato</strong> su una rete non controllata.

*(Una versione precedente di questo articolo dettagliava <strong>vsftpd</strong>: resta possibile per esigenze molto specifiche, ma SFTP copre quasi tutti i casi «inviare un file al Pi».)*

## 9. Risoluzione problemi rapida

| Sintomo | Cosa provare |
|---------|------|
| <strong>Fulmine giallo</strong> in un angolo dello schermo | Spesso <strong>sottoalimentazione</strong> o cavo micro-USB troppo sottile — prova un’alimentazione <strong>5 V / 2,5 A</strong> di qualità. |
| Schermo nero all’avvio | Verifica <strong>HDMI</strong>, a volte collegare <strong>dopo</strong> l’accensione; prova un’altra risoluzione in `raspi-config`. |
| Niente IP / niente Wi‑Fi | Cavo Ethernet per il test; verifica SSID / password inseriti in <strong>Imager</strong>; router che accetta il Pi. |
| SSH «connection refused» | SSH non attivo: collega uno schermo una volta o riscrivi la scheda con Imager (opzioni avanzate). |

## 10. Pi 3 e seguito del progetto

Una volta stabile la <strong>base di sistema</strong>, puoi passare a <strong>progetti di codice</strong> (Python, GPIO), <strong>server</strong> (web, piccolo NAS, VPN di casa), o confrontare con un <strong>robot educativo</strong> tutto-in-uno — vedi [robot 14 anni](/it/robot-programmabile-14-anni/) e [miglior robot educativo 2026](/it/miglior-robot-educativo-2026/).

## Hardware compatibile con Raspberry Pi 3 (affiliazione)

Questo tutorial riguarda il <strong>Pi 3</strong>: l’alimentazione avviene tramite <strong>micro-USB</strong> (non USB-C come sul Pi 4 e sul Pi 5) e per iniziare si consiglia un sistema a <strong>32 bit</strong>. I link qui sotto puntano a questo hardware. <strong>Verifica</strong> connettore, corrente e compatibilità su ogni scheda prodotto prima di acquistare, perché i prezzi cambiano. I link kit, microSD e libro sono ricerche per confrontare le offerte. Il link dell’alimentatore punta al riferimento ufficiale micro-USB 5 V / 2,5 A per il Pi 3; verifica comunque il connettore sulla scheda.

- [Kit Raspberry Pi 3 Model B](https://www.amazon.it/dp/B01CD5VC92?tag=roboteducat0f-21)
- [Scheda microSD 32 GB classe A1](https://www.amazon.it/dp/B073K14H8V?tag=roboteducat0f-21)
- [Alimentatore 5 V / 2,5 A micro-USB per Pi 3](https://www.amazon.it/dp/B01CO1HZJ6?tag=roboteducat0f-21)
- Libro Raspberry Pi per principianti

Per una scheda più recente (USB-C), consulta il [confronto Pi 3 vs 4 vs 5](/it/raspberry-pi-3-vs-4-vs-5/). Non confondere mai l’alimentatore di un Pi 5 con quello di un Pi 3.

*Partner Amazon — commissione possibile sugli acquisti idonei.*

---

<strong>In sintesi</strong>: <strong>Raspberry Pi Imager</strong> + <strong>Raspberry Pi OS</strong>, <strong>opzioni avanzate</strong> per SSH/Wi‑Fi, <strong>aggiornamenti</strong> `apt`, poi <strong>SSH</strong> e <strong>VNC</strong> secondo le esigenze — hai una base sana per tutto ciò che segue su un <strong>Raspberry Pi 3 Model B</strong>.

*Autore: Emmanuel Sauvage.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Per domotica seria prevedete microSD di qualità e alimentatore dedicato — risparmiare qui costa riavvii random.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">A chi serve questo tutorial?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>A chi segue Raspberry Pi 3 kit: messa in funzione e installazione del sistema passo dopo passo su Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Installare tutto insieme?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No: verificate ogni passaggio prima di andare avanti.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Dove chiedere aiuto?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Leggete i link correlati o usate il modulo in fondo alla pagina.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Domande frequenti</h2>
<div class="ac-grid">
<a href="/it/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/it/domotica/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Domotica</h3></a>
<a href="/it/marchio-makeblock/"><img src="/images/products/mbot.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Makeblock</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Resta sul tema</h3><p>Tutorial di robotica educativa, Python e domotica su Robot Éducatif.</p></aside>

<p><strong>Consiglio pratico:</strong> Per domotica seria prevedete microSD di qualità e alimentatore dedicato — risparmiare qui costa riavvii random.</p>

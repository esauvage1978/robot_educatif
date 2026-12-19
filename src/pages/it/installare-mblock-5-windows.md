---
layout: ../../layouts/ItPost.astro
title: "Installare mBlock 5 su Windows 10/11 (driver CH340) (tutorial)"
description: "Installare mBlock 5 gratis su Windows 10/11: download ufficiale Makeblock, UAC, SmartScreen e driver CH340 per mBot."
updated: "19 dicembre 2026"
schemaUpdated: "2026-10-31"
heroImage: "/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp"
faqSchema:
  - question: "SmartScreen blocca?"
    answer: "Altre informazioni → Esegui comunque se il file è da mblock.cc."
  - question: "Nessuna porta COM?"
    answer: "Driver CH340 e cavo USB dati."
  - question: "Senza admin?"
    answer: "<a href=\"/it/mblock-online-senza-installazione/\">mBlock online</a> in Chrome."
---

<div class="callout-no-install" style="border:2px solid #0f766e;border-radius:12px;padding:1rem 1.2rem;margin:1rem 0 1.25rem;background:#f0fdfa;color:#134e4a;">
<strong>Non vuoi installare nulla?</strong> Usa <a href="/it/mblock-online-senza-installazione/" style="font-weight:700;color:#0f766e;text-decoration:underline;">mBlock online nel browser (senza installazione)</a>.
</div>


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p>Scaricate da <strong>mblock.cc</strong>, accettate UAC, installate CH340 e aggiungete il robot in mBlock.</p>
</div><div class="ans-i"><img src="/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp" alt="mBlock 5 su Windows" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Punti chiave</h2>
<ul>
<li>Solo download ufficiale da <strong>mblock.cc</strong></li>
<li>Account amministratore per installer ~380 MB</li>
<li>Driver <strong>CH340</strong> dopo il primo USB</li>
</ul>
</section>

<div class="callout-quick" style="border:2px solid #2b7de9;border-radius:12px;padding:1rem 1.2rem;margin:1rem 0 1.5rem;background:#f2f7ff;color:#1f2430;">

<strong>Risposta diretta (ottobre 2026)</strong> — Su <strong>Windows 10/11</strong>: scarica <strong>mBlock 5 PC</strong> da [mblock.cc](https://www.mblock.cc/en-us/download/) (vedi [scaricare mBlock 5 gratis](/it/scaricare-mblock-5-gratis/)), avvia l’installer, clicca <strong>Sì</strong> sul <strong>UAC</strong> (<strong>Controllo account utente</strong>), attendi la copia, poi conferma <strong>Setup_Driver_CH341</strong> per il driver <strong>CH340</strong>. Sblocca <strong>SmartScreen</strong> solo per <strong>Makeblock</strong>. Poi: [primi passi mBlock](/it/primi-passi-mblock-5/) e [blocchi mBot](/it/installare-blocchi-mbot/). Guida software: [quale mBlock scegliere](/it/software-mblock-quale-scegliere/).

> <strong>Registro</strong>: questa guida usa il <strong>tu</strong> (come le altre guide mBlock in italiano).

### Quando installare mLink?

| Situazione | Cosa installare |
|------------|-----------------|
| Robot via <strong>USB</strong> + app desktop | <strong>mBlock 5</strong> basta per iniziare |
| Uso <strong>web</strong> / certi bridge Makeblock | <strong>mLink</strong> in più (vedi FAQ sotto) |
| Solo prova senza robot | [mBlock online](https://ide.mblock.cc/) senza installer |

<strong>Accesso rapido a mBlock 5</strong>

- <strong>Online, senza installazione:</strong> apri [ide.mblock.cc](https://ide.mblock.cc/) in Chrome o Edge e iniziate subito a programmare.
- <strong>Su PC:</strong> scarica gratis l’applicazione su [mblock.cc](https://www.mblock.cc/en-us/download/), poi segui questa guida per Windows 10 o 11.
- <strong>Primo progetto in 2 minuti:</strong> scegliete il Panda, trascinate «quando si clicca la bandiera verde» poi «dire Ciao!», e cliccate la bandiera verde.

<strong>Il robot più semplice da pilotare con mBlock:</strong> il [Makeblock mBot2 con scheda CyberPi](https://www.amazon.it/dp/B0919F9CKS?tag=roboteducat0f-21) (link affiliato Amazon.it), programmabile a blocchi e poi in Python. Per scegliere secondo l’età: [robot per 8 anni](/it/robot-programmabile-8-anni/), [robot per 10 anni](/it/robot-programmabile-10-anni/), [kit robot Arduino](/it/kit-robot-arduino-per-bambini/).

</div>

<figure class="article-figure">
  <img src="/images/blog/installer-mblock/ecran-01-page-makeblock.png" alt="Screenshot: pagina ufficiale Makeblock Download, sezione Windows per mBlock 5." width="960" height="540" loading="eager" decoding="async" />
  <figcaption>Pagina di download ufficiale Makeblock (mblock.cc). Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

<strong>mBlock 5 si scarica gratuitamente</strong> dal sito ufficiale <strong>[mblock.cc](https://www.mblock.cc/en-us/download/)</strong> (installer Windows di circa 380 MB). Questa guida ti accompagna <strong>dalla A alla Z</strong> per <strong>installare mBlock 5.6</strong> (programmazione a blocchi Makeblock) su <strong>Windows 10</strong> o <strong>Windows 11</strong>. Il numero esatto di versione può evolvere (<strong>5.6.x</strong>) secondo il sito ufficiale. Nelle versioni recenti dell’installer, <strong>dopo l’accettazione del Controllo account utente (UAC)</strong>, l’installazione <strong>parte subito</strong>: non c’è <strong>più una schermata</strong> per la lingua predefinita, la cartella di installazione, il menu Start, il collegamento sul desktop o un riepilogo prima della copia dei file.

<strong>Illustrazioni:</strong> catture reali dell’installazione; le etichette possono variare secondo Windows o la versione di mBlock.

mBlock esiste anche per <strong>macOS</strong>, <strong>iOS</strong>, <strong>Android</strong>, <strong>Linux</strong> e <strong>Chromebook</strong> — qui trattiamo solo <strong>Windows</strong>. Impossibile installare software sulla macchina? <strong>mBlock online</strong> funziona nel browser: vedi la guida per [programmare con mBlock online senza installare nulla](/it/mblock-online-senza-installazione/).

Una volta fatta l’installazione, potrai programmare un robot come l’<strong>[mBot](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21)</strong> (link Amazon affiliato).

## Prima di iniziare (prerequisiti)

- <strong>Account amministratore</strong> (o password amministratore): Windows mostrerà spesso una finestra <strong>Controllo account utente</strong>; occorre poter cliccare su <strong>Sì</strong>.
- <strong>Connessione Internet</strong> solo per <strong>scaricare</strong> l’installer; l’uso di mBlock in locale può poi avvenire senza rete secondo l’uso.
- <strong>Spazio su disco</strong>: il file di installazione pesa <strong>circa 380 MB</strong>; <strong>una volta installato</strong>, il programma occupa <strong>circa 1,05 GB</strong> sul disco (cartella sotto `Program Files`, valore che può variare leggermente secondo la versione). Prevedi <strong>almeno 1,5–2 GB</strong> liberi sul disco di sistema per l’installazione, i file distribuiti e gli aggiornamenti (margine confortevole).
- <strong>Antivirus / firewall</strong>: in caso di blocco raro del file `.exe`, verifica che la fonte sia davvero <strong>mblock.cc</strong> (sito ufficiale) prima di autorizzare l’eccezione.

---

## Passo 1 — Scaricare l’installer Windows

### 1.1 Aprire la pagina ufficiale

Vai alla pagina di download Makeblock:

<strong>[mblock.cc — Download (Windows)](https://www.mblock.cc/en-us/download/)</strong>

Usa di preferenza <strong>Chrome</strong>, <strong>Edge</strong> o <strong>Firefox</strong> aggiornati. Evita link «mirror» o siti terzi: scarica <strong>solo</strong> dal dominio ufficiale.

### 1.2 Scegliere Windows e la variante giusta

Sulla pagina:

- Seleziona la sezione <strong>Windows</strong>.
- Privilegia la versione <strong>64 bit</strong> se il PC è recente (caso più frequente). Se non sapete: in Windows, <strong>Impostazioni → Sistema → Informazioni</strong> indica il tipo di sistema (<strong>64 bit</strong> o <strong>32 bit</strong>).

Il file scaricato assomiglia in genere a un nome del tipo <strong>`mblock5-win32-….exe`</strong>, <strong>`mblock5-win64-….exe`</strong> o <strong>`V5.6.0.exe`</strong> — il nome esatto può variare secondo la versione pubblicata.

Preferisci sempre <strong>[mblock.cc](https://www.mblock.cc/en-us/download/)</strong> quando è di nuovo accessibile, per avere l’<strong>ultima</strong> versione e le <strong>impronte</strong> attese.

![Cattura schermo: pagina di download Makeblock — mBlock 5 per Windows](/images/blog/installer-mblock/ecran-01-page-makeblock.png)

*Individuate la sezione <strong>mBlock 5</strong> e il pulsante <strong>Download</strong> per <strong>Windows</strong> (etichette che possono variare secondo la versione del sito).*

### 1.3 Dove viene salvato il file?

Dopo il clic su <strong>Download</strong>:

- Il file arriva spesso in <strong>`Questo PC → Download`</strong>.
- In <strong>Edge</strong> o <strong>Chrome</strong>, una barra in basso nella finestra può mostrare il download: puoi cliccare su <strong>Apri file</strong> o <strong>Mostra nella cartella</strong>.
- Scorciatoia utile: <strong>`Ctrl + J`</strong> apre l’elenco dei download in diversi browser.

<strong>A proposito di mLink:</strong> lo strumento <strong>mLink</strong> serve soprattutto alla connessione hardware / alcuni usi. Per lavorare <strong>con l’applicazione installata</strong> come in questa guida, concentrati su <strong>mBlock 5</strong> per Windows. Puoi anche usare <strong>[mBlock online](https://ide.mblock.cc/)</strong> se preferisci non installare nulla.

---

## Passo 2 — Avviare l’installer

### 2.1 Aprire il file `.exe`

1. Apri <strong>Esplora file</strong> (`Windows + E`).
2. Andate in <strong>Download</strong>.
3. Individuate il file <strong>`.exe`</strong> scaricato (icona di applicazione o di installer).
4. <strong>Doppio clic</strong> su questo file per avviare l’installazione.

![Cattura schermo: Esplora risorse Windows — file installer mBlock in Download](/capture/installer-mblock-5-sous-windows-10/explorateur_telechargement.png)

*Il <strong>nome esatto</strong> del file dipende dalla versione; l’importante è avviare il <strong>giusto</strong> `.exe` che avete appena scaricato.*

### 2.2 Controllo account utente (UAC)

Windows può mostrare una finestra <strong>«Consentire a questa app di apportare modifiche…»</strong> con i pulsanti <strong>No</strong> e <strong>Sì</strong>.

- Clicca su <strong>Sì</strong> per autorizzare l’installer a modificare il computer (comportamento normale per un software installato in `Program Files`).

Finestra <strong>UAC</strong> (<strong>Controllo account utente</strong>): Windows chiede se l’app può apportare modifiche — serve <strong>Sì</strong> per installare in `Program Files`.

*Se non siete amministratori, chiedete a una persona che ha i diritti sulla macchina.*

### 2.3 Installazione automatica (senza assistente «passo per passo»)

Dopo <strong>Sì</strong> sull’<strong>UAC</strong>, l’installer <strong>recente</strong> non propone <strong>più</strong>:

- una <strong>lingua</strong> di installazione;
- una <strong>cartella</strong> di destinazione da scegliere manualmente;
- opzioni <strong>menu Start</strong> / <strong>collegamento desktop</strong>;
- una schermata <strong>Riepilogo</strong> con un pulsante <strong>Installa</strong> separato.

La <strong>copia dei file</strong> inizia <strong>subito</strong> (posizione abituale: sotto <strong>`Program Files`</strong>, gestita dall’installer). Attendi fino alla schermata finale.

### 2.4 Barra di avanzamento

Durante la <strong>copia dei file</strong>, può comparire una finestra con una <strong>barra di avanzamento</strong>. <strong>Non chiudere</strong> la finestra finché l’installer non lo indica.

![Screenshot: progresso installazione mBlock 5 su Windows](/images/blog/installer-mblock/ecran-09-progression.png)

*Barra di avanzamento dopo il UAC. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.*

### 2.5 Fine dell’installazione

Alla fine, compare una schermata del tipo <strong>«Install Finished»</strong> / installazione <strong>completata</strong>. In genere <strong>non c’è più una casella</strong> tipo «Avvia mBlock»: clicca su <strong>Finish</strong> / <strong>Fine</strong> per chiudere l’assistente.

![Cattura schermo: fine dell’installazione mBlock — pulsante Fine / Finish](/capture/installer-mblock-5-sous-windows-10/installation_fin.png)

### 2.6 Dimensione sul disco dopo l’installazione

Dopo l’installazione, la cartella <strong>mBlock</strong> (spesso <strong>`Program Files\mBlock5`</strong>) mostra circa <strong>1,05 GB</strong> nelle <strong>proprietà</strong> Windows (<strong>Dimensioni</strong> / <strong>Dimensioni su disco</strong>) — la cifra esatta può variare un po’ secondo la <strong>versione</strong> di mBlock e il <strong>file system</strong>.

![Cattura schermo: proprietà della cartella mBlock — dimensione sul disco dopo l’installazione](/capture/installer-mblock-5-sous-windows-10/taille-dossier-mblock-apres-install.png)

### 2.7 Aprire mBlock dopo l’installazione

Poi apri mBlock tramite:

1. il <strong>collegamento sul desktop</strong>, oppure  
2. il <strong>menu Start</strong>: digita <strong>mBlock</strong> e apri l’applicazione.

Poi segui <strong>[Primi passi con mBlock 5](/it/primi-passi-mblock-5/)</strong> per orientarti nell’interfaccia.

---

## Passo 3 — Driver CH340 e porta COM

Molti mBot usano un chip USB-seriale <strong>CH340/CH341</strong>. Alla <strong>fine</strong> dell’installazione di mBlock compare spesso <strong>Setup_Driver_CH341</strong>: clicca <strong>Install</strong> e attendi *Driver install success*.

Se Windows non crea una porta <strong>COM</strong> quando colleghi il cavo:

1. Collega l’mBot in <strong>USB</strong>, accendi il robot (ON).
2. Apri <strong>Gestione dispositivi</strong> → <strong>Porte (COM e LPT)</strong> oppure <strong>Altri dispositivi</strong> (punto esclamativo).
3. Se manca il driver: scarica il <strong>CH340</strong> dal sito del produttore del chip o dalla doc Makeblock, installa, <strong>riavvia</strong> se richiesto.
4. In mBlock → <strong>Connetti</strong> → scegli la porta <strong>COMx</strong> elencata.

<strong>Test riuscito</strong>: mBlock mostra il robot connesso e puoi usare <strong>Carica</strong>. Se fallisce: [problemi Bluetooth/USB mBlock](/it/mblock-bluetooth-problemi/), [primo programma mBot](/it/primo-programma-mbot/), cavo <strong>dati</strong>.

![Screenshot: installazione mBlock 5 completata su Windows](/images/blog/installer-mblock/ecran-10-termine.png)

*Fine installazione desktop. Screenshot — Emmanuel Sauvage, Robot Éducatif — ottobre 2026.*

---

## Risoluzione rapida

| Problema | Pista |
|----------|--------|
| Il file `.exe` non si avvia | <strong>Proprietà</strong> → <strong>Sblocca</strong> se visibile; <strong>Esegui come amministratore</strong>; riscarica il file; vedi la FAQ sotto. |
| Messaggio <strong>Windows ha protetto il PC</strong> (SmartScreen) | <strong>Ulteriori informazioni</strong> → <strong>Esegui comunque</strong> — solo se il file proviene davvero da <strong>mblock.cc</strong> o dal <strong>link di riserva</strong> proposto più sopra su <strong>questo sito</strong>. |
| Installazione interrotta / schermata di errore | Antivirus o firewall: autorizza l’installer o disattiva <strong>temporaneamente</strong> la protezione per il tempo dell’installazione (poi riattivala). |
| UAC bloccato / niente diritti admin | Account amministratore o aiuto di un adulto / del servizio informatico. |
| Robot assente in <strong>Connetti</strong> | Driver <strong>CH340</strong> mancante o cavo solo ricarica — <strong>Setup_Driver_CH341</strong>, cavo dati, [Bluetooth/USB](/it/mblock-bluetooth-problemi/) |
| Schermate dell’installer in inglese | Le etichette <strong>Finish</strong>, <strong>Install Finished</strong>, ecc. sono comuni; la <strong>lingua dell’interfaccia</strong> di mBlock si regola nell’<strong>applicazione</strong> dopo l’apertura. |

---

## Domande frequenti (FAQ)

### Cos’è mBlock 5?

<strong>mBlock 5</strong> (a volte scritto <strong>mblock 5</strong>) è l’ambiente di programmazione a blocchi sviluppato da <strong>Makeblock</strong>, vicino a <strong>Scratch</strong>, usato soprattutto per i robot <strong>mBot</strong> e il resto dell’ecosistema Makeblock.

### Dove scaricare mBlock 5.6 gratis?

Pagina ufficiale: <strong>[mblock.cc — download](https://www.mblock.cc/en-us/download/)</strong>. Seleziona <strong>Windows</strong> e la variante adatta (<strong>64 bit</strong> in priorità). Evitate gli installer su siti terzi non ufficiali.

### mBlock 5 è gratis e disponibile in italiano?

Sì: il download standard è <strong>gratuito</strong>. L’installer <strong>non chiede più</strong> la lingua all’inizio: l’interfaccia di <strong>mBlock</strong> può seguire <strong>Windows</strong> o regolarsi nei <strong>parametri / lingua</strong> del software dopo l’installazione.

### Windows 11: stessa procedura?

Sì. I passi descritti per <strong>Windows 10</strong> si applicano in genere tali e quali sotto <strong>Windows 11</strong> (UAC, copia diretta dei file, cartella sotto `Program Files`).

### Devo installare esattamente la 5.6?

Installate l’<strong>ultima versione stabile</strong> proposta sul sito ufficiale (spesso <strong>5.6.x</strong> o più recente): l’installer può <strong>andare diretto alla copia</strong> dei file dopo l’<strong>UAC</strong>, senza le vecchie schermate «Avanti» intermedie.

### «Scaricare mblock» e «scaricare mblock 5» sono la stessa cosa?

Nella maggior parte dei casi, sì: si tratta di <strong>mBlock 5</strong> per PC. Verificate che la fonte sia <strong>Makeblock</strong> / <strong>mblock.cc</strong>.

### Ricerche tipo «mblock 5 download», «scaricare mblock», «mblock download», «mblock5 download»

Tutte rimandano allo <strong>stesso software</strong> (mBlock <strong>5</strong> per Windows). La <strong>pagina ufficiale</strong> resta <strong>[mblock.cc — Download](https://www.mblock.cc/en-us/download/)</strong>; per il <strong>PC Windows</strong>, scegliete la sezione <strong>Windows</strong> (spesso <strong>64 bit</strong>). Gli equivalenti in inglese (<strong>mblock download</strong>, <strong>mblock 5 download</strong>, <strong>download mblock 5</strong>) puntano alla stessa installazione.

### «mblock5», «mblock v5», «m block 5», «mbloc 5» (errore), «mblcok»: è proprio mBlock?

Sì: in pratica è lo <strong>stesso programma</strong> (<strong>mBlock 5</strong>, ambiente Makeblock vicino a Scratch). Se una ricerca non trova nulla, digitate <strong>mBlock 5 Makeblock</strong> o andate direttamente su <strong>mblock.cc</strong>.

### Vecchie versioni (5.3, 5.4.3, «scaricare mblock 5.4 3»): bisogna installarle?

I tutorial o i video possono citare <strong>5.3</strong> o <strong>5.4.3</strong>: sono <strong>riferimenti antichi</strong>. Per un PC <strong>nuovo</strong>, installa piuttosto l’<strong>ultima versione stabile</strong> mostrata sul sito ufficiale (spesso <strong>5.6.x</strong> o più recente). Una versione vecchia è utile solo in un caso <strong>molto specifico</strong> (compatibilità hardware segnalata dal produttore).

### «mblock PC», «mblock download pc», «scaricare mblock per windows»

Su <strong>mblock.cc</strong>, la sezione <strong>Windows</strong> fornisce l’installer <strong>per PC</strong> (fisso o portatile). La procedura di questa guida si applica a <strong>Windows 10</strong> e <strong>Windows 11</strong>.

### «Installare mblock» dopo il download: nient’altro da cercare?

Una volta recuperato il <strong>.exe</strong>, basta <strong>avviare</strong> il file (vedi la sezione <strong>«Passo 2 — Avviare l’installer»</strong> più sopra); in genere <strong>non</strong> c’è un assistente «Avanti» multiplo sugli installer recenti — la copia parte dopo l’<strong>UAC</strong>.

### mBlock online, «mblock 5 web», o installazione: cosa scegliere?

<strong>[mBlock online](https://ide.mblock.cc/)</strong> (browser) conviene quando <strong>non si può</strong> installare software. Per <strong>firmware</strong>, <strong>USB</strong> stabile e <strong>caricamento</strong> verso il robot, l’<strong>applicazione desktop</strong> è in generale preferibile — vedi [Quale software mBlock: app, Web, Python](/it/software-mblock-quale-scegliere/).

### Cos’è «mblock planet»?

Spesso si tratta dello <strong>spazio account / cloud</strong> storico intorno a mBlock (indirizzo tipo <strong>planet.mblock.cc</strong>). Per <strong>creare un account</strong> e la procedura nel software, vedi la guida [Iscriversi su mBlock 5](/sinscrire-sur-mblock/) (procedura identica nell’app).

### Logo mBlock, «immagine mblock»: dove trovare un’illustrazione ufficiale?

I <strong>loghi</strong> e i visual di marca spettano al <strong>sito Makeblock</strong> e alle loro <strong>condizioni d’uso</strong>. Per imparare il software, le <strong>catture schermo</strong> dell’interfaccia nei tutorial del sito mostrano l’app come appare sul desktop.

### mBlock e Minecraft: confusione?

<strong>No</strong>: <strong>mBlock</strong> (Makeblock, robot come l’<strong>mBot</strong>) <strong>non è</strong> il gioco <strong>Minecraft</strong>. Se la ricerca mescola i due, precisate <strong>Makeblock</strong> o <strong>mBot</strong>.

---

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Salvate ogni progetto come file .mblock sul PC — recuperate in un attimo dopo un aggiornamento di mBlock.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">SmartScreen blocca?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Altre informazioni → Esegui comunque se il file è da mblock.cc.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Nessuna porta COM?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Driver CH340 e cavo USB dati.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Senza admin?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><a href="/it/mblock-online-senza-installazione/">mBlock online</a> in Chrome.</p></div></details></div></section>

<p><strong>Consiglio pratico:</strong> Salvate ogni progetto come file .mblock sul PC — recuperate in un attimo dopo un aggiornamento di mBlock.</p>

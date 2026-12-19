---
layout: ../../layouts/ItPost.astro
title: "Primi passi con mBlock 5: guida all’interfaccia (mBot, Scratch)"
description: "Scena, sprite e blocchi in mBlock 5: collegare mBot via USB o Bluetooth, modalità Live e Carica. Guida chiara per genitori e insegnanti."
updated: "31 ottobre 2026"
---
Alcuni link in questa pagina sono di affiliazione. Se acquisti tramite essi, potremmo ricevere una commissione senza costi aggiuntivi. Controlla il prezzo del giorno su Amazon.it prima di acquistare.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="la-risposta-in-30-secondi">La risposta in 30 secondi</h2>
<p>mBlock 5 è un ambiente simile a Scratch (programmazione con blocchi colorati) più i blocchi per i robot Makeblock. Dopo l’[installazione](/it/installare-mblock-5-windows/), aggiungi il tuo dispositivo (per esempio un mBot), collegalo via USB o Bluetooth (collegamento senza fili), poi scegli la modalità Live (prova immediata finché il cavo o il Bluetooth è attivo) oppure Carica (il programma viene salvato nel robot). Problemi frequenti: modalità sbagliata o porta COM sbagliata (il nome che Windows dà al cavo USB seriale); vedi la [risoluzione dei problemi Bluetooth](/it/mblock-bluetooth-problemi/).</p>
</div>
<figure class="gt-answer__media"><img src="/images/blog/premier-pas-mblock/mblock-vue-globale.png" alt="primi passi mblock 5" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

> <strong>Risposta diretta (ottobre 2026)</strong> — <strong>mBlock 5</strong> è un ambiente simile a <strong>Scratch</strong> (programmazione con blocchi colorati) più i blocchi per i robot Makeblock. Dopo l’[installazione](/it/installare-mblock-5-windows/), aggiungi il tuo dispositivo (per esempio un <strong>mBot</strong>), collegalo via <strong>USB</strong> o <strong>Bluetooth</strong> (collegamento senza fili), poi scegli la <strong>modalità Live</strong> (prova immediata finché il cavo o il Bluetooth è attivo) oppure <strong>Carica</strong> (il programma viene salvato nel robot). Problemi frequenti: modalità sbagliata o <strong>porta COM</strong> sbagliata (il nome che Windows dà al cavo USB seriale); vedi la [risoluzione dei problemi Bluetooth](/it/mblock-bluetooth-problemi/).

Hai appena aperto <strong>mBlock 5</strong> e la finestra sembra piena di zone misteriose? Questa guida ti mostra, con <strong>screenshot reali</strong> dell’interfaccia, dove si trovano la <strong>scena</strong>, gli <strong>sprite</strong>, le <strong>palette di blocchi</strong> e la <strong>connessione</strong> del robot, prima di comprare qualsiasi cosa e prima di scrivere un lungo programma.

<strong>mBlock 5</strong> è l’applicazione di programmazione a blocchi di Makeblock, simile a Scratch ma pensata per collegare robot (<strong>mBot</strong>, <strong>mBot2</strong>, Codey Rocky, <strong>CyberPi</strong>, ecc.) oltre ad animare sprite sullo schermo. Una volta [installato mBlock](/it/installare-mblock-5-windows/), orientati qui e poi passa al [primo programma mBot](/it/primo-programma-mbot/).

## 1. Uno schermo «in stile Scratch» e un robot: cosa permette mBlock

mBlock <strong>non</strong> è diviso in due strisce nella finestra: è <strong>un unico</strong> software, con <strong>zone</strong> (scena, script, palette di blocchi) che assomigliano a Scratch.

<strong>Sul lato schermo</strong> usi la <strong>scena</strong>, gli <strong>sprite</strong> (i personaggi e gli oggetti che animi) e gli sfondi come su Scratch: animare personaggi, scenari, piccoli giochi. Tutto resta <strong>dentro</strong> la finestra di mBlock.

<strong>Sul lato robot</strong> non c’è «un’altra metà» dell’interfaccia: una volta aggiunto un <strong>dispositivo Makeblock</strong> (mBot, ecc.) e <strong>collegato</strong> via USB o Bluetooth, compaiono <strong>blocchi in più</strong> per l’hardware reale: motori, LED, sensori, cicalino, ecc. Finché non hai aggiunto un dispositivo, vedi solo la parte <strong>sprite / scena</strong>; dopo l’aggiunta programmi con i blocchi <strong>dedicati al robot</strong>, da soli o <strong>insieme</strong> agli sprite se il progetto mescola le due cose (per esempio un punteggio sullo schermo mentre il robot avanza).

In pratica: <strong>senza robot</strong>, resti sull’animazione a schermo come su Scratch. <strong>Con un robot</strong>, ti concentri spesso sui blocchi del <strong>dispositivo</strong>, la scena può aspettare. <strong>Entrambi</strong> si possono anche combinare nello stesso progetto.

## 2. Vista d’insieme della finestra

![Vista d’insieme della finestra di mBlock 5: barra del titolo, scena, palette, area script](/images/blog/premier-pas-mblock/mblock-vue-globale.png)

Scorrendo l’interfaccia da sinistra a destra e dall’alto in basso, si trovano in genere:

1. <strong>Barra dei menu</strong>: file, modifica, impostazioni, lingua, aiuto, a volte l’account Makeblock.
2. <strong>Scena</strong>: anteprima del progetto visivo (sprite, sfondo).
3. <strong>Controlli sotto la scena</strong>: la <strong>bandiera verde</strong> (avvio), <strong>stop</strong>, a volte <strong>schermo intero</strong> e <strong>dimensione dei blocchi</strong>.
4. <strong>Area sprite / dispositivi</strong>: schede per scegliere <strong>chi</strong> viene programmato (uno sprite, il robot…).
5. <strong>Categorie di blocchi</strong>: colonne colorate (Movimento, Aspetto, ecc., più le categorie <strong>mBot</strong> o di un altro dispositivo una volta aggiunto).
6. <strong>Area script</strong>: il grande spazio centrale in cui <strong>incastri</strong> i blocchi per formare il programma.

Le etichette esatte possono variare in base alla <strong>lingua</strong> e alla <strong>versione</strong> di mBlock; la <strong>logica</strong> delle zone resta la stessa.

## 3. Il menu principale

![Barra dei menu: Nuovo, Apri, Salva, lingua, tutorial](/images/blog/premier-pas-mblock/mblock-menu-principal.png)

Da sapere fin dall’inizio:

- <strong>Nuovo / Apri / Salva</strong>: i tuoi progetti sono spesso file <strong>.mblock</strong> (ricorda di salvare spesso).
- <strong>Lingua</strong>: porta l’interfaccia in <strong>italiano</strong> se serve, spesso nelle preferenze o nel menu.
- <strong>Tutorial o aiuto online</strong>: una scorciatoia utile la prima settimana.
- <strong>Accesso / account</strong>: facoltativo a seconda dell’uso; per pilotare un robot conta la <strong>connessione al dispositivo</strong> (vedi più avanti), non necessariamente un account cloud.

## 4. La scena e i controlli di riproduzione

![Scena con sprite, bandiera verde, stop e impostazione della dimensione dei blocchi](/images/blog/premier-pas-mblock/mblock-scene-controles.png)

- <strong>Scena</strong>: il «teatro» degli sprite. Coordinate, dimensione, ordine dei livelli: la stessa idea di [scratch.mit.edu](https://scratch.mit.edu/).
- <strong>Bandiera verde</strong>: avvia gli script che iniziano con il blocco «quando si clicca sulla bandiera verde».
- <strong>Pulsante stop</strong>: ferma tutto, indispensabile se un ciclo non finisce mai.
- <strong>Dimensione dei blocchi</strong>: ingrandisci o riduci i blocchi per i più piccoli o per le dimostrazioni con il proiettore.

## 5. Sprite, dispositivi e le tre schede

![Schede Dispositivo, Oggetto (sprite) e Sfondo](/images/blog/premier-pas-mblock/mblock-onglets-lutins-appareil.png)

Sotto o accanto alla scena, la zona che gestisce <strong>chi</strong> è selezionato ha spesso tre schede:

| Scheda | Uso |
|--------|--------|
| <strong>Dispositivo</strong> | Aggiungere un robot Makeblock (mBot, ecc.), <strong>collegarlo</strong> (USB / Bluetooth), poi usare i suoi <strong>blocchi</strong> dedicati. |
| <strong>Oggetto</strong> (sprite) | Scegliere lo sprite attivo, crearne o importarne uno; la sua posizione sulla scena. |
| <strong>Sfondo</strong> | Scegliere o importare lo sfondo della scena. |

Per il [mBot](/it/mbot-il-mio-primo-robot-educativo/), comincia <strong>aggiungendo il dispositivo</strong>, poi [installa i blocchi mBot](/it/installare-blocchi-mbot/) se la palette non compare. Il collegamento <strong>USB</strong> è il più semplice per risolvere i problemi; il <strong>Bluetooth</strong> è comodo perché senza fili, ma più sensibile alle interferenze: vedi la [risoluzione dei problemi Bluetooth](/it/mblock-bluetooth-problemi/).

## 6. Categorie di blocchi e colore

![Colonna delle categorie e palette di blocchi per lo sprite o il dispositivo selezionato](/images/blog/premier-pas-mblock/mblock-categories-blocs.png)

- Le <strong>categorie</strong> raggruppano i blocchi per tema: movimento, aspetto, suono, controllo, sensori, ecc.
- I blocchi <strong>del robot</strong> compaiono solo quando il <strong>dispositivo</strong> corrispondente è <strong>aggiunto</strong> e <strong>selezionato</strong>.
- La categoria <strong>«Blocchi personalizzati»</strong> (o equivalente) serve a creare <strong>propri</strong> blocchi a partire da script riutilizzabili, utile più avanti per organizzare grandi progetti.

I <strong>colori</strong> aiutano a ritrovare in fretta una famiglia di comandi. Non sono solo decorativi: sono un <strong>punto di riferimento visivo</strong> in classe.

## 7. L’area script

![Area script con blocchi incastrati](/images/blog/premier-pas-mblock/mblock-zone-script.png)

È qui che <strong>costruisci</strong> il programma:

- I blocchi si <strong>incastrano</strong> come i pezzi di un puzzle; solo alcuni assemblaggi sono validi (forme compatibili).
- L’esecuzione segue in genere il <strong>flusso dall’alto verso il basso</strong> per una pila di blocchi (a meno che tu usi strutture di controllo più avanzate).
- Puoi avere <strong>più script</strong> in parallelo (più pile che partono con eventi diversi).

<strong>Consiglio:</strong> inizia sempre con un blocco <strong>di avvio</strong> (bandiera verde, tasto, messaggio, evento del robot…) per sapere <strong>quando</strong> parte il programma.

## 8. Modalità Python (panoramica)

Su alcune versioni e dispositivi, mBlock propone un passaggio a <strong>Python</strong> (un linguaggio di programmazione testuale). Non serve per i primi passi con i blocchi; è il seguito logico quando la sintassi testuale diventa un obiettivo, come con [mBot2](/it/mbot-vs-mbot2/) o [CyberPi](/it/makeblock-cyberpi-panoramica/). Per sapere quando aprire l’editor Python, leggi [quale software mBlock scegliere](/it/software-mblock-quale-scegliere/).

## Hardware compatibile (dopo aver capito l’interfaccia)

Quando l’ambiente è chiaro, ecco due robot spesso usati con mBlock 5. Le fasce di prezzo cambiano: consulta la scheda del giorno. <strong>IoT</strong> qui significa «oggetti connessi» (progetti che passano per la rete Wi‑Fi, per esempio).

- <strong>Makeblock mBot2</strong> — 10–14 anni · Scratch e Python · scheda CyberPi con schermo a colori · Wi‑Fi e progetti connessi · adatto a imparare mBlock 5. [Amazon.it](https://www.amazon.it/dp/B0919F9CKS?tag=roboteducat0f-21)
- <strong>Makeblock CyberPi</strong> — da 10 anni · Scratch e Python · scheda programmabile versatile con schermo integrato, Wi‑Fi e vari sensori · solo la scheda, utile per progetti connessi con mBlock. [Amazon.it](https://www.amazon.it/dp/B0BBZY9L59?tag=roboteducat0f-21)

## 9. Collegare il robot: cosa verificare

Prima di cliccare su «connetti»:

1. Il <strong>robot è acceso</strong> e la <strong>batteria</strong> o le pile sono sufficienti.
2. Il <strong>cavo USB</strong> è ben inserito *oppure* il <strong>Bluetooth</strong> è associato in Windows (vedi [software: app o Web](/it/software-mblock-quale-scegliere/)).
3. In mBlock è selezionato nell’elenco il <strong>dispositivo giusto</strong> (evita di confondere due robot identici in classe).

Poi, a seconda della modalità:

- <strong>Esecuzione dal vivo</strong>: il programma gira <strong>finché</strong> il collegamento con il PC è attivo (utile per provare).
- <strong>Caricamento</strong>: il programma viene <strong>salvato nel robot</strong> perché funzioni <strong>senza</strong> il cavo, come spiegato nel [primo programma mBot](/it/primo-programma-mbot/).

## 10. Mini-FAQ

### mBlock 5 e Scratch online sono la stessa cosa?

<strong>Quasi</strong>, per la parte sprite / scena. La differenza principale è l’<strong>hardware Makeblock</strong>: driver, blocchi per i robot, aggiornamento del <strong>firmware</strong> (il software interno del robot). Per Scratch puro senza robot basta il sito ufficiale; per un <strong>mBot</strong>, mBlock è lo strumento adatto.

### Non vedo i blocchi del mio robot

Aggiungi prima il <strong>dispositivo</strong> nella scheda apposita, poi controlla la [procedura per l’estensione mBot](/it/installare-blocchi-mbot/). Senza un dispositivo riconosciuto, i blocchi specifici non compaiono.

### L’interfaccia è in un’altra lingua

Cerca <strong>Language</strong> / <strong>Preferenze</strong> / <strong>Impostazioni</strong> nel menu (la posizione varia a seconda della versione) e scegli <strong>Italiano</strong>.

### mBlock si blocca al primo avvio

Aggiorna <strong>Windows</strong>, <strong>mBlock</strong> e i <strong>driver</strong>; prova una volta come <strong>amministratore</strong>; se un antivirus lo blocca, consulta la FAQ dell’[articolo di installazione](/it/installare-mblock-5-windows/).

### Cos’è un «programma mblock»?

In mBlock un <strong>programma</strong> è lo <strong>script a blocchi</strong> (una o più pile) che assembli nell’<strong>area script</strong>, spesso salvato in un file di progetto <strong>`.mblock`</strong>. Per vederne un esempio su un <strong>robot mBot</strong>, segui il [primo programma mBot](/it/primo-programma-mbot/).

### «mBlock 5 web» e l’applicazione installata fanno la stessa cosa?

L’<strong>interfaccia</strong> (scena, blocchi, area script) è simile tra <strong>[mBlock online](https://ide.mblock.cc/)</strong> e l’<strong>app desktop</strong>. Invece il <strong>collegamento del robot</strong>, il <strong>Bluetooth</strong> e il <strong>caricamento</strong> sono spesso <strong>più affidabili</strong> nell’applicazione: dettagli in [Quale software mBlock](/it/software-mblock-quale-scegliere/).

---

## Link Amazon (affiliazione)

- [Makeblock mBot](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21)

*Partner Amazon — commissione possibile sugli acquisti idonei.*

---

<strong>Passo successivo:</strong> prosegui con l’[installazione dei blocchi mBot](/it/installare-blocchi-mbot/) se serve, poi con il [primo programma mBot](/it/primo-programma-mbot/) per collegare <strong>interfaccia</strong>, <strong>connessione</strong> e <strong>caricamento</strong>.

<strong>Da leggere anche</strong>: [mBlock o Scratch?](/it/mblock-vs-scratch/)

*Autore: Emmanuel Sauvage.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Tenete i passaggi essenziali e controllate il prezzo del giorno sulla scheda rivenditore prima di acquistare.</p>
<p><strong>Consiglio pratico:</strong> Salvate ogni progetto come file .mblock sul PC — recuperate in un attimo dopo un aggiornamento di mBlock.</p>
</section>

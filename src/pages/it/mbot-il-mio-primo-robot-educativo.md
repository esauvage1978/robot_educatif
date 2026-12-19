---
layout: ../../layouts/ItPost.astro
title: "Robot mBot Makeblock: il mio primo robot educativo"
description: "L'mBot classico di Makeblock per iniziare: montaggio con un adulto, modalità precaricate, batterie e primi passi con mBlock (programmazione a blocchi in stile Scratch)."
updated: "19 dicembre 2026"
faqSchema:
  - question: "Come funziona il robot mBot?"
    answer: "L'mBot è una piccola piattaforma mobile. La scheda mCore esegue un programma (una modalità precaricata o uno script inviato da mBlock), comanda motori, LED e buzzer e legge i sensori (ultrasuoni per la distanza, sensore di linea sotto il telaio). Puoi provare in modalità diretta con il robot collegato al computer, oppure caricare il programma sulla scheda perché giri senza cavo."
  - question: "L'mBot è un robot educativo?"
    answer: "Sì. Un robot educativo (o pedagogico) serve a imparare la programmazione e la robotica manipolando un oggetto reale. L'mBot è molto diffuso in famiglia e a scuola proprio per questo."
  - question: "Qual è la differenza tra mBot e mBot2?"
    answer: "L'mBot classico usa soprattutto la scheda mCore e i connettori RJ25. L'mBot2 si basa sulla scheda CyberPi e sul bus mBuild, con un percorso più naturale verso Python."
  - question: "Il mio programma mBot non fa quello che voglio: da dove iniziare?"
    answer: "Verifica che in mBlock sia selezionato il dispositivo giusto, controlla la connessione (USB è la migliore per i test) e ricarica il programma dopo ogni modifica. Per i problemi senza fili, consulta la pagina sulla risoluzione dei problemi Bluetooth."
  - question: "Dove comprare l'mBot classico (non l'mBot2)?"
    answer: "Su Amazon cerca «mBot Makeblock», leggi con attenzione il titolo dell'annuncio (mBot o mBot2) e le foto prima di ordinare e confronta i venditori."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="risposta-in-30-secondi">La risposta in 30 secondi</h2>
<p>Il mBot classico si monta senza saldature e si programma in mBlock, oppure si prova subito con modalità preimpostate (linea, ostacoli). Prevedete pile, un adulto per il montaggio e USB per il primo caricamento.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/mbot.webp" alt="Robot educativo Makeblock mBot assemblato" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

Cerchi un <strong>robot mBot</strong> per un primo contatto con la robotica? L’<strong>mBot</strong> di <strong>Makeblock</strong> (a volte scritto «m bot») è un piccolo robot da costruire e poi programmare, pensato per chi inizia a partire da circa <strong>8–10 anni</strong>, con un adulto che aiuta nel montaggio. Alla fine di questa pagina saprai cosa c’è nella scatola, come assemblarlo senza saldature, quali modalità funzionano senza scrivere codice e come passare a <strong>mBlock</strong>, il software di programmazione a blocchi di Makeblock (molto vicino a <strong>Scratch</strong>, il linguaggio a blocchi usato in molte scuole).

![Robot educativo mBot Makeblock assemblato, vista di tre quarti](/images/products/mbot.webp)

*Foto prodotto dell’mBot classico (kit Makeblock). Controlla sempre la scheda del venditore: modello e contenuto della scatola possono cambiare.*

> <strong>Attenzione al modello</strong> — Questo articolo parla dell’<strong>mBot classico</strong> (scheda <strong>mCore</strong>, connettori <strong>RJ25</strong>). L’<strong>mBot2</strong> è un’altra generazione (scheda <strong>CyberPi</strong>, bus <strong>mBuild</strong>). I link d’acquisto qui sotto portano alla ricerca dell’<strong>mBot classico</strong>. Per confrontare i due: [mBot vs mBot2](/it/mbot-vs-mbot2/).

Puoi vedere il prezzo del giorno sulla scheda [mBot Makeblock su Amazon.it](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21) (link di affiliazione). I prezzi cambiano: verifica la scheda prima di acquistare.

Per inquadrare l’mBot nella robotica educativa e nel coding a scuola: la voce [Coding su Wikipedia](https://it.wikipedia.org/wiki/Coding).

## Per chi è l’mBot?

L’mBot è adatto soprattutto se vuoi:

- un <strong>kit da montare</strong> (viti, telaio, motori) invece di un robot già pronto;
- un ingresso nella <strong>programmazione a blocchi</strong> con lo stesso spirito di Scratch;
- <strong>modalità pronte all’uso</strong> (evitare gli ostacoli, seguire una linea) prima di scrivere un solo programma;
- un robot <strong>evolutivo</strong>: più avanti gli [accessori Makeblock](/it/accessori-mbot-da-dove-iniziare/) (sensori, braccio, cingoli) si collegano alle porte del kit.

Non è la scelta migliore se cerchi un robot <strong>senza schermo</strong> per un bambino molto piccolo (3–6 anni): guarda piuttosto soluzioni come il [Tale-Bot Pro di Matatalab](/it/matatalab-tale-bot-robot-educativo/).

## 1. Contenuto tipico della scatola

A seconda dei pacchetti e degli anni, la scatola dell’mBot classico contiene in generale:

| Elemento | Ruolo in parole semplici |
|--------|-------------|
| <strong>Telaio</strong> e parti meccaniche | La struttura del robot (ruote, supporti). |
| <strong>Scheda mCore</strong> | Il «cervello» elettronico del robot. |
| <strong>Due motori</strong> | Fanno girare le ruote. |
| <strong>Sensore a ultrasuoni</strong> | Misura la distanza davanti al robot (per evitare gli ostacoli). |
| <strong>Sensore di linea</strong> | Legge una linea nera sul pavimento. |
| <strong>Telecomando a infrarossi</strong> | Guida il robot a distanza (servono pile a bottone). |
| <strong>Viti, cacciavite, istruzioni</strong> | Montaggio senza saldature. |

Il manuale cartaceo resta il riferimento per la <strong>tua</strong> revisione esatta: seguilo passo dopo passo. Non serve alcuna saldatura.

## 2. Assemblaggio: con un adulto, senza stress

L’assemblaggio richiede <strong>piccoli attrezzi</strong> (spesso forniti) e <strong>pazienza</strong>. Un bambino di 10 anni può farcela, ma <strong>con un adulto</strong>: per tenere i pezzi, controllare il verso dei motori ed evitare di forzare una vite.

### Perché l’adulto è utile

- <strong>Sicurezza</strong>: piccole parti, attrezzi, pile — si raccomanda la supervisione.
- <strong>Apprendimento</strong>: leggere uno schema, contare le viti, verificare una polarità (il verso in cui va inserita una pila o un cavo) è già robotica.
- <strong>Meno errori</strong>: motori invertiti o cavi non agganciati bene fanno partire il robot al contrario; un secondo sguardo evita la frustrazione.

Prevedi un tavolo libero, una ciotola per le viti e <strong>da 30 a 60 minuti</strong> a seconda dell’abitudine. Se un passaggio del manuale non è chiaro, fermati e confronta la foto del manuale con il tuo montaggio, invece di forzare.

### Alimentazione (consumabili)

Per far funzionare il robot, prevedi:

- <strong>pile ricaricabili</strong> adatte al vano del kit (spesso formato AA — <strong>controlla il manuale</strong>) <strong>oppure</strong>
- una <strong>batteria LiPo</strong> compatibile Makeblock (litio-polimero, la stessa tecnologia di molti telefoni) con connettore adatto, spesso di tipo <strong>JST</strong> (una piccola presa bianca a due fili), <strong>solo</strong> se il tuo modello e il manuale lo prevedono;
- pile <strong>CR2032</strong> (a bottone) per il telecomando a infrarossi.

Senza energia affidabile anche il miglior programma non farà nulla: le pile sono il primo «accessorio» utile.

## 3. Primo utilizzo: modalità precaricate

Una volta assemblato e alimentato, l’mBot può già <strong>muoversi senza computer</strong>, grazie a <strong>programmi già registrati</strong> nella scheda (secondo il modello e la modalità scelta sul robot o sul telecomando):

- <strong>evitare gli ostacoli</strong> (il sensore a ultrasuoni rileva ciò che sta davanti);
- <strong>seguire una linea nera</strong> sul pavimento (sensore sotto il telaio);
- <strong>guida manuale</strong> con il telecomando.

È ideale per verificare che il montaggio sia corretto <strong>prima</strong> di installare un software. Se il robot non reagisce: pile, interruttore, cavi dei motori, poi il manuale.

## 4. Programmare con mBlock (non «l’app Scratch»)

Per creare i tuoi comportamenti usi <strong>mBlock</strong> (spesso <strong>mBlock 5</strong>): è il software di Makeblock, <strong>ispirato a Scratch</strong> (la stessa idea di blocchi colorati da incastrare). <strong>Non</strong> è semplicemente il sito scratch.mit.edu: mBlock aggiunge i <strong>blocchi del robot</strong> (motori, sensori, LED…).

Percorso consigliato su questo sito:

1. [Installare mBlock 5 su Windows](/it/installare-mblock-5-windows/) (o la versione adatta al tuo computer).
2. [Capire l’interfaccia di mBlock 5](/it/primi-passi-mblock-5/) (scena, palette, connessione).
3. [Installare i blocchi dell’mBot](/it/installare-blocchi-mbot/) se la palette del robot non compare.
4. [Il mio primo programma mBot](/it/primo-programma-mbot/) per uno script breve e subito verificabile.

In classe o a casa la connessione <strong>USB</strong> è spesso la più semplice per iniziare; il <strong>Bluetooth</strong> (collegamento senza fili) viene dopo — vedi i [problemi Bluetooth di mBlock](/it/mblock-bluetooth-problemi/).

## 5. Punti di forza e limiti (parere pratico)

<strong>Punti di forza</strong>

- Montaggio didattico (meccanica più elettronica leggera).
- Modalità precaricate per un successo rapido.
- Passaggio naturale verso Scratch / mBlock e, più avanti, verso altri robot Makeblock.
- Un ecosistema di accessori una volta assimilate le basi.

<strong>Limiti</strong>

- Serve un <strong>computer</strong> (o un tablet compatibile) per programmare davvero.
- L’<strong>mBot2</strong> è più recente (schermo, Python più in primo piano): se sei indeciso, leggi il [confronto mBot / mBot2](/it/mbot-vs-mbot2/).
- Gli accessori <strong>RJ25</strong> dell’mBot classico non si collegano così come sono al bus <strong>mBuild</strong> dell’mBot2.

Questa non è una prova di laboratorio con misurazioni: il parere si basa sulla documentazione Makeblock, sull’uso scolastico comune del kit e sulla coerenza con le altre guide mBot di questo sito. I prezzi indicati dai venditori cambiano; verifica la scheda il giorno dell’acquisto.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Verificate l’assemblaggio con le modalità di fabbrica, poi installate mBlock e caricate un primo script. Passate al mBot2 solo se vi serve CyberPi; per iniziare, il mBot classico resta la scelta più rapida.</p>
</section>

## Domande frequenti

### Come funziona il robot mBot?

L’<strong>mBot</strong> è una piccola piattaforma mobile: la scheda <strong>mCore</strong> esegue un programma (una modalità precaricata o uno script inviato da mBlock), comanda i <strong>motori</strong>, i <strong>LED</strong> e il <strong>buzzer</strong> (un piccolo altoparlante) e legge i <strong>sensori</strong> (ultrasuoni per la distanza, linea sotto il telaio). Puoi provare in <strong>modalità diretta</strong> (robot collegato al computer) oppure <strong>caricare</strong> il programma nella scheda perché giri senza cavo.

### Robot educativo, robot pedagogico: l’mBot lo è?

Sì. Un <strong>robot educativo</strong> (o pedagogico) serve a <strong>imparare</strong> la programmazione e la robotica manipolando un oggetto reale. L’mBot è molto diffuso in famiglia e nelle scuole per questo uso.

### Che differenza c’è tra mBot e mBot2?

L’<strong>mBot</strong> classico usa soprattutto la scheda <strong>mCore</strong> e i connettori <strong>RJ25</strong>. L’<strong>mBot2</strong> si basa sulla <strong>CyberPi</strong> e sul bus <strong>mBuild</strong>, con un percorso più naturale verso <strong>Python</strong>. Dettagli: [mBot vs mBot2](/it/mbot-vs-mbot2/).

### Il mio «programma mBot» non fa quello che voglio: da dove iniziare?

Verifica il <strong>dispositivo giusto</strong> in mBlock e la <strong>connessione</strong> (USB per provare), poi <strong>ricarica</strong> il programma dopo ogni modifica. Per il senza fili: [risoluzione dei problemi Bluetooth](/it/mblock-bluetooth-problemi/).

### Dove comprare l’mBot classico (non l’mBot2)?

Su Amazon il link prodotto seguito per l’<strong>mBot classico</strong> è questo: [mBot Makeblock su Amazon.it](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21). Leggi il <strong>titolo dell’annuncio</strong> (mBot / mBot2) e le foto prima di ordinare, e confronta i venditori.

## Per andare oltre

- [Accessori mBot: da dove iniziare](/it/accessori-mbot-da-dove-iniziare/)
- [Progetti mBot da svolgere in circa un’ora](/it/progetti-mbot-un-ora/)
- [Robot programmabile per un bambino di 10 anni](/it/robot-programmabile-10-anni/)

*Partner Amazon — può essere versata una commissione sugli acquisti idonei, senza costi aggiuntivi per te.*

<p><strong>Consiglio pratico:</strong> Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>

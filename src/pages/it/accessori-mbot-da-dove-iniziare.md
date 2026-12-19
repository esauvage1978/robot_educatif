---
layout: ../../layouts/ItPost.astro
title: "Accessori mBot: sensori mBuild, pack ed estensioni (guida 2026)"
description: "Accessori mBot (RJ25) e mBot2 (mBuild): sensori a ultrasuoni, LED, pack ed estensioni Makeblock. Con cosa completare il kit base."
updated: "31 ottobre 2026"
---
Alcuni link in questa pagina sono di affiliazione. Se acquisti tramite essi, potremmo ricevere una commissione senza costi aggiuntivi. Controlla il prezzo del giorno su Amazon.it prima di acquistare.

Quando il tuo <strong>mBot</strong> è in funzione, gli <strong>accessori</strong> prolungano la vita del kit: nuove sfide, riparazioni o varianti meccaniche. L’errore classico è accumulare acquisti senza un obiettivo chiaro. Meglio <strong>un sensore e un progetto</strong> che un armadio pieno di scatole incompatibili.

Sul <strong>mBot classico</strong> (spesso chiamato mBot v1), la scheda <strong>mCore</strong> (il «cervello» del robot) ha porte <strong>RJ25</strong>: sono piccoli connettori rettangolari, simili a una presa telefonica, numerati da <strong>1 a 4</strong>. Ogni sensore Makeblock RJ25 si collega alla porta indicata dal <strong>proprio</strong> foglietto illustrativo.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="la-risposta-in-30-secondi">La risposta in 30 secondi</h2>
<p>Sul mBot classico, collega i sensori ufficiali RJ25 alle porte da 1 a 4 della mCore. Un ordine d’acquisto ragionevole: pile ricaricabili → contenitore → un sensore legato a un progetto (spesso a ultrasuoni) → pezzi di ricambio → estensioni meccaniche. Sul mBot2, scegli il bus mBuild, non i moduli RJ25 del v1.</p>
</div>
<figure class="gt-answer__media"><img src="/images/blog/guides-2026/mbot-rj25-ports.svg" alt="accessori mbot da dove iniziare" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

![Schema delle porte RJ25 numerate da 1 a 4 sulla scheda mCore del mBot classico](/images/blog/guides-2026/mbot-rj25-ports.svg)

*Schema didattico delle porte da 1 a 4 sulla mCore. Su <strong>mBot2</strong> e sul suo controller <strong>CyberPi</strong>, il bus si chiama <strong>mBuild</strong> (connettori magnetici): i moduli RJ25 del v1 non sono intercambiabili senza un adattatore adatto.*

Prima di acquistare, leggi il titolo del prodotto e il tipo di connettore sulla scheda: <strong>RJ25</strong> per il mBot classico, <strong>mBuild</strong> per il mBot2. Le due generazioni non sono intercambiabili senza un adattatore adatto.

> <strong>Risposta diretta (ottobre 2026)</strong> — Sul <strong>mBot classico</strong>, collega i sensori ufficiali <strong>RJ25</strong> alle porte <strong>da 1 a 4</strong> della <strong>mCore</strong>. Un ordine d’acquisto ragionevole: <strong>pile ricaricabili</strong> → <strong>contenitore</strong> → <strong>un sensore legato a un progetto</strong> (spesso a ultrasuoni) → pezzi di ricambio → estensioni meccaniche. Sul <strong>mBot2</strong>, scegli il bus <strong>mBuild</strong>, non i moduli RJ25 del v1.

| Generazione | Connettore / bus | Dove si collega |
|---|---|---|
| <strong>mBot v1</strong> | <strong>RJ25</strong> (cavo Makeblock a 4 pin) | porte <strong>1–4</strong> della mCore |
| <strong>mBot2</strong> | <strong>mBuild</strong> (modulare, connettori magnetici) | catena mBuild di CyberPi / mBot2; non i sensori RJ25 classici del v1 |

Non comprare un modulo <strong>solo mBuild</strong> aspettandoti che si colleghi a una porta RJ25 del mBot v1 classico. Di solito vale anche il contrario.

### Primo acquisto consigliato dopo il kit

Quando il robot funziona già, la coppia più utile è spesso <strong>pile ricaricabili</strong> più un <strong>telemetro a ultrasuoni</strong> (un sensore che misura la distanza con le onde sonore), per [misurare le distanze](/it/attivita-mbot-misurare-distanze/). Il kit mBot classico include già ultrasuoni, seguilinea e telecomando a infrarossi. Un secondo sensore serve solo a un altro robot o a un ricambio, e solo se la scheda indica <strong>RJ25</strong>. [mBot su Amazon.it](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21), 89,99 € il 9 novembre 2026.

## 1. Un ordine di priorità ragionevole

| Priorità | Tipo | Perché |
|---|---|---|
| 1 | <strong>Pile ricaricabili</strong> + caricabatterie adatto | Senza un’alimentazione affidabile, tutto il resto è frustrante. |
| 2 | <strong>Contenitore</strong> (scatola a scomparti) | Meno pezzi persi = meno abbandoni. |
| 3 | <strong>Sensore</strong> legato a un progetto (es. ultrasuoni) | Un obiettivo chiaro: vedi le nostre attività qui sotto. |
| 4 | <strong>Pezzi di ricambio</strong> (ruote, viti) | Se il robot esce spesso da scuola o dal club. |
| 5 | <strong>Estensioni «divertenti»</strong> (braccio, cingoli) | Quando gli script di base sono <strong>assimilati</strong>, non prima. |

## 2. Materiali di consumo e comodità

- <strong>Pile</strong>: verifica il <strong>formato</strong> e la <strong>corrente</strong> consigliati da Makeblock per la <strong>tua</strong> revisione di mBot.
- <strong>Scatola di contenimento</strong>: poco «glamour», ma evita la perdita di viti e lo scoraggiamento del «non troviamo più il pezzo».

## 3. Sensori che cambiano davvero i progetti

- <strong>Telemetro a ultrasuoni</strong>: la base per [misurare le distanze](/it/attivita-mbot-misurare-distanze/) e per il [rilevatore di intrusione](/it/attivita-mbot-rilevatore-intrusione/).
- Sensori di <strong>linea</strong> o di <strong>luce</strong>: utili per i percorsi a terra. Verifica la compatibilità con il tuo telaio e la tua scheda (RJ25 o mBuild). Il [progetto del segui-linea](/it/10-progetti-mbot-gratis-classe/) tra i progetti per la classe si abbina bene a un sensore di linea.

## 4. Estensioni «meccaniche»

Bracci, <strong>cingoli</strong> e altre strutture sono interessanti quando il bambino ha <strong>esaurito</strong> le idee sul modello originale e vuole <strong>ricostruirlo</strong> meccanicamente prima di tornare al codice. Non sono un primo acquisto se il programma di base non è ancora chiaro.

## 5. Errori frequenti

- Comprare un modulo <strong>senza</strong> una procedura chiara di <strong>aggiornamento del firmware</strong> o <strong>senza</strong> un foglietto utilizzabile.
- Trascurare l’<strong>assistenza</strong>: pezzi <strong>ufficiali</strong> o rivenditori riconosciuti limitano le incompatibilità.
- Ordinare un accessorio <strong>per un’altra generazione</strong> di mBot (controlla la tabella di compatibilità Makeblock).

## 6. Mini-FAQ

<strong>Un pack «tutto-in-uno» conviene?</strong>  
Sì, se comprare i pezzi separatamente ti costerebbe di più <strong>e</strong> userai <strong>ogni</strong> elemento. Altrimenti compra <strong>man mano</strong>.

<strong>Devo prendere una seconda batteria?</strong>  
È utile in un <strong>club</strong> o in una <strong>giornata di progetto</strong>; a casa spesso bastano buone pile ricaricabili.

## Link Amazon (affiliazione)

- [Makeblock mBot su Amazon.it](https://www.amazon.it/dp/B07XR98YYQ?tag=roboteducat0f-21) — 89,99 € il 9 novembre 2026. Gli ultrasuoni sono già nel kit.

*Partner Amazon — commissione possibile sugli acquisti idonei.*

---

<strong>In pratica</strong>: un <strong>nuovo sensore</strong> più un <strong>nuovo obiettivo</strong> (percorso, allarme, contatore) rilanciano l’entusiasmo senza moltiplicare gli acquisti. Per idee di sessioni brevi, vedi [progetti mBot in un’ora](/it/progetti-mbot-un-ora/).

*Autore: Emmanuel Sauvage.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Partite da batterie ricaricabili e un obiettivo didattico, poi eventuali sensori extra. Nel kit mBot ci sono già ultrasuoni e line follower.</p>
<p><strong>Consiglio pratico:</strong> Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>
</section>

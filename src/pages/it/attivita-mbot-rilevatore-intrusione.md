---
layout: ../../layouts/ItPost.astro
title: "Attività mBot: rilevatore di intrusione"
description: "Rilevatore intrusione mBot: ultrasuoni, soglia, LED e buzzer, contatore — tutorial mBlock con FAQ e link /go/ Amazon.it."
updated: "19 dicembre 2026"
heroImage: "/images/models/makeblock-mbot-mcore.webp"
schemaUpdated: "2026-10-30"
faqSchema:
  - question: "Quale sensore usa il rilevatore?"
    answer: "Il sensore a ultrasuoni misura la distanza davanti al robot."
  - question: "Serve USB o Bluetooth?"
    answer: "Consigliato USB per la prima prova; il Bluetooth può essere instabile."
  - question: "Come regolare la soglia?"
    answer: "Cambia i centimetri nella condizione; prova 3–5 cm in classe."
---

Alcuni link di questa pagina sono di affiliazione. Se acquisti tramite questi link possiamo ricevere una commissione senza costi aggiuntivi per te.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="risposta-30-secondi">La risposta in 30 secondi</h2>
<p>Il <strong>sensore ultrasuoni</strong> misura la distanza: sotto una <strong>soglia</strong> (es. 5 cm) accendi LED rossi, faccia «arrabbiata» sulla matrice e un <strong>bip</strong>. Versione avanzata: variabile <code>intrusioni</code> che aumenta a ogni allarme.</p>
</div>
<figure class="gt-answer__media"><img src="/images/models/makeblock-mbot-mcore.webp" alt="mBot con sensore ultrasuoni" width="960" height="540" loading="eager" decoding="async" /></figure>
</section>


Trasformi il tuo <strong>mBot</strong> in un piccolo «guardiano»:

- <strong>Sorveglia</strong> ciò che ha davanti (con il <strong>sensore ultrasonico</strong>).
- Se qualcosa si muove ed «entra» nella zona, attiva un <strong>allarme</strong>:
  - LED <strong>rossi</strong>
  - una faccia «scontenta» sulla <strong>matrice LED</strong>
  - un <strong>bip</strong>
- Nella versione migliorata, <strong>conta</strong> anche il numero di intrusioni.

> <strong>In classe / a casa:</strong> abbassa il volume del buzzer o usa <strong>solo i LED</strong> se l’aula è silenziosa o se ci sono persone sensibili al rumore.

## 1. Prerequisiti

Prima di iniziare, assicurati di avere:

- Un [robot educativo mBot (Makeblock)](/it/mbot-il-mio-primo-robot-educativo/).
- [mBlock 5 installato](/it/installare-mblock-5-windows/).
- Una prima presa di confidenza con l’[interfaccia mBlock 5](/it/primi-passi-mblock-5/) (dove sono i blocchi, l’area script, la scheda Dispositivo).
- I [blocchi di istruzione del mBot](/it/installare-blocchi-mbot/) (i blocchi <strong>arancioni</strong>).

<strong>Consiglio</strong>: per evitare problemi di connessione, inizia se possibile in <strong>USB</strong> (il Bluetooth funziona, ma può essere più capriccioso).

## 2. Sensore ultrasonico

Il <strong>sensore ultrasonico</strong> serve a misurare una <strong>distanza</strong>.

### Come funziona (versione semplice)

Il sensore fa come un pipistrello:

- <strong>Invia</strong> un piccolo «ping» (un ultrasuono, inudibile).
- <strong>Ascolta</strong> l’eco che torna dopo aver rimbalzato su un ostacolo.
- Calcola la distanza con il <strong>tempo</strong> tra «ping» ed «eco».

```text
mBot (sensore)                         ostacolo
  ping  ───────────────────────────────►
        ◄──────────────────────────────  eco
```

<details>
<summary><strong>Per chi vuole approfondire</strong> — fisica del suono e formula della distanza</summary>

Il suono viaggia nell’aria a una velocità finita: in pratica si usa spesso <strong>circa 340 m/s</strong> (in realtà piuttosto <strong>~343 m/s a 20 °C</strong>; il valore esatto dipende un po’ da <strong>temperatura</strong> e <strong>umidità</strong>).

Alla scala dell’Universo, 340 m/s è <strong>enorme</strong> per un essere umano (come un aereo di linea). Alla scala di un <strong>piccolo robot</strong> a poche decine di centimetri da un ostacolo, è invece <strong>abbastanza lento</strong> — e per fortuna:

- la <strong>luce</strong> va quasi a <strong>300 000 km al secondo</strong>: per misurare una distanza «soggiorno / aula», un sensore luminoso (laser, infrarosso molto rapido) vedrebbe un ritardo quasi nullo;
- l’<strong>onda sonora</strong>, invece, impiega un <strong>tempo misurabile</strong> per l’<strong>andata e ritorno</strong>. È questo ritardo (qualche <strong>microsecondo</strong> o millisecondo) che la scheda del sensore misura con un cronometro elettronico.

<strong>Formula (andata e ritorno).</strong> Se `t` è il tempo tra l’emissione del ping e il ritorno dell’eco, la distanza `d` fino all’ostacolo è:

`d = (v_suono × t) / 2`

Il <strong>÷2</strong> viene dal fatto che `t` conta il <strong>tragitto andata + ritorno</strong>: l’onda percorre <strong>due volte</strong> la distanza `d`.

<strong>Esempio d’ordine di grandezza.</strong> Per un ostacolo a <strong>34 cm</strong> (0,34 m), l’andata e ritorno rappresenta <strong>0,68 m</strong>; con `v_suono ≈ 340 m/s`, il ritardo è dell’ordine di `0,68 / 340 ≈ 0,002 s`, cioè <strong>2 ms</strong>. È breve per noi, ma <strong>ampiamente sufficiente</strong> per un chip elettronico — da cui la precisione «a pochi centimetri» dei sensori ultrasonici comuni.

</details>

### Consigli pratici (per misure stabili)

- Il sensore in genere funziona bene tra <strong>~3 cm e ~400 cm</strong>.
- Per testare, usa un ostacolo <strong>piatto</strong> (libro, scatola), ben di fronte.
- Se l’ostacolo è <strong>morbido</strong> (tenda) o <strong>inclinato</strong>, la misura può «saltare».

In questa attività non cerchiamo una misura perfetta al millimetro: vogliamo soprattutto rilevare un <strong>cambiamento</strong> (qualcosa è apparso / si è mosso).


| Ruolo | Nome tipico nel codice | Nome consigliato IT | Nota |
|-------|------------------------|---------------------|------|
| Soglia di riposo | `reference` | `riferimento` | Distanza «normale» all’avvio |
| Misura corrente | `mesure` / `measure` | `misura` | Distanza letta adesso |
| Contatore | `intrusions` | `n_intrusioni` | Nome principale da usare ovunque |
| Parametro didattico | `nbr_intrusion` | (stesso contatore) | Alias solo nel blocco «EtatVeille» (stato standby) — vedi §3.3 |

## 3. Programma di rilevamento intrusione

### 3.1 Programma di base

<strong>Scopo</strong>: il robot memorizza una distanza di «riferimento» all’avvio, poi confronta in loop.  
Se cambia molto, grida «intrusione!».

#### L’idea

1. Posiziona il mBot in modo che guardi la zona da sorvegliare.
2. Attende 3 secondi (il tempo di posarlo).
3. Misura una prima distanza: è il <strong>riferimento</strong>.
4. Poi misura in loop:
   - se è quasi uguale → resta calmo
   - se è molto diverso → attiva l’allarme

### Illustrazioni (screenshot)

![Programma mBlock del rilevatore di intrusione: reference all’avvio, mesure letta nel ciclo e due condizioni per uno scarto oltre 3 cm](/images/blog/tutoriels-mblock/intrusion-programme-base-it.webp)

*La soglia di 3 cm usa due blocchi «se» annidati: mesure > reference + 3, altrimenti mesure + 3 < reference.*

#### Perché aspettare 3 secondi all’inizio?

Per darti il tempo di:

- accendere il robot,
- posarlo bene di fronte alla zona,
- non muovere le mani davanti al sensore mentre prende il riferimento.

#### Le variabili (parole semplici)

- `reference`: la distanza «normale» all’inizio.
- `mesure`: la distanza misurata adesso.

### 3.1 bis Redazione del programma (mBlock 5) — versione molto guidata

<strong>Da creare in Variabili</strong>:

| Variabile (codice) | Nome IT consigliato | A cosa serve |
|---|---|---|
| `reference` | `riferimento` | Distanza di partenza (cm) |
| `mesure` | `misura` | Distanza attuale (cm) |
| `intrusions` | `intrusioni` | Contatore (versione 3.2); alias didattico `nbr_intrusion` = stesso valore passato a un blocco |

<strong>Programma di base (rilevamento semplice)</strong>:

1. <strong>Quando si clicca la bandiera verde</strong> *(o «quando il mBot si avvia» se carichi)*  
2. <strong>Attendere 3 secondi</strong>  
3. <strong>Impostare `reference` a</strong> la `distanza ultrasonica (cm)`  
4. <strong>Per sempre</strong>:
   - impostare `mesure` alla `distanza ultrasonica (cm)`
   - <strong>se</strong> `mesure` è molto diversa da `reference` <strong>allora</strong>:
     - LED <strong>rossi</strong>
     - faccia «arrabbiata»
     - suonare una nota (bip) <strong>0,25 pulsazione</strong>
   - <strong>altrimenti</strong>:
     - LED <strong>verdi</strong>
     - faccia «calma»

#### Il trucco che cambia tutto (molto importante)

Il sensore può variare un po’ anche se nessuno passa.  
Quindi invece di «≠», usa una <strong>soglia</strong>, ad esempio <strong>3 cm</strong>:

```text
se |mesure - reference| > 3 allora intrusione
```

Così un piccolo «tremolio» di misura non fa scattare l’allarme.

> Se non hai il blocco «valore assoluto», puoi fare un test più semplice:  
> «intrusione se `mesure > reference + 3` O `mesure < reference - 3`».

## 3.2 Aggiunta di funzionalità

Il programma di base funziona, ma manca una cosa:  
<strong>quante volte</strong> è passato qualcuno?

Quindi:

- creare (o usare) la variabile `intrusions`,
- incrementarla a ogni intrusione,
- mostrare il numero sulla matrice LED (o farlo scorrere).

![Programma mBlock con contatore: intrusions a 0 all’avvio, aumentato di 1 a ogni allarme e mostrato sulla matrice LED](/images/blog/tutoriels-mblock/intrusion-programme-compteur-it.webp)

*Ogni allarme aggiunge 1 a intrusions. In standby compare la faccia calma finché il contatore vale 0.*

#### Da aggiungere nei blocchi (versione semplice)

- All’inizio: <strong>impostare `intrusions` a 0</strong>
- Nel ramo «intrusione»:
  - <strong>aggiungere 1 a `intrusions`</strong>
  - mostrare `intrusions` sulla matrice LED

> Suggerimento: per evitare di contare 20 volte la stessa intrusione (quando qualcuno resta davanti), aggiungi `attendere 1 secondo` dopo l’allarme.

### 3.3 Refactoring

Quando lo script cresce, diventa difficile da leggere.

Quindi organizziamo le azioni in «piccole funzioni» (in mBlock: <strong>I miei blocchi</strong>).

<strong>Scopo</strong>: che il programma principale resti corto e chiaro.

![Programma mBlock con i blocchi personalizzati EtatVeille e AlerteIntrusion, le loro definizioni e lo script principale](/images/blog/tutoriels-mblock/intrusion-blocs-personnalises-it.webp)

*A sinistra le definizioni di EtatVeille e AlerteIntrusion, a destra lo script principale. Il contatore è mostrato in standby.*

#### Idea di suddivisione (molto semplice)

- <strong>Blocco personalizzato «EtatVeille»</strong>:
  - LED verdi
  - faccia calma
  - *(opzione didattica)* un parametro `nbr_intrusion` per mostrare il contatore anche in standby — vedi riquadro sotto
- <strong>Blocco personalizzato «AlerteIntrusion» (allarme intrusione)</strong>:
  - LED rossi
  - faccia arrabbiata
  - bip
  - `intrusions = intrusions + 1`
  - mostrare il contatore

Poi, nel loop, fai solo:

- se intrusione → chiamare <strong>AlerteIntrusion</strong>
- altrimenti → chiamare <strong>EtatVeille</strong>

#### Perché ho aggiunto `nbr_intrusion` al blocco «EtatVeille»? (didattica)

Per l’insegnamento, ho volutamente dato al blocco personalizzato <strong>«EtatVeille»</strong> un <strong>parametro</strong> del tipo `nbr_intrusion`, anche se <strong>non era strettamente necessario</strong>.

In mBlock / Scratch, la variabile `intrusions` è in genere una variabile <strong>globale</strong>: una volta creata nella scheda *Variabili*, <strong>tutto il programma</strong> (compreso l’interno di un blocco personalizzato) può <strong>leggerla</strong> e <strong>modificarla</strong> senza doverla «passare come argomento».

**Cos’è lo *scope* di una variabile?**

In informatica, lo <strong>scope</strong> (o portata) è <strong>il posto del programma in cui una variabile esiste ed è visibile</strong>.

- <strong>Variabile globale</strong>: conosciuta <strong>dappertutto</strong> nel progetto (script principale, blocchi personalizzati, ecc.). Spesso è il caso di `intrusions`.
- <strong>Variabile locale</strong>: visibile <strong>solo</strong> in un piccolo pezzo di codice (ad esempio <strong>dentro</strong> una funzione, o un parametro che esiste solo per quel blocco). Quando la funzione termina, quella variabile spesso «scompare» dal punto di vista del programma.

Quindi, per <strong>EtatVeille</strong>, si *potrebbe* usare direttamente `intrusions` dentro il blocco: il contatore sarebbe comunque corretto, grazie allo scope <strong>globale</strong>.

<strong>Allora perché aggiungere `nbr_intrusion` lo stesso?</strong>

- Per mostrare agli studenti l’idea di <strong>funzione che riceve un’informazione</strong> (come in matematica: \(f(x)\)), anche se qui l’informazione è già disponibile altrove.
- Per preparare linguaggi in cui si evita di contare troppo sulle variabili globali: si <strong>passano esplicitamente</strong> i valori di cui il blocco ha bisogno, il che rende il programma più leggibile.

Quando mBlock <strong>genera</strong> il programma in <strong>C</strong> (Arduino), si vede spesso sotto forma di <strong>funzioni</strong> con <strong>parametri</strong>. Lo screenshot sotto illustra questa idea di scope e il modo in cui il blocco personalizzato riceve `nbr_intrusion`:

![Codice Arduino C generato da mBlock: variabile globale intrusions e funzione EtatVeille_N con il parametro nbr_intrusion](/images/blog/tutoriels-mblock/intrusion-code-c-parametre-it.webp)

*mBlock trasforma il blocco EtatVeille nella funzione EtatVeille_N, che riceve nbr_intrusion.*

## 3.4 Ottimizzazione della visualizzazione

Ultimo piccolo dettaglio: a volte il contatore si mostra con <strong>virgole</strong> (es. `3.00`).  
Per un contatore di intrusioni vogliamo un <strong>numero intero</strong>: `1`, `2`, `3`…

### Opzione 1 (consigliata per i più giovani): restare nei blocchi

In molte versioni di mBlock, se usi «aggiungere 1 a `intrusions`» e lo mostri così com’è, già si visualizza bene.

### Opzione 2 (avanzata): passaggio dal codice Arduino (se serve)

Se da te appare in decimale, puoi correggere lato codice.

1. Cliccare sul simbolo </>  
2. Copiare il codice sorgente visualizzato (CTRL + A poi CTRL + C)  
3. Premere la scheda Arduino C  
4. Incollare il codice  
5. Modificare il tipo della variabile `intrusions` da `float` a `int`

> Da fare con un adulto / un insegnante se sei giovane: si tocca il codice «testo».

### 3.5 Programmi mBlock

Puoi scaricare i programmi mBlock dell’attività:

- Programma di base: [`programme_detection_basique.mblock`](/capture/activite-mbot-detecteur-dintrusion/programme_detection_basique.mblock)
- Versione contatore: [`programme_detection_compteur_intrusion.mblock`](/capture/activite-mbot-detecteur-dintrusion/programme_detection_compteur_intrusion.mblock)
- Versione «sottoprogrammi»: [`programme_detection_compteur_intrusion_sous_programme.mblock`](/capture/activite-mbot-detecteur-dintrusion/programme_detection_compteur_intrusion_sous_programme.mblock)

Se preferisci ricostruirlo a mano, puoi anche seguire:

- la sezione <strong>3.1 bis</strong> (programma di base),
- poi le aggiunte delle sezioni <strong>3.2</strong> e <strong>3.3</strong>,
- aiutandoti con gli screenshot.

Vedi anche: [Programmi mBlock](/programmes/) (indice francese).

## 4. Imparare lo sviluppo

Se vuoi progredire, ecco una progressione «facile»:

- rifare questa attività cambiando un solo parametro (soglia 3 cm → 5 cm),
- aggiungere un LED «arancione» quando l’ostacolo è «in mezzo»,
- poi passare ad altre attività mBot del sito (sensori, motori, piccole sfide).

E se vuoi andare oltre in programmazione, Scratch/mBlock sono una porta d’ingresso ottima: la cosa più importante è capire <strong>variabili + condizioni + loop</strong>.

<strong>Per la classe</strong>: i nostri [10 progetti mBot gratis](/it/10-progetti-mbot-gratis-classe/) propongono una progressione completa in 10 sessioni, con schede alunni e soluzioni in PDF.

[mBot — Amazon.it](/go/az-it-2b788b17eb/)

## Domande frequenti

### Quale sensore usa il rilevatore?

Il sensore a ultrasuoni misura la distanza davanti al robot.

### Serve USB o Bluetooth?

USB consigliato per la prima prova; Bluetooth opzionale ma più capriccioso.

### Come regolare la soglia?

Modifica i centimetri nel blocco condizione; 3–5 cm vanno bene in laboratorio.

<h2 id="conclusione">Conclusione</h2>
<aside class="article-callout" role="note">
<p><strong>In breve</strong></p>
<p>Hai applicato <strong>variabili, condizioni e loop</strong> a un progetto credibile. Per la classe: <a href="/it/10-progetti-mbot-gratis-classe/">10 progetti mBot</a>. Robot: <a href="/go/az-it-2b788b17eb/" rel="sponsored nofollow noopener">mBot su Amazon.it</a>.</p>
</aside>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Leggi anche</h2>
<div class="ac-grid">
<a href="/it/attivita-mbot-far-scorrere-testo/"><img src="/capture/activite-mbot-faire-defiler-un-texte/4/defilement-boucle-diminue-x.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Far scorrere testo</h3></a>
<a href="/it/attivita-mbot-misurare-distanze/"><img src="/images/products/mbot.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Misurare distanze</h3></a>
<a href="/it/marchio-makeblock/"><img src="/images/products/mbot2.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Marchio Makeblock</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Resta sul tema</h3><p>Attività mBot e guide Makeblock su Robot Éducatif.</p></aside>

<p><strong>Consiglio pratico:</strong> Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>

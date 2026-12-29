---
layout: ../../layouts/ItPost.astro
title: "Attività mBot: far scorrere un testo sulla matrice LED"
description: "Attività mBot: testo scorrevole su matrice LED — variabile X, loop, regola lunghezza×5+15, FAQ e link Amazon.it /go/."
updated: "19 dicembre 2026"
heroImage: "/images/models/makeblock-mbot-mcore.webp"
schemaUpdated: "2026-10-31"
faqSchema:
  - question: "Che larghezza ha la matrice LED dell'mBot?"
    answer: "Spesso 5 colonne × 8 righe: una finestra mobile sul messaggio più largo."
  - question: "Perché serve la variabile X?"
    answer: "Sposta l'inizio del testo: diminuendo X il banner scorre verso sinistra."
  - question: "Qual è la regola lunghezza×5+15?"
    answer: "Stima i passi per far uscire tutto il testo dalla matrice prima di ripetere."
---

Alcuni link di questa pagina sono di affiliazione. Se acquisti tramite questi link possiamo ricevere una commissione senza costi aggiuntivi per te.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="risposta-30-secondi">La risposta in 30 secondi</h2>
<p>Mostra lo stesso testo in loop cambiando la <strong>posizione X</strong> sulla matrice LED (5×8). Prima visualizzazione fissa, poi un loop che decrementa X, infine <strong>lunghezza×5+15</strong> passi per ripetizioni pulite.</p>
</div>
<figure class="gt-answer__media"><img src="/images/models/makeblock-mbot-mcore.webp" alt="mBot Makeblock con matrice LED" width="960" height="540" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="punti-da-verificare">Punti da verificare</h2>
<ul>
<li>X di partenza spesso 15</li>
<li>Passi ≈ lunghezza×5+15</li>
<li>Testare senza accenti</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Prezzo del giorno · ottobre 2026 · link /go/</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-it-2b788b17eb/" rel="sponsored nofollow noopener">mBot su Amazon.it</a></p>
</article>

Sul <strong>mBot</strong>, la <strong>matrice LED</strong> (spesso <strong>5 colonne × 8 righe</strong>) può mostrare lettere e simboli. Per creare l'illusione di un <strong>banner scorrevole</strong>, non «ruoti i pixel» a mano: <strong>mostri lo stesso testo</strong> più volte al secondo, ma ogni volta cambi la sua <strong>posizione orizzontale</strong> (spesso chiamata <strong>`X`</strong> in mBlock).

Alla fine di questa attività avrai una <strong>logica riutilizzabile</strong> per mostrare qualsiasi messaggio, più volte, in altri progetti.

---

## 1. Prerequisiti

- Un [robot mBot (Makeblock)](/it/mbot-il-mio-primo-robot-educativo/).
- [mBlock 5](/it/installare-mblock-5-windows/) e una prima [presa di confidenza con l'interfaccia](/it/primi-passi-mblock-5/).
- I [blocchi mBot](/it/installare-blocchi-mbot/) (LED matrix, LEDs, etc.).
- Saper <strong>caricare</strong> un programma sulla scheda: [primo programma mBot](/it/primo-programma-mbot/).

I <strong>nomi esatti</strong> dei blocchi possono variare con <strong>lingua</strong> e <strong>versione</strong> di mBlock; l'<strong>idea</strong> (variabile `X`, loop, ritardo) resta la stessa.

---

## 2. Capire la matrice prima di programmare

### 2.1 Una finestra mobile sul messaggio

Immagina il testo come un <strong>nastro</strong> più largo dello schermo. La matrice mostra solo una <strong>finestra</strong> di poche colonne. <strong>Facendo scorrere</strong> il nastro a sinistra (o spostando la posizione di visualizzazione), fai <strong>scorrere</strong> le lettere.

```text
     matrice (5 colonne visibili)
          ┌─────┐
nastro … H e l l o  w o r l d …  →  facciamo scorrere il nastro
          └─────┘
```

Passo pratico: carica un programma che mostra una sola parola (es. «HELLO») a X fisso, poi osserva la matrice: spesso vedi solo le prime lettere perché lo schermo è stretto.

![Foto: una parola sulla matrice LED](/capture/activite-mbot-faire-defiler-un-texte/2.1/photo_affichage_hel.webp)

E la cattura del programma corrispondente (attività 2.1):

![Programma mBlock: all’avvio del mBot, mostra il testo hello sulla matrice LED della porta 1](/capture/activite-mbot-faire-defiler-un-texte/2.1/premiere-activite-affichage-texte.png)

Programma mBlock: [`afficher_1_mot.mblock`](/capture/activite-mbot-faire-defiler-un-texte/2.1/afficher_1_mot.mblock) («mostra una parola»).

### 2.2 Il ruolo della variabile `X`

In mBlock, un blocco del tipo <strong>«mostra il testo alla posizione X»</strong> (etichetta variabile) colloca l'<strong>inizio</strong> del testo a un'ascissa `X` sulla matrice.

- Se vuoi il collegamento con la programmazione «testo» in <strong>Arduino C</strong>, `X` è una <strong>variabile</strong> classica: le dai un tipo (spesso `int`) e ne modifichi il valore nei loop. Vedi: [Arduino C — tipi e variabili](/c-arduino-types-variables/).

- <strong>`X` grande</strong>: il testo inizia <strong>a destra</strong>; una parte può essere <strong>fuori schermo</strong> (invisibile).
- <strong>`X` diminuisce</strong>: il testo si sposta a <strong>sinistra</strong> → effetto <strong>scorrimento</strong>.

Schema logico di <strong>una sola immagine</strong> a schermo:

```text
posizione X (schematica)
  X piccolo   →  inizio della parola visibile a sinistra
  X medio     →  parola centrata o parzialmente visibile
  X grande    →  parola spinta a destra / fuori campo
```

Conclusione: <strong>per far scorrere, devi far variare `X`</strong> (spesso diminuendolo a poco a poco in un loop).

---

## 3. Prima tappa: visualizzazione fissa (testo troncato)

<strong>Scopo</strong>: mostrare <strong>«Hello»</strong> per vedere come reagisce la matrice.

Struttura logica minima:

```text
┌─────────────────────────────┐
│  All'avvio del mBot           │
│    mostra testo "Hello"        │
│    (a una posizione X fissa)           │
└─────────────────────────────┘
```

Dopo il <strong>caricamento</strong>, spesso costati che <strong>solo le prime lettere</strong> appaiono (le altre escono dalla zona visibile). È normale: la matrice è <strong>stretta</strong>.

- Spingendo <strong>`X`</strong> (ad es. verso <strong>10</strong> o <strong>15</strong>), puoi <strong>nascondere</strong> l'inizio della parola o farla <strong>entrare</strong> da destra.

Cattura del programma (attività 2.2):

![Programma mBlock: mostra hello sulla matrice LED a x = 10 e y = 0](/capture/activite-mbot-faire-defiler-un-texte/2.2/activite-affichage-texte-x-vaut-10.png)

Programma mBlock: [`afficher_1_mot_x_vaut_10.mblock`](/capture/activite-mbot-faire-defiler-un-texte/2.2/afficher_1_mot_x_vaut_10.mblock) («mostra una parola, X = 10»).

<strong>Idea da trattenere</strong>: la visualizzazione statica <strong>prova</strong> il legame tra <strong>`X`</strong> e ciò che l'occhio vede. Lo scorrimento sarà <strong>la stessa operazione</strong>, ripetuta con <strong>`X` che cambia</strong>.

---

## 4. Seconda tappa: un loop che muove `X`

<strong>Scopo</strong>: <strong>ripetere</strong>: mostrare il testo alla posizione attuale, <strong>diminuire `X`</strong>, attendere un po' — per creare il movimento.

### 4.1 Preparare la partenza

- Creare una variabile <strong>`X`</strong>.
- All'inizio, impostare <strong>`X = 15`</strong> (valore tipico per partire <strong>fuori campo a destra</strong> e far <strong>entrare</strong> il messaggio). Regola in base al tuo testo.

### 4.2 Loop di scorrimento (una passata)

Struttura logica:

```text
┌──────────────────────────────────────────┐
│  All'avvio                                 │
│    X ← 15                                 │
│    ┌────────────────────────────────────┐ │
│    │  Ripeti all'infinito *                   │ │
│    │    mostra testo alla posizione X         │ │
│    │    X ← X − 1                        │ │
│    │    attendi 0,1 s                       │ │
│    └────────────────────────────────────┘ │
└──────────────────────────────────────────┘

* O «per sempre» secondo i blocchi disponibili
```

Flusso dettagliato (un'iterazione):

```text
   ┌──────────────┐
   │  Mostra      │
   │  testo a X   │
   └──────┬───────┘
          │
          ▼
   ┌──────────────┐
   │  X ← X − 1   │
   └──────┬───────┘
          │
          ▼
   ┌──────────────┐
   │  Attendi     │
   │  0,1 s       │
   └──────┬───────┘
          │
          └──────► (ritorno all'inizio del loop)
```

Il <strong>ritardo</strong> (spesso <strong>0,1 s</strong>) è indispensabile: senza di esso lo scorrimento sarebbe troppo rapido per leggere.

Cattura locale (punto 4):

![Scorrimento: loop che diminuisce X](/capture/activite-mbot-faire-defiler-un-texte/4/defilement-boucle-diminue-x.png)

Programma mBlock: [`boucle.mblock`](/capture/activite-mbot-faire-defiler-un-texte/4/boucle.mblock) («ciclo»).

### 4.3 Limite di questa versione

- Il programma può <strong>continuare all'infinito</strong> mentre il testo è già <strong>uscito</strong> dallo schermo.
- Spesso vuoi <strong>concatenare</strong> una <strong>nuova passata</strong> (o <strong>più ripetizioni</strong> del messaggio) in modo pulito.

→ Da qui la <strong>terza tappa</strong>: <strong>limitare</strong> il loop interno e <strong>avvolgerlo</strong> in un loop di <strong>ripetizioni</strong>.

---

## 5. Terza tappa: più passate (doppio loop)

<strong>Scopo</strong>: far scorrere lo <strong>stesso messaggio più volte</strong>, con una fine chiara per ogni passata.

### 5.1 Due livelli di loop

Struttura logica <strong>visione d'insieme</strong>:

```text
┌─────────────────────────────────────────────────────┐
│  All'avvio                                            │
│    ┌──────────────────────────────────────────────┐ │
│    │  Per ogni visualizzazione del messaggio (es. 3×)      │ │  ← loop ESTERNO
│    │    X ← 15                                      │ │
│    │    ┌────────────────────────────────────────┐ │ │
│    │    │  Per un numero fisso di passi              │ │ │  ← loop INTERNO
│    │    │    show text at X                         │ │ │
│    │    │    X ← X − 1                              │ │ │
│    │    │    attendi 0,1 s                             │ │ │
│    │    └────────────────────────────────────────┘ │ │
│    └──────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

Schema <strong>annidato</strong> (rappresentazione «scatole»):

```text
 +-- ripeti N volte (messaggio intero) --------------+
 |                                                   |
 |   X ← 15                                          |
 |   +-- ripeti (lunghezza × 5 + 15) volte ------------+  |
 |   |      mostra ; X←X-1 ; attendi                    |  |
 |   +---------------------------------------------+  |
 +---------------------------------------------------+
```

### 5.2 Quanti passi per il loop interno?

Perché il passaggio tra due passate non sia né troppo lungo né troppo corto, si usa spesso:

```text
numero_di_passi = lunghezza_testo * 5 + 15
```

Esempio: per il messaggio `Ciao` (4 caratteri) si ottengono `4 * 5 + 15 = 35` passi nel loop interno. Così il testo ha il tempo di entrare da destra, scorrere e uscire completamente a sinistra prima della passata successiva.

- <strong>`lunghezza_testo`</strong>: numero di caratteri del messaggio (all'inizio, <strong>senza contare gli accenti</strong> se la visualizzazione li ignora — vedi sezione 7 (accenti sulla matrice)).
- <strong>× 5</strong>: in pratica, ogni carattere «largo» sulla matrice corrisponde a circa <strong>5 colonne</strong> di larghezza nel font usato da mBlock per questa matrice — un'<strong>approssimazione utile</strong> per un laboratorio, non una legge fisica.
- <strong>`+ 15`</strong>: margine per <strong>far uscire</strong> il testo <strong>completamente</strong> a sinistra dopo averlo fatto entrare da destra (lo stesso margine già usato con <strong>`X` iniziale</strong>).

Puoi memorizzare <strong>`lunghezza_testo`</strong> in una variabile per rendere il programma <strong>leggibile</strong>.

Cattura locale (passo 5.2):

![Tre ripetizioni dello scorrimento (doppio loop)](/capture/activite-mbot-faire-defiler-un-texte/5.2/trois-repetitions-defilement.png)

Programma mBlock: [`defiler52.mblock`](/capture/activite-mbot-faire-defiler-un-texte/5.2/defiler52.mblock) («scorrimento 5.2»).

### 5.2 bis DRY: non scrivere due volte la stessa info

In questo esempio, ho fatto apposta a <strong>non scrivere due volte</strong> il testo da mostrare (una per calcolare la lunghezza, poi una per mostrarlo).

È una buona abitudine di programmazione chiamata <strong>DRY</strong> (*Don't Repeat Yourself*):

- <strong>non ripetere</strong> la stessa informazione in più posti;
- altrimenti, il giorno in cui cambi il messaggio, rischi di dimenticarne uno e di avere un programma <strong>incoerente</strong>.

Qui l'idea DRY è: <strong>un'unica fonte</strong> per il messaggio (una variabile), poi riusarla:

- per calcolare `lunghezza_testo`
- per mostrare il messaggio.

### 5.2 ter Bug mBlock: variabile in `float` ma messaggio in testo

Di default, il codice generato da mBlock dichiara spesso le variabili in `float`. Va bene per i numeri (posizione `X`, contatore, ecc.), ma <strong>non</strong> per una stringa come `"Il mio nuovo messaggio"`.

Se fai:

```cpp
testo = "Il mio nuovo messaggio";
```

mentre `testo` è dichiarato in `float`, il caricamento può fallire (cattura sotto):

![Errore di caricamento: variabile float usata come testo](/images/blog/tutoriels-mblock/texte-defilant-erreur-compilation.webp)

Esempio di codice che provoca l'errore. I nomi delle variabili vengono dal progetto mBlock delle catture (`testo`, `longueur_texte` = lunghezza del testo, `taille_ecran` = larghezza schermo, `nombre_de_repetition` = numero di ripetizioni); puoi chiamare le tue come preferisci.

```cpp
// generated by mBlock5 for mBot
// codes make you happy

#include <MeMCore.h>
#include <Arduino.h>
#include <Wire.h>
#include <SoftwareSerial.h>

MeLEDMatrix ledMtx_1(1);

float x = 0;
float testo = 0;  // BUG: dovrebbe essere una stringa
float longueur_texte = 0;
float nombre_de_repetition = 0;
float i = 0;
float j = 0;
float taille_ecran = 0;

void _delay(float seconds) {
  long endTime = millis() + seconds * 1000;
  while(millis() < endTime) _loop();
}

void setup() {
  ledMtx_1.setColorIndex(1);
  ledMtx_1.setBrightness(6);
  testo = "Il mio nuovo messaggio";
  longueur_texte = String(testo).length();
  taille_ecran = 15;
  nombre_de_repetition = 3;
  for(int i=0;i<(int)ceil(nombre_de_repetition);i+=1){
    x = taille_ecran;
    for(int count=0;count<int((longueur_texte * 5 + taille_ecran));count++){

      ledMtx_1.drawStr(x, 0 + 7, String(testo).c_str());
      x += -1;
      _delay(0.1);
    }

  }

}

void _loop() {
}

void loop() {
  _loop();
}
```

### 5.2 quater Correzione: cambiare il tipo di `testo`

La correzione consiste nel dichiarare `testo` come <strong>stringa</strong>.

#### Passi in mBlock (importante)

1. Andare in `</>` → <strong>Anteprima Arduino C</strong> (sola lettura).
2. <strong>Copiare</strong> il codice.
3. Andare nella scheda <strong>Arduino C</strong> (questa è fatta per essere modificata).
4. <strong>Incollare</strong> il codice poi sostituire la dichiarazione di `testo`.

![Anteprima del codice Arduino C in mBlock, dove texte è dichiarato come float](/images/blog/tutoriels-mblock/texte-defilant-apercu-arduino-it.webp)

*L’anteprima in sola lettura, con la riga float texte = 0. In questo progetto la variabile testo si chiama texte.*

![Codice Arduino C incollato nell’editor di mBlock, con texte dichiarato come const char*](/images/blog/tutoriels-mblock/texte-defilant-code-corrige-it.webp)

*Il codice corretto nella scheda Arduino C modificabile.*

Versione corretta:

```cpp
// generated by mBlock5 for mBot
// codes make you happy

#include <MeMCore.h>
#include <Arduino.h>
#include <Wire.h>
#include <SoftwareSerial.h>

MeLEDMatrix ledMtx_1(1);

float x = 0;
const char* testo = "";
float longueur_texte = 0;
float nombre_de_repetition = 0;
float i = 0;
float j = 0;
float taille_ecran = 0;

void _delay(float seconds) {
  long endTime = millis() + seconds * 1000;
  while(millis() < endTime) _loop();
}

void setup() {
  ledMtx_1.setColorIndex(1);
  ledMtx_1.setBrightness(6);
  testo = "Il mio nuovo messaggio";
  longueur_texte = String(testo).length();
  taille_ecran = 15;
  nombre_de_repetition = 3;
  for(int i=0;i<(int)ceil(nombre_de_repetition);i+=1){
    x = taille_ecran;
    for(int count=0;count<int((longueur_texte * 5 + taille_ecran));count++){

      ledMtx_1.drawStr(x, 0 + 7, String(testo).c_str());
      x += -1;
      _delay(0.1);
    }

  }

}

void _loop() {
}

void loop() {
  _loop();
}
```

> Nota: su un mBot/mCore, `const char*` è spesso più «leggero» di `String` come variabile globale. Qui usiamo `String(testo)` solo per ottenere la lunghezza e per fornire un `c_str()` alla visualizzazione.

---

## 6. Trappola frequente: accenti e caratteri speciali

I caratteri <strong>accentati</strong> sono spesso <strong>mal supportati</strong> o <strong>invisibili</strong> a seconda della versione / modalità di visualizzazione. Per un laboratorio:

- prova prima con <strong>`HELLO`</strong>, <strong>`MBOT`</strong>, <strong>`SALUT`</strong>;
- se devi mostrare testo in italiano, prevedi <strong>senza accenti</strong> o una <strong>abbreviazione</strong>, finché non validi sulla tua versione di mBlock.

---

## 7. Riepilogo: catena didattica

```text
visualizzazione fissa (capire X e il troncamento)
        │
        ▼
un loop: X diminuisce → scorrimento continuo
        │
        ▼
due loop: N passate pulite + passi ≈ lunghezza×5+15
        │
        ▼
sai far scorrere un messaggio e ripeterlo in modo pulito
```

Ora puoi usare questo «motore di scorrimento» nei tuoi progetti (mostrare un punteggio, una consegna, una distanza…), copiando la logica quando ti serve.

---

## 8. Per andare oltre

- Prosegui con [misurare distanze](/it/attivita-mbot-misurare-distanze/) per mostrare un valore dinamico.
- Variare la <strong>velocità</strong> (`attendi 0,05` vs `0,2`) e osservare la <strong>leggibilità</strong>.
- Discutere in classe: <strong>quante colonne</strong> per carattere se si misura su uno screenshot? (legame con <strong>pixel</strong> e <strong>tipografia</strong>).

[mBot — prezzo del giorno su Amazon.it](/go/az-it-2b788b17eb/)

## Domande frequenti

### Che larghezza ha la matrice LED dell'mBot?

Spesso 5×8: una finestra su un messaggio più largo.

### Perché serve la variabile X?

Sposta l'inizio del testo; X che diminuisce = scorrimento verso sinistra.

### Qual è la regola lunghezza×5+15?

Stima i passi per far uscire tutto il testo prima di ripetere il banner.

<h2 id="conclusione">Conclusione</h2>
<aside class="article-callout" role="note">
<p><strong>In breve</strong></p>
<p>Hai un «motore di scorrimento» riutilizzabile: fisso → loop X → ripetizioni con lunghezza×5+15. Prossimo passo: <a href="/it/attivita-mbot-misurare-distanze/">misurare distanze</a>. Robot: <a href="/go/az-it-2b788b17eb/" rel="sponsored nofollow noopener">mBot su Amazon.it</a>.</p>
</aside>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Leggi anche</h2>
<div class="ac-grid">
<a href="/it/attivita-mbot-rilevatore-intrusione/"><img src="/capture/activite-mbot-detecteur-dintrusion/robot-mbot-detectant-intrusion.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Rilevatore intrusione</h3></a>
<a href="/it/attivita-mbot-misurare-distanze/"><img src="/images/products/mbot.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Misurare distanze</h3></a>
<a href="/it/creare-account-mblock/"><img src="/images/blog-thumbnails/premier-pas-avec-mblock-5.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Account mBlock</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Resta sul tema</h3><p>Matrice LED e tutorial mBot su Robot Éducatif.</p></aside>

<p><strong>Consiglio pratico:</strong> Prima seduta: collegate in USB, caricate un esempio ufficiale Makeblock e solo dopo provate il Bluetooth.</p>

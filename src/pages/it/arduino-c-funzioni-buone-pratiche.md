---
layout: ../../layouts/ItPost.astro
title: "Funzioni Arduino: creare e chiamare funzioni in C"
description: "Funzioni Arduino: scope, DRY, codice leggibile, globali al minimo. 20 esercizi con link /go/ — 19/12/2026."
updated: "19 dicembre 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/products/mbot.webp"
faqSchema:
  - question: "A cosa serve una funzione?"
    answer: "Raggruppare azioni riutilizzabili senza copiare tutto in <code>loop()</code>."
  - question: "Troppe variabili globali?"
    answer: "Passa dati come argomenti; globali solo per stato condiviso."
  - question: "mBot o UNO?"
    answer: "mBot o UNO — entrambi vanno bene; verificato il 19/12/2026."
---

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/it/arduino-c/">Arduino C</a> · Lezione 5 — funzioni</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">La risposta in 30 secondi</h2>
<p>Per sketch leggibili, sudpdividi <strong>loop()</strong> in <strong>funzioni</strong> con <strong>parametri</strong>, <strong>DRY</strong> su soglie, poche <strong>globali</strong> — dopo <strong>millis()</strong> nella [lezione 4](/c-arduino-boucles-timing/).</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/mbot.webp" alt="mBot per esercizi Arduino" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Punti da verificare</h2>
<ul>
<li><strong>DRY:</strong> Soglie e messaggi una sola volta.</li>
<li><strong>Scope:</strong> Variabili locali e parametri.</li>
<li><strong>Prerequisiti:</strong> cicli, condizioni e <code>millis()</code> visti.</li>
<li><strong>Hardware:</strong> <a href="/go/az-it-2b788b17eb/">Amazon.it</a> — Verificato il 19/12/2026.</li>
</ul>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Materiale consigliato</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Makeblock</b></div>
<div><h3 class="pname">mBot</h3></div>
<div class="cmp-body">
<a href="/go/az-it-2b788b17eb/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/mbot.webp" alt="mBot" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Scheda compatibile Arduino</li><li>Sensori per esercizi sulle funzioni</li></ul><p><strong>−</strong></p><ul><li>Batterie da prevedere</li></ul><p><strong>Svantaggio principale:</strong> Gli esercizi Serial bastano con una UNO.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>89,99 €</b></span><span class="when">Verificato il 19/12/2026</span><a class="cta v" href="/go/az-it-2b788b17eb/" rel="sponsored nofollow noopener" target="_blank">Amazon</a></div>
</article></div></div>
</section>

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Approccio</th><th scope="col">Leggibilità</th><th scope="col">Manutenzione</th></tr></thead>
<tbody>
<tr><td><strong>Funzioni + parametri</strong></td><td>Alta</td><td>Ein Ort zum Korrigieren</td></tr>
<tr><td><strong>Tutto in loop()</strong></td><td>Buona all'inizio</td><td>Difficile oltre ~80 righe</td></tr>
<tr><td><strong>Globali ovunque</strong></td><td>Bassa</td><td>Seiteneffekte schwer zu finden</td></tr>
</tbody>
</table>
</div>

![Arduino Uno / mBot per esercizi sulle funzioni](/images/lot2/arduino-uno-perspective.webp)

Quando il programma robotico cresce, diventa difficile da leggere: tanti `if`, ripetizioni e costanti sparse. Le <strong>funzioni</strong> servono a:

- raggruppare un'azione: `idleState()`, `raiseAlarm()`
- evitare copie (principio <strong>DRY</strong>)
- testare più facilmente

Lezione <strong>5</strong> del [percorso Arduino C](/it/arduino-c/). Precedenti: [struttura sketch](/en/arduino-c-sketch-structure-serial/), [tipi](/en/arduino-c-types-variables/), [condizioni](/en/arduino-c-conditions-sensors/), [cicli e timing](/c-arduino-boucles-timing/).

Link di affiliazione possibili. Hardware: <strong>mBot</strong> o kit UNO — prezzo del giorno su <strong>Amazon.it</strong>.

## 1) DRY (Don’t Repeat Yourself)

DRY = <strong>non ripetere la stessa informazione</strong> in più posti (*Don't Repeat Yourself*).

Esempio: se scrivi 2 volte `"Il mio messaggio"`, rischi di modificarne uno e non l’altro. In robotica questo crea bug difficili da capire.

Buona pratica: un’unica fonte:

```cpp
const char* message = "Il mio messaggio";
```

## 2) Scope (visibilità)

- variabile <strong>globale</strong>: visibile ovunque
- variabile <strong>locale</strong>: visibile nel blocco in cui è dichiarata
- <strong>parametro</strong>: un valore «dato» a una funzione

In robotica, troppe globali = programma difficile da ragionare. Si tengono globali per gli <strong>stati</strong> necessari e si passa il resto come parametri.

## 3) Esempio robotico (struttura)

```text
loop():
  leggi sensore
  se intrusion -> raiseAlarm()
  altrimenti -> idleState()
```

---

## Esercizi (20)

<h3 id="livello-semplice">Livello semplice</h3>

<strong>Esercizio 1</strong> — Scrivi una funzione `void idleState()` che stampa `IDLE` su Serial. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState() {
  Serial.println("IDLE");
}</code></pre>
</div>
</details>

<strong>Esercizio 2</strong> — Scrivi `void raiseAlarm()` che stampa `ALERT` e un «bip» simulato (`Serial.println("beep")`). <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void raiseAlarm() {
  Serial.println("ALERT");
  Serial.println("beep");
}</code></pre>
</div>
</details>

<strong>Esercizio 3</strong> — Chiama `idleState()` in `setup()` (dopo `Serial.begin`). <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState() { Serial.println("IDLE"); }
void setup() {
  Serial.begin(9600);
  idleState();
}
void loop() {}</code></pre>
</div>
</details>

<strong>Esercizio 4</strong> — DRY: dichiara `const int DIST_STOP = 15;` e usala in `bool isStop(int d)`. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int DIST_STOP = 15;
bool isStop(int d) { return d &lt;= DIST_STOP; }</code></pre>
</div>
</details>

<strong>Esercizio 5</strong> — Scrivi `int absInt(int v)` (valore assoluto) e usala per una soglia di intrusion. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }</code></pre>
</div>
</details>

<h3 id="livello-intermedio">Livello intermedio</h3>

<strong>Esercizio 6</strong> — Scrivi `bool intrusion(int ref, int measure, int threshold)` che restituisce true se `abs(measure-ref) > threshold`. <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int measure, int threshold) {
  return absInt(measure - ref) &gt; threshold;
}</code></pre>
</div>
</details>

<strong>Esercizio 7</strong> — Evita una globale: crea `void showCounter(int n)` invece di accedere direttamente a `intrusions`. <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void showCounter(int n) {
  Serial.print("intrusions=");
  Serial.println(n);
}</code></pre>
</div>
</details>

<strong>Esercizio 8</strong> — Scrivi `void idleState(int intrusionCount)` che stampa un testo diverso secondo il contatore (se 0: OK, altrimenti: WARNING). <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState(int intrusionCount) {
  if (intrusionCount == 0) Serial.println("OK");
  else Serial.println("WARNING");
}</code></pre>
</div>
</details>

<strong>Esercizio 9</strong> — Spiega in un commento: perché passare `intrusionCount` come parametro aiuta la didattica anche se la variabile è globale. <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Didattica: si vede quali dati usa la funzione (come f(x));
// buona pratica: dipendere meno dalle globali rende il codice più testabile e leggibile.</code></pre>
</div>
</details>

<strong>Esercizio 10</strong> — Scrivi `unsigned long periodFromDistance(int d)` che restituisce 1000 ms se 35..69, 250 ms se &lt;35, altrimenti 100 ms. <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long periodFromDistance(int d) {
  if (d &gt;= 70) return 100;
  if (d &gt;= 35) return 1000;
  return 250;
}</code></pre>
</div>
</details>

<h3 id="livello-avanzato">Livello avanzato</h3>

<strong>Esercizio 11</strong> — Scrivi `bool every(unsigned long period, unsigned long* last)` (timer generico). <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">bool every(unsigned long period, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= period) { *last = now; return true; }
  return false;
}</code></pre>
</div>
</details>

<strong>Esercizio 12</strong> — Crea `int readDistanceFake()` che restituisce una distanza che scende da 70 a 0 e poi risale (simulazione). <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int readDistanceFake() {
  static int d = 70;
  static int step = -1;
  d += step;
  if (d &lt;= 0) { d = 0; step = 1; }
  if (d &gt;= 70) { d = 70; step = -1; }
  return d;
}</code></pre>
</div>
</details>

<strong>Esercizio 13</strong> — Scrivi `void radarTick(int distance_cm)` che stampa `beep` se distanza &lt; 70 (altrimenti nulla). <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void radarTick(int distance_cm) {
  if (distance_cm &lt; 70) Serial.println("beep");
}</code></pre>
</div>
</details>

<strong>Esercizio 14</strong> — Mini-architettura: in `loop`, leggi la distanza, calcola `period`, poi se `every(period)` chiama `radarTick`. <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long last = 0;

bool every(unsigned long period, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= period) { *last = now; return true; }
  return false;
}

unsigned long periodFromDistance(int d) {
  if (d &gt;= 70) return 100;
  if (d &gt;= 35) return 1000;
  return 250;
}

int readDistanceFake() { static int d = 70; d--; if (d &lt; 0) d = 70; return d; }

void setup() { Serial.begin(9600); }
void loop() {
  int d = readDistanceFake();
  unsigned long p = periodFromDistance(d);
  if (every(p, &amp;last) &amp;&amp; d &lt; 70) Serial.println("beep");
}</code></pre>
</div>
</details>

<strong>Esercizio 15</strong> — Scrivi `void logKV(const char* k, int v)` e usala per loggare `distance`. <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void logKV(const char* k, int v) {
  Serial.print(k);
  Serial.print('=');
  Serial.println(v);
}</code></pre>
</div>
</details>

<strong>Esercizio 16</strong> — DRY: crea `const int THRESHOLD = 3;` e usalo in 2 posti (intrusion + allarme) senza ricopiare il `3`. <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int THRESHOLD = 3;
int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int measure) { return absInt(measure - ref) &gt; THRESHOLD; }</code></pre>
</div>
</details>

<strong>Esercizio 17</strong> — Spiega in un commento cosa significa «modularità». <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Modularità: suddividere un programma in blocchi/funzioni indipendenti e riutilizzabili,
// ciascuno con una responsabilità chiara.</code></pre>
</div>
</details>

<strong>Esercizio 18</strong> — Crea `int speedFromDistance(int d)` che restituisce 0 se d&lt;=15, 80 se d&gt;=50, altrimenti 30. <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int speedFromDistance(int d) {
  if (d &lt;= 15) return 0;
  if (d &gt;= 50) return 80;
  return 30;
}</code></pre>
</div>
</details>

<strong>Esercizio 19</strong> — Aggiungi `void drive(int v)` che simula l’invio della velocità motore (`Serial.println(v)`). <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void drive(int v) {
  Serial.print("drive=");
  Serial.println(v);
}</code></pre>
</div>
</details>

<strong>Esercizio 20</strong> — Mini-progetto: in `loop`, leggi una distanza simulata, calcola la velocità con `speedFromDistance`, poi chiama `drive(v)` ogni 200 ms (non bloccante). <span class="exo-badge exo-badge--advanced">Avanzato</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long last = 0;
bool every(unsigned long p, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= p) { *last = now; return true; }
  return false;
}
int speedFromDistance(int d) {
  if (d &lt;= 15) return 0;
  if (d &gt;= 50) return 80;
  return 30;
}
int readDistanceFake() { static int d = 70; d--; if (d &lt; 0) d = 70; return d; }
void drive(int v) { Serial.print("drive="); Serial.println(v); }

void setup() { Serial.begin(9600); }
void loop() {
  if (every(200, &amp;last)) {
    int d = readDistanceFake();
    int v = speedFromDistance(d);
    drive(v);
  }
}</code></pre>
</div>
</details>


<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Completa i venti esercizi su Serial e applica le funzioni su un <strong>mBot</strong> quando <code>loop()</code> diventa lungo — prosegui nel <a href="/it/arduino-c/">percorso Arduino C</a>.</p>
<p><strong>Consiglio pratico:</strong> Tenete l'IDE Arduino aperta mentre montate: compilare subito dopo ogni collegamento evita ore di debug a fine kit.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Domande frequenti</h2>
<details class="gt-fold gt-fold--faq"><summary>A cosa serve una funzione?</summary><p>Raggruppare azioni riutilizzabili senza copiare tutto in <code>loop()</code>.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Troppe variabili globali?</summary><p>Passa dati come argomenti; globali solo per stato condiviso.</p></details>
<details class="gt-fold gt-fold--faq"><summary>mBot o UNO?</summary><p>Entrambi; l'mBot mostra il timing sui motori. <a href="/go/az-it-2b788b17eb/">mBot su Amazon.it</a>.</p></details>
</section>

*Emmanuel Sauvage*

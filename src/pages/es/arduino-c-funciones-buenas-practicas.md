---
layout: ../../layouts/EsPost.astro
title: "Funciones Arduino en C: crear, llamar y buenas prácticas"
description: "Funciones Arduino: alcance, DRY, código legible, evitar globales. 20 ejercicios con /go/ — 19/12/2026."
updated: "19 de diciembre de 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/products/mbot.webp"
faqSchema:
  - question: "¿Para qué sirve una función?"
    answer: "Nombrar código reutilizable sin repetir bloques en <code>loop()</code>."
  - question: "¿Muchas variables globales?"
    answer: "Evítalas: usa parámetros y valor de retorno."
  - question: "mBot o UNO?"
    answer: "mBot o UNO — ambos valen; relevado el 19/12/2026."
---

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/es/arduino-c/">Arduino C</a> · Lección 5 — funciones</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">La respuesta en 30 segundos</h2>
<p>Para sketches legibles, divide **loop()** en **funciones** con **parámetros**, aplica **DRY** y limita **globales** — después del timing **millis()** en la [lección 4](/c-arduino-boucles-timing/).</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/mbot.webp" alt="mBot für Arduino-Übungen" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Puntos antes de programar</h2>
<ul>
<li><strong>DRY:</strong> Umbrales y mensajes una sola vez.</li>
<li><strong>Scope:</strong> Variables locales y parámetros.</li>
<li><strong>Requisitos:</strong> bucles, condiciones y <code>millis()</code> vistos.</li>
<li><strong>Hardware:</strong> <a href="/go/az-es-3d4cce7de1/">Amazon.es</a> — Relevado el 19/12/2026.</li>
</ul>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Material recomendado</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Makeblock</b></div>
<div><h3 class="pname">mBot</h3></div>
<div class="cmp-body">
<a href="/go/az-es-3d4cce7de1/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/mbot.webp" alt="mBot" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Placa compatible con Arduino</li><li>Sensores para ejercicios de funciones</li></ul><p><strong>−</strong></p><ul><li>Pilas a tener en cuenta</li></ul><p><strong>Principal inconveniente:</strong> Los ejercicios Serial bastan con una UNO.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>89,99 €</b></span><span class="when">Relevado el 19/12/2026</span><a class="cta v" href="/go/az-es-3d4cce7de1/" rel="sponsored nofollow noopener" target="_blank">Amazon</a></div>
</article></div></div>
</section>

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Enfoque</th><th scope="col">Legibilidad</th><th scope="col">Mantenimiento</th></tr></thead>
<tbody>
<tr><td><strong>Funciones + parámetros</strong></td><td>Alta</td><td>Un solo lugar a corregir</td></tr>
<tr><td><strong>Todo en loop()</strong></td><td>Bien al inicio</td><td>Difícil desde ~80 líneas</td></tr>
<tr><td><strong>Globales en todas partes</strong></td><td>Baja</td><td>Efectos laterales difíciles</td></tr>
</tbody>
</table>
</div>

![Arduino Uno / mBot para ejercicios de funciones](/images/lot2/arduino-uno-perspective.webp)

Cuando tu programa robótico crece, se vuelve difícil de leer: muchos `if`, repeticiones y constantes dispersas. Las **funciones** sirven para:

- agrupar una acción: `idleState()`, `raiseAlarm()`
- evitar copiar código (principio **DRY**)
- probar con más facilidad

Lección **5** del [curso Arduino C](/es/arduino-c/). Anteriores: [estructura del sketch](/en/arduino-c-sketch-structure-serial/), [tipos](/en/arduino-c-types-variables/), [condiciones](/en/arduino-c-conditions-sensors/), [bucles y timing](/c-arduino-boucles-timing/).

Algunos enlaces son de afiliados. Hardware: **mBot** o kit UNO — precio del día en **Amazon.es** (enlaces `/go/` en esta página).

## 1) DRY (no repetirte)

**DRY** (*Don't Repeat Yourself*) = **no repetir la misma información** en varios sitios.

Ejemplo: si escribes 2 veces `"Mi mensaje"`, puedes modificar una copia y no la otra. En robótica eso crea bugs difíciles de entender.

Buena práctica: una sola fuente:

```cpp
const char* message = "Mi mensaje";
```

## 2) Alcance (scope)

- variable **global**: visible en todas partes
- variable **local**: visible en el bloque donde se declara
- **parámetro**: un valor «dado» a una función

En robótica, demasiadas globales = programa difícil de razonar. Se guardan globales para los **estados** necesarios y se pasa el resto como parámetros.

## 3) Ejemplo robótico (estructura)

```text
loop():
  leer sensor
  si intrusion -> raiseAlarm()
  si no -> idleState()
```

---

## Ejercicios (20)

### Nivel simple

**Ejercicio 1** — Escribe una función `void idleState()` que muestre `IDLE` en Serial. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState() {
  Serial.println("IDLE");
}</code></pre>
</div>
</details>

**Ejercicio 2** — Escribe `void raiseAlarm()` que muestre `ALERT` y un «bip» simulado (`Serial.println("beep")`). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void raiseAlarm() {
  Serial.println("ALERT");
  Serial.println("beep");
}</code></pre>
</div>
</details>

**Ejercicio 3** — Llama a `idleState()` en `setup()` (después de `Serial.begin`). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState() { Serial.println("IDLE"); }
void setup() {
  Serial.begin(9600);
  idleState();
}
void loop() {}</code></pre>
</div>
</details>

**Ejercicio 4** — DRY: declara `const int DIST_STOP = 15;` y úsala en `bool isStop(int d)`. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int DIST_STOP = 15;
bool isStop(int d) { return d &lt;= DIST_STOP; }</code></pre>
</div>
</details>

**Ejercicio 5** — Escribe `int absInt(int v)` (valor absoluto) y úsala para un umbral de intrusion. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }</code></pre>
</div>
</details>

### Nivel intermedio

**Ejercicio 6** — Escribe `bool intrusion(int ref, int measure, int threshold)` que devuelva true si `abs(measure-ref) > threshold`. <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int measure, int threshold) {
  return absInt(measure - ref) &gt; threshold;
}</code></pre>
</div>
</details>

**Ejercicio 7** — Evita una global: crea `void showCounter(int n)` en lugar de acceder directamente a `intrusions`. <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void showCounter(int n) {
  Serial.print("intrusions=");
  Serial.println(n);
}</code></pre>
</div>
</details>

**Ejercicio 8** — Escribe `void idleState(int intrusionCount)` que muestre un texto distinto según el contador (si 0: OK, si no: WARNING). <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState(int intrusionCount) {
  if (intrusionCount == 0) Serial.println("OK");
  else Serial.println("WARNING");
}</code></pre>
</div>
</details>

**Ejercicio 9** — Explica en un comentario: por qué pasar `intrusionCount` como parámetro ayuda a la pedagogía aunque la variable sea global. <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Pedagogía: se ve qué datos usa la función (como f(x));
// buena práctica: depender menos de globales hace el código más comprobable y legible.</code></pre>
</div>
</details>

**Ejercicio 10** — Escribe `unsigned long periodFromDistance(int d)` que devuelva 1000 ms si 35..69, 250 ms si &lt;35, si no 100 ms. <span class="exo-badge exo-badge--intermediate">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long periodFromDistance(int d) {
  if (d &gt;= 70) return 100;
  if (d &gt;= 35) return 1000;
  return 250;
}</code></pre>
</div>
</details>

### Nivel avanzado

**Ejercicio 11** — Escribe `bool every(unsigned long period, unsigned long* last)` (temporizador genérico). <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">bool every(unsigned long period, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= period) { *last = now; return true; }
  return false;
}</code></pre>
</div>
</details>

**Ejercicio 12** — Crea `int readDistanceFake()` que devuelva una distancia que baja de 70 a 0 y luego sube (simulación). <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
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

**Ejercicio 13** — Escribe `void radarTick(int distance_cm)` que muestre `beep` si distancia &lt; 70 (si no, nada). <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void radarTick(int distance_cm) {
  if (distance_cm &lt; 70) Serial.println("beep");
}</code></pre>
</div>
</details>

**Ejercicio 14** — Mini-arquitectura: en `loop`, lee la distancia, calcula `period`, luego si `every(period)` llama a `radarTick`. <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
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

**Ejercicio 15** — Escribe `void logKV(const char* k, int v)` y úsala para registrar `distance`. <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void logKV(const char* k, int v) {
  Serial.print(k);
  Serial.print('=');
  Serial.println(v);
}</code></pre>
</div>
</details>

**Ejercicio 16** — DRY: crea `const int THRESHOLD = 3;` y úsalo en 2 sitios (intrusion + alerta) sin copiar el `3`. <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int THRESHOLD = 3;
int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int measure) { return absInt(measure - ref) &gt; THRESHOLD; }</code></pre>
</div>
</details>

**Ejercicio 17** — Explica en un comentario qué significa «modularidad». <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Modularidad: dividir un programa en bloques/funciones independientes y reutilizables,
// cada uno con una responsabilidad clara.</code></pre>
</div>
</details>

**Ejercicio 18** — Crea `int speedFromDistance(int d)` que devuelva 0 si d&lt;=15, 80 si d&gt;=50, si no 30. <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int speedFromDistance(int d) {
  if (d &lt;= 15) return 0;
  if (d &gt;= 50) return 80;
  return 30;
}</code></pre>
</div>
</details>

**Ejercicio 19** — Añade `void drive(int v)` que simule el envío de velocidad al motor (`Serial.println(v)`). <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void drive(int v) {
  Serial.print("drive=");
  Serial.println(v);
}</code></pre>
</div>
</details>

**Ejercicio 20** — Mini-proyecto: en `loop`, lee una distancia simulada, calcula la velocidad con `speedFromDistance`, luego llama a `drive(v)` cada 200 ms (no bloqueante). <span class="exo-badge exo-badge--advanced">Avanzado</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostrar solución</summary>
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

## FAQ (guía extendida)

### ¿Para qué sirve una función en Arduino?

Para nombrar un trozo de código reutilizable: leer un sensor, mover un motor o esperar un tiempo, sin copiar las mismas líneas en `loop()`.

### ¿Dónde debo declarar las funciones?

Encima de `setup()` y `loop()`, o declara el prototipo arriba y escribe el cuerpo más abajo. Así el compilador conoce la función antes de la llamada.

### ¿Puedo usar variables globales?

Lo menos posible. Pasa los datos como argumentos y devuelve un resultado: el código se lee mejor y se evitan efectos laterales difíciles de depurar.

### ¿Qué es el principio DRY?

«Don't Repeat Yourself»: si un bloque se copia tres veces, conviértelo en una función. Un único cambio basta para las tres llamadas.

### ¿Cuántos argumentos tiene sentido pasar?

Dos o tres claros suelen bastar. Si la lista crece, agrupa datos en una estructura o divide la función en pasos más cortos.



<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2>
<p>Termina los veinte ejercicios en Serial y lleva el mismo patrón a un <strong>mBot</strong> cuando <code>loop()</code> crezca — sigue el <a href="/es/arduino-c/">curso Arduino C</a>.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Preguntas frecuentes</h2>
<details class="gt-fold gt-fold--faq"><summary>¿Para qué sirve una función?</summary><p>Nombrar código reutilizable sin repetir bloques en <code>loop()</code>.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿Muchas variables globales?</summary><p>Evítalas: usa parámetros y valor de retorno.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿mBot o UNO?</summary><p>Ambos valen; el mBot prueba timing real. <a href="/go/az-es-3d4cce7de1/">mBot en Amazon.es</a>.</p></details>
</section>

*Emmanuel Sauvage*

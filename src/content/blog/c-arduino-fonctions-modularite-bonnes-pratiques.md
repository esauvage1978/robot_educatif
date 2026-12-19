---
title: "Fonction Arduino : créer et appeler des fonctions en C"
description: "Fonctions en C pour Arduino : les créer, les appeler, limiter la portée et éviter les variables globales. Vingt exercices corrigés pour un sketch plus clair."
pubDate: 2026-04-02
updatedDate: "2026-12-19"
series: "Arduino C"
seriesOrder: 5
tags: ["C", "Arduino", "Robotique", "Programmation"]
relatedLinks:
  - title: "Leçon 4 — boucles et timing"
    href: "/c-arduino-boucles-timing/"
categories:
  - "C"
  - "Arduino"
  - "Programmation"
  - "Débutant"
faqSchema:
  - question: "À quoi sert une fonction en Arduino C ?"
    answer: "À nommer un morceau de code réutilisable (lire un capteur, piloter un moteur) sans tout recopier dans loop()."
  - question: "Peut-on garder beaucoup de variables globales ?"
    answer: "Le moins possible : passez les données en paramètres et renvoyez un résultat pour limiter les effets de bord."
  - question: "Quel matériel pour ces exercices ?"
    answer: "Arduino UNO ou mBot compatible, câble USB, Arduino IDE 2.x ; leçons 1 à 4 du parcours Arduino C vues avant."
---

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/arduino-c/">Arduino C</a> · Leçon 5 — fonctions et modularité</nav>

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Pour un sketch robot lisible, découpez **loop()** en **fonctions** (`lireCapteur()`, `drive()`) avec **paramètres** plutôt que des **globales** partout. Le principe **DRY** évite de recopier seuils et messages ; une fonction = un rôle testable. C’est la suite logique après le timing **millis()** de la [leçon 4](/c-arduino-boucles-timing/).</p>
</div><div class="ans-i"><img src="/images/products/mbot.webp" alt="Robot mBot pour exercices Arduino" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Fonctions et modularité sur un robot : trois habitudes qui évitent un sketch illisible après la leçon sur les boucles.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Avoir vu boucles, conditions et <code>millis()</code> (leçons 1 à 4 du <a href="/programmation/arduino-c/">parcours Arduino C</a>).</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">DRY</h3><p class="gt-point__text">Un seuil ou un message copié deux fois → constante ou fonction, sinon un bug modifie une seule copie.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Portée</h3><p class="gt-point__text">Variables locales et paramètres ; globales réservées aux états vraiment partagés entre plusieurs fonctions.</p></div>
</div>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Matériel conseillé pour s’entraîner</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Makeblock</b></div>
<div><h3 class="pname">mBot</h3></div>
<div class="cmp-body">
<a href="/go/az-fr-1d10774f85/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/mbot.webp" alt="mBot Makeblock" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Carte compatible Arduino</li><li>Capteurs pour tester des fonctions de lecture</li><li>Série de leçons C sur ce site</li></ul><p><strong>−</strong></p><ul><li>Piles à prévoir</li><li>Les exercices marchent aussi sur une UNO seule</li></ul><p><strong>Principal défaut :</strong> Sans robot, une carte UNO suffit pour tous les exercices Serial de cette leçon.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>89,99 €</b></span><span class="when">Relevé le 19 décembre 2026</span><a class="cta v" href="/go/az-fr-1d10774f85/" rel="sponsored nofollow noopener" target="_blank">Voir sur Amazon</a> </div>
</article></div></div>
</section>

> **Réponse directe (décembre 2026)** — Découpez **loop()** en **fonctions** avec **paramètres**, appliquez **DRY** sur les seuils, et limitez les **globales** : c’est la base d’un sketch robot qui reste compréhensible après la [leçon timing](/c-arduino-boucles-timing/).

![Montage mBot / Arduino pour exercices de fonctions](/images/products/mbot.webp)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Approche</th>
<th scope="col">Lisibilité</th>
<th scope="col">Maintenance</th>
</tr></thead><tbody>
<tr>
<td data-label="Approche"><span class="td-val"><strong>Fonctions + paramètres</strong></span></td>
<td data-label="Lisibilité"><span class="td-val">Élevée</span></td>
<td data-label="Maintenance"><span class="td-val">Un seul endroit à corriger</span></td>
</tr>
<tr>
<td data-label="Approche"><span class="td-val"><strong>Tout dans loop()</strong></span></td>
<td data-label="Lisibilité"><span class="td-val">Bonne au début</span></td>
<td data-label="Maintenance"><span class="td-val">Difficile au-delà de ~80 lignes</span></td>
</tr>
<tr>
<td data-label="Approche"><span class="td-val"><strong>Globales partout</strong></span></td>
<td data-label="Lisibilité"><span class="td-val">Faible</span></td>
<td data-label="Maintenance"><span class="td-val">Effets de bord difficiles à tracer</span></td>
</tr>
</tbody>
</table>
</div>

Quand ton programme robotique grandit, il devient difficile à lire : beaucoup de `if`, beaucoup de répétitions, et des constantes un peu partout. Les **fonctions** servent à :

- regrouper une action : `etatVeille()`, `alerteIntrusion()`
- éviter de recopier du code (principe **DRY**)
- tester plus facilement

## 1) DRY (Don’t Repeat Yourself)

DRY = **ne pas répéter la même information** à plusieurs endroits.

Exemple : si tu écris 2 fois `"Mon message"`, tu risques d’en modifier une et pas l’autre. En robotique, ça crée des bugs difficiles à comprendre.

Bonne pratique : une seule source :

```cpp
const char* message = "Mon message";
```

## 2) Portée (scope)

- variable **globale** : visible partout
- variable **locale** : visible dans le bloc où elle est déclarée
- **paramètre** : une valeur “donnée” à une fonction

En robotique, trop de globales = programme difficile à raisonner. On garde des globales pour les **états** nécessaires, et on passe le reste en paramètres.

## 3) Exemple robotique (structure)

```text
loop():
  lire capteur
  si intrusion -> alerteIntrusion()
  sinon -> etatVeille()
```

---

## Exercices (20)

### Niveau simple

**Exercice 1** — Écris une fonction `void etatVeille()` qui affiche `VEILLE` sur Serial. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void etatVeille() {
  Serial.println("VEILLE");
}</code></pre>
</div>
</details>

**Exercice 2** — Écris `void alerteIntrusion()` qui affiche `ALERTE` et joue un “bip” simulé (`Serial.println("bip")`). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void alerteIntrusion() {
  Serial.println("ALERTE");
  Serial.println("bip");
}</code></pre>
</div>
</details>

**Exercice 3** — Appelle `etatVeille()` dans `setup()` (après `Serial.begin`). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void etatVeille() { Serial.println("VEILLE"); }
void setup() {
  Serial.begin(9600);
  etatVeille();
}
void loop() {}</code></pre>
</div>
</details>

**Exercice 4** — DRY : déclare `const int DIST_STOP = 15;` et utilise-la dans une fonction `bool isStop(int d)`. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int DIST_STOP = 15;
bool isStop(int d) { return d &lt;= DIST_STOP; }</code></pre>
</div>
</details>

**Exercice 5** — Écris `int absInt(int v)` (valeur absolue) et utilise-la pour un seuil d’intrusion. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }</code></pre>
</div>
</details>

### Niveau intermédiaire

**Exercice 6** — Écris `bool intrusion(int ref, int mesure, int seuil)` qui renvoie true si `abs(mesure-ref) > seuil`. <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int mesure, int seuil) {
  return absInt(mesure - ref) &gt; seuil;
}</code></pre>
</div>
</details>

**Exercice 7** — Évite une globale : crée `void showCounter(int n)` au lieu d’accéder directement à `intrusions`. <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void showCounter(int n) {
  Serial.print("intrusions=");
  Serial.println(n);
}</code></pre>
</div>
</details>

**Exercice 8** — Écris `void etatVeille(int nbr_intrusion)` qui affiche un visage/texte simulé différent selon le compteur (si 0 : OK, sinon : attention). <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void etatVeille(int nbr_intrusion) {
  if (nbr_intrusion == 0) Serial.println("OK");
  else Serial.println("ATTENTION");
}</code></pre>
</div>
</details>

**Exercice 9** — Explique en commentaire : pourquoi passer `nbr_intrusion` en paramètre peut aider la pédagogie même si la variable est globale. <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Pédagogie : on voit quelles infos la fonction utilise (comme f(x)) ;
// bonne pratique : moins dépendre de variables globales rend le code plus testable et lisible.</code></pre>
</div>
</details>

**Exercice 10** — Écris une fonction `unsigned long periodFromDistance(int d)` qui renvoie 1000ms si 35..69, 250ms si &lt;35, sinon 100ms. <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long periodFromDistance(int d) {
  if (d &gt;= 70) return 100;
  if (d &gt;= 35) return 1000;
  return 250;
}</code></pre>
</div>
</details>

### Niveau avancé

**Exercice 11** — Écris `bool every(unsigned long period, unsigned long* last)` (timer générique). <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">bool every(unsigned long period, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= period) { *last = now; return true; }
  return false;
}</code></pre>
</div>
</details>

**Exercice 12** — Crée une fonction `int readDistanceFake()` qui renvoie une distance qui descend de 70 à 0 puis remonte (simulation). <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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

**Exercice 13** — Écris `void radarTick(int distance_cm)` qui affiche `bip` si distance &lt; 70 (sinon rien). <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void radarTick(int distance_cm) {
  if (distance_cm &lt; 70) Serial.println("bip");
}</code></pre>
</div>
</details>

**Exercice 14** — Mini-architecture : dans `loop`, lis la distance, calcule `period`, puis si `every(period)` alors `radarTick`. <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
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
  if (every(p, &amp;last) &amp;&amp; d &lt; 70) Serial.println("bip");
}</code></pre>
</div>
</details>

**Exercice 15** — Écris une fonction `void logKV(const char* k, int v)` et utilise-la pour logger `distance`. <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void logKV(const char* k, int v) {
  Serial.print(k);
  Serial.print('=');
  Serial.println(v);
}</code></pre>
</div>
</details>

**Exercice 16** — DRY : crée `const int SEUIL = 3;` et utilise-le dans 2 endroits (intrusion + alerte) sans recopier le `3`. <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int SEUIL = 3;
int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int mesure) { return absInt(mesure - ref) &gt; SEUIL; }</code></pre>
</div>
</details>

**Exercice 17** — Explique en commentaire ce que veut dire “modularité”. <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Modularité : découper un programme en blocs/fonctions indépendants et réutilisables,
// chacun avec une responsabilité claire.</code></pre>
</div>
</details>

**Exercice 18** — Crée une fonction `int vitesseFromDistance(int d)` qui renvoie 0 si d<=15, 80 si d>=50, sinon 30. <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int vitesseFromDistance(int d) {
  if (d &lt;= 15) return 0;
  if (d &gt;= 50) return 80;
  return 30;
}</code></pre>
</div>
</details>

**Exercice 19** — Ajoute une fonction `void drive(int v)` qui simule l’envoi vitesse moteur (`Serial.println(v)`). <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void drive(int v) {
  Serial.print("drive=");
  Serial.println(v);
}</code></pre>
</div>
</details>

**Exercice 20** — Mini-projet : dans `loop`, lis une distance simulée, calcule la vitesse via `vitesseFromDistance`, puis appelle `drive(v)` toutes les 200 ms (non-bloquant). <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long last = 0;
bool every(unsigned long p, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= p) { *last = now; return true; }
  return false;
}
int vitesseFromDistance(int d) {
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
    int v = vitesseFromDistance(d);
    drive(v);
  }
}</code></pre>
</div>
</details>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Dès que <code>loop()</code> dépasse une poignée de lignes sur un robot, extraire des fonctions coûte moins cher que de déboguer des copier-coller. Gardez les globales pour l’état partagé (compteur, dernière distance), passez le reste en arguments, et enchaînez avec la suite du <a href="/programmation/arduino-c/">parcours Arduino C</a> une fois les vingt exercices faits.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">À quoi sert une fonction en Arduino C ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>À nommer une action réutilisable (lire un capteur, piloter un moteur) sans recopier le même bloc dans <code>loop()</code>.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Où déclarer les fonctions dans le sketch ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Au-dessus de <code>setup()</code> et <code>loop()</code>, ou prototype en tête et corps plus bas pour que le compilateur connaisse la signature avant l’appel.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Peut-on garder beaucoup de variables globales ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Le moins possible : préférez paramètres et valeur de retour ; les globales réservées aux états vraiment partagés entre fonctions.</p></div>
</details>
</div>
</section>


---
title: "Arduino C : structure sketch, setup/loop, Serial Monitor"
description: "Structure d’un sketch Arduino : setup une fois, loop en continu et Serial Monitor pour vérifier. Vingt exercices corrigés pour ce premier cours de robot."
pubDate: 2026-04-02
updatedDate: "2026-12-19"
series: "Arduino C"
seriesOrder: 1
tags: ["C", "Arduino", "Robotique", "Programmation"]
relatedLinks:
  - title: "Hub Arduino C"
    href: "/programmation/arduino-c/"
  - title: "Leçon 2 — types et variables"
    href: "/c-arduino-types-variables/"
categories:
  - "C"
  - "Arduino"
  - "Programmation"
  - "Débutant"
heroImage: "../../assets/lot2/arduino-uno-perspective.webp"
faqSchema:
  - question: "Niveau simple"
    answer: "Exercice 1 — Écris un sketch vide qui compile : `setup()` + `loop()` vides. <span class=\"exo-badge exo-badge--simple\">Simple</span>"
  - question: "Niveau intermédiaire"
    answer: "Exercice 8 — Crée une variable globale `int compteur = 0;` et affiche-la toutes les secondes, puis incrémente-la. <span class=\"exo-badge exo-badge--intermediate\">Intermédiaire</span>"
  - question: "Niveau avancé (débutant + rigueur)"
    answer: "Exercice 13 — Affiche `millis()` toutes les secondes (le nombre de millisecondes depuis le démarrage). <span class=\"exo-badge exo-badge--advanced\">Avancé</span>"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Un sketch = fichier <code>.ino</code> avec <strong>setup()</strong> (une fois) et <strong>loop()</strong> (infini). Ouvrez le <strong>moniteur série</strong> à <strong>9600 bauds</strong> pour afficher du texte de débogage ; l’IDE génère le <code>main()</code> — vous ne l’écrivez pas. Vingt exercices corrigés dans cette leçon 1 du parcours.</p>
</div><div class="ans-i"><img src="/images/illustrations/c-arduino-environnement-structure-sketch.webp" alt="Arduino C : structure sketch, setup/loop, Serial Monitor" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points à vérifier avant de continuer</h2>
<ul>
<li><a href="https://www.arduino.cc/en/software">Arduino IDE 2.x</a> installé ; carte UNO ou mBot reconnue en USB</li>
<li>Moniteur série : même débit (<strong>9600</strong>) que <code>Serial.begin(9600)</code> dans <code>setup()</code></li>
<li>Compilez après chaque exercice ; un <code>;</code> manquant bloque tout le sketch</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Prix du jour · relevé novembre 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-fr-1d10774f85/" rel="sponsored nofollow noopener">mBot sur Amazon.fr</a> — robot programmable pour pratiquer entre les séances du tutoriel.</p>
</article>


Leçon **1** du [parcours Arduino C](/programmation/arduino-c/) : structure, compilation et **Serial** (moniteur série = fenêtre texte sur le PC pour déboguer).

![Montage Arduino UNO — photo produit](/images/models/arduino-uno-r3.webp)

<p><em>Carte Arduino UNO R3 — support des exemples de cette leçon.</em></p>

![Kit robot Arduino pour débuter](/images/products/arduino-starter-kit.webp)

<p><em>Kit Starter — utile si vous enseignez la robotique après les bases du sketch.</em></p>

Arduino C (souvent appelé « Arduino C ») est du **C/C++** adapté à des microcontrôleurs. En robotique, l’idée est simple : ton programme tourne **en boucle** sur la carte et lit des **capteurs** / commande des **actionneurs** (LED, moteurs, buzzer…).

## 1) La structure d’un sketch : `setup()` et `loop()`

Un sketch Arduino contient presque toujours :

- `setup()` : exécutée **une fois** au démarrage.
- `loop()` : exécutée **en boucle** (encore et encore).

Schéma logique :

```text
démarrage carte
  └── setup() (1 fois)
        └── loop() (répété à l’infini)
              └── loop()
                    └── loop()
```

Exemple minimal :

```cpp
void setup() {
  // 1 fois
}

void loop() {
  // en boucle
}
```

## 2) Compiler et téléverser (le réflexe)

- **Compiler / Vérifier** : repérer les erreurs sans toucher au robot.
- **Téléverser** : envoyer le programme sur la carte.

Bonne pratique : fais des **petits changements**, compile souvent, et teste progressivement.

## 3) Déboguer avec `Serial`

`Serial` te permet d’afficher des messages sur l’ordinateur (moniteur série). C’est l’équivalent du `print()` en Python.

```cpp
void setup() {
  Serial.begin(9600);
  Serial.println("Bonjour !");
}

void loop() {
  Serial.println("Je tourne");
  delay(1000);
}
```

Bonnes pratiques :

- toujours appeler `Serial.begin(...)` dans `setup()`,
- ne pas spammer trop vite : mets un `delay(...)` ou utilise `millis()` (plus tard).

## 4) Bonnes pratiques (dès maintenant)

- **Nommer clairement** : `compteur`, `distance_cm`, `etat`.
- Utiliser `const` pour les constantes : `const int LED_PIN = 13;`
- Éviter les « nombres magiques » dans le code (ex. `9600`, `13`, `1000`) : mets-les dans des constantes.

---

## Exercices (20)

Les solutions sont masquées : clique sur **Afficher la solution**.

### Niveau simple

**Exercice 1** — Écris un sketch vide qui compile : `setup()` + `loop()` vides. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {}
void loop() {}</code></pre>
</div>
</details>

**Exercice 2** — Ajoute un commentaire en haut avec ton prénom et la date (sans changer le comportement). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Auteur : Lina — 2026-04-02
void setup() {}
void loop() {}</code></pre>
</div>
</details>

**Exercice 3** — Initialise `Serial` dans `setup()` en 9600 bauds. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
}
void loop() {}</code></pre>
</div>
</details>

**Exercice 4** — Affiche `Bonjour` une seule fois au démarrage. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  Serial.println("Bonjour");
}
void loop() {}</code></pre>
</div>
</details>

**Exercice 5** — Affiche `Je tourne` toutes les 2 secondes dans `loop()`. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
}
void loop() {
  Serial.println("Je tourne");
  delay(2000);
}</code></pre>
</div>
</details>

**Exercice 6** — Déclare une constante `const int BAUD = 9600;` et utilise-la. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int BAUD = 9600;

void setup() {
  Serial.begin(BAUD);
}
void loop() {}</code></pre>
</div>
</details>

**Exercice 7** — Affiche une ligne `---` au démarrage, puis `OK`. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  Serial.println("---");
  Serial.println("OK");
}
void loop() {}</code></pre>
</div>
</details>

### Niveau intermédiaire

**Exercice 8** — Crée une variable globale `int compteur = 0;` et affiche-la toutes les secondes, puis incrémente-la. <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int compteur = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(compteur);
  compteur++;
  delay(1000);
}</code></pre>
</div>
</details>

**Exercice 9** — Affiche `compteur=` puis la valeur sur la même ligne. <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int compteur = 0;

void setup() { Serial.begin(9600); }

void loop() {
  Serial.print("compteur=");
  Serial.println(compteur);
  compteur++;
  delay(1000);
}</code></pre>
</div>
</details>

**Exercice 10** — N’affiche le compteur que de 0 à 9, puis affiche `FIN` et arrête (boucle infinie volontaire). <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int compteur = 0;

void setup() { Serial.begin(9600); }

void loop() {
  if (compteur &lt;= 9) {
    Serial.println(compteur);
    compteur++;
    delay(500);
  } else {
    Serial.println("FIN");
    while (true) {
      // stop
    }
  }
}</code></pre>
</div>
</details>

**Exercice 11** — Ajoute une fonction `void logStart()` qui écrit `START` sur Serial, et appelle-la dans `setup()`. <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void logStart() {
  Serial.println("START");
}

void setup() {
  Serial.begin(9600);
  logStart();
}
void loop() {}</code></pre>
</div>
</details>

**Exercice 12** — Crée `const int DELAI_MS = 250;` et utilise `delay(DELAI_MS)` au lieu de `delay(250)`. <span class="exo-badge exo-badge--intermediate">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int DELAI_MS = 250;

void setup() {
  Serial.begin(9600);
}
void loop() {
  Serial.println("tick");
  delay(DELAI_MS);
}</code></pre>
</div>
</details>

### Niveau avancé (débutant + rigueur)

**Exercice 13** — Affiche `millis()` toutes les secondes (le nombre de millisecondes depuis le démarrage). <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
}
void loop() {
  Serial.println(millis());
  delay(1000);
}</code></pre>
</div>
</details>

**Exercice 14** — Sans `delay` dans `setup()`, affiche `READY` après 3 secondes en utilisant `millis()` (indice : stocker l’instant de départ). <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long t0 = 0;
bool affiche = false;

void setup() {
  Serial.begin(9600);
  t0 = millis();
}

void loop() {
  if (!affiche &amp;&amp; (millis() - t0 &gt;= 3000)) {
    Serial.println("READY");
    affiche = true;
  }
}</code></pre>
</div>
</details>

**Exercice 15** — Ajoute une constante `const int PERIOD_MS = 200;` et affiche `.` à cette cadence (avec `delay`, pour l’instant). <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int PERIOD_MS = 200;
void setup() { Serial.begin(9600); }
void loop() {
  Serial.print('.');
  delay(PERIOD_MS);
}</code></pre>
</div>
</details>

**Exercice 16** — Écris une fonction `void logValue(const char* nom, int v)` qui affiche `nom=v`. <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void logValue(const char* nom, int v) {
  Serial.print(nom);
  Serial.print('=');
  Serial.println(v);
}

void setup() {
  Serial.begin(9600);
  logValue("score", 42);
}
void loop() {}</code></pre>
</div>
</details>

**Exercice 17** — Explique (dans un commentaire) la différence `Serial.print` vs `Serial.println`, puis montre les deux. <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  // print : n'ajoute pas de retour à la ligne
  // println : ajoute un retour à la ligne à la fin
  Serial.print("A");
  Serial.print("B");
  Serial.println("C"); // ici, fin de ligne
}
void loop() {}</code></pre>
</div>
</details>

**Exercice 18** — Affiche `0,1,2,3,4` sur une seule ligne séparés par des espaces. <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  for (int i = 0; i &lt; 5; i++) {
    Serial.print(i);
    if (i &lt; 4) Serial.print(' ');
  }
  Serial.println();
}
void loop() {}</code></pre>
</div>
</details>

**Exercice 19** — Écris une fonction `bool once()` qui renvoie `true` la première fois puis `false` les fois suivantes (indice : variable statique). <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">bool once() {
  static bool first = true;
  if (first) {
    first = false;
    return true;
  }
  return false;
}

void setup() {
  Serial.begin(9600);
}

void loop() {
  if (once()) Serial.println("Une fois");
}</code></pre>
</div>
</details>

**Exercice 20** — Écris un mini “journal” : au démarrage, affiche `BOOT`, puis en boucle affiche `T=` + `millis()` toutes les 500 ms. <span class="exo-badge exo-badge--advanced">Avancé</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  Serial.println("BOOT");
}

void loop() {
  Serial.print("T=");
  Serial.println(millis());
  delay(500);
}</code></pre>
</div>
</details>

## Suite

→ [Leçon 2 — types, variables et constantes](/c-arduino-types-variables/) · [Leçon 4 — fonctions et modularité](/c-arduino-fonctions-modularite-bonnes-pratiques/) · [Hub Arduino C](/programmation/arduino-c/) · [Meilleur kit robot Arduino enfant](/meilleur-robot-educatif-arduino-kit-choisir/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Tant que <code>setup()</code> initialise (broches, Serial) et <code>loop()</code> reste court, le sketch tient la route. Enchaînez sur les <a href="/c-arduino-types-variables/">types et variables</a> dès que les exercices 1–5 compilent sans aide.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Niveau simple</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercice 1 — Écris un sketch vide qui compile : `setup()` + `loop()` vides. <span class="exo-badge exo-badge--simple">Simple</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Niveau intermédiaire</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercice 8 — Crée une variable globale `int compteur = 0;` et affiche-la toutes les secondes, puis incrémente-la. <span class="exo-badge exo-badge--intermediate">Intermédiaire</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Niveau avancé (débutant + rigueur)</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercice 13 — Affiche `millis()` toutes les secondes (le nombre de millisecondes depuis le démarrage). <span class="exo-badge exo-badge--advanced">Avancé</span></p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a><a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter la domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>

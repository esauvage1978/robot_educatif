---
layout: ../../layouts/ItPost.astro
title: "pyproject.toml: packaging Python moderno (guida)"
description: "pyproject.toml (PEP 621): venv, python -m build, wheel, console_scripts e mini-progetto salutcli. 20 esercizi, ottobre 2026."
updated: "19 dicembre 2026"
schemaUpdated: "2026-10-31"
faqSchema:
  - question: "A cosa serve pyproject.toml?"
    answer: "File di configurazione moderno di un progetto Python: metadati, dipendenze, script CLI e build backend secondo la PEP 621."
  - question: "Come installo un progetto in modalità sviluppo?"
    answer: "Nella root del progetto, con venv attivo: pip install -e . (installazione editabile). Le modifiche al codice sono visibili senza reinstallare."
  - question: "Quale comando produce wheel e sdist?"
    answer: "Dopo pip install build, eseguire python -m build nella root: i file compaiono in dist/ (.whl e .tar.gz)."
heroImage: "/images/illustrations/python-av-packaging-pyproject.webp"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>pyproject.toml: packaging Python moderno (guida)</strong> — pyproject.toml (PEP 621): venv, python -m build, wheel, console_scripts e mini-progetto salutcli. 20 esercizi, ottobre 2026.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-av-packaging-pyproject.webp" alt="pyproject.toml: packaging Python moderno (guida)" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Punti da verificare prima di continuare</h2>
<ul>
<li>Rileggere i prerequisiti del tutorial</li>
<li>Provare una versione minima prima del progetto completo</li>
<li>Tenere una copia di backup dei file</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Prezzo del giorno · aggiornato ottobre 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-it-9e8c8e5f2a/" rel="sponsored nofollow noopener">mBot su Amazon.it</a> — robot programmabile per esercitarsi tra una lezione e l’altra.</p>
</article>


<strong>In sintesi (ottobre 2026):</strong> per rendere un progetto <strong>installabile</strong> con <strong>`pip`</strong> (gestore pacchetti Python), descrivetelo in <strong>`pyproject.toml`</strong> secondo la <strong>PEP 621</strong> — <strong>PEP</strong> significa *Python Enhancement Proposal* (proposta ufficiale di evoluzione del linguaggio). Costruite un <strong>wheel</strong> (`.whl`) con <strong>`python -m build`</strong>, poi testate con <strong>`pip install -e .`</strong>. Lezione del [percorso Python avanzato](/programmation/python-avance/) dopo il [typing avanzato](/python-av-typing-avance/) e collegata al [capitolo packaging (6/6) del journal CLI](/projet-av-journal-6-package-pyproject/).

Distribuire una libreria o un’<strong>app a riga di comando</strong> usa la <strong>CLI</strong> (*Command Line Interface* — comandi nel <strong>terminale</strong>). Servono metadati, layout <strong>`src/`</strong>, <strong>`console_scripts`</strong> (comando shell dopo l’installazione, es. `salutcli`) e <strong>wheel</strong>. Un <strong>build backend</strong> (strumento che legge `pyproject.toml` e costruisce il pacchetto) si dichiara in <strong>`[build-system]`</strong> — <strong>`setuptools`</strong>, <strong>`hatchling`</strong>, <strong>`flit`</strong>, <strong>`poetry`</strong>; qui <strong>setuptools</strong>.

Solo <strong>packaging Python</strong> — nessun robot. Editor e [venv con pip](/python-inter-venv-pip/) (ambiente virtuale isolato) bastano.

![Terminale Python con comando pip](/images/lot2/python-plus-ou-moins-terminal.webp)

*Screenshot (Emmanuel Sauvage, Robot Éducatif — ottobre 2026): verificate Python e `pip` nel terminale, preferibilmente con venv attivo.*

| Info | Dettaglio |
| --- | --- |
| <strong>Obiettivo</strong> | `pyproject.toml` valido, wheel, comando CLI funzionante |
| <strong>Livello</strong> | Intermedio → difficile (esercizi 15–20) |
| <strong>Tempo</strong> | 45–90 minuti |
| <strong>Prerequisiti</strong> | [venv e pip](/python-inter-venv-pip/), basi Python, [pathlib](/it/python-pathlib/) utile |
| <strong>Risultato</strong> | Cartella `dist/` con `.whl` + comando `salutcli` |

<aside class="article-callout" role="note">
<p><strong>Prima di iniziare</strong></p>
<ul>
<li><strong>Python 3.10+</strong> (<code>python --version</code>).</li>
<li><code>python -m venv .venv</code> e attivazione.</li>
<li><code>python -m pip install -U pip build</code>.</li>
<li>Per <strong>PyPI</strong> (indice pubblico dei pacchetti Python): <strong>2FA</strong> attiva; mai token API nel repository; <code>twine</code> solo per pubblicare.</li>
</ul>
</aside>

## 1. `pyproject.toml` minimale

Tre blocchi per iniziare:

```toml
[build-system]
requires = ["setuptools>=61"]
build-backend = "setuptools.build_meta"

[project]
name = "mioutil"
version = "0.1.0"
dependencies = ["requests>=2.28"]

[project.scripts]
mioutil = "mioutil.cli:main"
```

- <strong>`[build-system]`</strong> — strumento che costruisce il wheel (qui <strong>setuptools</strong>).
- <strong>`[project]`</strong> — nome, versione, dipendenze (visibili su <strong>PyPI</strong> se pubblicate).
- <strong>`[project.scripts]`</strong> — registra un comando; <strong>`mioutil.cli:main`</strong> punta a <strong>`main`</strong> in <strong>`cli.py`</strong>.

## 2. Installazione editabile

<strong>`pip install -e .`</strong> = modalità <strong>sviluppo</strong> (<strong>`-e`</strong> = editable): modifiche visibili <strong>senza</strong> reinstallare. Il <strong>`.`</strong> è la cartella con <strong>`pyproject.toml`</strong>.

<strong>Controllo:</strong> <strong>`pip show mioutil`</strong> mostra versione e percorso.

## 3. Wheel e sdist

<strong>`python -m build`</strong> crea due file in <strong>`dist/`</strong>:

- <strong>wheel</strong> (`.whl`) — archivio precompilato, installazione rapida.
- <strong>sdist</strong> (`.tar.gz`) — sorgente, ricostruito sulla macchina dell’utente (più lento).

Per imparare bastano <strong>wheel locale</strong> e <strong>`pip install -e .`</strong> — nessun account <strong>PyPI</strong> obbligatorio.

<figure>
<img src="/images/illustrations/projet-av-journal-6-package-pyproject.webp" alt="Illustrazione didattica: progetto Python impacchettato con pyproject.toml e wheel in dist/" width="960" height="540" loading="lazy" decoding="async" />
<figcaption>Obiettivo: metadati in <code>pyproject.toml</code>, artefatti in <code>dist/</code> — Emmanuel Sauvage, Robot Éducatif, ottobre 2026.</figcaption>
</figure>

## 4. Versioni e dipendenze

<strong>Semantic versioning</strong> usa <strong>`MAJOR.MINOR.PATCH`</strong> (es. <strong>`1.2.3`</strong>). In <strong>`dependencies`</strong>, <strong>`~=`</strong>, <strong>`>=`</strong>, <strong>`<`</strong> guidano il <strong>risolutore</strong> di <strong>`pip`</strong>.

## Mini-progetto guidato: comando `salutcli`

Obiettivo: pacchetto installabile che saluta per nome. Circa <strong>30–40 minuti</strong>.

### Struttura cartelle (`src/`)

```text
salutcli/
├── pyproject.toml
├── README.md
└── src/
    └── salutcli/
        ├── __init__.py
        └── cli.py
```

<strong>`src/salutcli/cli.py`</strong>:

```python
import sys

def main() -> None:
    nome = sys.argv[1] if len(sys.argv) > 1 else "mondo"
    print(f"Ciao, {nome}!")

if __name__ == "__main__":
    main()
```

<strong>`pyproject.toml`</strong> (esempio completo):

```toml
[build-system]
requires = ["setuptools>=61"]
build-backend = "setuptools.build_meta"

[project]
name = "salutcli"
version = "0.1.0"
requires-python = ">=3.10"
dependencies = []

[project.scripts]
salutcli = "salutcli.cli:main"

[tool.setuptools.packages.find]
where = ["src"]
```

### Passi (nella cartella `salutcli/`)

1. Create struttura e file.
2. venv attivo → <strong>`pip install -e .`</strong>
3. <strong>`salutcli Ada`</strong> → `Ciao, Ada!`
4. Modificate `cli.py` senza reinstallare.
5. <strong>`python -m build`</strong> (prima <strong>`pip install build`</strong> se serve).
6. Controllate <strong>`dist/`</strong> (`.whl` e `.tar.gz`).
7. (Opzionale) In venv <strong>nuovo</strong>: <strong>`pip install dist/salutcli-0.1.0-py3-none-any.whl`</strong>.

<strong>Controllo:</strong> <strong>`pip show salutcli`</strong>.

## Risoluzione problemi

| Problema | Suggerimento |
| --- | --- |
| `ModuleNotFoundError` | `where = ["src"]` e cartella sotto `src/`; [venv e pip](/python-inter-venv-pip/) |
| Comando assente | Riattivare il venv; Windows: nuovo terminale |
| Build fallita | `pip install build`; sintassi TOML |
| Versione sbagliata | Incrementare `version` o `pip uninstall salutcli` |
| Import errato dalla cwd | Layout <strong>`src/`</strong> |
| `ERROR: File "setup.py" not found` | Con solo <strong>`pyproject.toml`</strong>, usate <strong>`python -m build`</strong>, non <strong>`setup.py`</strong> |
| `twine upload` rifiutato | Versione, TestPyPI vs produzione, <strong>2FA</strong> |

## Domande frequenti

<strong>Serve PyPI per imparare?</strong> No. Wheel locale e <strong>`pip install`</strong> bastano.

<strong>Wheel o sdist?</strong> Il <strong>wheel</strong> si installa così com’è; lo <strong>sdist</strong> si ricostruisce dal sorgente.

<strong>Serve ancora `setup.py`?</strong> Per progetti nuovi basta <strong>`pyproject.toml`</strong> con setuptools ≥ 61.

## Risorse esterne

- <strong>[Packaging Python](https://packaging.python.org/)</strong>
- <strong>[PEP 621](https://peps.python.org/pep-0621/)</strong>
- <strong>[setuptools](https://setuptools.pypa.io/)</strong>

## Esercizi (20)

### Livello semplice

<strong>Esercizio 1</strong> — I <strong>due</strong> artefatti di <strong>`python -m build`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">.whl (wheel) e .tar.gz (sdist)</code></pre>
</div>
</details>

<strong>Esercizio 2</strong> — <strong>`pip install -e .`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Installazione editabile: collega le sorgenti; le modifiche in src/ sono subito attive.</code></pre>
</div>
</details>

<strong>Esercizio 3</strong> — CLI <strong>`foo`</strong> → <strong>`pkg.cli:main`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.scripts]
foo = "pkg.cli:main"</code></pre>
</div>
</details>

<strong>Esercizio 4</strong> — <strong>`install_requires`</strong> vs <strong>`[project] dependencies`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># PEP 621 unifica in [project]; setuptools mappa verso i metadati del wheel.</code></pre>
</div>
</details>

<strong>Esercizio 5</strong> — Layout <strong>`src/`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Evita import errati dalla directory corrente.</code></pre>
</div>
</details>

<strong>Esercizio 6</strong> — <strong>`MANIFEST.in`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Include file non Python nella sdist.</code></pre>
</div>
</details>

<strong>Esercizio 7</strong> — <strong>`optional-dependencies`</strong> <strong>`dev`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.optional-dependencies]
dev = ["pytest>=7"]</code></pre>
</div>
</details>

### Livello intermedio

<strong>Esercizio 8</strong> — <strong>`pip install ".[dev]"`</strong>. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">pip install ".[dev]"</code></pre>
</div>
</details>

<strong>Esercizio 9</strong> — <strong>`__version__`</strong> vs <strong>`importlib.metadata`</strong>. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># metadata legge la versione installata dai metadati del dist.</code></pre>
</div>
</details>

<strong>Esercizio 10</strong> — <strong>`requires-python = ">=3.10"`</strong>. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">requires-python = ">=3.10"</code></pre>
</div>
</details>

<strong>Checkpoint (dopo esercizi 1–10):</strong> mini-progetto, `[project.scripts]`, `python -m build`, `pip install -e .`.

<strong>Esercizio 11</strong> — <strong>`twine upload`</strong> e PyPI. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Strumento dedicato con controlli e upload sicuri.</code></pre>
</div>
</details>

<strong>Esercizio 12</strong> — <strong>`packages`</strong> vs <strong>`find:`</strong>. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># find scopre i sottopacchetti automaticamente.</code></pre>
</div>
</details>

<strong>Esercizio 13</strong> — <strong>Build backend</strong> alternativo. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">hatchling, flit, poetry-core, pdm-backend</code></pre>
</div>
</details>

<strong>Esercizio 14</strong> — <strong>`LICENSE`</strong>. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Chiarisce i diritti di riuso.</code></pre>
</div>
</details>

### Livello difficile

<strong>Esercizio 15</strong> — <strong>`setuptools-scm`</strong>. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project]
dynamic = ["version"]

[tool.setuptools_scm]</code></pre>
<p>Versione derivata dai tag Git (es. <code>v1.2.3</code> → <code>1.2.3</code>).</p>
</div>
</details>

<strong>Esercizio 16</strong> — Risolutore <strong>`pip`</strong>. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Backtracking sui vincoli.</code></pre>
</div>
</details>

<strong>Esercizio 17</strong> — <strong>`package-data`</strong>. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[tool.setuptools.package-data]
"pkg" = ["data/*.json"]</code></pre>
</div>
</details>

<strong>Esercizio 18</strong> — <strong>`--no-deps`</strong>. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Ambiente incompleto; crash se mancano dipendenze.</code></pre>
</div>
</details>

<strong>Esercizio 19</strong> — <strong>`uv`</strong> / <strong>`pip-tools`</strong>. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Risoluzione riproducibile con hash.</code></pre>
</div>
</details>

<strong>Esercizio 20</strong> — <strong>Namespace packages</strong>. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Plugin distribuiti separatamente sotto lo stesso namespace logico.</code></pre>
</div>
</details>

## Fine del percorso avanzato

Progetto guidato: [hub journal CLI](/programmation/projet-python-avance-journal/) — applicazione in [capitolo packaging 6/6](/projet-av-journal-6-package-pyproject/) (comandi indipendenti dalla lingua dell’articolo).

## Per approfondire

- [pathlib](/it/python-pathlib/)
- [Tipi e input](/it/python-tipi-e-input/)
- [Mini-gioco terminale](/it/python-mini-gioco-terminale/)
- [Hub Python avanzato](/programmation/python-avance/)
- [Hub intermedio](/programmation/python-intermediaire/)
- [venv e pip](/python-inter-venv-pip/)

## Amazon (partner)

Verificate titolo, edizione e <strong>prezzo attuale</strong> su Amazon.it. Link partner — commissione possibile senza costi aggiuntivi per te.

- <a href="/go/az-it-37cd0256df" rel="sponsored nofollow noopener" class="affiliate-link">Libri Python packaging su Amazon.it</a> — controllate edizione prima dell’acquisto.
*Emmanuel Sauvage — aggiornato il 31 ottobre 2026.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">A cosa serve pyproject.toml?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>File di configurazione moderno di un progetto Python: metadati, dipendenze, script CLI e build backend secondo la PEP 621.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Come installo un progetto in modalità sviluppo?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nella root del progetto, con venv attivo: pip install -e . (installazione editabile). Le modifiche al codice sono visibili senza reinstallare.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quale comando produce wheel e sdist?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Dopo pip install build, eseguire python -m build nella root: i file compaiono in dist/ (.whl e .tar.gz).</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Domande frequenti</h2>
<div class="ac-grid">
<a href="/it/miglior-robot-educativo-2027/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Corso Python</h3></a><a href="/it/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/it/domotica/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Domotica</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Resta in tema</h3><p>Tutorial robotica, Python e domotica su Robot Éducatif.</p></aside>

<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>

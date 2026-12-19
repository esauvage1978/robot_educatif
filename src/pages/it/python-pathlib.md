---
layout: ../../layouts/ItPost.astro
title: "Python pathlib: percorsi e file (Path, UTF-8, glob)"
description: "Tutorial pathlib: Path, percorsi portabili, UTF-8, glob. 20 esercizi. Funziona con semplici file Python — nessun robot necessario."
updated: "19 dicembre 2026"
heroImage: "/images/illustrations/python-inter-pathlib.webp"
faqSchema:
  - question: "pathlib o os.path?"
    answer: "Path unisce percorso e operazioni — più chiaro su Windows e Linux."
  - question: "UTF-8?"
    answer: "Sempre encoding=utf-8 in read_text e write_text."
  - question: "Serve un robot?"
    answer: "No — solo Python 3 e file di testo."
---


Trattare i percorsi come <strong>semplici stringhe</strong> (`"cartella" + "\\" + "file.txt"`) porta in fretta a bug: separatori <strong>Windows</strong> (`\`) vs <strong>POSIX</strong> (`/`), doppie barre, percorsi <strong>relativi</strong> ambigui secondo la directory corrente, e dimenticanze di <strong>encoding</strong> in lettura. Il modulo <strong>`pathlib`</strong> (libreria standard, stabile da Python 3.4+) propone oggetti <strong>`Path`</strong> che <strong>rappresentano</strong> un percorso in modo astratto, poi lo <strong>rendono</strong> correttamente per il sistema al momento opportuno.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>pathlib.Path</strong>: comporre con <code>/</code>, testo UTF-8 e <code>glob</code> per i pattern.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-inter-pathlib.webp" alt="Tutorial pathlib Python" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Da verificare</h2>
<ul>
<li>encoding=utf-8 esplicito</li>
<li>Operatore / al posto delle stringhe</li>
<li>glob isolato nei test</li>
</ul>
</section>


Un <strong>`Path`</strong> sa <strong>comporre</strong> con l’operatore <strong>`/`</strong> (sovraccaricato), elencare una directory, testare <strong>file</strong> vs <strong>cartella</strong>, leggere o scrivere <strong>testo</strong> in una riga. È diventato l’approccio <strong>consigliato</strong> per il <strong>codice nuovo</strong>; il vecchio modulo <strong>`os.path`</strong> resta leggibile nel legacy, ma <strong>`pathlib`</strong> unifica l’API e migliora la <strong>leggibilità</strong>.

## 1. Creare e comporre un percorso

<strong>`Path("relativo")`</strong> punta rispetto alla directory di lavoro corrente; <strong>`Path("/assoluto")`</strong> (su Unix) o <strong>`Path("C:/Users/...")`</strong> (su Windows) fissano una radice. L’operatore <strong>`/`</strong> evita concatenazioni manuali: ogni segmento è un pezzo del percorso e la rappresentazione finale rispetta l’OS.

```python
from pathlib import Path
root = Path(".")
file = root / "data" / "notes.txt"
```

<strong>Buone pratiche</strong>: nel <strong>codice nuovo</strong>, privilegia <strong>`pathlib.Path`</strong> e <strong>`/`</strong> piuttosto che <strong>`os.path.join`</strong> ripetuto. Per percorsi <strong>senza accesso disco</strong> (logica pura) esiste <strong>`PurePath`</strong>, ma <strong>`Path`</strong> basta il più delle volte.

## 2. Leggere e scrivere testo

I metodi <strong>`read_text`</strong> e <strong>`write_text`</strong> incapsulano l’apertura del file e la lettura/scrittura <strong>completa</strong> in memoria — pratici per file <strong>piccoli o medi</strong> (config, export). Per file molto grandi, preferisci lo streaming (`open()` o `Path.open()`).

```python
p = Path("hello.txt")
p.write_text("Ciao\n", encoding="utf-8")
print(p.read_text(encoding="utf-8"))
```

<strong>Encoding</strong>: su Windows, l’encoding predefinito storico non è sempre UTF-8; <strong>imporre esplicitamente `encoding="utf-8"`</strong> per il testo evita <strong>`UnicodeDecodeError`</strong> al deploy su un altro OS.

## 3. Esistenza, tipo e risoluzione

Prima di leggere, si verifica spesso <strong>`exists()`</strong>; <strong>`is_file()`</strong> e <strong>`is_dir()`</strong> distinguono file e cartella. <strong>`resolve()`</strong> può restituire un percorso <strong>assoluto</strong> e <strong>normalizzato</strong> (risoluzione dei `..`), utile per confrontare due percorsi o mostrarli chiaramente.

```python
if p.exists():
    print("trovato")
if p.is_file():
    ...
```

## 4. Percorrere una cartella e pattern (`glob`)

<strong>`iterdir()`</strong> elenca i <strong>figli diretti</strong> di una directory. <strong>`glob("</strong>/*.py")`<strong> o </strong>`rglob("*.py")`<strong> applicano </strong>pattern** ricorsivi — pratici per trattare tutti i file di un tipo senza scrivere un loop `os.walk` manuale.

```python
for child in Path(".").iterdir():
    print(child.name)
```

<strong>Buone pratiche</strong>: non dimenticare che <strong>`glob`</strong> dipende dal <strong>contenuto reale del disco</strong>; nei test, isolare spesso una <strong>directory temporanea</strong> (`tmp_path` con <strong>pytest</strong>) per restare riproducibili.

## Risorse esterne

- <strong>[pathlib — documentazione ufficiale (EN)](https://docs.python.org/3/library/pathlib.html)</strong>: tipi `Path`, `PurePath`, metodi.
- <strong>[Tabella pathlib ↔ os.path (EN)](https://docs.python.org/3/library/pathlib.html#corresponding-tools)</strong>: equivalenze ufficiali.
- <strong>[open() e encoding (EN)](https://docs.python.org/3/library/functions.html#open)</strong>: promemoria su `encoding` e modalità testo.

### Mini-tabella os.path ↔ pathlib

| Operazione | os.path | pathlib |
|------------|---------|---------|
| Unire segmenti | `os.path.join("a", "b")` | `Path("a") / "b"` |
| Esiste? | `os.path.exists(p)` | `Path(p).exists()` |

## Esercizi (20)

Gli esercizi fissano i <strong>riflessi</strong>: composizione con <strong>`/`</strong>, <strong>UTF-8</strong>, test di esistenza. Le <strong>soluzioni</strong> sono nascoste di default.

### Livello semplice

<strong>Esercizio 1</strong> — Crea <strong>`Path("a.txt")`</strong> e stampa la sua <strong>rappresentazione</strong> con <strong>`print`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
print(Path("a.txt"))</code></pre>
</div>
</details>

<strong>Esercizio 2</strong> — Costruisci il percorso <strong>`folder/sub/file.txt`</strong> con l’operatore <strong>`/`</strong> a partire da <strong>`Path("folder")`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
p = Path("folder") / "sub" / "file.txt"
print(p)</code></pre>
</div>
</details>

<strong>Esercizio 3</strong> — Scrivi <strong>`"hi"`</strong> in <strong>`out.txt`</strong> con <strong>`write_text`</strong> e <strong>`encoding="utf-8"`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
Path("out.txt").write_text("hi", encoding="utf-8")</code></pre>
</div>
</details>

<strong>Esercizio 4</strong> — Leggi il contenuto di <strong>`out.txt`</strong> con <strong>`read_text`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
print(Path("out.txt").read_text(encoding="utf-8"))</code></pre>
</div>
</details>

<strong>Esercizio 5</strong> — Verifica se <strong>`data.txt`</strong> esiste con <strong>`.exists()`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
print(Path("data.txt").exists())</code></pre>
</div>
</details>

<strong>Esercizio 6</strong> — Stampa il <strong>nome file da solo</strong> (<strong>`name`</strong>) per <strong>`/tmp/a/b.txt`</strong> (usa <strong>`Path`</strong>). <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
print(Path("/tmp/a/b.txt").name)</code></pre>
</div>
</details>

<strong>Esercizio 7</strong> — Stampa la <strong>cartella padre</strong> con <strong>`.parent`</strong> per <strong>`Path("folder/file.py")`</strong>. <span class="exo-badge exo-badge--simple">Semplice</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
print(Path("folder/file.py").parent)</code></pre>
</div>
</details>

### Livello intermedio

<strong>Esercizio 8</strong> — Elenca i <strong>file</strong> della directory corrente con suffisso <strong>`.txt`</strong> (loop <strong>`iterdir`</strong> + test <strong>`.suffix`</strong>). <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
for p in Path(".").iterdir():
    if p.is_file() and p.suffix == ".txt":
        print(p)</code></pre>
</div>
</details>

<strong>Esercizio 9</strong> — Usa **`glob("*.py")`<strong> nella cartella corrente per elencare i </strong>`.py`**. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
for p in Path(".").glob("*.py"):
    print(p)</code></pre>
</div>
</details>

<strong>Esercizio 10</strong> — Crea una cartella <strong>`tmp`</strong> con <strong>`Path("tmp").mkdir(exist_ok=True)`</strong>. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
Path("tmp").mkdir(exist_ok=True)</code></pre>
</div>
</details>

<strong>Esercizio 11</strong> — Risolvi un percorso <strong>assoluto</strong> con <strong>`.resolve()`</strong> a partire da <strong>`Path("README.md")`</strong>. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
print(Path("README.md").resolve())</code></pre>
</div>
</details>

<strong>Esercizio 12</strong> — Confronta `Path("a") / "b"` con la concatenazione di stringhe `"a" + "/" + "b"`. Perché l’operatore `/` di `Path` è preferibile? <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
# Path / "a" / "b" normalizza i separatori secondo l'OS (Windows vs POSIX)
# ed evita doppie slash o omissioni. La stringa "a"+"/"+"b" e' fragile.
print(Path("a") / "b")</code></pre>
</div>
</details>

<strong>Esercizio 13</strong> — Apri in <strong>binario</strong> con <strong>`Path`</strong>: <strong>`Path("b.bin").read_bytes()`</strong> (o <strong>`write_bytes`</strong>). Stampa la lunghezza dei byte letti. <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
p = Path("b.bin")
p.write_bytes(b"\x00\x01")
print(len(p.read_bytes()))</code></pre>
</div>
</details>

<strong>Esercizio 14</strong> — Percorri **`rglob("*.md")`<strong> da </strong>`Path(".")`<strong> per trovare i </strong>Markdown** ricorsivamente (attenzione alle prestazioni su alberi grandi). <span class="exo-badge exo-badge--inter">Intermedio</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
for p in Path(".").rglob("*.md"):
    print(p)</code></pre>
</div>
</details>

### Livello difficile

<strong>Esercizio 15</strong> — Funzione <strong>`read_if_exists(path: str) -> str | None`</strong>: restituisce il testo o <strong>`None`</strong> se il file non esiste (<strong>`FileNotFoundError`</strong> gestito bene). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path

def read_if_exists(path: str):
    p = Path(path)
    if not p.exists():
        return None
    return p.read_text(encoding="utf-8")</code></pre>
</div>
</details>

<strong>Esercizio 16</strong> — Rinomina <strong>`old.txt`</strong> in <strong>`new.txt`</strong> con <strong>`.rename`</strong>. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
Path("old.txt").rename(Path("new.txt"))</code></pre>
</div>
</details>

<strong>Esercizio 17</strong> — Conta le righe di un file di testo con <strong>`read_text`</strong> e <strong>`splitlines()`</strong> (file vuoti gestiti senza problemi). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
def line_count(p):
    return len(Path(p).read_text(encoding="utf-8").splitlines())</code></pre>
</div>
</details>

<strong>Esercizio 18</strong> — <strong>`Path.home() / "Documents"`</strong>: a cosa serve <strong>`home()`</strong>? <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
# home() = cartella utente dell'OS (es. C:\Users\nome su Windows).
docs = Path.home() / "Documents"
print(docs)</code></pre>
</div>
</details>

<strong>Esercizio 19</strong> — Buona pratica di sicurezza: perché evitare <strong>`eval(Path(...).read_text())`</strong>? <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Un file di testo può contenere codice arbitrario eseguito: esecuzione di codice non controllata.</code></pre>
</div>
</details>

<strong>Esercizio 20</strong> — Scrivi una funzione <strong>`copy_text(src, dst)`</strong> con <strong>`read_text`</strong> / <strong>`write_text`</strong> e <strong>`encoding="utf-8"`</strong> ovunque. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Mostra la soluzione</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path

def copy_text(src, dst):
    t = Path(src).read_text(encoding="utf-8")
    Path(dst).write_text(t, encoding="utf-8")</code></pre>
</div>
</details>

## Seguito del percorso

Prossimo passo: [Classi e OOP](/python-inter-poo-classes/) — strutturare dati e comportamento con le classi. Sempre in questa serie: [tipi e input](/it/python-tipi-e-input/) · [indovina il numero al terminale](/it/python-mini-gioco-terminale/).

## Mini-progetto file (pathlib)

Crea una cartella `sensor_logs/`, scrivi tre file `.txt` con `Path.write_text(..., encoding="utf-8")`, elencali con `Path("sensor_logs").glob("*.txt")` e stampa il numero di righe di ciascuno.

Libri di esercizi (link partner):

- Python pathlib / file

*Autore: Emmanuel Sauvage · aggiornato il 31 ottobre 2026.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">pathlib o os.path?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Path unisce percorso e operazioni — più chiaro su Windows e Linux.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">UTF-8?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sempre encoding=utf-8 in read_text e write_text.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Serve un robot?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — solo Python 3 e file di testo.</p></div></details></div></section>

<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>

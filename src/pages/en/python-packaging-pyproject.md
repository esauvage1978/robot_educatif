---
layout: ../../layouts/EnPost.astro
title: "pyproject.toml: modern Python packaging (guide)"
description: "Learn pyproject.toml (PEP 621): venv, python -m build, wheels, console_scripts and a salutcli mini-project, plus 20 guided exercises (October 2026)."
updated: "31 October 2026"
schemaUpdated: "2026-10-31"
faqSchema:
  - question: "What is pyproject.toml for?"
    answer: "It is the modern configuration file for a Python project: metadata (name, version), dependencies, CLI scripts and build backend choice, as defined by PEP 621."
  - question: "How do I install a project in development mode?"
    answer: "From the project root with an active venv, run pip install -e . (editable install). Source changes are picked up without reinstalling each time."
  - question: "Which command builds a wheel and an sdist?"
    answer: "After pip install build, run python -m build at the project root. Output files appear in dist/ (.whl and .tar.gz)."
  - question: "What does [project.scripts] do?"
    answer: "It creates a command (for example salutcli) after pip install. You then run the tool without calling python on the file."
  - question: "Can I keep a src/ layout?"
    answer: "Yes. Point setuptools at src in [tool.setuptools.packages.find] so tests and the package stay clearly separated."
heroImage: "/images/illustrations/python-av-packaging-pyproject.webp"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>pyproject.toml: modern Python packaging (guide)</strong> — Learn pyproject.toml (PEP 621): venv, python -m build, wheels, console_scripts and a salutcli mini-project, plus 20 guided exercises (October 2026).</p>
</div><div class="ans-i"><img src="/images/illustrations/python-av-packaging-pyproject.webp" alt="pyproject.toml: modern Python packaging (guide)" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Things to check before you continue</h2>
<ul>
<li>Read the prerequisites for this lesson</li>
<li>Try a minimal version before the full project</li>
<li>Keep a backup copy of your files</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Check today’s price · updated November 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-us-d15f4ee758/" rel="sponsored nofollow noopener">mBot on Amazon.com</a> — programmable robot to practice between tutorial sessions.</p>
</article>


**Short answer (October 2026):** to make a Python project **installable** with **`pip`** (Python’s package installer), describe it in **`pyproject.toml`** following **PEP 621** — a **PEP** (*Python Enhancement Proposal*, an official language change proposal). Build a **wheel** (`.whl` archive) with **`python -m build`**, then test with **`pip install -e .`** or **`pip install dist/….whl`**. This lesson sits on the [advanced Python track](/programmation/python-avance/) after [advanced typing](/python-av-typing-avance/) and leads into the [CLI journal packaging chapter (6/6)](/projet-av-journal-6-package-pyproject/).

Shipping a library or a **command-line application** means typing commands in a **terminal** (text window). **CLI** stands for *Command Line Interface*. You **package** code in a **standard** way: metadata, a clear **`src/`** layout, a **`console_scripts`** entry (the shell command name after install, e.g. `salutcli`), and **wheels** for **`pip`**. The **`pyproject.toml`** file holds this configuration. A **build backend** (tool that reads `pyproject.toml` and builds the distribution) is declared under **`[build-system]`** — common choices are **`setuptools`**, **`hatchling`**, **`flit`**, and **`poetry`**; this guide uses **setuptools**.

This lesson is **100% Python packaging** — no robot required. An editor and a [venv with pip](/python-inter-venv-pip/) (isolated virtual environment) are enough.

![Python terminal window showing pip and a version check](/images/lot2/python-plus-ou-moins-terminal.webp)

*Screenshot (Emmanuel Sauvage, Robot Éducatif — October 2026): check Python and pip in a terminal, preferably with an active venv.*

| Info | Detail |
| --- | --- |
| **Goal** | Valid `pyproject.toml`, build a wheel, install and run a CLI command |
| **Level** | Intermediate → advanced (exercises 15–20) |
| **Time** | 45–90 minutes (mini-project + exercises) |
| **Prerequisites** | [venv and pip](/python-inter-venv-pip/), Python basics, [pathlib](/en/python-pathlib/) helps |
| **Expected result** | A `dist/` folder with `.whl` + a working `salutcli` command (mini-project) |

<aside class="article-callout" role="note">
<p><strong>Before you start</strong></p>
<ul>
<li><strong>Python 3.10+</strong> installed (<code>python --version</code>).</li>
<li>Isolated environment: <code>python -m venv .venv</code> then activate it.</li>
<li>Build tool: <code>python -m pip install -U pip build</code>.</li>
<li>To publish on **PyPI** (Python Package Index): enable **two-factor authentication (2FA)**; never commit API tokens; use <code>twine</code> only when uploading.</li>
</ul>
</aside>

## 1. Minimal `pyproject.toml` (concept)

Three blocks are enough to start:

```toml
[build-system]
requires = ["setuptools>=61"]
build-backend = "setuptools.build_meta"

[project]
name = "mytool"
version = "0.1.0"
dependencies = ["requests>=2.28"]

[project.scripts]
mytool = "mytool.cli:main"
```

- **`[build-system]`** — which tool builds the wheel (here **setuptools**).
- **`[project]`** — name, version and dependencies (visible on **PyPI** if you publish).
- **`[project.scripts]`** — registers a shell command; **`mytool.cli:main`** points to **`main`** in **`cli.py`**.

## 2. Editable install

**`pip install -e .`** installs in **development** mode (**`-e`** = editable): source changes apply **without** reinstalling each time. The **`.`** is the folder that contains **`pyproject.toml`**.

**Check:** **`pip show mytool`** should list version and install path.

## 3. Wheel and sdist

**`python -m build`** creates two files under **`dist/`**:

- **wheel** (`.whl`) — pre-built archive; fast **`pip install`**.
- **sdist** (`.tar.gz`, source distribution) — source archive rebuilt on the user’s machine (slower).

For learning, a **local wheel** and **`pip install -e .`** are enough — no **PyPI** account required.

<figure>
<img src="/images/illustrations/projet-av-journal-6-package-pyproject.webp" alt="Pedagogical illustration: packaged Python project with pyproject.toml and installable wheel" width="960" height="540" loading="lazy" decoding="async" />
<figcaption>Target outcome: metadata in <code>pyproject.toml</code>, artefacts in <code>dist/</code> — Emmanuel Sauvage, Robot Éducatif, October 2026.</figcaption>
</figure>

## 4. Versions and dependencies

**Semantic versioning** uses **`MAJOR.MINOR.PATCH`** (e.g. **`1.2.3`**). In **`dependencies`**, **`~=`**, **`>=`**, **`<`** are **constraints** for the **`pip`** **resolver** (engine that picks compatible versions).

## Guided mini-project: `salutcli` command

Goal: an installable package that prints “Hello” with an optional name argument. About **30–40 minutes**.

### Folder layout (`src/`)

```text
salutcli/
├── pyproject.toml
├── README.md
└── src/
    └── salutcli/
        ├── __init__.py
        └── cli.py
```

### Files to create

**`src/salutcli/cli.py`**:

```python
import sys

def main() -> None:
    name = sys.argv[1] if len(sys.argv) > 1 else "world"
    print(f"Hello, {name}!")

if __name__ == "__main__":
    main()
```

**`pyproject.toml`** (full example):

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

### Steps (run inside `salutcli/`)

1. Create the tree and files above.
2. Activate the venv, then **`pip install -e .`**
3. Run **`salutcli Ada`** → should print `Hello, Ada!`
4. Edit `cli.py` without reinstalling — editable mode picks up changes.
5. **`python -m build`** (install **`build`** first if needed).
6. Check **`dist/`** for `.whl` and `.tar.gz`.
7. (Optional) In a **fresh** venv: **`pip install dist/salutcli-0.1.0-py3-none-any.whl`**.

**Check:** `pip show salutcli` lists name, version and install location.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `ModuleNotFoundError` after `pip install -e .` | Check `where = ["src"]` and package folder under `src/`; review [venv and pip](/python-inter-venv-pip/) |
| `salutcli` not found | Reactivate the venv; on Windows, open a new terminal after install |
| `python -m build` fails | `pip install build`; validate TOML syntax |
| Wrong version installed | Bump `version` in `[project]` or `pip uninstall salutcli` |
| Imports the wrong package from cwd | Prefer **`src/` layout** |
| `ERROR: File "setup.py" not found` | Expected with **`pyproject.toml` only** — install **`build`** and run **`python -m build`**, not **`python setup.py`** |
| `twine upload` rejected | Check version (not already on PyPI), TestPyPI vs production, and **2FA** |

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Follow the steps in order, test each change, then use the links below to continue without skipping prerequisites.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">What is pyproject.toml for?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>It is the modern configuration file for a Python project: metadata (name, version), dependencies, CLI scripts and build backend choice, as defined by PEP 621.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">How do I install a project in development mode?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>From the project root with an active venv, run pip install -e . (editable install). Source changes are picked up without reinstalling each time.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Which command builds a wheel and an sdist?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>After pip install build, run python -m build at the project root. Output files appear in dist/ (.whl and .tar.gz).</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">What does [project.scripts] do?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>It creates a command (for example salutcli) after pip install. You then run the tool without calling python on the file.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Can I keep a src/ layout?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Yes. Point setuptools at src in [tool.setuptools.packages.find] so tests and the package stay clearly separated.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Frequently asked questions</h2>
<div class="ac-grid">
<a href="/en/python-course/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python course</h3></a><a href="/en/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/en/smart-home/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart home hub</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Stay on topic</h3><p>Educational robotics, Python and smart-home guides on Robot Éducatif.</p></aside>

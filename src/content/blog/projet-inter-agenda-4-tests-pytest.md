---
title: Projet Agenda CLI (4/6) — tests avec pytest
description: 'Fixtures tmp_path, tests du service, mocks de stockage, couverture des erreurs ; 12 exercices.'
pubDate: 2026-03-29T00:00:00.000Z
updatedDate: 2026-03-29T00:00:00.000Z
heroImage: ../../assets/blog-heroes/hero-scratch-mblock.webp
series: Projet Python intermédiaire — Agenda CLI
seriesOrder: 4
tags:
  - Python
  - Projet
  - pytest
relatedLinks:
  - title: Partie 3 — modèle
    href: /projet-inter-agenda-3-modele-poo/
  - title: Partie 5 — CLI argparse
    href: /projet-inter-agenda-5-cli-argparse/
categories:
  - Python
  - Programmation
  - Projet
  - Intermédiaire
answer30: >-
  Dans le projet <strong>Agenda CLI</strong>, <strong>pytest</strong> isole <code>AgendaService</code> avec
  <strong>tmp_path</strong> (fichier temporaire par test) ou un stockage simulé — une assertion par comportement métier.
points:
  - icon: tools
    title: Fixture tmp_path
    text: Chaque test reçoit un répertoire vide ; le JSON d’agenda ne pollue pas le disque.
  - icon: check
    title: Service seul
    text: 'Tester ajout, liste vide et ID inconnu sans passer par la CLI.'
  - icon: bolt
    title: Mocks
    text: Injecter un faux storage en mémoire pour des cas d’erreur JSON.
  - icon: screen
    title: CLI plus tard
    text: test_cli reste optionnel tant que argparse n’est pas factorisé.
conclusion: >-
  Structure un dossier <strong>tests/</strong> avec <code>test_service.py</code> avant d’attaquer la partie CLI : quand
  le modèle change, pytest signale les régressions en quelques secondes. Passe à la <a
  href="/projet-inter-agenda-5-cli-argparse/">partie 5 argparse</a> une fois les règles métier couvertes.
faq:
  - question: Pourquoi tmp_path plutôt qu’un fichier fixe ?
    answer: >-
      <strong>tmp_path</strong> crée un dossier temporaire par test : les tests restent parallélisables et ne laissent
      pas <code>agenda.json</code> dans le repo.
  - question: Que tester avant la CLI ?
    answer: >-
      Les règles de <code>AgendaService</code> : ajout valide, suppression d’un ID absent, lecture d’un JSON invalide.
      La ligne de commande vient après.
  - question: Quelle commande pour lancer la suite ?
    answer: 'À la racine du projet : <code>pytest -v</code>. Ajoute <code>-k nom</code> pour filtrer un test pendant le debug.'
---
<!-- l03-preserved-outbound-links -->

<nav class="article-inpage-nav" aria-label="Sur cette page">
<p class="article-inpage-nav-title">Sur cette page</p>
<ul><li><a href="#structure-tests">structure tests</a></li><li><a href="#exercices-12">exercices 12</a></li><li><a href="#suite">suite</a></li><li><a href="#amazon-partenaire">amazon partenaire</a></li></ul>
</nav>

Les tests **isolent** le **`AgendaService`** en utilisant un **fichier temporaire** par test (`tmp_path` fourni par pytest) ou un **faux** `storage` en mémoire. Vise **une assertion par comportement** : ajout réussi, liste vide, suppression d’un ID inconnu, JSON invalide.

## Structure `tests/`

- **`test_storage.py`** : roundtrip, fichier absent.
- **`test_service.py`** : règles métier avec données contrôlées.
- **`test_cli.py`** (optionnel) : `CliRunner` de **click** si tu passes à click plus tard ; avec **argparse**, `subprocess` ou refactor `main()` pour injecter les dépendances.

## Exercices (12)

**Exercice 1** — Commande pour lancer pytest en mode verbeux. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">pytest -v</code></pre>
</div>
</details>

**Exercice 2** — Fixture pytest retournant un **`AgendaService`** pointant vers **`tmp_path / "a.json"`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import pytest

@pytest.fixture
def svc(tmp_path):
    return AgendaService(tmp_path / "a.json")</code></pre>
</div>
</details>

**Exercice 3** — Test **`pytest.raises(ValueError)`** sur titre vide. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">with pytest.raises(ValueError):
    svc.add_event(title=" ", ...)</code></pre>
</div>
</details>

**Exercice 4** — Pourquoi **`monkeypatch`** pour l’heure courante dans un test déterministe ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Figée datetime.now() pour éviter tests flaky.</code></pre>
</div>
</details>

**Exercice 5** — Parametrize trois cas pour **`from_dict`** (ok, clé manquante, date invalide). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">@pytest.mark.parametrize("raw,exc", [(good, None), (bad, KeyError)])
def test_from_dict(raw, exc): ...</code></pre>
</div>
</details>

**Exercice 6** — **`coverage run -m pytest`** — intérêt. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Mesurer les lignes exécutées ; repérer branches non testées.</code></pre>
</div>
</details>

**Exercice 7** — Test d’intégration : CLI **`add`** puis **`list`** avec **subprocess** et `tmp_path`. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># subprocess.run([sys.executable, "-m", "agenda_cli", "add", ...], env={**os.environ, "AGENDA_FILE": str(p)})</code></pre>
</div>
</details>

**Exercice 8** — Évite les **tests d’ordre** sur les UUIDs si tu compares des **ensembles** d’IDs. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">assert {e.id for e in events} == expected_ids</code></pre>
</div>
</details>

**Exercice 9** — **`xfail`** pour un bug connu — quand l’utiliser ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Documenter un échec attendu jusqu'à correction ; ne pas masquer les vrais bugs.</code></pre>
</div>
</details>

**Exercice 10** — **`conftest.py`** : rôle à la racine des tests. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Fixtures et hooks partagés par tous les modules de test.</code></pre>
</div>
</details>

**Exercice 11** — Mock **`save_events`** pour vérifier qu’**on ne sauve pas** si validation échoue. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def save_events(*a, **k):
    raise AssertionError("ne devrait pas sauver")
# avec mock.patch.object(storage, "save_events", save_events)</code></pre>
</div>
</details>

**Exercice 12** — Checklist avant PR : tests verts, **lint**, **format**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">pytest ; ruff check ; éventuellement black --check</code></pre>
</div>
</details>

## Suite

[CLI argparse](/projet-inter-agenda-5-cli-argparse/)

## Amazon (partenaire)

- pytest livre

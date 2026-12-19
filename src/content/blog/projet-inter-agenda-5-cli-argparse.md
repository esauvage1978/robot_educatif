---
title: "Agenda Python CLI (5/6) : argparse et ligne commande"
description: "Sous-commandes add, list, remove ; dates ; codes de sortie ; messages utilisateur ; 12 exercices."
pubDate: 2026-03-29
updatedDate: 2026-03-29
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
series: Projet Python intermédiaire — Agenda CLI
seriesOrder: 5
tags: ["Python", "Projet", "CLI"]
relatedLinks:
  - title: "Partie 4 — tests"
    href: "/projet-inter-agenda-4-tests-pytest/"
  - title: "Partie 6 — livraison"
    href: "/projet-inter-agenda-6-livraison-extensions/"
categories:
  - "Python"
  - "Programmation"
  - "Projet"
  - "Intermédiaire"
faqSchema:
  - question: "À qui s'adresse ce tutoriel ?"
    answer: "Ce guide s'adresse aux débutants ou intermédiaires qui suivent Agenda Python CLI (5/6) : argparse et ligne commande étape par étape sur le site Robot Éducatif."
  - question: "Faut-il tout installer d'un coup ?"
    answer: "Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite."
  - question: "Où trouver de l'aide ?"
    answer: "Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Agenda Python CLI (5/6) : argparse et ligne commande</strong> — Sous-commandes add, list, remove ; dates ; codes de sortie ; messages utilisateur ; 12 exercices.</p>
</div><div class="ans-i"><img src="/images/mascotte/b0t-idee.webp" alt="Agenda Python CLI (5/6) : argparse et ligne commande" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points à vérifier avant de continuer</h2>
<ul>
<li>Relire les prérequis du tutoriel</li>
<li>Tester sur une petite version avant le projet complet</li>
<li>Garder une sauvegarde de vos fichiers</li>
</ul>
</section>

**`argparse`** structure la CLI avec **`ArgumentParser`**, **`add_subparsers`** pour **`agenda add`**, **`agenda list`**, **`agenda remove`**. Chaque sous-commande a ses propres arguments : **`--title`**, **`--start`** (chaîne ISO), **`--from` / `--to`** pour la liste, **`--id`** pour la suppression. Retourne **`sys.exit(1)`** en cas d’erreur utilisateur ou fichier corrompu.

## Bonnes pratiques

- **`prog`** et **`description`** clairs dans le parser principal.
- Messages d’erreur sur **`stderr`** (`print(..., file=sys.stderr)`).
- **`type=`** pour parser les dates avec une petite fonction qui appelle **`datetime.fromisoformat`**.

## Exercices (12)

**Exercice 1** — Crée un parser avec sous-commande **`add`** et argument **`--title`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import argparse
p = argparse.ArgumentParser()
sub = p.add_subparsers(required=True)
add = sub.add_parser("add")
add.add_argument("--title", required=True)</code></pre>
</div>
</details>

**Exercice 2** — Parse **`argv`** factice **`["list", "--from", "2026-01-01T00:00:00"]`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">args = p.parse_args(["list", "--from", "2026-01-01T00:00:00"])</code></pre>
</div>
</details>

**Exercice 3** — Fonction **`main()`** retournant un **code entier** et **`sys.exit(main())`** dans **`__main__.py`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def main() -> int:
    ...
    return 0

if __name__ == "__main__":
    raise SystemExit(main())</code></pre>
</div>
</details>

**Exercice 4** — **`ArgumentDefaultsHelpFormatter`** pour afficher les défauts. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">argparse.ArgumentParser(formatter_class=argparse.ArgumentDefaultsHelpFormatter)</code></pre>
</div>
</details>

**Exercice 5** — Gestion globale **`try/except`** dans **`main`** pour **`ValueError`** → message + code 2. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">try:
    ...
except ValueError as e:
    print(e, file=sys.stderr)
    return 2</code></pre>
</div>
</details>

**Exercice 6** — Pourquoi séparer **`parse_args`** de l’**exécution** du service (testabilité) ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># On peut tester dispatch(args) avec un namespace construit à la main.</code></pre>
</div>
</details>

**Exercice 7** — Option **`--file`** globale pour le chemin JSON (parents parser). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">p.add_argument("--file", type=Path, default=None)</code></pre>
</div>
</details>

**Exercice 8** — Affichage tableau simple avec **`str.format`** ou **f-strings** alignées. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">for e in events:
    print(f"{e.start:%Y-%m-%d %H:%M}  {e.title}")</code></pre>
</div>
</details>

**Exercice 9** — **`--help`** automatique : vérifier qu’elle mentionne les sous-commandes. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">python -m agenda_cli --help</code></pre>
</div>
</details>

**Exercice 10** — Lecture **stdin** non requise en v1 — note pour v2. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Importer des événements depuis CSV/JSON sur stdin.</code></pre>
</div>
</details>

**Exercice 11** — Évite **`print`** dans le service : passe les **résultats** à la couche CLI. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Service retourne list[Event] ; cli formate — tests du service sans capture stdout.</code></pre>
</div>
</details>

**Exercice 12** — **`argparse` vs `click`** : un avantage de chaque. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">argparse : stdlib ; click : ergonomie, couleurs, testing CliRunner.</code></pre>
</div>
</details>

## Suite

[Livraison et extensions](/projet-inter-agenda-6-livraison-extensions/)

## Amazon (partenaire)

Pour aller au-delà de la bibliothèque standard, des livres sur **argparse** ou la ligne de commande Python restent optionnels : l’essentiel est de tester `agenda add`, `list` et `remove` depuis le terminal avant la [partie 6 — livraison](/projet-inter-agenda-6-livraison-extensions/). Le [cahier des charges](/projet-inter-agenda-1-cahier-des-charges/) rappelle les commandes minimales à couvrir.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Une fois les sous-commandes argparse reliées à <code>service</code> (sans logique métier dans <code>cli.py</code>), lancez trois scénarios manuels : ajout, liste sur une plage de dates, suppression par id invalide. Enchaînez ensuite vers l’emballage du package en [partie 6](/projet-inter-agenda-6-livraison-extensions/).</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">À qui s'adresse ce tutoriel ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ce guide s'adresse aux débutants ou intermédiaires qui suivent Agenda Python CLI (5/6) : argparse et ligne commande étape par étape sur le site Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il tout installer d'un coup ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Où trouver de l'aide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a>
<a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter en domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>


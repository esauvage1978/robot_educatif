---
title: "Python : environnement de développement (Win, Mac, Linux)"
description: "Installer Python gratuitement, choisir un éditeur adapté sur PC et coder sur mobile : VS Code, Thonny, Pydroid 3."
pubDate: 2026-03-28
updatedDate: 2026-03-28
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
series: Python
seriesOrder: 1
tags: ["Python", "Programmation"]
relatedLinks:
  - title: "Vue d’ensemble du parcours Python"
    href: "/programmation/python"
  - title: "Python — variables et affichage (leçon 2)"
    href: "/python-variables-affichage/"
categories:
  - "Python"
  - "Programmation"
  - "Tutoriel"
  - "Débutant"
faqSchema:
  - question: "À qui s'adresse ce tutoriel ?"
    answer: "Ce guide s'adresse aux débutants ou intermédiaires qui suivent Python : environnement de développement (Win, Mac, Linux) étape par étape sur le site Robot Éducatif."
  - question: "Faut-il tout installer d'un coup ?"
    answer: "Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite."
  - question: "Où trouver de l'aide ?"
    answer: "Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Installez <strong>Python 3</strong> depuis python.org (cochez <strong>Add to PATH</strong> sous Windows), ouvrez un éditeur <strong>VS Code</strong> ou <strong>Thonny</strong>, puis vérifiez <code>python --version</code>. Sur mobile, <strong>Pydroid 3</strong> permet de pratiquer hors PC.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-environnement-developpement.webp" alt="Python : environnement de développement (Win, Mac, Linux)" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant d’installer</h2>
<p class="gt-section-intro">Parcours Python (1/6) : trois contrôles qui évitent les « python introuvable ».</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">PATH Windows</h3><p class="gt-point__text">Cochez <strong>Add python.exe to PATH</strong> dans l’installateur officiel.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Version</h3><p class="gt-point__text">Visez Python <strong>3.10+</strong> pour coller aux tutoriels du site.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Éditeur</h3><p class="gt-point__text">VS Code + extension Python, ou Thonny tout-en-un pour débuter sans configurer.</p></div>
</div>
</section>

Bien choisir ton **environnement** dès le début évite la frustration : interpréteur à jour, éditeur lisible, et sur mobile une appli qui gère vraiment Python 3.

## 1. Ce dont tu as besoin

- **Python 3** (langage + commande `python` ou `py` dans le terminal).
- Un **éditeur de texte** ou **IDE** pour écrire des fichiers `.py` avec coloration syntaxique et exécution simple.
- (Optionnel) Un **terminal** ou une **console** intégrée pour lancer `python mon_script.py`.

## 2. Windows — installation gratuite et accessible

1. Télécharge l’installateur officiel sur **[python.org/downloads/windows](https://www.python.org/downloads/windows/)** (gratuit).
2. Lance l’installateur et **coche « Add python.exe to PATH »** avant d’installer — indispensable pour utiliser `python` dans l’invite de commandes ou PowerShell.
3. Vérifie dans un terminal :

```text
py --version
```

ou

```text
python --version
```

### Éditeur recommandé : Visual Studio Code (gratuit)

**[Visual Studio Code](https://code.visualstudio.com/)** est gratuit, accessible, très utilisé en formation. Après installation :

- Installe l’extension **Python** (Microsoft) depuis la barre d’extensions.
- Ouvre un dossier, crée un fichier `hello.py`, écris `print("OK")` et lance avec le bouton ▶ ou le terminal intégré.

### Alternative très pédagogique : Thonny

**[Thonny](https://thonny.org/)** est pensé pour l’enseignement : interface simple, pas de configuration lourde, débogueur intégré. Idéal si tu préfères un outil **tout-en-un** sans multiplier les fenêtres.

## 3. macOS

- Installe Python 3 depuis **[python.org/downloads/macos](https://www.python.org/downloads/macos/)** ou via **Homebrew** (`brew install python`) si tu es à l’aise avec le terminal.
- **VS Code** et **Thonny** existent aussi sur Mac (mêmes liens que ci-dessus).
- Vérifie la version : `python3 --version` (sur Mac, la commande s’appelle souvent `python3`).

## 4. Android — coder sur tablette ou téléphone

Les environnements PC restent le plus confortables pour de gros projets, mais tu peux **t’entraîner** sur Android :

- **[Pydroid 3](https://play.google.com/store/apps/details?id=ru.iiec.pydroid3)** — éditeur + interpréteur Python 3, pip pour des bibliothèques courantes, interface adaptée au tactile (gratuit avec pub ; version payante sans pub). C’est l’une des options les plus **stables** pour du Python 3 sur mobile.
- **Termux** (+ paquet `python`) convient aux utilisateurs à l’aise avec la ligne de commande — plus technique.

> Sur Android, privilégie des **petits scripts** et des exercices courts ; pour la série d’articles suivante, un PC facilitera copier-coller et fichiers.

## 5. Premier test commun à toutes les plateformes

Crée un fichier `hello.py` :

```python
print("Robot éducatif — Python OK")
```

Exécute-le avec ton éditeur ou en ligne de commande :

```text
python hello.py
```

ou `python3 hello.py` sur Mac.

![Exemple de sortie dans un terminal Python](/images/blog/lot15/pendu-console-exemple.png)

## Exercices pratiques

1. Affiche ta version de Python dans le terminal (`--version`).
2. Crée `exo1.py` qui affiche trois lignes : ton prénom, ton âge (nombre), et une phrase au choix.
3. Dans VS Code ou Thonny, configure le thème clair ou sombre pour un confort de lecture.

## Ressources sur Amazon (partenaire)

Ces liens sont des **recherches** sur Amazon.fr ; vérifie fiche, avis et prix au moment de l’achat.

- Livres « apprendre Python 3 »
- Python pour débutants / enfants
- Programmation et algorithmique (grand public)

## Suite du parcours

Passe à la leçon 2 : **variables et affichage** — lien dans l’encadré « articles liés » de la colonne ou ci-dessus.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Suivez les étapes dans l’ordre, testez chaque modification, puis explorez les liens ci-dessous pour aller plus loin sans vous disperser.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">À qui s'adresse ce tutoriel ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ce guide s'adresse aux débutants ou intermédiaires qui suivent Python : environnement de développement (Win, Mac, Linux) étape par étape sur le site Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il tout installer d'un coup ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Où trouver de l'aide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a>
<a href="/python-variables-affichage/"><img src="/images/blog-thumbnails/python-variables-affichage.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Variables Python</h3></a>
<a href="/python-erreurs-debogage/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Erreurs et débogage</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>


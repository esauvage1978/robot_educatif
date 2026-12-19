---
title: "Carnet Todo en Python (5/6) — persistance et robustesse"
description: "Carnet Todo Python (5/6) : sauvegarde après chaque action, copie de secours et gestion des JSON corrompus — partie persistance du projet."
pubDate: 2026-03-29
updatedDate: 2026-03-29
heroImage: "../../assets/lot2/python-input-console.webp"
faqSchema:
  - question: "Sauvegarder à chaque modification ou seulement à la sortie du menu ?"
    answer: "Après chaque changement : vous ne perdez rien si le terminal plante. Sauvegarde à la fermeture seule est plus rapide mais risquée."
  - question: "Comment gérer un fichier todo.json tronqué ou invalide ?"
    answer: "Interceptez JSONDecodeError, affichez un message clair et proposez de repartir d’une liste vide ou d’une copie .bak si elle existe."
  - question: "Pourquoi écrire une copie de secours .bak ?"
    answer: "Le .bak garde la version précédente si la nouvelle écriture échoue ou si l’utilisateur efface tout par erreur."
  - question: "utf-8 est-il obligatoire pour le carnet Todo ?"
    answer: "Oui : encoding=utf-8 à la lecture et à l’écriture pour les accents dans les titres de tâches sur tous les OS."
series: Carnet Todo
seriesOrder: 5
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 4 — menu"
    href: "/python-carnet-todo-4-menu-cli/"
  - title: "Partie 6 — projet complet"
    href: "/python-carnet-todo-6-projet-complet/"
categories:
  - "Python"
  - "Programmation"
  - "Carnet Todo"
  - "Projet"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Le <strong>carnet Todo</strong> survit à la fermeture si vous <strong>sauvegardez</strong> le JSON après chaque action, avec <strong>utf-8</strong>, gestion de <strong>JSONDecodeError</strong> et optionnellement une <strong>copie .bak</strong>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-carnet-todo-5-persistance.webp" alt="Carnet Todo Python — persistance JSON" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Partie 5 Carnet Todo : quatre habitudes pour ne plus perdre les tâches.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Menu et modèle des parties 3–4 ; json.load/dump déjà vus.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Atomicité</h3><p class="gt-point__text">Évitez d’écraser todo.json si l’écriture peut être coupée.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Feedback</h3><p class="gt-point__text">Confirmez enregistré seulement si sauvegarder a réussi.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Tests</h3><p class="gt-point__text">Corrompez volontairement le JSON pour tester le message d’erreur.</p></div>
</div>
</section>

Sans **sauvegarde**, fermer le terminal efface tout. Deux stratégies courantes :

1. **À chaque modification** : après ajout, bascule, suppression → `sauvegarder(chemin, data)`. Simple et sûr si le programme plante.
2. **À la sortie uniquement** : moins d’écriture disque ; risque si coupure brutale.

Pour un petit carnet, **sauver souvent** ne pose aucun problème.

## 1. Envelopper les modifications

```python
def avec_sauvegarde(chemin, data, fonction, *args):
    ok = fonction(data, *args)
    if ok:
        sauvegarder(chemin, data)
    return ok
```

Ou appelle `sauvegarder` manuellement après chaque branche du menu qui modifie `data`.

## 2. Fichier corrompu

```python
import json

def charger_securise(chemin):
    try:
        return charger(chemin)
    except json.JSONDecodeError:
        print("Fichier JSON illisible — démarrage à vide. Sauvegarde l’ancien fichier si besoin.")
        return {"prochain_id": 1, "taches": []}
```

Renommer `taches.json` en `taches.json.broken` avant d’écraser peut aider l’utilisateur.

## 3. Copie de secours (option)

Avant d’écrire, copie `taches.json` vers `taches.json.bak` avec `shutil.copy2` — utile si le programme est interrompu pendant l’écriture (rare avec petits fichiers).

## Exercices

1. Affiche **« enregistré »** uniquement quand `sauvegarder` a réussi.
2. Ajoute un mode **lecture seule** : variable d’environnement ou argument `python todo.py --dry-run` (affiche sans sauver).
3. Mesure la **taille** du JSON après 100 tâches fictives (boucle de test).

## Suite

[Partie 6 — Assembler le projet, main() et extensions](/python-carnet-todo-6-projet-complet/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Sauvegarde fréquente, utf-8 et reprise sur JSON invalide transforment le Todo en carnet utilisable. Branchez sauvegarder sur chaque action du menu, puis assemblez main() en partie 6.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Sauvegarder à chaque modification ou seulement à la sortie du menu ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Après chaque changement pour ne rien perdre si le terminal se ferme.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Comment gérer un fichier todo.json tronqué ou invalide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>JSONDecodeError → message clair ; liste vide ou .bak.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Pourquoi écrire une copie de secours .bak ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Garde la version précédente en cas d’échec d’écriture.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">utf-8 est-il obligatoire pour le carnet Todo ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Oui pour les accents dans les titres de tâches.</p></div>
</details>
</div>
</section>

## Amazon (partenaire)

- Python données

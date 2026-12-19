---
title: "Carnet Todo Python (3/6) : modèle de données"
description: "Carnet Todo en Python, partie 3 : ajouter une tâche, la retrouver par id, basculer fait et supprimer, en gardant prochain_id cohérent, dans un seul fichier."
pubDate: 2026-03-29
heroImage: "../../../public/images/illustrations/python-carnet-todo-3-modele-donnees.webp"
series: Carnet Todo
seriesOrder: 3
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 2 — JSON"
    href: "/python-carnet-todo-2-lire-ecrire-json/"
  - title: "Partie 4 — menu CLI"
    href: "/python-carnet-todo-4-menu-cli/"
categories:
  - "Python"
  - "Programmation"
  - "Carnet Todo"
  - "Projet"
faqSchema:
  - question: "Titre vide ?"
    answer: "Retournez False sans modifier la liste."
  - question: "Id inexistant ?"
    answer: "trouver_tache renvoie None — le menu affichera une erreur."
  - question: "Supprimer par id ?"
    answer: "Filtrez la liste ou parcourez à l’envers."

---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><code>ajouter_tache</code>, <code>trouver_tache</code>, basculer <code>fait</code> et <code>supprimer</code> en gardant <code>prochain_id</code> cohérent.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-3-modele-donnees.webp" alt="python-carnet-todo-3-modele-donnees" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points">
<h2 id="points">Points clés à retenir</h2>
<ul>
<li><strong>prochain_id</strong> incrémenté à chaque ajout.</li>
<li><strong>strip()</strong> sur le titre avant insertion.</li>
<li><strong>Id</strong> stable pour modifier une tâche.</li>
<li><strong>Pas de menu</strong> encore — logique pure.</li>
</ul>
</section>
Tu [charges et sauvegardes](/python-carnet-todo-2-lire-ecrire-json/) le dictionnaire global. Ce chapitre concentre la **logique métier** sans encore polir le menu.

## 1. Ajouter une tâche

```python
def ajouter_tache(data, titre):
    titre = titre.strip()
    if not titre:
        return False
    tid = data["prochain_id"]
    data["taches"].append({"id": tid, "titre": titre, "fait": False})
    data["prochain_id"] = tid + 1
    return True
```

## 2. Trouver par id

```python
def trouver_tache(data, tid):
    for t in data["taches"]:
        if t["id"] == tid:
            return t
    return None
```

Compare avec **`==`** sur l’entier `id` (attention : ne nomme pas ta variable `id` pour ne pas masquer la fonction built-in `id()`).

## 3. Basculer « fait »

```python
def basculer_fait(data, tid):
    t = trouver_tache(data, tid)
    if t is None:
        return False
    t["fait"] = not t["fait"]
    return True
```

## 4. Supprimer

```python
def supprimer_tache(data, tid):
    avant = len(data["taches"])
    data["taches"] = [t for t in data["taches"] if t["id"] != tid]
    return len(data["taches"]) < avant
```

Les **id** des tâches restantes ne sont **pas** réutilisés (plus simple) ; `prochain_id` continue de monter.

## Exercices

1. Écris `nombre_taches_actives(data)` : tâches avec `fait` faux.
2. Interdis les titres de plus de **200** caractères.
3. Ajoute une fonction `reordonner_ids` (option avancée) : réattribue 1..n — réfléchis aux risques si un autre fichier référence les anciens id.

## Suite

[Partie 4 — Menu en ligne de commande (boucle while)](/python-carnet-todo-4-menu-cli/).

## Amazon (partenaire)

- Bonnes pratiques Python
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Testez ajout, recherche et bascule sur un petit JSON avant le menu CLI en partie 4.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Titre vide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Retournez False sans modifier la liste.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Id inexistant ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>trouver_tache renvoie None — le menu affichera une erreur.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Supprimer par id ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Filtrez la liste ou parcourez à l’envers.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>


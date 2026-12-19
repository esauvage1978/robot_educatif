---
heroImage: "/images/illustrations/python-carnet-todo-3-modele-donnees.webp"
layout: ../../layouts/EnPost.astro
title: "Python todo notebook (3/6): the data model"
description: "Add a task, find it by id, toggle done and delete it, while prochain_id stays consistent. The notebook rules live in this chapter, before the menu."
updated: "29 March 2026"
faqSchema:
  - question: "What does ajouter_tache do with a blank title?"
    answer: "It strips spaces and returns False. It does not append a task, and it does not change prochain_id."
  - question: "Are deleted task ids reused?"
    answer: "No. Tasks you keep keep their ids, and prochain_id only goes up. That is simpler if another file still refers to an old id."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><code>ajouter_tache</code>, find by id, toggle <code>fait</code> and delete while <code>prochain_id</code> only increases.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-3-modele-donnees.webp" alt="python-todo-notebook-3-data-model.md" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Key points</h2><ul><li><strong>Blank title</strong> returns False.</li><li><strong>Ids not reused</strong> after delete.</li><li><strong>Business logic</strong> before CLI menu.</li><li><strong>JSON</strong> from chapter 2.</li></ul></section>

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

You already [load and save](/en/python-todo-notebook-2-read-write-json/) the top-level dictionary. This chapter holds the **rules of the notebook**, before you polish the menu.

## 1. Add a task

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

## 2. Find a task by id

```python
def trouver_tache(data, tid):
    for t in data["taches"]:
        if t["id"] == tid:
            return t
    return None
```

Compare with **`==`** on the integer `id`. Do not name your own variable `id`, or you hide the built-in function `id()`.

## 3. Toggle "done"

```python
def basculer_fait(data, tid):
    t = trouver_tache(data, tid)
    if t is None:
        return False
    t["fait"] = not t["fait"]
    return True
```

## 4. Delete

```python
def supprimer_tache(data, tid):
    avant = len(data["taches"])
    data["taches"] = [t for t in data["taches"] if t["id"] != tid]
    return len(data["taches"]) < avant
```

The **ids** of the tasks you keep are **not** reused. That is the simpler choice. `prochain_id` keeps climbing.

## Exercises

1. Write `nombre_taches_actives(data)`: the tasks whose `fait` is false.
2. Reject titles longer than **200** characters.
3. Add a function `reordonner_ids` (advanced, and optional): renumber the tasks from 1 to n. Think about the risk if another file still points at the old ids.

## Next

[Part 4 — Command-line menu (a while loop)](/en/python-todo-notebook-4-cli-menu/).

## On Amazon

A book search for clean Python practice: Check today's price on Amazon.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Test add/find/toggle on a tiny JSON file before chapter 4’s menu.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">What does ajouter_tache do with a blank title?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>It strips spaces and returns False. It does not append a task, and it does not change prochain_id.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Are deleted task ids reused?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No. Tasks you keep keep their ids, and prochain_id only goes up. That is simpler if another file still refers to an old id.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>


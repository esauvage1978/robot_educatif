---
layout: ../../layouts/EnPost.astro
title: "Python todo notebook (4/6): the command-line menu"
description: "A while-loop menu for the todo notebook: list, add, toggle and delete by id, and turn a typed id into an int without crashing when the input is letters."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/python-carnet-todo-4-menu-cli.webp"
faqSchema:
  - question: "What happens if you type letters where an id is expected?"
    answer: "int() raises ValueError. The menu prints that the id is invalid and continues the loop, so the notebook is left unchanged."
  - question: "Does this chapter save the file?"
    answer: "Not yet. Saving comes in the next chapter, either after each change or only when you quit."
---

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

The [model](/en/python-todo-notebook-3-data-model/) is ready. You need a clear text **interface** that calls the right functions and **shows** what they return. Turning typed text into a number is the same idea as in [types and input](/en/python-types-and-input/).

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>A <strong>while</strong> loop drives choices <strong>1–5</strong>: list, add, toggle or delete by <code>id</code>, with <code>int(input)</code> wrapped in <code>try/except</code>.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-4-menu-cli.webp" alt="Python todo notebook command-line menu" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="gt-points-title">Menu habits</h2><ul><li><strong>Ids:</strong> wrap <code>int(input(...))</code> in <code>try/except ValueError</code> on options 3 and 4.</li><li><strong>Quit:</strong> option 5 calls <code>return</code> from <code>boucle</code>—no <code>sys.exit</code> in exercises.</li><li><strong>No save yet:</strong> chapter 5 adds persistence; here only in-memory <code>data</code> changes.</li><li><strong>Display:</strong> <code>afficher_liste</code> uses <code>[x]</code> / <code>[ ]</code> and a fixed-width id column.</li></ul></section>

## 1. Show the list

```python
def afficher_liste(data):
    if not data["taches"]:
        print("(No tasks.)")
        return
    for t in data["taches"]:
        case = "[x]" if t["fait"] else "[ ]"
        print(f"{t['id']:3} {case} {t['titre']}")
```

## 2. Main menu

```python
def menu():
    print("\n--- Todo ---\n1. List\n2. Add\n3. Check / uncheck\n4. Delete\n5. Quit")

def boucle(data, chemin):
    while True:
        menu()
        choix = input("Choice? ").strip()
        if choix == "1":
            afficher_liste(data)
        elif choix == "2":
            titre = input("Title? ")
            if ajouter_tache(data, titre):
                print("Added.")
            else:
                print("Empty title.")
        elif choix == "3":
            try:
                tid = int(input("Id? "))
            except ValueError:
                print("Invalid id.")
                continue
            if basculer_fait(data, tid):
                print("Updated.")
            else:
                print("Id not found.")
        elif choix == "4":
            try:
                tid = int(input("Id to delete? "))
            except ValueError:
                print("Invalid id.")
                continue
            if supprimer_tache(data, tid):
                print("Deleted.")
            else:
                print("Id not found.")
        elif choix == "5":
            return
        else:
            print("Unknown option.")
```

**Saving** comes in [part 5](/en/python-todo-notebook-5-persistence/): after every change, or only when you quit.

## Exercises

1. Add an option **6**: show only the tasks that are **not done**.
2. Shortcuts: accept `l` to list and `q` to quit.
3. After each successful action, print the **path** of the JSON file you are using.

## Next

[Part 5 — When to save: after each action, or on the way out](/en/python-todo-notebook-5-persistence/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Test invalid ids, empty titles and quit before <a href="/en/python-todo-notebook-5-persistence/">chapter 5</a> wires JSON saving.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Letters for an id?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Catch ValueError and ask again.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Saving here?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — that is chapter 5.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Menu options?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Five choices in a while loop.</p></div></details></div></section>

---
title: "Carnet Todo en Python (6/6) — projet complet et extensions"
description: "Carnet Todo Python (6/6) : fonction main, chemin taches.json par défaut ou en argument, extensions priorité, dates ISO et export CSV pour finir le projet."
pubDate: 2026-03-29
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
faqSchema:
  - question: "Comment lancer le carnet Todo complet en ligne de commande ?"
    answer: "python todo.py utilise taches.json dans le dossier courant ; python todo.py autre.json permet de choisir un autre fichier."
  - question: "Faut-il sauvegarder dans un bloc finally ?"
    answer: "Si vous sauvegardez déjà à chaque action du menu, le finally peut seulement confirmer ; sinon il garantit l’écriture même en cas d’erreur."
  - question: "Quelles extensions simples après le projet de base ?"
    answer: "Priorité 1 à 3, date d’échéance en chaîne ISO, export CSV une ligne par tâche — le JSON facilite une API plus tard."
series: Carnet Todo
seriesOrder: 6
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 5 — persistance"
    href: "/python-carnet-todo-5-persistance/"
  - title: "Sommaire — Carnet Todo"
    href: "/programmation/carnet-todo/"
categories:
  - "Python"
  - "Programmation"
  - "Carnet Todo"
  - "Projet"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Dernière étape du <strong>Carnet Todo</strong> : une fonction <code>main()</code>, un chemin <code>taches.json</code> (ou argument), boucle menu + sauvegarde, puis idées d’extensions (priorité, dates, CSV).</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-1-cahier-json.webp" alt="Projet Todo Python complet" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

## 1. Point d’entrée

```python
import json
import sys
from pathlib import Path

def main():
    chemin = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("taches.json")
    data = charger_securise(chemin)
    try:
        boucle(data, chemin)
    finally:
        sauvegarder(chemin, data)
        print("Au revoir — données enregistrées.")

if __name__ == "__main__":
    main()
```

Adapte : si tu sauvegardes **à chaque** action, le `finally` peut seulement confirmer la dernière version ou être retiré.

N’oublie pas `import json` dans le fichier qui définit `charger_securise`.

## 2. Structure des fichiers suggérée

- `todo.py` — tout en un pour débuter  
- ou `todo/` avec `storage.py`, `model.py`, `cli.py`

## 3. Test manuel rapide (avant de coder des extensions)

1. Supprimez `taches.json` (ou chemin de test), lancez le script : un fichier neuf apparaît au premier **ajout**.
2. Ajoutez deux tâches, quittez, relancez : les titres et `prochain_id` sont identiques.
3. Tentez un **id invalide** à la suppression : message clair, pas de traceback.
4. Collez un caractère accentué dans un titre, sauvegardez, rouvrez le JSON : l’accent est lisible (`ensure_ascii=False`).
5. Option **terminer** sans erreur : la boucle menu se ferme proprement.

## 4. Checklist

- [ ] UTF-8 partout.
- [ ] `ensure_ascii=False` au dump.
- [ ] Id uniques et `prochain_id` cohérent.
- [ ] Erreurs `int(input)` gérées.
- [ ] Message si fichier créé au premier lancement.

## 5. Extensions

- **Priorité** : `1` à `3` dans chaque tâche, tri à l’affichage.
- **Date d’échéance** : chaîne ISO `2026-04-01` (pas besoin de module au début).
- **Export CSV** : une ligne par tâche pour tableur.
- **Synchronisation** : hors scope débutant, mais le JSON facilite plus tard une API.

[Sommaire Carnet Todo](/programmation/carnet-todo/) — autres séries : [Pendu](/programmation/pendu/), [Puissance 4](/programmation/puissance-4/), [Bataille navale](/programmation/bataille-navale/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Vous avez un outil CLI réutilisable : conservez UTF-8, <code>prochain_id</code> cohérent et gestion des erreurs <code>int(input)</code> avant d’ajouter priorité ou CSV.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Lancer le script ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><code>python todo.py</code> ou avec un second argument pour le chemin JSON.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Bloc finally ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Utile si la sauvegarde n’est pas faite à chaque action.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Extensions ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Priorité, date ISO, export CSV.</p></div></details></div></section>

## Amazon (partenaire)

Des recueils de **projets Python 3** ou guides CLI complètent la pratique, mais la série [Carnet Todo](/programmation/carnet-todo/) est autonome. Pour un second projet console du même niveau, enchaînez [Pendu](/programmation/pendu/) ou [Puissance 4](/programmation/puissance-4/).

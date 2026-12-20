---
title: "Carnet Todo en Python (4/6) — menu en ligne de commande"
description: "Carnet Todo en Python, partie 4 : menu en ligne de commande, boucle while, choix 1 à 5, et conversion d’un id avec int et ValueError, sur un carnet simple."
pubDate: 2026-03-29
heroImage: "../../assets/blog-heroes/python-boucles-for-while.webp"
faqSchema:
  - question: "Que faire si l'utilisateur tape des lettres pour un id ?"
    answer: "int() lève ValueError : affichez un message, continuez la boucle sans modifier le carnet."
  - question: "Ce chapitre sauvegarde-t-il le fichier JSON ?"
    answer: "Pas encore — la persistance arrive en partie 5, après chaque action ou à la sortie."
  - question: "Quelles options minimum dans le menu ?"
    answer: "Lister, ajouter, cocher/décocher, supprimer et quitter (choix 1 à 5) en boucle while."
series: Carnet Todo
seriesOrder: 4
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 3 — modèle"
    href: "/python-carnet-todo-3-modele-donnees/"
  - title: "Partie 5 — persistance"
    href: "/python-carnet-todo-5-persistance/"
categories:
  - "Python"
  - "Programmation"
  - "Carnet Todo"
  - "Projet"
---
Le [modèle](/python-carnet-todo-3-modele-donnees/) est prêt : il faut une **interface** texte claire qui appelle les bonnes fonctions et **affiche** les retours.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Boucle while</strong> autour d’un menu 1–5 : lister, ajouter, basculer ou supprimer par <code>id</code>, avec <code>int(input)</code> protégé par <code>try/except</code>.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-4-menu-cli.webp" alt="Menu Todo Python en ligne de commande" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Ids</h3><p><code>try/except ValueError</code> sur chaque <code>int(input)</code> d’id.</p></div>
<div class="gt-point"><h3>Boucle</h3><p>Option 5 quitte avec <code>break</code> sans laisser une exception remonter.</p></div>
<div class="gt-point"><h3>Modèle</h3><p>Réutilisez les fonctions du <a href="/python-carnet-todo-3-modele-donnees/">chapitre 3</a> sans dupliquer la logique JSON.</p></div>
</div>
</section>

## 1. Afficher la liste

```python
def afficher_liste(data):
    if not data["taches"]:
        print("(Aucune tâche.)")
        return
    for t in data["taches"]:
        case = "[x]" if t["fait"] else "[ ]"
        print(f"{t['id']:3} {case} {t['titre']}")
```

## 2. Menu principal

```python
def menu():
    print("\n--- Todo ---\n1. Lister\n2. Ajouter\n3. Cocher / décocher\n4. Supprimer\n5. Quitter")

def boucle(data, chemin):
    while True:
        menu()
        choix = input("Choix ? ").strip()
        if choix == "1":
            afficher_liste(data)
        elif choix == "2":
            titre = input("Titre ? ")
            if ajouter_tache(data, titre):
                print("Ajouté.")
            else:
                print("Titre vide.")
        elif choix == "3":
            try:
                tid = int(input("Id ? "))
            except ValueError:
                print("Id invalide.")
                continue
            if basculer_fait(data, tid):
                print("Mis à jour.")
            else:
                print("Id introuvable.")
        elif choix == "4":
            try:
                tid = int(input("Id à supprimer ? "))
            except ValueError:
                print("Id invalide.")
                continue
            if supprimer_tache(data, tid):
                print("Supprimé.")
            else:
                print("Id introuvable.")
        elif choix == "5":
            return
        else:
            print("Option inconnue.")
```

La **sauvegarde** arrive à la [partie 5](/python-carnet-todo-5-persistance/) : à chaque modification ou seulement au quit.

## Exercices

1. Ajoute une option **6** : afficher seulement les tâches **non faites**.
2. Raccourcis : accepter `l` pour lister, `q` pour quitter.
3. Après chaque action réussie, rappelle le **chemin** du fichier JSON utilisé.

## Suite

[Partie 5 — Quand sauvegarder : après chaque action ou à la sortie](/python-carnet-todo-5-persistance/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Validez le menu en session : id invalide, titre vide et option 5 avant la <a href="/python-carnet-todo-5-persistance/">partie 5</a> où vous brancherez la sauvegarde.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Lettres pour un id ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Attrapez ValueError et redemandez.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Sauvegarde ici ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non — chapitre 5.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Options du menu ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Cinq choix en while.</p></div></details></div></section>

---
layout: ../../layouts/EnPost.astro
title: "Hangman in Python (4/6): game loop and input checks"
description: "Use a while True game loop with clear win and loss exits, reject a bad or repeated letter, and play again without restarting the Python script."
updated: "2 November 2026"
faqSchema:
  - question: "Why while True rather than a for loop?"
    answer: "The number of turns depends on the letters found. You break as soon as the mask has no underscore left or lives drop to zero."
  - question: "How do you avoid a crash on an empty guess?"
    answer: "Keep validation inside demander_lettre_valide(). An inner loop runs until the player enters a single new letter from A to Z."
heroImage: "/images/illustrations/python-pendu-4-boucle-partie.webp"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>Hangman in Python (4/6): game loop and input checks</strong> — Use a while True game loop with clear win and loss exits, reject a bad or repeated letter, and play again without restarting the Python script.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-pendu-4-boucle-partie.webp" alt="Hangman in Python (4/6): game loop and input checks" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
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


Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

> **Direct answer (November 2026)** — Wrap each game in a `while True` loop and `break` on a win or a loss, and keep `demander_lettre_valide()` running until you get **one alphabetic letter that has never been guessed**.

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/programmation/pendu/">Hangman series</a> · Part 4/6 — game loop</nav>

You have the **building blocks** ([mask](/en/python-hangman-1-masked-word/), [file](/en/python-hangman-2-word-list/), [display](/en/python-hangman-3-display/)). You need a clean **loop** that chains turns until a win or a loss, without letting the program crash on a clumsy guess. This chapter sits in the [hangman project in Python](/programmation/pendu/) (the hub for the six-part path). Next: [part 5 — winning and losing](/en/python-hangman-5-win-or-lose/).

![Hangman game loop — teaching illustration](/images/illustrations/python-pendu-4-boucle-partie.webp)

## 1. A `while True` structure with `break`

```python
while True:
    afficher_etat(masque, vies, essayees)
    if "_" not in masque:
        print("You win!")
        break
    if vies <= 0:
        print("You lose! The word was:", secret)
        break

    lettre = demander_lettre_valide(essayees)
    # ... update masque / vies / essayees
```

`demander_lettre_valide` loops **internally** until it gets a **new** single letter.

## 2. The `demander_lettre_valide` function

```python
def demander_lettre_valide(essayees):
    while True:
        c = input("Letter? ").strip().upper()
        if len(c) != 1 or not c.isalpha():
            print("One letter only, A-Z.")
            continue
        if c in essayees:
            print("Already guessed.")
            continue
        return c
```

## 3. Playing again

After `break`, ask `Play again? (y/n)`. If the answer is yes, load a new word, reset the mask, lives and `essayees`, and start a **new** loop (or put the whole game in a function `jouer_une_partie()` called from an outer loop).

## Exercises

1. Count the **number of turns** (valid letters played) and print it at the end of the game.
2. Limit the secret word **length** to between 4 and 8 letters by filtering the loaded list.
3. **Hard mode**: only **5** lives — a `vies_initiales` parameter passed to `jouer_une_partie`.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Follow the steps in order, test each change, then use the links below to continue without skipping prerequisites.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Who is this tutorial for?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Beginners and improvers working through Hangman in Python (4/6): game loop and input checks step by step on Robot Éducatif.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Install everything at once?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — validate each step before moving on.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Where to get help?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Read the linked lessons below or use the question form at the end of the article.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Frequently asked questions</h2>
<div class="ac-grid">
<a href="/en/python-course/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python course</h3></a><a href="/en/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/en/smart-home/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart home hub</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Stay on topic</h3><p>Educational robotics, Python and smart-home guides on Robot Éducatif.</p></aside>

---
layout: ../../layouts/EnPost.astro
title: "Connect Four in Python: a six-chapter terminal game"
description: "Build Connect Four in the terminal: six Python chapters from a 6×7 grid and gravity to wins, draws and a full game with a random opponent — no Pygame."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/python-puissance-4-6-jeu-complet.webp"
faqSchema:
  - question: "Do I need Pygame for this Connect Four series?"
    answer: "No. Everything runs in the terminal with lists, loops and if statements — Python 3 only."
  - question: "What language are the script messages in?"
    answer: "French (Grille, Colonne) in the downloadable files; the Python logic is language-neutral and these pages explain steps in English."
  - question: "How long does the full series take?"
    answer: "Allow 20 to 40 minutes per chapter, six chapters in order."
---

The downloadable script is the same file as on the French page, so its messages stay in French.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>Six chapters</strong> build Connect Four in the terminal: 6×7 grid, display, turns, four-in-a-row win, draw, then a menu with a <strong>random legal opponent</strong> — one runnable script after each step.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-6-jeu-complet.webp" alt="Connect Four Python tutorial series" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

Two players drop tokens down columns. The first to line up four wins. You will write that game in Python 3, in the terminal, with no Pygame and no extra library.

You need to be comfortable with lists, `for` and `while` loops, and `if`. The series has six chapters. Each one ends with a script you can run, and the next chapter starts from that script.

The messages printed by the downloadable files are in French (`Grille`, `Colonne`, `Ton choix`). The Python is the same whatever language you read this in. The screenshots on chapters 1 and 6 show that French output, so you can compare your screen with the file.

Allow about 20 to 40 minutes per chapter. At the end of chapter 6 you can play two humans, or one human against an opponent that picks a legal column at random. That opponent does not look ahead.

## The six chapters

1. [The 6×7 grid](/en/python-connect-four-1-grid-setup/): empty cells, players 1 and 2, and why row 0 is the top.
2. [Display and gravity](/en/connect-four-python-2-display/): print the board and drop a token to the lowest free cell.
3. [Turns](/en/connect-four-python-3-turns/): read a column from the keyboard and switch player only after a legal drop.
4. [Four in a row](/en/connect-four-python-4-four-in-a-row/): count in four directions from the last token.
5. [A draw](/en/connect-four-python-5-draw/): a full board, and why the win is tested first.
6. [The full game](/en/connect-four-python-6-full-game/): a menu, quit with `q`, and a random opponent.

## What you can check

Run `python puissance4_chapitre_01.py`. You should see a 6 by 7 board created, the bottom row `[0, 0, 0, 1, 0, 0, 0]`, and `False` for a full board. If that line is different, the demo did not place the token in column index 3.

## Who this series is for

Pupils who finished the [beginner Python course](/en/python-course/) sections on lists and loops, or teachers who want a game-shaped project without installing graphics libraries. Each chapter is self-contained enough to grade: chapter 4 alone checks directional counting; chapter 6 checks input validation and menu flow.

Related hubs: [learn to code](/en/learn-to-code/), [Hangman](/en/python-hangman-course/), [Battleship](/en/python-battleship-course/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Start with <a href="/en/python-connect-four-1-grid-setup/">chapter 1</a> and work through to <a href="/en/connect-four-python-6-full-game/">chapter 6</a> in order — each script is a milestone you can run and show in class.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Need Pygame?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — terminal and Python 3 only.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Message language?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>French in the files; lessons here are in English.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Time per chapter?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>About 20–40 minutes each.</p></div></details></div></section>


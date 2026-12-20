---
layout: ../../layouts/EnPost.astro
title: "Hangman in Python, six chapters"
description: "Build Hangman in the terminal: masked word, word list, display, game loop, win or lose, then the finished project — six Python chapters for beginners."
updated: "19 December 2026"
heroImage: "/images/illustrations/python-pendu-6-projet-complet.webp"
faqSchema:
  - question: "Do I need a robot for this course?"
    answer: "No. A computer with Python 3 is enough. Each chapter adds one piece of the game."
  - question: "Can I start at chapter 3?"
    answer: "Only if the masked word and the word file from chapters 1 and 2 already run on your machine."
  - question: "Does Hangman use a graphical window?"
    answer: "No. The game stays in the terminal to focus on strings, files and control flow."
  - question: "What should I complete first?"
    answer: "The beginner Python lessons on variables, conditions, loops and text files."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>Six chapters</strong> build terminal Hangman: masked word, load a dictionary file, render guesses, run the loop, detect win or lose, then ship the complete script. No Pygame — only Python 3.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-pendu-6-projet-complet.webp" alt="Hangman Python tutorial series" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

1. [Brief and masked word](/en/python-hangman-1-masked-word/)
2. [Words from a file](/en/python-hangman-2-word-list/)
3. [Display and letters](/en/python-hangman-3-display/)
4. [The game loop](/en/python-hangman-4-game-loop/)
5. [Win or lose](/en/python-hangman-5-win-or-lose/)
6. [The complete project](/en/python-hangman-6-complete/)

Start with the [development environment](/en/python-development-environment/) if Python is not installed yet. Other projects: [Battleship](/en/python-battleship-course/), [todo notebook](/en/python-todo-course/), [Connect Four](/en/connect-four-python/).

## Level, time and classroom notes

- **Level**: beginner Python 3.10+ (variables, `if`, loops, text files). **Time**: about 45–60 minutes per chapter, 5–6 hours total, ages 11–14.
- **Chapter 2** is the first file I/O many pupils meet. Use a short UTF-8 word list you control (about 20–50 words, no offensive entries).
- **Chapter 4** suits a live demo: each wrong letter updates the mask immediately.
- **Chapter 5**: keep the win test strict (`set(word) <= guessed`) so repeated guesses cannot count as progress.

Compared to [Connect Four](/en/connect-four-python/), Hangman stresses strings and sets rather than 2D grids.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Finish chapters 1–2 before allowing copy-paste from chapter 6.</strong> The word-file loader is the skill pupils reuse in every later project.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Need a robot?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — Python 3 on a computer only.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Start at chapter 3?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Only if chapters 1–2 already run locally.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Graphics?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Terminal only — no windowed UI.</p></div></details></div></section>
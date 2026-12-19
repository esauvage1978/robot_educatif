---
layout: ../../layouts/EnPost.astro
title: "Battleship in Python, six chapters"
description: "Terminal Battleship in six chapters: brief, grid, ship placement, shots, sunk detection and the complete game—lists, loops and functions practice."
updated: "19 December 2026"
heroImage: "/images/illustrations/python-bataille-navale-1-cahier-des-charges.webp"
faqSchema:
  - question: "Which chapter places the ships?"
    answer: "Chapter 3. Chapters 1 and 2 only define the data and print the grid."
  - question: "Does the game use a graphical window?"
    answer: "No. Everything prints in the terminal, so the lessons stay on lists, loops and functions."
  - question: "What level is required?"
    answer: "Beginner Python: loops, functions and two-dimensional lists."
  - question: "Can two players share one keyboard?"
    answer: "The final chapter describes hot-seat play with hidden grids in the terminal."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>Six chapters to code <strong>Battleship in the terminal</strong>: specify grid rules, render boards, place ships legally, register hits, detect sunk ships, then loop until victory. No graphics library—only Python structures pupils already met in the [beginner course](/en/python-course/).</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-bataille-navale-1-cahier-des-charges.webp" alt="Battleship grid on paper beside a terminal sketch" width="960" height="540" /></figure>
</section>

1. [Brief](/en/python-battleship-1-brief/)
2. [Grid and display](/en/python-battleship-2-grid-display/)
3. [Placing the ships](/en/python-battleship-3-placing-ships/)
4. [Shots and marks](/en/python-battleship-4-shots/)
5. [Sunk, and the win](/en/python-battleship-5-sunk-and-win/)
6. [The complete game](/en/python-battleship-6-complete-game/)

Related courses: [Hangman](/en/python-hangman-course/), [todo notebook](/en/python-todo-course/), [the beginner Python path](/en/python-course/).

## What you practise

- **Chapter 3**: a misplaced ship produces overlap and out-of-bounds errors the pupil must read and fix.
- **Chapter 4**: indexing on a 10×10 nested list (`grid[row][col]`) with no NumPy.
- **Chapter 5**: per-ship state (hit segments, sunk flag), which prepares for classes later.
- Compared with the [todo notebook](/en/python-todo-course/), Battleship stresses coordinates and turn loops instead of JSON files.

## Level and time

Beginner Python 3.10+ is enough (loops, functions, lists). Count roughly 1 hour per chapter for 12–14 year olds, 6–8 hours in total.

## Classroom tips

- Print blank 10×10 grids for pupils who struggle to picture nested lists.
- For assessment, ask for chapters 1–4 only, run against a fixed `random.seed()` so results are reproducible.
- Chapter 6 offers an optional bonus: validating two-player input (`A1`–`J10`).
- Keep one reference implementation private until after chapter 5; copying a finished game skips the sunk-detection exercise.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p><strong>Play chapter 2 on paper before coding chapter 3.</strong> When placement rules are clear, the rest is disciplined loop and function work—excellent preparation for the planner or battleship-adjacent algorithms.</p>
</section>

## Frequently asked questions

### Which chapter places the ships?

Chapter 3, after the grid prints reliably in chapter 2.

### Does the game need Pygame?

No. stdout only.

### How big is the grid?

The brief fixes a classic size; extensions can resize in chapter 6.

### Is there an AI opponent?

The published chapters focus on two human grids; AI is a common stretch goal.
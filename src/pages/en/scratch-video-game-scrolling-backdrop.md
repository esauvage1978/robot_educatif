---
layout: ../../layouts/EnPost.astro
title: "Scratch: scroll a backdrop with the arrow keys"
description: "Part 1: draw a floor wider than the stage, then move it by 5 pixels with the arrow keys, three variables and a stop at each end."
updated: "12 November 2026"
faqSchema:
  - question: "Who is this tutorial for?"
    answer: "Beginners and improvers working through Scratch: scroll a backdrop with the arrow keys step by step on Robot Éducatif."
  - question: "Install everything at once?"
    answer: "No — validate each step before moving on."
  - question: "Where to get help?"
    answer: "Read the linked lessons below or use the question form at the end of the article."
heroImage: "/images/blog/lot11/scratch-3-interface.webp"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>Scratch: scroll a backdrop with the arrow keys</strong> — Part 1: draw a floor wider than the stage, then move it by 5 pixels with the arrow keys, three variables and a stop at each end.</p>
</div><div class="ans-i"><img src="/images/blog/lot11/scratch-3-interface.webp" alt="Scratch: scroll a backdrop with the arrow keys" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Things to check before you continue</h2>
<ul>
<li>Read the prerequisites for this lesson</li>
<li>Try a minimal version before the full project</li>
<li>Keep a backup copy of your files</li>
</ul>
</section>


This is the first part of a series. It builds the floor of a game and scrolls it with the arrow keys. The character, the platforms and the jump are not on this page.

## 1. Before you start

[Install mBlock 5](/en/install-mblock-5-windows/), or open [Scratch](https://scratch.mit.edu/). You should already know the stage, the sprite and the block categories: [mBlock 5 interface](/en/first-steps-mblock-5/). The [square activity](/en/scratch-activity-square/) is a first script on one sprite.

Several scripts can live on the same sprite, and they run at the same time. The script area shows the object you have selected.

## 2. Draw a floor wider than the stage

The floor is a **sprite**, not a backdrop. The backdrop has no **Motion** category, so it cannot change x.

1. In **Sprites**, click **add**, then **Paint**.
2. Draw a tile whose top is one colour for the whole path.
3. If there are several pieces, **convert to bitmap** and then **vectorise** so they become one costume. In the English editor the second command is often under the bitmap tools; use the command that merges the selection into one shape.
4. Duplicate the tile (Ctrl+C, Ctrl+V), line up five copies, select all (Ctrl+A) and merge again.
5. Shift that block to the right edge of the paint area and add another tile. In the original walk-through the width then read 841 pixels. Read the number on your screen: that is yours.
6. Repeat until the costume is at least 7,000 pixels wide. The Scratch stage is 480 pixels wide. A shorter floor has almost nothing to scroll.

## 3. The program

The stage runs from x = −240 to x = 240. The sprite’s x is the centre of the costume. Right arrow: the floor moves 5 pixels to the left. Left arrow: the opposite.

### Three variables

In **Variables**, create three variables **for this sprite only**:

- `decor_largeur`: the width you read in the costume editor;
- `decor_debut`: the starting x;
- `decor_fin`: the ending x.

When the green flag is clicked:

1. set `decor_largeur` to that width (7,000 in the example);
2. set `decor_debut` to `(decor_largeur / 2) − 240`;
3. set `decor_fin` to `240 − (decor_largeur / 2)`;
4. go to x: `decor_debut`, y: 0.

With 7,000, the start is 3,260 and the end is −3,260. The left edge of the costume then lines up with the left edge of the stage. This sum was not replayed in Scratch for this update. If the floor does not start on the left, the sign or the width you read does not match the costume.

### Arrows and limits

The **and** block runs the move only when both tests are true. Inside **forever**:

- if **right arrow pressed** and **x position > decor_fin**, **change x by −5**;
- if **left arrow pressed** and **x position < decor_debut**, **change x by 5**.

Check: green flag, the floor is on the left. Right arrow shifts it, then it stops when x reaches `decor_fin`. Left arrow brings it back and stops at `decor_debut`.

## 4. Next

Open examples on [Scratch](https://scratch.mit.edu/). On this site: [the square](/en/scratch-activity-square/), [install mBlock 5](/en/install-mblock-5-windows/), [first mBot program](/en/first-mbot-program/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Follow the steps in order, test each change, then use the links below to continue without skipping prerequisites.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Who is this tutorial for?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Beginners and improvers working through Scratch: scroll a backdrop with the arrow keys step by step on Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Install everything at once?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — validate each step before moving on.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Where to get help?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Read the linked lessons below or use the question form at the end of the article.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Frequently asked questions</h2>
<div class="ac-grid">
<a href="/en/python-course/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python course</h3></a>
<a href="/en/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/en/smart-home/getting-started/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart home start</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Stay on topic</h3><p>Educational robotics, Python and smart-home guides on Robot Éducatif.</p></aside>


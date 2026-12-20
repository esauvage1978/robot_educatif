---
heroImage: "/images/lot10/puissance4-ch6-terminal-session.webp"
faqSchema:
  - question: "¿Textos en francés?"
    answer: "Sí en el archivo descargable, igual que la versión francesa."
  - question: "¿Descarga?"
    answer: "puissance4_chapitre_06.py en /downloads/puissance4/."
  - question: "¿Capítulos previos?"
    answer: "Recomendados para entender; el cap. 6 reúne todo."
layout: ../../layouts/EsPost.astro
title: "Conecta 4 en Python, capítulo 6: la partida completa"
description: "Conecta 4 en la terminal entre dos personas o contra un rival que elige al azar una columna libre."
updated: "11 November 2026"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><code>puissance4_chapitre_06.py</code>: menú a dos jugadores o <strong>humano vs IA aleatoria</strong>.</p>
</div><div class="ans-i"><img src="/images/lot10/puissance4-ch6-terminal-session.webp" alt="Sesión de terminal del capítulo 6 de Conecta 4 en Python" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Puntos clave</h2><ul><li><strong>Menú</strong>: <code>1</code> dos humanos, <code>2</code> humano (X) vs columna aleatoria (O).</li><li>La <strong>IA</strong> solo elige entre columnas que aún aceptan fichas.</li><li><strong>q</strong> abandona la partida en tu turno.</li><li>Mismo orden que el cap. 5: <strong>victoria</strong>, luego <strong>tablas</strong>, luego turno.</li></ul></section>

Este capítulo es la partida que puedes pasar a otra persona. Reutiliza el tablero, la gravedad, la victoria y las tablas. Añade un menú y un rival.

Al principio el programa pide el modo. `1` son dos personas en el mismo teclado. `2` eres tú como X contra un rival como O. `q` sale. El rival mira las columnas que `colonne_jouable` todavía acepta y elige una con `random.choice`. No bloquea y no construye su propia línea. Una columna libre al azar basta para probar las reglas. Un rival minimax sería otro proyecto.

En tu turno, `q` abandona la partida. Una columna llena se rechaza y la pregunta se repite. Después de una caída válida el programa comprueba la victoria, luego las tablas, y después cambia de lado. Cuando le toca al rival no hay pregunta: la columna se elige y se imprime.

![Capítulo 6: modo 2, la persona juega la columna 4 y el rival aleatorio también juega la columna 4.](/images/lot10/puissance4-ch6-terminal-session.webp)

*Ejecución real de `puissance4_chapitre_06.py`. La columna del rival cambia en cada partida (elección aleatoria).*

## Cómo ejecutarlo

```text
python puissance4_chapitre_06.py
```

Elige `2`, juega la columna `4` y comprueba que aparece una O en una columna que no estaba llena. Después completa cuatro X y comprueba que la partida se detiene con tu victoria.

## Lo que este juego no hace

No guarda una puntuación, no colorea las fichas y no te impide ayudar al rival. Son ampliaciones, no reglas que falten.

## Ampliaciones

1. Al final, pregunta si se juega otra partida sin reiniciar el programa.
2. Imprime las columnas libres antes de que elija el rival.
3. Sustituye `random.choice` por una función que juegue la columna ganadora cuando exista y, si no, elija al azar.

## El script

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 6/6 : menu, deux humains ou Humain (X) vs IA aleatoire (O).
Lancer : python puissance4_chapitre_06.py
"""

import random

VIDE = 0
J1 = 1
J2 = 2
LIGNES = 6
COLONNES = 7
SYM = {0: ".", 1: "X", 2: "O"}


def nouvelle_grille():
    return [[VIDE for _ in range(COLONNES)] for _ in range(LIGNES)]


def afficher_grille(grille):
    print("  " + " ".join(str(c + 1) for c in range(COLONNES)))
    for ligne in grille:
        print("  " + " ".join(SYM[cell] for cell in ligne))


def colonne_jouable(grille, col):
    return 0 <= col < COLONNES and grille[0][col] == VIDE


def jouer_colonne(grille, col, joueur):
    if not colonne_jouable(grille, col):
        return False
    for ligne in range(LIGNES - 1, -1, -1):
        if grille[ligne][col] == VIDE:
            grille[ligne][col] = joueur
            return True
    return False


def ligne_du_dernier_pion(grille, col):
    for ligne in range(LIGNES - 1, -1, -1):
        if grille[ligne][col] != VIDE:
            return ligne
    return -1


def grille_pleine(grille):
    return all(grille[0][c] != VIDE for c in range(COLONNES))


def compte_direction(grille, ligne, col, joueur, dl, dc):
    n = 0
    l, c = ligne, col
    while 0 <= l < LIGNES and 0 <= c < COLONNES and grille[l][c] == joueur:
        n += 1
        l += dl
        c += dc
    return n


def victoire(grille, ligne, col, joueur):
    for dl, dc in [(0, 1), (1, 0), (1, 1), (1, -1)]:
        total = (
            compte_direction(grille, ligne, col, joueur, dl, dc)
            + compte_direction(grille, ligne, col, joueur, -dl, -dc)
            - 1
        )
        if total >= 4:
            return True
    return False


def demander_colonne():
    while True:
        raw = input(f"Colonne (1-{COLONNES}) ou q pour quitter ? ").strip().lower()
        if raw == "q":
            return None
        try:
            c = int(raw)
        except ValueError:
            print("Entre un nombre entier.")
            continue
        if 1 <= c <= COLONNES:
            return c - 1
        print("Hors plage.")


def choix_ia(grille):
    jouables = [c for c in range(COLONNES) if colonne_jouable(grille, c)]
    return random.choice(jouables)


def sym(joueur):
    return "X" if joueur == J1 else "O"


def partie_deux_humains():
    grille = nouvelle_grille()
    joueur = J1
    while True:
        afficher_grille(grille)
        print(f"Joueur {sym(joueur)}")
        col = demander_colonne()
        if col is None:
            print("Partie abandonnee.")
            return
        if not jouer_colonne(grille, col, joueur):
            print("Colonne pleine.")
            continue
        ligne = ligne_du_dernier_pion(grille, col)
        if victoire(grille, ligne, col, joueur):
            afficher_grille(grille)
            print(f"Joueur {sym(joueur)} a gagne !")
            return
        if grille_pleine(grille):
            afficher_grille(grille)
            print("Match nul.")
            return
        joueur = J2 if joueur == J1 else J1


def partie_vs_ia():
    grille = nouvelle_grille()
    joueur = J1
    while True:
        afficher_grille(grille)
        if joueur == J1:
            print("Toi = X")
            col = demander_colonne()
            if col is None:
                print("Abandon.")
                return
        else:
            col = choix_ia(grille)
            print(f"IA (O) joue la colonne {col + 1}")
        if not jouer_colonne(grille, col, joueur):
            if joueur == J1:
                print("Colonne pleine.")
            continue
        ligne = ligne_du_dernier_pion(grille, col)
        if victoire(grille, ligne, col, joueur):
            afficher_grille(grille)
            if joueur == J1:
                print("Tu as gagne !")
            else:
                print("L'IA a gagne.")
            return
        if grille_pleine(grille):
            afficher_grille(grille)
            print("Match nul.")
            return
        joueur = J2 if joueur == J1 else J1


def main():
    print("1 = Deux humains   2 = Toi (X) contre IA (O)")
    choix = input("Ton choix ? ").strip()
    if choix == "2":
        partie_vs_ia()
    else:
        partie_deux_humains()


if __name__ == "__main__":
    main()
```

## Descarga

**[puissance4_chapitre_06.py](/downloads/puissance4/puissance4_chapitre_06.py)**

## Serie

[Los seis capítulos](/es/conecta-4-python/). [Capítulo 5 — tablas](/es/conecta-4-python-5-tablas/).
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Juegue el modo 2 hasta ganar una vez para validar la serie.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Textos en francés?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>El <code>.py</code> descargable conserva literales de consola en francés; la lógica coincide con esta guía.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Descarga?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>puissance4_chapitre_06.py en /downloads/puissance4/.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Capítulos previos?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Recomendados para entender; el cap. 6 reúne todo.</p></div></details></div></section>


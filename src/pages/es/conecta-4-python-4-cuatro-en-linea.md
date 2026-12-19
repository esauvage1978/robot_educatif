---
heroImage: "/images/illustrations/python-puissance-4-4-quatre-alignes.webp"
faqSchema:
  - question: "¿Textos en francés?"
    answer: "Sí en el archivo descargable, igual que la versión francesa."
  - question: "¿Descarga?"
    answer: "puissance4_chapitre_04.py en /downloads/puissance4/."
  - question: "¿Capítulos previos?"
    answer: "Recomendados para entender; el cap. 6 reúne todo."
layout: ../../layouts/EsPost.astro
title: "Conecta 4 en Python, capítulo 4: cuatro en línea"
description: "Detectar una victoria desde la última ficha: horizontal, vertical y las dos diagonales."
updated: "11 November 2026"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><code>quatre_alignes</code> comprueba horizontal, vertical y diagonales.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-4-quatre-alignes.webp" alt="Detección de cuatro fichas alineadas en Conecta 4" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Puntos clave</h2><ul><li>Prueba en <strong>cuatro direcciones</strong> desde la última casilla ocupada.</li><li>Cuenta solo fichas del <strong>mismo jugador</strong>.</li><li>Llama a <code>victoire</code> <strong>antes</strong> de cambiar de turno.</li><li>Tablas y tablero lleno: <a href="/es/conecta-4-python-5-tablas/">capítulo 5</a>.</li></ul></section>

Después de una caída válida solo se mira la casilla que acaba de cambiar. Una victoria son cuatro fichas de ese jugador seguidas. Los cuatro ejes son horizontal, vertical y las dos diagonales.

`compte_direction(grille, ligne, col, joueur, dl, dc)` cuenta las fichas consecutivas de `joueur` desde `(ligne, col)` con el paso `(dl, dc)`. Se detiene en el borde o ante un valor distinto. La casilla de salida cuenta.

Un eje completo es la cuenta en una dirección más la cuenta en la dirección opuesta, menos 1, porque la casilla de salida se contó dos veces. Si el total es al menos 4, el jugador ha ganado. Lo opuesto de `(dl, dc)` es `(-dl, -dc)`.

Llama a la prueba después de que `jouer_colonne` devuelva `True`, y antes de cambiar de jugador. Si cambias antes, felicitas a la persona equivocada.

La prueba automática del capítulo construye una línea horizontal de cuatro y espera que `victoire` sea verdadera. En vertical o en diagonal es la misma función con otro paso.

## Qué debes ver

La prueba indica que la línea horizontal se reconoce. Después pueden jugar dos personas. Quien completa cuatro detiene la partida. Tres fichas en una columna no deben detenerla.

## Ejercicios

1. Escribe una prueba que apile cuatro O en una columna y espere la victoria.
2. Coloca cuatro fichas a mano en una diagonal y comprueba `victoire`.
3. Si la fila de la última ficha es −1, la caída falló. En ese caso no llames a `victoire`.

## El script

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 4/6 : detection de 4 alignes + partie interactive avec victoire.
Lancer : python puissance4_chapitre_04.py
"""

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
        raw = input(f"Colonne (1-{COLONNES}) ? ").strip()
        try:
            c = int(raw)
        except ValueError:
            print("Entre un nombre entier.")
            continue
        if 1 <= c <= COLONNES:
            return c - 1
        print("Hors plage.")


def sym(joueur):
    return "X" if joueur == J1 else "O"


def test_auto_horizontal():
    g = nouvelle_grille()
    for c in range(4):
        assert jouer_colonne(g, c, J1)
    ligne = ligne_du_dernier_pion(g, 3)
    assert victoire(g, ligne, 3, J1)
    print("Test auto : 4 X en ligne horizontale — OK")


def partie_avec_victoire():
    grille = nouvelle_grille()
    joueur = J1
    while True:
        afficher_grille(grille)
        print(f"Joueur {sym(joueur)}")
        col = demander_colonne()
        if not jouer_colonne(grille, col, joueur):
            print("Colonne pleine.")
            continue
        ligne = ligne_du_dernier_pion(grille, col)
        if victoire(grille, ligne, col, joueur):
            afficher_grille(grille)
            print(f"Joueur {sym(joueur)} a gagne !")
            break
        joueur = J2 if joueur == J1 else J1


if __name__ == "__main__":
    test_auto_horizontal()
    print("\nPartie a deux (Ctrl+C pour arreter) :\n")
    partie_avec_victoire()
```

## Descarga

**[puissance4_chapitre_04.py](/downloads/puissance4/puissance4_chapitre_04.py)**

## Siguiente

[Capítulo 5 — tablas](/es/conecta-4-python-5-tablas/).
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Pruebe victoria horizontal y diagonal antes del juego completo.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Textos en francés?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>El <code>.py</code> descargable conserva literales de consola en francés; la lógica coincide con esta guía.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Descarga?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>puissance4_chapitre_04.py en /downloads/puissance4/.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Capítulos previos?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Recomendados para entender; el cap. 6 reúne todo.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>


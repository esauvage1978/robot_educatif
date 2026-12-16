# Guide 10 ans (rang 3 du top GSC 28 j) — finitions catalogue sur le modèle robot-enfant-4-ans (validé le 07/12/2026).
STEPS = [
    'cta_pick',                                   # A12 « Notre choix » : bouton icône + 2 lignes
    'picks_b1',                                   # B1 « Comparatif rapide avec offres » (cartes Notre choix, comme 4 ans / 12 ans)
    ('table_b1', dict(h2_id='fiches-techniques-comparées-données-fabricant')),  # B1 fiches techniques
    'faq',                                        # A1 titre + A17 FAQ
    'readalso',                                   # C5 : images, doublons
    ('toc_add', dict(after_label='Enchaîner vers le collège', items=[('gsc-intent-conclusion-title', 'Notre conclusion'), ('gt-faq-title', 'FAQ, questions fréquentes')])),
]

# Détecteur de fuite d'eau FR : le lien « Composant principal » menait à un kit voiture ELEGOO (cible /go/ partagée, inchangée).
# Lien retiré ; la phrase, qui annonçait un lien affilié disparu, ne garde que le nom du composant, tel qu'il figure dans la page.
STEPS = [
    ('unlink_go', dict(slugs=['az-fr-264976a28e'])),
    ('reword', dict(
        old='Composant principal : rechercher « module capteur niveau eau analogique Arduino » chez le vendeur (lien affilié, prix et disponibilité à vérifier).',
        new='Composant principal : module capteur niveau eau analogique Arduino.')),
]

# Comparaison build vs prod (curl)

Pages testées : 34
Match strict texte : 2

## Pilotes

### `/`
- Texte identique : **False**
- Prix uniquement en prod : ['1 000 €', '1 000 €', '1 000 €', '1 000 €', '200 €', '200 €', '200 €', '200 €', '500 €', '500 €']

### `/robot-enfant-4-ans/`
- Texte identique : **True**

### `/domotique/test-homey-pro-deballage-installation/`
- Texte identique : **True**

### `/quel-robot-acheter-enfant-8-ans-guide-achat/`
- Texte identique : **False**
- Prix uniquement en prod : ['1 000 €', '1 000 €', '1 000 €', '1 000 €', '115 €', '115 €', '115 €', '127 €', '127 €', '149,99 €', '149,99 €', '149,99 €']

## Note

Le dépôt `main` actuel ne génère que ~198 pages (pas les ~3334 de la prod) et des gabarits article sans `gt-wrap` : l’écart de texte hors pilotes owner est attendu tant que le HTML pré-massxf n’est pas celui de la prod.
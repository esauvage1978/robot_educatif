import assert from 'node:assert/strict';
import fs from 'node:fs';
import { lireRegistre, partenairesPublies } from '../public/cron/partenaires-md.mjs';
import { etiquettePartenaire, descriptionPartenaire } from '../src/data/partenaires/partnerBlurbs.mjs';
import { categoriePartenaire } from '../src/data/partenaires/partnerEditorial.mjs';

const PUBLIES = partenairesPublies(lireRegistre(fs.readFileSync(new URL('../PARTENAIRES.md', import.meta.url), 'utf8')));

const INTERDIT = /robots et maison connectée|Robots & maison connectée|produits tech liés à nos thèmes/i;

for (const p of PUBLIES) {
	const tag = etiquettePartenaire(p, 'fr');
	const desc = descriptionPartenaire(p, 'fr', 'France');
	assert.ok(!INTERDIT.test(tag), `${p.slug}: tag interdit: ${tag}`);
	assert.ok(!INTERDIT.test(desc), `${p.slug}: desc interdit`);
}

const heroFr = PUBLIES.find((x) => x.slug === 'hero-wars-france');
assert.ok(heroFr, 'hero-wars-france publié');
assert.equal(categoriePartenaire(heroFr), 'gaming');
assert.equal(etiquettePartenaire(heroFr, 'fr'), 'Jeux vidéo & gaming');
assert.match(descriptionPartenaire(heroFr, 'fr', 'France'), /Nexters|Hero Wars/i);
assert.doesNotMatch(descriptionPartenaire(heroFr, 'fr', 'France'), INTERDIT);

const heroDe = PUBLIES.find((x) => x.slug === 'hero-wars-germany');
assert.ok(heroDe);
assert.equal(heroFr.groupe, 'hero-wars');
assert.equal(heroDe.groupe, 'hero-wars');

console.log(`verify-partner-editorial: ${PUBLIES.length} partenaires OK`);
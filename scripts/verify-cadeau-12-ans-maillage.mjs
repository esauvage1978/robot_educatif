#!/usr/bin/env node
/**
 * Liste les liens entrants/sortants ajoutés pour la page cadeau robot 12 ans.
 */
const pages = {
	fr: {
		url: '/cadeau-robot-enfant-12-ans/',
		out: [
			'/quel-robot-acheter-enfant-12-ans-guide-achat/',
			'/cadeau-robot-enfant-10-ans/',
			'/cadeau-robot-enfant-8-ans/',
			'/robot-educatif-cadeau-noel-2026/',
			'/cadeau-geek-ado-programmation/',
			'/go/az-fr-1aa86e758c/',
			'/go/az-fr-501904de2c/',
			'/go/az-fr-7dc730fd5d/',
		],
		in: [
			'/quel-robot-acheter-enfant-12-ans-guide-achat/',
			'/cadeau-robot-enfant-8-ans/',
			'/cadeau-robot-enfant-10-ans/',
			'/robot-educatif-cadeau-noel-2026/',
			'/cadeau-geek-ado-programmation/',
		],
	},
	en: {
		url: '/en/robot-gift-for-a-12-year-old/',
		out: [
			'/en/best-robot-for-a-12-year-old/',
			'/en/robot-gift-for-a-10-year-old/',
			'/en/robot-gift-for-an-8-year-old/',
			'/en/educational-robot-christmas-gifts-2026/',
			'/en/programming-gifts-for-teens/',
			'/go/az-us-aa0fb23b7b/',
			'/go/az-us-cc2c150156/',
			'/go/az-us-19d260b107/',
		],
		in: [
			'/en/best-robot-for-a-12-year-old/',
			'/en/robot-gift-for-an-8-year-old/',
			'/en/robot-gift-for-a-10-year-old/',
			'/en/programming-gifts-for-teens/',
		],
	},
	de: {
		url: '/de/roboter-geschenk-12-jahre/',
		out: [
			'/de/lernroboter-12-jahre/',
			'/de/lernroboter-weihnachtsgeschenke-2026/',
			'/go/az-de-4ea6c3bb28/',
			'/go/az-de-9884d8cb8a/',
			'/go/az-de-eac07b1bad/',
		],
		in: ['/de/lernroboter-12-jahre/', '/de/lernroboter-weihnachtsgeschenke-2026/'],
	},
	it: {
		url: '/it/regalo-robot-12-anni/',
		out: [
			'/it/robot-programmabile-12-anni/',
			'/it/regalo-natale-robot-educativo-2026/',
			'/go/az-it-9c79b7f2c0/',
			'/go/az-it-85761b67ea/',
			'/go/az-it-387223dbae/',
		],
		in: ['/it/robot-programmabile-12-anni/'],
	},
	es: {
		url: '/es/regalo-robot-12-anos/',
		out: [
			'/es/robot-programable-12-anos/',
			'/es/regalo-navidad-robot-educativo-2026/',
			'/go/az-es-995228ebcb/',
			'/go/az-es-a9cfd739c1/',
			'/go/az-es-f050c6af88/',
		],
		in: ['/es/robot-programable-12-anos/'],
	},
	nl: {
		url: '/nl/robot-cadeau-12-jaar/',
		out: [
			'/quel-robot-acheter-enfant-12-ans-guide-achat/',
			'/en/best-robot-for-a-12-year-old/',
			'/nl/kerstcadeau-leerrobot-2026/',
			'/go/az-nl-0dd3b05ed2/',
			'/go/az-nl-abd2f5377c/',
			'/go/az-nl-392c2d8bac/',
		],
		in: [],
	},
};

for (const [lang, { url, in: inbound, out }] of Object.entries(pages)) {
	console.log(`\n=== ${lang.toUpperCase()} ${url} ===`);
	console.log('Sortants:', out.join(', '));
	console.log('Entrants:', inbound.length ? inbound.join(', ') : '(aucun déclaré ici)');
}
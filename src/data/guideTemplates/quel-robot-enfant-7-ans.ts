import type { GuideTemplate } from './types';

/** Gabarit du guide 7 ans. Fiches reprises des ProductBox existants, dont le lien Cultura du catalogue pour la souris Code & Go. */
export const guideRobotEnfant7Ans: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: "Guides d'achat", href: '/categorie/guide/' },
		{ label: 'Quel robot choisir pour un enfant de 7 ans ?' },
	],
	h1: 'Quel robot choisir pour un enfant de 7 ans ?',
	lede:
		"À 7 ans, la vraie question n'est pas « quel est le meilleur robot ? » mais « mon enfant est-il prêt à lâcher les flèches pour passer aux blocs ? ». C'est l'âge du CE1 : la lecture devient fluide, l'enfant enchaîne des consignes plus longues et commence à corriger seul une erreur.",
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/blog-thumbnails/quel-robot-acheter-enfant-7-ans-guide-achat.webp',
		srcSmall: '/images/blog-thumbnails/quel-robot-acheter-enfant-7-ans-guide-achat.webp',
		width: 1200,
		height: 800,
		alt: 'Illustration du guide d’achat : quel robot éducatif pour un enfant de 7 ans',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Si votre enfant lit encore difficilement ou se lasse vite, restez sur un robot à flèches : <strong>Botley 2.0</strong> ou la souris <strong>Code &amp; Go</strong>. S'il réclame la tablette, <strong>Codey Rocky</strong> est le premier robot Scratch sans montage. S'il démonte tout, le <strong>mBot</strong> se monte à deux, même si le fabricant le conseille à partir de 8 ans.",
		ctaLabel: 'Découvrir les modèles',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Les 4 questions à se poser',
	points: [
		{ icon: 'screen', title: 'Écran ou pas écran ?', text: "Un robot sans écran reste très formateur à 7 ans : il oblige à anticiper tout le trajet avant d'appuyer sur « go ». Un robot sur tablette ou ordinateur ouvre davantage de possibilités, avec un adulte pour les premières séances." },
		{ icon: 'puzzle', title: 'Prêt à jouer ou à monter ?', text: "Botley, Code & Go et Codey Rocky roulent tout de suite. Le mBot se monte en un quart d'heure environ avec le tournevis fourni, accompagné." },
		{ icon: 'clock', title: "Combien d'années d'usage ?", text: "En cas d'hésitation, prenez le robot qui pourra encore servir dans deux ans (Codey Rocky ou mBot) plutôt qu'un robot terminé à Pâques." },
		{ icon: 'learn', title: 'Quel matériel autour ?', text: "Pour le mBot, prévoyez des piles AA ou une batterie, et un ordinateur ou une tablette pour mBlock." },
	],
	productsTitle: 'Quatre robots, selon le profil de l’enfant',
	productsIntro: "Les fiches reprennent la sélection déjà publiée sur cette page. Le prix du jour s'affiche lorsqu'un relevé de moins de 24 h est disponible.",
	products: [
		{
			id: 'botley-2', name: 'Botley 2.0', kicker: 'Learning Resources · meilleur sans écran à 7 ans',
			asin: 'B083T58PKM', ean: '0765023029383',
			image: '/images/products/botley-2.webp', imageAlt: 'Robot Botley 2.0 de Learning Resources avec sa télécommande à flèches',
			imageWidth: 600, imageHeight: 600,
			forWho: "L'enfant qui lit encore avec difficulté ou aime les jeux de plateau, et pour qui vous voulez rester sans écran.",
			strengths: "Aucun écran, programmation à la télécommande, prêt à jouer dès l'ouverture, détection d'obstacle et suivi de ligne, défis progressifs grâce aux cartes de codage.",
			toKnow: "Si l'enfant maîtrise déjà les séquences et réclame « plus dur », visez plutôt un robot en blocs.",
		},
		{
			id: 'code-and-go', name: 'Code & Go, la souris robot', kicker: 'Learning Resources · petit budget',
			asin: 'B01A5YMCH4', ean: '0765023028317',
			image: '/images/products/code-and-go-souris.webp', imageAlt: 'Souris robot Code & Go de Learning Resources avec son labyrinthe modulable',
			imageWidth: 600, imageHeight: 600,
			forWho: "Petit budget, jeu à plusieurs, premier contact avec la notion d'algorithme.",
			strengths: "Programmation par boutons, sans appli, labyrinthe modulable et cartes défis, se joue très bien à plusieurs.",
			toKnow: "Un enfant déjà à l'aise ira plus loin avec Botley ou un premier robot Scratch.",
			partners: [{ label: 'Cultura', url: 'https://www.awin1.com/cread.php?awinmid=113876&awinaffid=3126073&ued=https%3A%2F%2Fwww.cultura.com%2Fp-robot-souris-code-go-10951811.html', mid: '113876' }],
		},
		{
			id: 'codey-rocky', name: 'Codey Rocky', kicker: 'Makeblock · meilleur premier robot Scratch',
			asin: 'B07CGH8NZ7', ean: '6928819507647',
			image: '/images/products/codey-rocky.webp', imageAlt: 'Robot Codey Rocky de Makeblock, déjà assemblé, avec écran LED',
			imageWidth: 600, imageHeight: 600,
			forWho: "L'enfant qui réclame la tablette et aime les lumières et les sons, en fixant des créneaux d'écran.",
			strengths: "Aucun montage, écran LED, capteurs de lumière, de son et de couleur, blocs puis Python, batterie rechargeable par USB.",
			toKnow: "Un adulte reste utile pour les premières séances.",
		},
		{
			id: 'mbot', name: 'Makeblock mBot', kicker: 'Makeblock · à construire, à deux',
			asin: 'B07XR98YYQ',
			image: '/images/products/mbot.webp', imageAlt: 'Robot mBot de Makeblock, châssis aluminium à monter',
			imageWidth: 600, imageHeight: 600,
			forWho: "L'enfant qui démonte tout et adore les Lego Technic. Le fabricant le conseille à partir de 8 ans, mais il convient très bien à 7 ans accompagné.",
			strengths: "Montage court et formateur (tournevis fourni), capteur à ultrasons et suiveur de ligne, mBlock puis Arduino, très nombreuses activités en français.",
			toKnow: "Prévoir des piles AA ou une batterie, et un ordinateur ou une tablette pour mBlock.",
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'Mon enfant est-il prêt à passer aux blocs Scratch ?',
			answerHtml: "À 7 ans, la lecture se débloque et l'enfant tient une dizaine d'instructions. S'il lit encore difficilement ou se lasse vite, restez sur un robot à flèches (voir le <a href=\"/quel-robot-acheter-enfant-6-ans-guide-achat/\">guide robot 6 ans</a>). S'il réclame « plus dur », visez un robot en blocs, comme dans le <a href=\"/quel-robot-acheter-enfant-8-ans-guide-achat/\">guide robot 8 ans</a>.",
		},
		{
			question: 'Le mBot est-il trop tôt à 7 ans ?',
			answerHtml: "Le fabricant le conseille à partir de 8 ans, mais il convient très bien à un enfant de 7 ans accompagné : le montage se fait en un quart d'heure environ avec le tournevis fourni. Ensuite, programmation en blocs avec mBlock. Voir aussi les <a href=\"/10-projets-mbot-gratuits-classe-faciles/\">10 projets mBot gratuits</a>.",
		},
		{
			question: "Faut-il acheter « pour plus tard » un robot de 10-12 ans ?",
			answerHtml: "Non : trop de lecture, trop de câblage, il finit au placard. En cas d'hésitation, prenez le robot qui pourra encore servir dans deux ans (Codey Rocky ou mBot).",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{ title: 'Quel robot pour un enfant de 6 ans ?', href: '/quel-robot-acheter-enfant-6-ans-guide-achat/', text: 'Le pont entre les flèches et les premiers blocs.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-6-ans-guide-achat.webp' },
		{ title: 'Quel robot pour un enfant de 8 ans ?', href: '/quel-robot-acheter-enfant-8-ans-guide-achat/', text: 'Scratch, capteurs et premier montage.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp' },
		{ title: '10 projets mBot gratuits', href: '/10-projets-mbot-gratuits-classe-faciles/', text: 'Des activités concrètes une fois le mBot monté.', image: '/images/blog-thumbnails/10-projets-mbot-gratuits-classe-faciles.webp' },
	],
};

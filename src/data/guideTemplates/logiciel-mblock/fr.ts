import type { GuideTemplate } from '../types';

/** Gabarit FR — logiciel mBlock pour mBot / mBot2. ASIN vérifiés (catalogue central, décembre 2026). */
export const logicielMblockFr: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Makeblock', href: '/marque-makeblock/' },
		{ label: 'Quel logiciel mBlock pour mBot ?' },
	],
	h1: 'mBlock 5, application ou Python : quel logiciel pour mBot ?',
	lede:
		"Vous hésitez entre l'application à installer, mBlock en ligne dans le navigateur ou le mode Python ? Cette page compare les trois options selon votre ordinateur, vos droits administrateur et le robot Makeblock que vous branchez (mBot, mBot2, CyberPi…).",
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/illustrations/logiciel-mblock-illustration-1200.webp',
		srcSmall: '/images/illustrations/logiciel-mblock-illustration-720.webp',
		width: 1200,
		height: 904,
		alt: 'Enfant et adulte devant un écran affichant l’interface mBlock 5 avec des blocs de code et un robot mBot Makeblock sur la table.',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Pour <strong>connecter un robot</strong> (USB, firmware, téléversement fiable), installez l’<strong>application mBlock 5</strong> sur le poste principal — voir nos guides <a href=\"/installer-mblock-5-sous-windows-10/\">Windows</a> et <a href=\"/telecharger-mblock-5-gratuit-guide-2026/\">téléchargement</a>. Sur un <strong>Chromebook ou PC verrouillé</strong>, ouvrez <a href=\"https://ide.mblock.cc/\" rel=\"noopener noreferrer\" target=\"_blank\">ide.mblock.cc</a> (<a href=\"/mblock-en-ligne-programmer-sans-installer/\">mBlock en ligne</a>). Réservez le <strong>Python</strong> à l’élève qui maîtrise déjà les blocs — souvent avec un <strong>mBot2</strong> ou une <strong>CyberPi</strong>.",
		ctaLabel: 'Voir les robots compatibles',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Les 4 points à vérifier',
	pointsIntro: 'Avant de lancer un atelier ou d’installer un giga-octet de logiciel, ces quatre repères évitent la plupart des blocages.',
	points: [
		{
			icon: 'screen',
			title: 'Un écran ou un robot sur la table ?',
			text:
				"L’application bureau et le navigateur partagent la même logique de blocs, mais ce n’est pas la même chose dès qu’un mBot réel doit réagir. Sans matériel, l’IDE en ligne suffit pour découvrir Scratch ; avec un robot, prévoyez l’app installée.",
		},
		{
			icon: 'puzzle',
			title: 'Droits administrateur',
			text:
				"L’installation Windows demande souvent un compte autorisé (pilotes USB CH340, SmartScreen). Si l’école bloque tout, gardez la version web et un câble USB pour les rares téléversements faits par l’enseignant.",
		},
		{
			icon: 'battery',
			title: 'USB plutôt que Bluetooth au début',
			text:
				"Le Bluetooth dans le navigateur reste capricieux selon le poste. Pour les premières séances, le câble USB évite les déconnexions ; une fois le script stable, vous pourrez tester le sans fil — voir notre guide <a href=\"/mblock-bluetooth-erreurs-frequentes-depannage/\">dépannage Bluetooth</a>.",
		},
		{
			icon: 'learn',
			title: 'Niveau Python',
			text:
				"Le mode texte n’est pas un raccourci : il suppose que l’enfant comprend boucles, variables et capteurs en blocs. Sur mBot2 ou CyberPi, le passage se fait souvent vers 10–12 ans, pas à la première séance.",
		},
	],
	productsTitle: 'Trois supports Makeblock pour mBlock',
	productsIntro:
		"Les fiches ci-dessous renvoient vers des ASIN déjà vérifiés sur chaque marché Amazon du site. Le prix du jour est affiché avec la date du dernier relevé automatique.",
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · blocs puis Python, Wi-Fi',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Robot éducatif Makeblock mBot2 avec carte CyberPi',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Les enfants d’environ 10 ans et plus qui enchaînent atelier blocs et première syntaxe Python sur le même robot, à la maison ou au collège.",
			strengths:
				"Carte CyberPi avec écran, capteurs variés, extensions mBuild, programmation Scratch puis Python dans mBlock 5.",
			toKnow:
				"Budget plus élevé que le mBot v1 ; l’intérêt du mode Python apparaît quand les blocs sont déjà compris, pas au jour J.",
		},
		{
			id: 'mbot',
			name: 'Makeblock mBot (v1.1)',
			kicker: 'Makeblock · référence 8–12 ans',
			asin: 'B07XR98YYQ',
			image: '/images/products/mbot.webp',
			imageAlt: 'Robot Makeblock mBot, châssis aluminium',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Premier robot à monter et piloter en blocs : familles et classes primaire qui débutent avec mBlock sans viser tout de suite le texte.",
			strengths:
				"Montage court, capteurs ultrason et suiveur de ligne, écosystème de tutoriels mBlock très fourni sur ce site.",
			toKnow:
				"Pas d’écran embarqué : le retour visuel passe surtout par le logiciel. Vérifiez Bluetooth ou USB selon la version achetée.",
		},
		{
			id: 'cyberpi',
			name: 'Makeblock CyberPi',
			kicker: 'Makeblock · carte seule, IoT et Python',
			asin: 'B0BBZY9L59',
			image: '/images/products/cyberpi.webp',
			imageAlt: 'Carte de développement Makeblock CyberPi',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Projets sans châssis mBot : ateliers capteurs, affichage LED, IoT ou transition Python sur une carte déjà utilisée dans l’mBot2.",
			strengths:
				"Écran, Wi-Fi, boutons et capteurs intégrés ; se programme avec les mêmes blocs et le même Python que l’mBot2.",
			toKnow:
				"Ne roule pas seule : prévoyez un support ou enchaînez vers un mBot2 si l’objectif est un robot qui se déplace.",
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'Faut-il choisir une seule version de mBlock ?',
			answerHtml:
				"Non. Gardez l’<strong>application</strong> sur le PC du projet robot, le <strong>web</strong> sur les postes verrouillés et le <strong>Python</strong> pour les élèves qui expliquent leurs blocs sans les recopier. Notre comparatif <a href=\"/mblock-vs-scratch-lequel-choisir/\">mBlock vs Scratch</a> précise quand rester sur Scratch seul.",
		},
		{
			question: 'mBlock en ligne suffit-il pour programmer un mBot ?',
			answerHtml:
				"Pour montrer des blocs à l’écran, oui. Pour firmware, téléversement stable et Bluetooth fiable, l’application bureau reste préférable — détail dans <a href=\"/mblock-en-ligne-programmer-sans-installer/\">mBlock en ligne</a> et <a href=\"/mblock-bluetooth-erreurs-frequentes-depannage/\">dépannage Bluetooth</a>.",
		},
		{
			question: 'C’est quoi « Live » et « téléverser » ?',
			answerHtml:
				"En <strong>Live</strong>, le robot exécute souvent le script tant qu’il reste connecté. Le <strong>téléversement</strong> enregistre le programme dans la carte pour qu’il tourne sans le câble — pratique une fois le parcours validé.",
		},
		{
			question: 'mBlock 5 remplace-t-il mBlock 3 ?',
			answerHtml:
				"Sur ce site, les tutoriels récents partent de <strong>mBlock 5</strong> (interface type Scratch 3). Les vieux libellés peuvent différer ; en cas de doute, reprenez <a href=\"/premier-pas-avec-mblock-5/\">premiers pas avec mBlock 5</a>.",
		},
		{
			question: 'Minecraft et mBlock : même chose ?',
			answerHtml:
				"<strong>Non.</strong> Minecraft est un jeu 3D. mBlock est le logiciel Makeblock pour robots et cartes. Si une recherche mélange les deux, ajoutez <strong>Makeblock</strong> ou <strong>mBot</strong> à votre requête.",
		},
		{
			question: 'Les blocs moteurs du mBot n’apparaissent pas : que faire ?',
			answerHtml:
				"Il faut déclarer le bon appareil dans la bibliothèque Makeblock. Suivez <a href=\"/installer-les-blocs-du-mbot/\">installer les blocs du mBot</a> avant de paniquer sur le logiciel choisi.",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			title: 'mBlock en ligne sans installation',
			href: '/mblock-en-ligne-programmer-sans-installer/',
			text: 'ide.mblock.cc sur Chromebook ou PC verrouillé.',
			image: '/images/blog-thumbnails/mblock-en-ligne-programmer-sans-installer.webp',
		},
		{
			title: 'Installer mBlock 5 sous Windows',
			href: '/installer-mblock-5-sous-windows-10/',
			text: 'Téléchargement, pilote CH340 et première connexion USB.',
			image: '/images/blog-thumbnails/installer-mblock-5-sous-windows-10.webp',
		},
		{
			title: 'Premiers pas avec mBlock 5',
			href: '/premier-pas-avec-mblock-5/',
			text: 'Appareil, connexion et premier drapeau vert.',
			image: '/images/blog-thumbnails/premier-pas-avec-mblock-5.webp',
		},
	],
};
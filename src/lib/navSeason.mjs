/** Entrée saisonnière du menu principal + promo du panneau Guides (Noël 2026). */

export function christmasGiftHref(pathname) {
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
	if (p === '/de' || p.startsWith('/de/')) return '/de/lernroboter-weihnachtsgeschenke-2026/';
	if (p === '/it' || p.startsWith('/it/')) return '/it/regalo-natale-robot-educativo-2026/';
	if (p === '/es' || p.startsWith('/es/')) return '/es/regalo-navidad-robot-educativo-2026/';
	if (p === '/nl' || p.startsWith('/nl/')) return '/nl/kerstcadeau-leerrobot-2026/';
	if (p === '/ca' || p.startsWith('/ca/')) return '/ca/educational-robot-christmas-gifts-2026/';
	if (p === '/uk' || p.startsWith('/uk/')) return '/uk/educational-robot-christmas-gifts-2026/';
	if (p === '/en' || p.startsWith('/en/') || p === '/us' || p.startsWith('/us/')) {
		return '/en/educational-robot-christmas-gifts-2026/';
	}
	return '/robot-educatif-cadeau-noel-2026/';
}

export function christmasNavLabel(pathname) {
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
	if (p === '/de' || p.startsWith('/de/')) return 'Weihnachten 2026';
	if (p === '/it' || p.startsWith('/it/')) return 'Natale 2026';
	if (p === '/es' || p.startsWith('/es/')) return 'Navidad 2026';
	if (p === '/nl' || p.startsWith('/nl/')) return 'Kerst 2026';
	return 'Christmas 2026';
}

export function christmasNavLabelFr(pathname) {
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
	if (p === '/de' || p.startsWith('/de/')) return 'Weihnachten 2026';
	if (p === '/it' || p.startsWith('/it/')) return 'Natale 2026';
	if (p === '/es' || p.startsWith('/es/')) return 'Navidad 2026';
	if (p === '/nl' || p.startsWith('/nl/')) return 'Kerst 2026';
	if (p === '/ca' || p.startsWith('/ca/') || p === '/uk' || p.startsWith('/uk/') || p === '/en' || p.startsWith('/en/')) {
		return 'Christmas 2026';
	}
	return 'Noël 2026';
}

export function christmasPromo(pathname) {
	const href = christmasGiftHref(pathname);
	const title = christmasNavLabelFr(pathname);
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
	let text = 'Robots éducatifs et idées cadeaux par âge';
	if (p === '/de' || p.startsWith('/de/')) text = 'Lernroboter und Geschenkideen nach Alter';
	if (p === '/it' || p.startsWith('/it/')) text = 'Robot educativi e idee regalo per età';
	if (p === '/es' || p.startsWith('/es/')) text = 'Robots educativos e ideas de regalo por edad';
	if (p === '/nl' || p.startsWith('/nl/')) text = 'Leerrobots en cadeautips per leeftijd';
	if (p === '/ca' || p.startsWith('/ca/') || p === '/uk' || p.startsWith('/uk/') || p === '/en' || p.startsWith('/en/')) {
		text = 'Educational robots and gift ideas by age';
	}
	return { href, title, text };
}

/** Lien mBot dans le sous-menu Guides d'achat (anciennement entrée de premier niveau). */
export function mbotGuidesLink(pathname) {
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
	if (p === '/de' || p.startsWith('/de/')) {
		return { href: '/de/anleitungen/', label: 'mBot', hint: 'Anleitungen und Projekte' };
	}
	if (p === '/it' || p.startsWith('/it/')) {
		return { href: '/it/mbot-recensione-vale-la-pena/', label: 'mBot', hint: 'Guide e attività' };
	}
	if (p === '/es' || p.startsWith('/es/')) {
		return { href: '/es/10-proyectos-mbot-gratis-clase/', label: 'mBot', hint: 'Guías y proyectos' };
	}
	if (p === '/nl' || p.startsWith('/nl/')) {
		return { href: '/en/tutorials/', label: 'mBot', hint: 'Tutorials (EN)' };
	}
	if (p === '/ca' || p.startsWith('/ca/') || p === '/uk' || p.startsWith('/uk/') || p === '/en' || p.startsWith('/en/')) {
		return { href: '/en/tutorials/', label: 'mBot', hint: 'Tutorials and projects' };
	}
	return { href: '/10-projets-mbot-gratuits-classe-faciles/', label: 'mBot', hint: 'Tutoriels et projets' };
}
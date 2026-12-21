/*! visit-counter v1 : compteur discret par page (SQLite via /api/visits.php, sans cookies). */
(function () {
	'use strict';

	if (typeof navigator !== 'undefined' && navigator.webdriver) return;

	var pathname = typeof location !== 'undefined' ? location.pathname || '/' : '/';
	if (/^\/stats-articles-interne\//i.test(pathname)) return;
	if (/^\/go\//i.test(pathname)) return;
	if (/^\/404\/?$/i.test(pathname)) return;

	function normalizePath(p) {
		var path = p || '/';
		if (path.indexOf('?') >= 0) path = path.split('?')[0];
		if (path.indexOf('#') >= 0) path = path.split('#')[0];
		if (!path) path = '/';
		if (path.charAt(0) !== '/') path = '/' + path;
		if (path !== '/') {
			path = path.replace(/\/+$/, '') + '/';
		}
		return path;
	}

	var path = normalizePath(pathname);
	var storageKey = 're_vc:' + path;
	var alreadyCounted = false;
	try {
		alreadyCounted = sessionStorage.getItem(storageKey) === '1';
	} catch (e) {
		alreadyCounted = false;
	}

	var MARKET_SEGMENTS = ['fr-ca', 'en', 'uk', 'ca', 'de', 'es', 'it', 'nl'];

	function detectMarket() {
		var seg = (pathname.split('/')[1] || '').toLowerCase();
		if (MARKET_SEGMENTS.indexOf(seg) >= 0) return seg;
		var htmlLang = '';
		try {
			htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase().replace('_', '-');
		} catch (e2) {
			htmlLang = '';
		}
		if (htmlLang === 'fr-ca' || htmlLang.indexOf('fr-ca') === 0) return 'fr-ca';
		if (htmlLang.indexOf('fr') === 0) return 'fr';
		if (htmlLang === 'en-gb') return 'uk';
		if (htmlLang.indexOf('en') === 0) return 'en';
		if (htmlLang.indexOf('de') === 0) return 'de';
		if (htmlLang.indexOf('es') === 0) return 'es';
		if (htmlLang.indexOf('it') === 0) return 'it';
		if (htmlLang.indexOf('nl') === 0) return 'nl';
		return 'fr';
	}

	function intlLocale(market) {
		switch (market) {
			case 'fr':
			case 'fr-ca':
				return market === 'fr-ca' ? 'fr-CA' : 'fr-FR';
			case 'uk':
				return 'en-GB';
			case 'ca':
				return 'en-CA';
			case 'en':
				return 'en-US';
			case 'de':
				return 'de-DE';
			case 'es':
				return 'es-ES';
			case 'it':
				return 'it-IT';
			case 'nl':
				return 'nl-NL';
			default:
				return 'fr-FR';
		}
	}

	function formatCount(n, market) {
		var num = Number(n) || 0;
		try {
			return new Intl.NumberFormat(intlLocale(market)).format(num);
		} catch (e3) {
			return String(num);
		}
	}

	function viewLabel(count, market) {
		var n = Number(count) || 0;
		var formatted = formatCount(n, market);
		var one = n === 1;
		switch (market) {
			case 'fr':
			case 'fr-ca':
				return formatted + (one ? ' vue' : ' vues');
			case 'en':
			case 'uk':
			case 'ca':
				return formatted + (one ? ' view' : ' views');
			case 'de':
				return formatted + (one ? ' Aufruf' : ' Aufrufe');
			case 'es':
				return formatted + (one ? ' visita' : ' visitas');
			case 'it':
				return formatted + (one ? ' visita' : ' visite');
			case 'nl':
				return formatted + (one ? ' weergave' : ' weergaven');
			default:
				return formatted + (one ? ' vue' : ' vues');
		}
	}

	function mount(count) {
		var footer = document.querySelector('footer');
		if (!footer) return;
		var el = document.createElement('p');
		el.className = 're-visit-counter';
		el.setAttribute('data-pagefind-ignore', '');
		el.setAttribute('aria-hidden', 'true');
		el.style.cssText =
			'margin:0.35rem 0 0;padding:0;border:none;background:transparent;' +
			'font-size:0.78rem;line-height:1.35;opacity:0.65;color:inherit;' +
			'text-align:center;font-weight:400;';
		el.textContent = viewLabel(count, detectMarket());
		footer.appendChild(el);
	}

	function onSuccess(data) {
		if (!data || !data.ok || typeof data.views !== 'number') return;
		if (!alreadyCounted) {
			try {
				sessionStorage.setItem(storageKey, '1');
			} catch (e4) {
				/* ignore */
			}
		}
		mount(data.views);
	}

	var fetchOpts;
	if (alreadyCounted) {
		fetchOpts = {
			method: 'GET',
			credentials: 'same-origin',
			cache: 'no-store',
		};
		var getUrl = '/api/visits.php?action=get&path=' + encodeURIComponent(path);
		fetch(getUrl, fetchOpts)
			.then(function (res) {
				return res.ok ? res.json() : null;
			})
			.then(onSuccess)
			.catch(function () {});
	} else {
		fetchOpts = {
			method: 'POST',
			credentials: 'same-origin',
			cache: 'no-store',
			headers: { 'Content-Type': 'application/json; charset=utf-8' },
			body: JSON.stringify({ path: path }),
		};
		fetch('/api/visits.php', fetchOpts)
			.then(function (res) {
				return res.ok ? res.json() : null;
			})
			.then(onSuccess)
			.catch(function () {});
	}
})();
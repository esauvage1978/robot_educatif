/** C3 sommaire + RELightbox sur pages .catalog-pilot (ne pas appeler scrollIntoView). */
(function () {
	if (!document.body.classList.contains('catalog-pilot')) return;

	function $(s, r) {
		return (r || document).querySelector(s);
	}
	function $$(s, r) {
		return [...(r || document).querySelectorAll(s)];
	}

	$$('.atoc-demo').forEach((demo) => {
		const links = $$('.atoc a[href^="#"]', demo);
		const targets = links
			.map((a) => document.getElementById((a.getAttribute('href') || '').slice(1)))
			.filter(Boolean);
		const tog = $('.atoc-tog', demo);
		const nav = $('.atoc', demo);
		if (tog && nav) {
			tog.addEventListener('click', () => {
				const o = nav.classList.toggle('open');
				tog.setAttribute('aria-expanded', o ? 'true' : 'false');
			});
		}
		if ('IntersectionObserver' in window && targets.length) {
			const io = new IntersectionObserver(
				(es) => {
					const vis = es.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
					if (!vis) return;
					links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + vis.target.id));
				},
				{ root: null, rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
			);
			targets.forEach((t) => io.observe(t));
		}
	});

	function markZoomable() {
		$$('.catalog-pilot .prose img[src], .catalog-pilot .gt-prose img[src], .catalog-pilot .article-content img[src], .catalog-pilot .blk-gallery__item img[src]').forEach(
			(img) => {
				if (img.closest('.zoom-btn') || img.hasAttribute('data-zoom')) return;
				img.setAttribute('data-zoom', '');
				const fig = img.closest('figure');
				if (fig) {
					const cap = fig.querySelector('figcaption');
					if (cap && !img.dataset.caption) img.dataset.caption = cap.textContent.trim();
				}
			},
		);
	}
	markZoomable();

	document.querySelectorAll('[data-copy-link]').forEach((btn) => {
		btn.addEventListener('click', async () => {
			const url = btn.getAttribute('data-copy-link') || '';
			if (!url) return;
			try {
				await navigator.clipboard.writeText(url);
				btn.classList.add('copied');
				const prev = btn.textContent;
				btn.textContent = btn.getAttribute('data-copied') || 'Copié';
				setTimeout(() => {
					btn.classList.remove('copied');
					btn.textContent = prev;
				}, 2000);
			} catch (_e) {
				/* ignore */
			}
		});
	});

	if (window.RELightbox && window.RELightbox.enhance) {
		window.RELightbox.enhance();
		const mo = new MutationObserver(() => {
			markZoomable();
			window.RELightbox.enhance();
		});
		mo.observe(document.body, { childList: true, subtree: true });
	}
})();
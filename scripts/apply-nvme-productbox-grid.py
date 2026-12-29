#!/usr/bin/env python3
"""Bascule les fiches produit NVMe sur ProductBoxGrid + layout pick (PR #328)."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
FILES = list(ROOT.glob("src/**/raspberry-pi-5-nvme*.mdx"))

LANG = {
	"content/domotique": ("fr", "../../"),
	"/en/smart-home/": ("en", "../../../"),
	"/de/smart-home/": ("de", "../../../"),
	"/it/domotica/": ("it", "../../../"),
	"/es/domotica/": ("es", "../../../"),
	"/nl/smart-home/": ("nl", "../../../"),
	"/uk/smart-home/": ("uk", "../../../"),
	"/ca/smart-home/": ("ca", "../../../"),
}


def detect(path: Path):
	s = str(path)
	for key, val in LANG.items():
		if key in s:
			return val
	return ("en", "../../../")


def grid_block(lang: str, depth: str, intro: str, foot: str, badges: tuple) -> str:
	b1, b2, b3 = badges
	lang_attr = f' lang="{lang}"' if lang not in ("fr",) else ""
	if lang == "fr":
		lang_attr = ""
	elif lang in ("uk", "ca"):
		lang_attr = f' lang="{lang}"'
	else:
		lang_attr = f' lang="{lang}"'
	return f"""<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">{"Matériel utile pour ce montage" if lang == "fr" else "Hardware useful for this build" if lang == "en" else "Hardware useful for this build"}</h2>
<p class="gt-section-intro">{intro}</p>
<ProductBoxGrid lang="{lang if lang in ("fr","en","de","it","es","nl") else "en"}" count={{3}}>
<ProductBox layout="pick" preferLocalImage productId="raspberry-pi-5-8gb" badge="{b1}"{lang_attr} />
<ProductBox layout="pick" preferLocalImage productId="sonoff-zbdongle-e" badge="{b2}"{lang_attr} />
<ProductBox layout="pick" preferLocalImage productId="samsung-990-evo-plus-1to" badge="{b3}"{lang_attr} />
</ProductBoxGrid>
<p style="font-size:0.92rem;opacity:0.88;margin-top:0.75rem;">{foot}</p>
</section>"""


INTROS = {
	"fr": "Modèles éprouvés dans cet article. Les boutons Amazon passent par nos liens partenaires ; les prix suivent le mécanisme catalogue du site.",
	"en": "Gear we used in this article. Amazon buttons use partner links; prices follow the site catalog rules.",
	"de": "Im Artikel getestete Modelle. Amazon-Buttons über Partnerlinks; Preise gemäß Kataloglogik der Website.",
	"it": "Modelli usati in questo articolo. Pulsanti Amazon via link partner; prezzi secondo le regole del catalogo.",
	"es": "Modelos usados en este artículo. Botones Amazon con enlaces de afiliado; precios según el catálogo del sitio.",
	"nl": "Modellen uit dit artikel. Amazon-knoppen via partnerlinks; prijzen volgens de catalogusregels.",
}
BADGES = {
	"fr": ("Pi 5 8 Go (testé)", "Dongle Zigbee Ember", "NVMe catalogue (alternative)"),
	"en": ("Pi 5 8 GB (tested)", "Zigbee Ember dongle", "Catalog NVMe (alternative)"),
	"de": ("Pi 5 8 GB (getestet)", "Zigbee-Ember-Dongle", "NVMe Katalog (Alternative)"),
	"it": ("Pi 5 8 GB (testato)", "Dongle Zigbee Ember", "NVMe catalogo (alternativa)"),
	"es": ("Pi 5 8 GB (probado)", "Dongle Zigbee Ember", "NVMe catálogo (alternativa)"),
	"nl": ("Pi 5 8 GB (getest)", "Zigbee Ember-dongle", "NVMe catalogus (alternatief)"),
}
FOOT = {
	"fr": 'Montage validé avec un SSD <strong>Lexar NM610 PRO 500 Go</strong> et un HAT <strong>Suptronics X1001</strong> (hors catalogue). La Samsung ci-dessus est une alternative M.2 2280. HAT M.2 officiel : <a href="/go/az-fr-4a24e445d0/" rel="sponsored nofollow noopener">voir sur Amazon</a>. Alimentation 27 W : <a href="/go/az-fr-04f520170b/" rel="sponsored nofollow noopener">voir sur Amazon</a>.',
	"en": 'Validated with <strong>Lexar NM610 PRO 500 GB</strong> and <strong>Suptronics X1001</strong> HAT (not in catalog). Samsung card = M.2 2280 alternative. Official M.2 HAT: <a href="/go/az-us-5d0ef9ff1c/" rel="sponsored nofollow noopener">Amazon</a>. 27 W PSU: <a href="/go/az-us-765d931f34/" rel="sponsored nofollow noopener">Amazon</a>.',
}
GO_FOOT = {
	"de": ("az-de-8a29346371", "az-de-61e92b2895"),
	"it": ("az-it-8d7764e078", "az-it-a829ac3791"),
	"es": ("az-es-4ed23aa399", "az-es-150e21b778"),
	"nl": ("az-nl-aa1091e9fa", "az-nl-1eeaad3a88"),
	"uk": ("az-gb-564350f83a", "az-gb-51493485cb"),
	"ca": ("az-ca-5e68de934f", "az-ca-1f815ad9ae"),
}


def foot_for(lang: str) -> str:
	if lang in FOOT:
		return FOOT[lang]
	hat, psu = GO_FOOT.get(lang, GO_FOOT["uk"])
	return f'Tested with <strong>Lexar NM610 PRO 500 GB</strong> and <strong>Suptronics X1001</strong> HAT. Samsung = catalog alternative. HAT: <a href="/go/{hat}/" rel="sponsored nofollow noopener">Amazon</a>. PSU: <a href="/go/{psu}/" rel="sponsored nofollow noopener">Amazon</a>.'


def h2_for(lang: str) -> str:
	if lang == "fr":
		return "Matériel utile pour ce montage"
	if lang == "de":
		return "Hardware für diesen Aufbau"
	if lang == "it":
		return "Hardware utile per questo montaggio"
	if lang == "es":
		return "Hardware útil para este montaje"
	if lang == "nl":
		return "Hardware voor deze opstelling"
	return "Hardware useful for this build"


def patch(path: Path) -> None:
	lang, depth = detect(path)
	t = path.read_text(encoding="utf-8")
	if "ProductBoxGrid" not in t:
		t = t.replace(
			f"import ProductBox from '{depth}components/ProductBox.astro';\n",
			f"import ProductBox from '{depth}components/ProductBox.astro';\n"
			f"import ProductBoxGrid from '{depth}components/ProductBoxGrid.astro';\n",
			1,
		)
	grid_lang = lang if lang in ("fr", "en", "de", "it", "es", "nl") else "en"
	badges = BADGES.get(lang, BADGES["en"])
	intro = INTROS.get(lang, INTROS["en"])
	block = f"""<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">{h2_for(lang)}</h2>
<p class="gt-section-intro">{intro}</p>
<ProductBoxGrid lang="{grid_lang}" count={{3}}>
<ProductBox layout="pick" preferLocalImage productId="raspberry-pi-5-8gb" badge="{badges[0]}"{f' lang="{lang}"' if lang not in ('fr',) else ''} />
<ProductBox layout="pick" preferLocalImage productId="sonoff-zbdongle-e" badge="{badges[1]}"{f' lang="{lang}"' if lang not in ('fr',) else ''} />
<ProductBox layout="pick" preferLocalImage productId="samsung-990-evo-plus-1to" badge="{badges[2]}"{f' lang="{lang}"' if lang not in ('fr',) else ''} />
</ProductBoxGrid>
<p style="font-size:0.92rem;opacity:0.88;margin-top:0.75rem;">{foot_for(lang if lang in FOOT or lang in GO_FOOT else 'en')}</p>
</section>"""
	t = re.sub(
		r"<section class=\"gt-products\"[\s\S]*?</section>\n",
		block + "\n",
		t,
		count=1,
	)
	path.write_text(t, encoding="utf-8")
	print("grid", path.relative_to(ROOT))


def main():
	for f in FILES:
		patch(f)


if __name__ == "__main__":
	main()
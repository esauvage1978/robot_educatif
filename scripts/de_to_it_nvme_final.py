#!/usr/bin/env python3
"""DE Pi 5 NVMe article → IT (translate German paragraphs only via de→en→it)."""
from __future__ import annotations

import re
from pathlib import Path

import argostranslate.translate as T
from rpi5_rx_locale import RX_CAT, RX_POINTS, SERIES_INTRO, CONCLUSION

ROOT = Path(__file__).resolve().parents[1]
DE = ROOT / "src/pages/de/smart-home/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt.mdx"
IT = ROOT / "src/pages/it/domotica/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt.mdx"

FM = """---
layout: ../../../layouts/ItPost.astro
title: "Raspberry Pi 5 + SSD NVMe: server domotico con Home Assistant, Zigbee2MQTT e Docker"
description: "Montaggio passo passo di un Raspberry Pi 5 con HAT PCIe NVMe e SSD, avvio da NVMe, PCIe Gen 3, poi stack Docker: Mosquitto, Zigbee2MQTT e Home Assistant."
heroImage: "/images/domotique/raspberry-pi-5-nvme-serveur/07-rpi5-allume-hat-nvme.jpg"
products: ["raspberry-pi-5-8gb", "sonoff-zbdongle-e", "samsung-990-evo-plus-1to"]
articleTheme: refonte
hideHeroMedia: true
updated: "27 dicembre 2026"
faqSchema:
  - question: "Si può usare Zigbee2MQTT senza dongle al primo avvio?"
    answer: "Sì: avviate solo mosquitto e homeassistant con docker compose up -d mosquitto homeassistant, poi zigbee2mqtt quando il dongle compare in /dev/serial/by-id/."
  - question: "Home Assistant vede il broker Mosquitto in Docker?"
    answer: "Il container usa network_mode host lato HA e Mosquitto espone la porta 1883 sull'host: collegate l'integrazione MQTT a 127.0.0.1:1883."
  - question: "Il PCIe Gen 3 è obbligatorio?"
    answer: "No: se l'SSD si disconnette o genera errori, rimuovete dtparam=pciex1_gen=3 per tornare al Gen 2."
---

import ProductBox from '../../../components/ProductBox.astro';
import ProductBoxGrid from '../../../components/ProductBoxGrid.astro';
import GtReadAlsoCardGrid from '../../../components/GtReadAlsoCardGrid.astro';
import { nvmeReadAlso } from '../../../data/nvmePi5ReadAlso.mjs';

"""

GERMAN_RE = re.compile(
    r"[äöüßÄÖÜ]|(?:\b(der|die|das|und|nicht|mit|für|auf|eine|ein|einen|einer|sie|wird|sind|ist|oder|dem|den|des|als|von|zum|zur|bei|nach|über)\b)"
)
_cache: dict[str, str] = {}


def needs_de(s: str) -> bool:
    return bool(GERMAN_RE.search(s))


def tr_de_it(s: str) -> str:
    s = s.strip()
    if not s or not needs_de(s):
        return s
    if s in _cache:
        return _cache[s]
    mid = T.translate(s, "de", "en")
    out = T.translate(mid, "en", "it")
    _cache[s] = out
    return out


def fix_links(s: str) -> str:
    return (
        s.replace(
            "/de/smart-home/home-assistant-raspberry-pi-5-installation/",
            "/it/domotica/installare-home-assistant-raspberry-pi-5/",
        )
        .replace(
            "/de/smart-home/zigbee2mqtt-oder-zha-home-assistant/",
            "/it/domotica/zigbee2mqtt-o-zha-home-assistant/",
        )
        .replace("Schritt ", "Passo ")
        .replace("Ziffer", "Cifra")
        .replace("Posten", "Voce")
        .replace("Hinweis", "Nota")
        .replace("Messung", "Misura")
        .replace("Prüfung", "Verifica")
        .replace("Ergebnis", "Risultato")
        .replace("Bedeutung", "Significato")
        .replace("Indikator", "Indicatore")
        .replace("Komponente", "Componente")
        .replace("Rolle", "Ruolo")
    )


def trans_line(line: str) -> str:
    line = fix_links(line)
    if not line.strip() or line.strip().startswith("```"):
        return line
    if line.strip().startswith("#"):
        m = re.match(r"^(#+\s*)(.*)", line)
        if not m:
            return line
        pref, rest = m.groups()
        return pref + tr_de_it(rest)
    if line.strip().startswith("|"):
        if re.match(r"^\|\s*[-:]+", line.strip()):
            return line
        cells = line.split("|")
        new = [cells[0]]
        for cell in cells[1:-1]:
            c = cell.strip()
            new.append(" " + tr_de_it(c) + " ")
        new.append(cells[-1])
        return "|".join(new)
    if line.strip().startswith("- "):
        return "- " + tr_de_it(line.strip()[2:])
    if line.strip().startswith("> "):
        return "> " + tr_de_it(line.strip()[2:])
    if line.strip().startswith("!["):
        m = re.match(r"!\[([^\]]*)\]\(([^)]+)\)", line.strip())
        if m:
            return f"![{tr_de_it(m.group(1))}]({m.group(2)})"
    m = re.match(r"^(\s*\d+\.\s+)(.*)", line)
    if m:
        return m.group(1) + tr_de_it(m.group(2))
    if "<" in line and ">" in line:
        return line
    return tr_de_it(line)


def trans_para(p: str) -> str | None:
    if 'id="cat-answer"' in p:
        return RX_CAT["it"].replace("che avvia da", "con avvio da").replace(
            "Storage NVMe", "Archiviazione NVMe"
        )
    if 'class="gt-points"' in p:
        return RX_POINTS["it"].replace("Storage NVMe", "Archiviazione NVMe")
    if 'class="gt-products"' in p:
        return """<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Hardware utile per questo montaggio</h2>
<p class="gt-section-intro">Modelli usati in questo articolo. Pulsanti Amazon via link partner; prezzi secondo le regole del catalogo.</p>
<ProductBoxGrid lang="it" count={3}>
<ProductBox layout="pick" preferLocalImage productId="raspberry-pi-5-8gb" badge="Pi 5 8 GB (testato)" lang="it" />
<ProductBox layout="pick" preferLocalImage productId="sonoff-zbdongle-e" badge="Dongle Zigbee Ember" lang="it" />
<ProductBox layout="pick" preferLocalImage productId="samsung-990-evo-plus-1to" badge="NVMe catalogo (alternativa)" lang="it" />
</ProductBoxGrid>
<p style="font-size:0.92rem;opacity:0.88;margin-top:0.75rem;">Montaggio validato con SSD <strong>Lexar NM610 PRO 500 GB</strong> e HAT <strong>Suptronics X1001</strong> (fuori catalogo). La Samsung nelle schede sopra è un'alternativa NVMe del catalogo. HAT M.2 ufficiale e alimentatore 27 W: pulsanti Amazon nelle schede prodotto.</p>
</section>"""
    if p.strip().startswith("*Erster Artikel"):
        return SERIES_INTRO["it"]
    if p.strip().startswith("import "):
        return None
    if "GtReadAlsoCardGrid" in p:
        return None
    if "gsc-intent-conclusion" in p:
        return None
    if "Als Amazon-Partner" in p or p.strip() == "---":
        return None
    if "unser Fazit" in p or "Unser Fazit" in p:
        return None
    if "```" in p:
        parts = re.split(r"(```[\s\S]*?```)", p)
        return "".join(
            part
            if part.startswith("```")
            else "\n".join(trans_line(ln) for ln in part.split("\n"))
            for part in parts
        )
    return "\n".join(trans_line(ln) for ln in p.split("\n"))


def split_paras(body: str) -> list[str]:
    raw = body.split("\n\n")
    out: list[str] = []
    for p in raw:
        if "\n- " not in p:
            out.append(p)
            continue
        lines = p.split("\n")
        buf: list[str] = []
        for ln in lines:
            if ln.strip().startswith("- ") and buf:
                out.append("\n".join(buf))
                buf = [ln]
            else:
                buf.append(ln)
        if buf:
            out.append("\n".join(buf))
    return out


def polish(text: str) -> str:
    text = text.replace("Smart Home", "domotica").replace("Smart-Home", "domotica")
    text = text.replace("Smart home", "domotica")
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text


def main() -> None:
    raw = DE.read_text(encoding="utf-8")
    m = re.match(r"^(---\n.*?\n---\n)", raw, re.S)
    body = raw[m.end() :].lstrip("\n")
    chunks = []
    for p in split_paras(body):
        t = trans_para(p)
        if t and t.strip():
            chunks.append(t)
    main = polish("\n\n".join(chunks))
    h, b = CONCLUSION["it"]
    tail = f"""

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">{h}</h2>
<p>{b}</p>
</section>

<GtReadAlsoCardGrid title={{nvmeReadAlso('it').title}} items={{nvmeReadAlso('it').items}} />

---

*In qualità di Affiliato Amazon riceviamo un guadagno dagli acquisti idonei, senza costi aggiuntivi per voi. Misurazioni e versioni software rilevate sull'hardware usato in questo articolo (dicembre 2026).*"""
    IT.write_text(FM + main.strip() + tail, encoding="utf-8")
    print("wrote", IT, "cache", len(_cache))


if __name__ == "__main__":
    main()
#!/usr/bin/env python3
"""Detect partner .webp logos that are mostly light on transparent — for dark logo boxes."""
from __future__ import annotations

import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
LOGO_DIR = ROOT / "public" / "images" / "partenaires"
OUT = ROOT / "src" / "data" / "partenaires" / "partnerLogoDark.json"

LIGHT_LUMA = 200  # 0–255, average RGB on opaque pixels
MIN_OPAQUE_RATIO = 0.05
MIN_LIGHT_RATIO = 0.55  # share of opaque pixels above LIGHT_LUMA


def slug_from_path(p: Path) -> str:
    return p.stem


def analyse(path: Path) -> dict | None:
    try:
        im = Image.open(path).convert("RGBA")
    except OSError:
        return None
    w, h = im.size
    if w * h == 0:
        return None
    light = 0
    opaque = 0
    luma_sum = 0.0
    for r, g, b, a in im.getdata():
        if a < 32:
            continue
        opaque += 1
        luma = 0.299 * r + 0.587 * g + 0.114 * b
        luma_sum += luma
        if luma >= LIGHT_LUMA:
            light += 1
    if opaque < w * h * MIN_OPAQUE_RATIO:
        return None
    avg = luma_sum / opaque
    light_ratio = light / opaque
    needs_dark = avg >= LIGHT_LUMA or light_ratio >= MIN_LIGHT_RATIO
    return {
        "slug": slug_from_path(path),
        "avg_luma": round(avg, 1),
        "light_ratio": round(light_ratio, 3),
        "needs_dark": needs_dark,
    }


def main() -> int:
    rows = []
    for path in sorted(LOGO_DIR.glob("*.webp")):
        row = analyse(path)
        if row:
            rows.append(row)
    dark_slugs = sorted(r["slug"] for r in rows if r["needs_dark"])
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(
        json.dumps(
            {
                "generated": "scripts/detect-partner-logo-light.py",
                "light_luma_threshold": LIGHT_LUMA,
                "slugs": dark_slugs,
                "details": rows,
            },
            indent=2,
            ensure_ascii=False,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"Wrote {OUT} — {len(dark_slugs)} logos need dark box", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
#!/usr/bin/env python3
"""Remplace les pages pilotes validées par le HTML owner exact (hors massxf)."""
import os
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
CAT = os.path.join(REPO, "src", "catalog-owner")
DIST = sys.argv[1] if len(sys.argv) > 1 else os.path.join(REPO, "dist")

subprocess.run(
    [sys.executable, os.path.join(HERE, "sanitize_owner_pilots.py")],
    check=True,
)

PILOTS = [
    ("full6-index.html", "robot-enfant-4-ans"),
    ("homey7-index.html", "domotique/test-homey-pro-deballage-installation"),
]

for src_name, sub in PILOTS:
    src = os.path.join(CAT, src_name)
    dest_dir = os.path.join(DIST, sub)
    os.makedirs(dest_dir, exist_ok=True)
    shutil.copy2(src, os.path.join(dest_dir, "index.html"))
    print("owner pilot", sub)
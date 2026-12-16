#!/usr/bin/env python3
"""schema-maillage-v1 on dist/: generate inv.json then patch HTML in place."""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: schema_on_dist.py DIST")
    dist = os.path.abspath(sys.argv[1])
    inv_path = os.path.join(HERE, "schema", "inv.json")
    subprocess.check_call([sys.executable, os.path.join(HERE, "inv_from_dist.py"), dist, inv_path])
    env = os.environ.copy()
    env["LIVE_SYNC_DIST"] = dist
    env["LIVE_SYNC_INV"] = inv_path
    subprocess.check_call([sys.executable, os.path.join(HERE, "schema", "build_all.py")], env=env)


if __name__ == "__main__":
    main()
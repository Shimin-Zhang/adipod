"""Export the Blender film-scene benchmark to the site's /artifacts/blender-film-scenes/ page.

The benchmark itself lives outside this repo (default ~/projects/local-finetune-memory). This script reads each
model's finished sessions and writes
  site/public/artifacts/blender-film-scenes/<model>/<scene>.webp   the final render of every session (768 px)
  site/src/artifacts/blender-film-scenes/scenes.json               the numbers the Astro page prints
Nothing on the page is typed by hand except the prose, so rerun this after a model gets more scenes, then build.

Usage (needs Pillow; the benchmark's own venv has it):
  ~/projects/local-finetune-memory/.venv/bin/python scripts/export_blender_film_scenes.py [--bench DIR] [--scenes 16]
"""
import argparse, json, os, statistics
from PIL import Image

MODELS = [  # (key used in file paths, name on the page, folder under results/finetune_v3/movies)
    ("qwen38", "Qwen3.8-27B", "untuned"),
    ("qwen4", "Qwen4-35B-A3B", "qwen4_35b_a3b"),
    ("inkling2-mini", "Inkling 2 Mini", "inkling2_mini_thinking"),
    ("neutrino2", "Neutrino-2", "neutrino2_thinking_nopictures"),
]
ap = argparse.ArgumentParser()
ap.add_argument("--bench", default=os.path.expanduser("~/projects/local-finetune-memory"))
ap.add_argument("--scenes", type=int, default=16)
a = ap.parse_args()

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(REPO, "site/public/artifacts/blender-film-scenes")
DATA = os.path.join(REPO, "site/src/artifacts/blender-film-scenes/scenes.json")
MOVIES = os.path.join(a.bench, "results/finetune_v3/movies")
groups = json.load(open(os.path.join(a.bench, "blender_task/prompts_movies20.json")))
items = [it for g in groups.values() for it in g][: a.scenes]


def number(x):  # 383.0 -> 383, 505.5 stays
    return int(x) if float(x).is_integer() else round(x, 1)


scenes, per_model = [], {k: [] for k, _, _ in MODELS}
for it in items:
    slug = it["id"].removeprefix("film_").replace("_", "-")            # film_01_jurassic_park -> 01-jurassic-park
    cells = {}
    for key, _, folder in MODELS:
        sdir = os.path.join(MOVIES, folder, it["id"])
        sj, png = os.path.join(sdir, "session.json"), os.path.join(sdir, "final.png")
        if not os.path.exists(sj):
            cells[key] = None                                             # this model did not run this scene
            continue
        s = json.load(open(sj))
        cell = {"runs": s["runs"], "errors": s["runs_with_error"], "objects": s["final_objects"] or 0,
                "camera": bool(s["final_own_camera"]), "img": None}
        if os.path.exists(png):
            os.makedirs(os.path.join(PUB, key), exist_ok=True)
            Image.open(png).convert("RGB").save(os.path.join(PUB, key, slug + ".webp"), "WEBP", quality=84, method=6)
            cell["img"] = f"/artifacts/blender-film-scenes/{key}/{slug}.webp"
        cells[key] = cell
        per_model[key].append(cell)
    scenes.append({"id": slug, "film": it["film"], "prompt": it["prompt"], "cells": cells})

models = []
for key, name, _ in MODELS:
    c = per_model[key]
    runs, errors = sum(x["runs"] for x in c), sum(x["errors"] for x in c)
    models.append({"key": key, "name": name, "scenes": len(c), "runs": runs, "errors": errors,
                   "errorPct": round(100 * errors / runs) if runs else 0,
                   "medianObjects": number(statistics.median(x["objects"] for x in c)) if c else 0,
                   "ownCamera": sum(x["camera"] for x in c)})
os.makedirs(os.path.dirname(DATA), exist_ok=True)
json.dump({"models": models, "scenes": scenes}, open(DATA, "w"), indent=1, ensure_ascii=False)
print(json.dumps(models, indent=1))
print(f"{len(scenes)} scenes; pictures in {PUB}")

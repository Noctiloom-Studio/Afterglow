#!/usr/bin/env python3
"""Afterglow — passe pixel art HD (revamp RV-01).

Convertit les illustrations validées du dépôt en pixel art HD, sans les
redessiner : réduction à la densité cible, accentuation légère, palette
limitée sans tramage, alpha binaire pour les personnages.

Densité retenue le 17/12/2026 : un pixel du dessin pour un point d'écran
sur mobile (décor de 900 px de haut pour un cadre portrait d'environ
880 points). Les originaux restent les masters ; ce script est
déterministe et peut être relancé à tout moment :

    python tools/pixel-hd.py

Il écrit assets/pixel-hd/ (WebP sans perte, bustes et visages compris) et assets/pixel-hd/manifest.js
(dimensions, sources, lumières détectées pour l'éclairage dynamique).
"""
import hashlib
import json
import os

from PIL import Image, ImageChops, ImageEnhance, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "pixel-hd")
PERIODS = ["morning", "afternoon", "evening", "night"]
DECOR_H = 900
DECOR_COLORS = 128
CHAR_COLORS = 96
# Raven mesure 678 px de la tête aux pieds : même échelle pour les quatre
# sprites, afin de conserver les tailles relatives dessinées dans les masters.
REFERENCE_SPRITE = "raven"
REFERENCE_FIGURE = 678
# Buste (RV-02) : haut du sprite jusqu'à la taille, découpé sans rééchantillonnage
# pour garder exactement la densité des scènes (cartes Rencontres, Profil).
BUST = 0.40
# Visage (RV-03) : carré de 110 px autour de la tête, pris dans le buste (miniatures
# des messages, contacts et agenda). Coordonnées en pixels du sprite pixel HD.
FACES = {"esteban": (114, 2, 224, 112), "raven": (80, 18, 190, 128),
         "noah": (70, 6, 180, 116), "lily": (62, 32, 172, 142)}

DECORS = {
    "cafe": "assets/scenes/cafe-{p}.png",
    "restaurant": "assets/scenes/raven-{p}.png",
    "books": "assets/scenes/books-{p}.png",
    "atelier": "assets/scenes/atelier-{p}.png",
    "beach": "assets/scenes/beach-{p}.png",
    "apartment-copper": "assets/scenes/apartment-copper-{p}.png",
    "apartment-lavender": "assets/scenes/apartment-lavender-{p}.png",
}
# Vue générique de la baie, recadrée dans le ciel de l'illustration titre
# (aucun personnage). Provisoire pour les lieux sans décor validé.
BAY = {"source": "assets/scenes/title-lunea.webp", "box": (380, 120, 941, 700)}
SPRITES = {
    "esteban": "assets/characters/sprites/esteban-valdes.png",
    "raven": "assets/characters/sprites/raven-moreau.png",
    "noah": "assets/characters/sprites/noah-bennett.png",
    "lily": "assets/characters/sprites/lily-andersen.png",
}


def sha1(path):
    with open(path, "rb") as f:
        return hashlib.sha1(f.read()).hexdigest()


def quantize(rgb, colors):
    rgb = rgb.filter(ImageFilter.UnsharpMask(radius=1, percent=60, threshold=2))
    rgb = ImageEnhance.Contrast(rgb).enhance(1.06)
    q = rgb.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    return q.convert("RGB"), len(q.getcolors(colors + 1) or [])


def lights(img, limit=6):
    """Sources lumineuses ponctuelles : pics de contraste local, en % du cadre."""
    small = img.resize((60, 90), Image.BOX)
    lum = small.convert("L")
    local = ImageChops.subtract(lum, lum.filter(ImageFilter.BoxBlur(7)))
    w, h = small.size
    px, lp, rp = local.load(), lum.load(), small.load()
    peaks = []
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            v = px[x, y]
            if v < 26 or lp[x, y] < 150:
                continue
            if all(v >= px[x + dx, y + dy] for dx in (-1, 0, 1) for dy in (-1, 0, 1)):
                peaks.append((v + lp[x, y] * 0.25, x, y))
    peaks.sort(reverse=True)
    chosen = []
    for score, x, y in peaks:
        if all((x - cx) ** 2 + (y - cy) ** 2 > 64 for _, cx, cy in chosen):
            chosen.append((score, x, y))
        if len(chosen) == limit:
            break
    out = []
    for score, x, y in chosen:
        r, g, b = rp[x, y]
        out.append({"x": round((x + 0.5) / w * 100, 1), "y": round((y + 0.5) / h * 100, 1),
                    "c": "#%02x%02x%02x" % (r, g, b), "s": round(min(1.0, score / 140), 2)})
    return out


def decor(key, src_rel, out_rel, box=None):
    src = Image.open(os.path.join(ROOT, src_rel)).convert("RGB")
    if box:
        src = src.crop(box)
    w = round(src.width * DECOR_H / src.height)
    img, colors = quantize(src.resize((w, DECOR_H), Image.LANCZOS), DECOR_COLORS)
    path = os.path.join(ROOT, out_rel)
    img.save(path, "WEBP", lossless=True, quality=100, method=4)
    return {"file": out_rel, "w": img.width, "h": img.height, "colors": colors,
            "source": src_rel, "sourceSha1": sha1(os.path.join(ROOT, src_rel)), "lights": lights(img)}


def main():
    os.makedirs(os.path.join(OUT, "scenes"), exist_ok=True)
    os.makedirs(os.path.join(OUT, "characters"), exist_ok=True)
    manifest = {"version": 1, "generator": "tools/pixel-hd.py", "density": "1 pixel = 1 point (cadre portrait mobile)",
                "decorHeight": DECOR_H, "decor": {}, "characters": {}}
    for key, pattern in DECORS.items():
        manifest["decor"][key] = {p: decor(key, pattern.format(p=p), f"assets/pixel-hd/scenes/{key}-{p}.webp") for p in PERIODS}
    bay = decor("bay", BAY["source"], "assets/pixel-hd/scenes/lunea-bay.webp", BAY["box"])
    bay["provisional"] = True
    manifest["decor"]["bay"] = {"all": bay}

    ref = Image.open(os.path.join(ROOT, SPRITES[REFERENCE_SPRITE])).getchannel("A").getbbox()
    scale = REFERENCE_FIGURE / (ref[3] - ref[1])
    for key, rel in SPRITES.items():
        src = Image.open(os.path.join(ROOT, rel)).convert("RGBA")
        bb = src.getchannel("A").getbbox()
        src = src.crop(bb)
        size = (round(src.width * scale), round(src.height * scale))
        alpha = src.getchannel("A").resize(size, Image.BOX).point(lambda v: 255 if v > 120 else 0)
        rgb, colors = quantize(src.convert("RGB").resize(size, Image.LANCZOS), CHAR_COLORS)
        img = rgb.convert("RGBA")
        img.putalpha(alpha)
        img = img.crop(img.getchannel("A").getbbox())
        out_rel = f"assets/pixel-hd/characters/{key}.webp"
        img.save(os.path.join(ROOT, out_rel), "WEBP", lossless=True, quality=100, method=4)
        manifest["characters"][key] = {"file": out_rel, "w": img.width, "h": img.height, "colors": colors,
                                       "source": rel, "sourceSha1": sha1(os.path.join(ROOT, rel))}
        bust = img.crop((0, 0, img.width, round(img.height * BUST)))
        bust_rel = f"assets/pixel-hd/characters/{key}-bust.webp"
        bust.save(os.path.join(ROOT, bust_rel), "WEBP", lossless=True, quality=100, method=4)
        manifest["characters"][key]["bust"] = {"file": bust_rel, "w": bust.width, "h": bust.height}
        face = img.crop(FACES[key])
        face_rel = f"assets/pixel-hd/characters/{key}-face.webp"
        face.save(os.path.join(ROOT, face_rel), "WEBP", lossless=True, quality=100, method=4)
        manifest["characters"][key]["face"] = {"file": face_rel, "w": face.width, "h": face.height}

    with open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1)
    with open(os.path.join(OUT, "manifest.js"), "w", encoding="utf-8") as f:
        f.write("// Généré par tools/pixel-hd.py — ne pas modifier à la main.\n")
        f.write("window.AG_PIXEL_HD=" + json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + ";\n")
    total = sum(os.path.getsize(os.path.join(dp, n)) for dp, _, ns in os.walk(OUT) for n in ns if n.endswith(".webp"))
    print(f"{sum(len(v) for v in manifest['decor'].values())} décors, {len(manifest['characters'])} personnages, {total / 1e6:.1f} Mo")


if __name__ == "__main__":
    main()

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

Il écrit assets/pixel-hd/ (WebP sans perte, bustes, visages et expressions
dérivées compris) et assets/pixel-hd/manifest.js
(dimensions, sources, lumières détectées pour l'éclairage dynamique).
"""
import hashlib
import json
import os
import statistics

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
# Ambiance « Minuit » de l'appartement (RV-04) : dérivée de l'appartement Lavande par
# un étalonnage bleu nuit qui garde les lampes chaudes. Force par période.
MIDNIGHT = {"source": "assets/scenes/apartment-lavender-{p}.png",
            "strength": {"morning": .62, "afternoon": .64, "evening": .74, "night": .8}}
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


def decor(key, src_rel, out_rel, box=None, grade=None):
    src = Image.open(os.path.join(ROOT, src_rel)).convert("RGB")
    if box:
        src = src.crop(box)
    w = round(src.width * DECOR_H / src.height)
    small = src.resize((w, DECOR_H), Image.LANCZOS)
    img, colors = quantize(grade(small) if grade else small, DECOR_COLORS)
    path = os.path.join(ROOT, out_rel)
    img.save(path, "WEBP", lossless=True, quality=100, method=4)
    return {"file": out_rel, "w": img.width, "h": img.height, "colors": colors,
            "source": src_rel, "sourceSha1": sha1(os.path.join(ROOT, src_rel)), "lights": lights(img)}


# ---- RV-04 : ambiance Minuit (étalonnage, Pillow seul) ----
# Carte de dégradé bleu nuit appliquée selon la luminance ; les zones chaudes et
# claires (lampes, bougies) sont moins touchées pour rester dorées.
MIDNIGHT_STOPS = [(0, (7, 9, 24)), (.32, (26, 34, 84)), (.6, (70, 92, 172)), (.82, (160, 182, 236)), (1, (236, 234, 255))]


def _midnight_channel(x, c):
    for (x0, c0), (x1, c1) in zip(MIDNIGHT_STOPS, MIDNIGHT_STOPS[1:]):
        if x <= x1:
            return round(c0[c] + (c1[c] - c0[c]) * (x - x0) / (x1 - x0))
    return MIDNIGHT_STOPS[-1][1][c]


MIDNIGHT_LUTS = [[_midnight_channel(v / 255, c) for v in range(256)] for c in range(3)]


def midnight(img, strength=.78):
    img = img.convert("RGB")
    lum_img = img.convert("L")
    graded = Image.merge("RGB", [lum_img.point(MIDNIGHT_LUTS[c]) for c in range(3)])
    r, _, b = img.split()
    warm = ImageChops.multiply(ImageChops.subtract(r, b).point(lambda v: max(0, min(255, round((v - 50) / 60 * 255)))),
                               lum_img.point(lambda v: max(0, min(255, round((v - 150) / 60 * 255)))))
    mask = warm.point(lambda v: round(255 * max(0, strength - .55 * v / 255)))
    return Image.composite(graded, img, mask)


# ---- RV-04 : expressions dérivées des sprites (yeux clos, rougeur), sans redessiner ----
# Coordonnées en pixels du sprite pixel HD. box = zone de l'œil ouvert (x0,y0,x1,y1, x1/y1 exclus),
# lash = coin intérieur, milieu, coin extérieur de la paupière close.
EXPR = {
    "esteban": {"eyes": [{"box": (154, 36, 174, 46), "lash": [(155, 41), (164, 43), (173, 41)]}],
                "cheeks": [(164, 50, 7, 3.2), (146, 52, 4.5, 3)]},
    "raven": {"eyes": [{"box": (105, 47, 129, 58), "lash": [(106, 52), (117, 55), (128, 53)]}],
              "cheeks": [(114, 63, 8, 3.4)]},
    "noah": {"eyes": [{"box": (124, 45, 142, 55), "lash": [(125, 50), (133, 52), (141, 50)]},
                      {"box": (152, 53, 167, 62), "lash": [(153, 58), (159, 60), (166, 57)]}],
             "cheeks": [(129, 61, 8, 3.4), (155, 67, 5, 3)]},
    "lily": {"eyes": [{"box": (99, 60, 119, 70), "lash": [(100, 65), (109, 68), (118, 66)]},
                      {"box": (132, 67, 145, 76), "lash": [(133, 71), (138, 74), (144, 72)]}],
             "cheeks": [(103, 82, 7, 3), (135, 87, 4, 2.5)]},
}

lum = lambda c: (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255
skinlike = lambda c: c[3] > 200 and lum(c) > 0.52 and c[0] >= c[2] + 25


def median_color(cols):
    return tuple(int(statistics.median(c[i] for c in cols)) for i in range(4))


def curve(pts, x):
    (xa, ya), (xm, ym), (xb, yb) = pts
    # parabole passant par les trois points (forme de Lagrange)
    l0 = (x - xm) * (x - xb) / ((xa - xm) * (xa - xb))
    l1 = (x - xa) * (x - xb) / ((xm - xa) * (xm - xb))
    l2 = (x - xa) * (x - xm) / ((xb - xa) * (xb - xm))
    return ya * l0 + ym * l1 + yb * l2


def close_eyes(img, spec):
    im = img.copy(); px = im.load(); src = img.load()
    for eye in spec["eyes"]:
        x0, y0, x1, y1 = eye["box"]
        cx, cy, rx, ry = (x0 + x1 - 1) / 2, (y0 + y1 - 1) / 2, (x1 - x0) / 2 + .3, (y1 - y0) / 2 + .3
        below = [src[x, y] for x in range(int(cx) - 4, int(cx) + 5) for y in range(y1, y1 + 4) if skinlike(src[x, y])]
        lid = median_color(below) if below else (230, 170, 130, 255)
        crease = tuple(int(v * .86) for v in lid[:3]) + (255,)
        box = [src[x, y] for x in range(x0, x1) for y in range(y0, y1)]
        darks = sorted(box, key=lum)[:12]
        lash = median_color(darks)
        xa, xb = eye["lash"][0][0], eye["lash"][2][0]
        for x in range(x0, x1):
            yc = curve(eye["lash"], min(max(x, xa), xb))
            for y in range(y0, y1):
                inside = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1
                if not inside or skinlike(src[x, y]):
                    continue
                if y < yc - 1.5:
                    px[x, y] = lid
                elif y < yc - .5:
                    px[x, y] = crease
                elif y <= yc + .5:
                    px[x, y] = lash
                else:
                    px[x, y] = lid
        # trait de cils continu, épaissi au centre
        for x in range(xa, xb + 1):
            yc = curve(eye["lash"], x); t = (x - xa) / max(1, xb - xa)
            px[x, round(yc)] = lash
            if .2 < t < .85:
                px[x, round(yc) + 1] = lash
            if x == xb:
                px[x, round(yc) - 1] = lash
    return im


def blush(img, spec, strength=1.0):
    im = img.copy(); px = im.load(); src = img.load()
    pink, light = (232, 92, 118), (255, 214, 220)
    for (cx, cy, rx, ry) in spec["cheeks"]:
        for x in range(int(cx - rx - 1), int(cx + rx + 2)):
            for y in range(int(cy - ry - 1), int(cy + ry + 2)):
                c = src[x, y]
                if not skinlike(c):
                    continue
                d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2
                if d > 1:
                    continue
                a = (.40 if d < .3 else .28 if d < .65 else .15) * strength
                px[x, y] = tuple(round(c[i] * (1 - a) + pink[i] * a) for i in range(3)) + (c[3],)
        # petites hachures claires en diagonale « / / / »
        for i in (-1, 0, 1):
            hx = round(cx + i * rx * .5)
            for j in range(3):
                x, y = hx + 1 - j, round(cy - 1 + j)
                if skinlike(src[x, y]) and ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1:
                    c = px[x, y]
                    px[x, y] = tuple(round(c[k] * .45 + light[k] * .55) for k in range(3)) + (c[3],)
    return im



def main():
    os.makedirs(os.path.join(OUT, "scenes"), exist_ok=True)
    os.makedirs(os.path.join(OUT, "characters"), exist_ok=True)
    manifest = {"version": 1, "generator": "tools/pixel-hd.py", "density": "1 pixel = 1 point (cadre portrait mobile)",
                "decorHeight": DECOR_H, "decor": {}, "characters": {}}
    for key, pattern in DECORS.items():
        manifest["decor"][key] = {p: decor(key, pattern.format(p=p), f"assets/pixel-hd/scenes/{key}-{p}.webp") for p in PERIODS}
    manifest["decor"]["apartment-midnight"] = {
        p: dict(decor("apartment-midnight", MIDNIGHT["source"].format(p=p), f"assets/pixel-hd/scenes/apartment-midnight-{p}.webp",
                      grade=lambda im, k=MIDNIGHT["strength"][p]: midnight(im, k)), derived="midnight")
        for p in PERIODS}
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
        closed = close_eyes(img, EXPR[key])
        variants = {"blink": closed, "blush": blush(img, EXPR[key]), "glow": blush(closed, EXPR[key])}
        manifest["characters"][key]["expressions"] = {}
        for name, v in variants.items():
            rel_v = f"assets/pixel-hd/characters/{key}-{name}.webp"
            v.save(os.path.join(ROOT, rel_v), "WEBP", lossless=True, quality=100, method=4)
            manifest["characters"][key]["expressions"][name] = {"file": rel_v}
        bb = variants["blush"].crop((0, 0, img.width, round(img.height * BUST)))
        bb_rel = f"assets/pixel-hd/characters/{key}-bust-blush.webp"
        bb.save(os.path.join(ROOT, bb_rel), "WEBP", lossless=True, quality=100, method=4)
        manifest["characters"][key]["bust"]["blush"] = bb_rel

    with open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1)
    with open(os.path.join(OUT, "manifest.js"), "w", encoding="utf-8") as f:
        f.write("// Généré par tools/pixel-hd.py — ne pas modifier à la main.\n")
        f.write("window.AG_PIXEL_HD=" + json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + ";\n")
    total = sum(os.path.getsize(os.path.join(dp, n)) for dp, _, ns in os.walk(OUT) for n in ns if n.endswith(".webp"))
    print(f"{sum(len(v) for v in manifest['decor'].values())} décors, {len(manifest['characters'])} personnages, {total / 1e6:.1f} Mo")


if __name__ == "__main__":
    main()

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
    python tools/pixel-hd.py menu   # menu principal seul

Il écrit assets/pixel-hd/ (WebP sans perte, bustes, visages et expressions
dérivées compris, plus le menu principal 2.1 : titre, logo, médaillon et
avatars du joueur) et assets/pixel-hd/manifest.js
(dimensions, sources, lumières détectées pour l'éclairage dynamique).
"""
import colorsys
import hashlib
import json
import os
import statistics
import sys

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont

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
# Pour chaque œil : top / bottom = bord haut des cils et bord bas de la paupière (3 points chacun,
# coin intérieur, milieu, coin extérieur) ; tout ce qui est entre les deux est refait.
# lash = trait de la paupière close ; wing = pixels d'eye-liner ajoutés au coin extérieur.
EXPR = {
    "esteban": {"eyes": [{"top": [(153, 39), (165, 38), (175, 36)], "bottom": [(153, 42), (162, 44), (175, 41)],
                          "lash": [(155, 41), (164, 43), (174, 40)]}],
                "cheeks": [(164, 50, 7, 3.2), (146, 52, 4.5, 3)]},
    "raven": {"eyes": [{"top": [(104, 49), (115, 46), (130, 49)], "bottom": [(104, 53), (118, 58), (130, 56)],
                        "lash": [(106, 52), (117, 55), (128, 53)], "wing": [(129, 52), (130, 51), (131, 51)], "shadow": True}],
              "cheeks": [(114, 63, 8, 3.4)]},
    "noah": {"eyes": [{"top": [(123, 49), (131, 47), (142, 50)], "bottom": [(123, 51), (133, 54), (142, 55)],
                       "lash": [(125, 50), (133, 52), (141, 51)], "tone": "ring", "crease": False},
                      {"top": [(152, 57), (160, 55), (168, 56)], "bottom": [(152, 59), (161, 62), (168, 62)],
                       "lash": [(153, 58), (160, 60), (167, 58)], "tone": "ring", "crease": False}],
             "cheeks": [(129, 61, 8, 3.4), (155, 67, 5, 3)]},
    "lily": {"eyes": [{"top": [(98, 64), (109, 61), (119, 63)], "bottom": [(98, 66), (108, 69), (119, 67)],
                       "lash": [(100, 65), (109, 68), (118, 66)], "wing": [(119, 66)]},
                      {"top": [(133, 70), (137, 69), (141, 69)], "bottom": [(133, 74), (137, 75), (141, 74)],
                       "lash": [(133, 72), (137, 74), (141, 72)]}],
             "cheeks": [(103, 82, 7, 3), (135, 87, 4, 2.5)]},
}

lum = lambda c: (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255
skinlike = lambda c: c[3] > 200 and lum(c) > 0.52 and c[0] >= c[2] + 25


def curve(pts, x):
    (xa, ya), (xm, ym), (xb, yb) = pts
    l0 = (x - xm) * (x - xb) / ((xa - xm) * (xa - xb))
    l1 = (x - xa) * (x - xb) / ((xm - xa) * (xm - xb))
    l2 = (x - xa) * (x - xm) / ((xb - xa) * (xb - xm))
    return ya * l0 + ym * l1 + yb * l2


def nearest(pal, c):
    return min(pal, key=lambda p: (p[0] - c[0]) ** 2 * 3 + (p[1] - c[1]) ** 2 * 4 + (p[2] - c[2]) ** 2 * 2)


skin_ok = lambda c: c[3] > 200 and lum(c) > .33 and c[0] > c[2] + 20 and not (lum(c) > .8 and max(c[:3]) - min(c[:3]) < 40)


def _median(cols):
    cols = sorted(cols, key=lum)
    return cols[len(cols) // 2]


def close_eyes(img, spec):
    """Ferme les yeux comme le ferait un dessinateur : le contour de l'œil ouvert est repeint
    dans le ton de base de la peau (pris sous l'œil), son bord est fondu sur trois pixels dans la peau
    voisine, le tout ramené à la palette du visage ; puis un pli discret et le trait de cils."""
    im = img.copy(); px = im.load(); src = img.load()
    for eye in spec["eyes"]:
        xa0, xb0 = eye["top"][0][0], eye["top"][2][0]
        mask = set()
        for x in range(xa0, xb0 + 1):
            for y in range(round(curve(eye["top"], x)), round(curve(eye["bottom"], x)) + 1):
                mask.add((x, y))
        ys = [y for _, y in mask]
        ring = [src[x, y][:3] for x in range(xa0 - 4, xb0 + 5) for y in range(min(ys) - 4, max(ys) + 6)
                if (x, y) not in mask and skin_ok(src[x, y])]
        pal = sorted(set(ring))
        under = [src[x, y][:3] for x in range(xa0 + 2, xb0 - 1) for y in range(round(curve(eye["bottom"], x)) + 2, round(curve(eye["bottom"], x)) + 5)
                 if skin_ok(src[x, y])]
        base = _median(ring) if eye.get("tone") == "ring" or not under else _median(under)
        # ton de base partout, puis fondu de trois pixels vers la peau qui entoure l'œil
        cur = {p: tuple(float(v) for v in base) for p in mask}
        for _ in range(3):
            nxt = {}
            for (x, y), c in cur.items():
                nb = []
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    q = (x + dx, y + dy)
                    if q in cur:
                        nb.append(cur[q])
                    elif skin_ok(src[q]):
                        nb.append(src[q][:3])
                nxt[(x, y)] = c if not nb else tuple((c[i] + sum(n[i] for n in nb) / len(nb)) / 2 for i in range(3))
            cur = nxt
        for p, c in cur.items():
            px[p] = nearest(pal, c) + (255,)
        la, lb = eye["lash"][0][0], eye["lash"][2][0]
        span = max(1, lb - la)
        line = {x: round(curve(eye["lash"], x)) for x in range(la, lb + 1)}
        darks = sorted((src[x, y] for (x, y) in mask if lum(src[x, y]) < .3), key=lum)
        ink = darks[len(darks) // 10][:3] if darks else (40, 20, 30)
        ink2 = darks[len(darks) // 3][:3] if darks else (70, 40, 45)
        # pli de paupière : ton de peau chaud plus foncé, deux à trois pixels au-dessus du trait, au centre
        warm = [p for p in pal if p[0] > p[2] + 45 and .68 * lum(base) < lum(p) < .86 * lum(base)]
        if warm and not eye.get("shadow") and eye.get("crease", True):
            crease = max(warm, key=lambda p: p[0] - p[2])
            for x in range(la + 2, lb - 1):
                if .25 < (x - la) / span < .75:
                    px[x, line[x] - 3 if lb - la > 14 else line[x] - 2] = crease + (255,)
        if eye.get("shadow"):
            reds = sorted((src[x, y][:3] for (x, y) in mask if src[x, y][0] > src[x, y][1] + 60 and .22 < lum(src[x, y]) < .62), key=lum)
            if reds:
                sh = reds[len(reds) * 2 // 3]
                for x in range(la + 1, lb):
                    for d, a in ((1, .5), (2, .3), (3, .14)):
                        y = line[x] - d
                        if (x, y) in mask:
                            c = px[x, y]
                            px[x, y] = tuple(round(c[i] * (1 - a) + sh[i] * a) for i in range(3)) + (255,)
        prev = None
        for x in range(la, lb + 1):
            t = (x - la) / span; y = line[x]
            px[x, y] = (ink if .1 < t < .92 else ink2) + (255,)
            if .3 < t < .76:
                px[x, y + 1] = ink + (255,)
            if prev is not None and abs(y - prev) > 1:
                px[x, (y + prev) // 2] = ink + (255,)
            prev = y
        for (x, y) in eye.get("wing", []):
            px[x, y] = ink + (255,)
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



# ---- Menu principal 2.1 : écran titre, logo, médaillon, avatars du joueur ----
# Illustration titre entière à la hauteur des décors ; le cadre la recouvre (cover).
TITLE = "assets/scenes/title-lunea.webp"
EMBLEM = "assets/app-icons/icon-512.png"
# Logo dessiné une fois à partir de la police Gabriola (Windows). Sans cette police,
# le fichier déjà présent dans le dépôt est conservé tel quel.
LOGO_FONT = "C:/Windows/Fonts/Gabriola.ttf"
# Avatars du joueur (SpriteCook, 17/12/2026, sur le style du casting) : masters en
# assets/characters/avatars/, réduits à la densité des scènes, puis découpés en
# calques recolorables (cheveux, teint, yeux) qui gardent la palette du dessin.
AVATARS = {"m": ("assets/characters/avatars/player-m.png", 392), "f": ("assets/characters/avatars/player-f.png", 380)}
# Zones en pixels de l'avatar pixel HD, relevées sur des agrandissements ×4 et ×12.
AV_ZONES = {
    "m": {"hair_y": 62, "face": (98, 31, 134, 70), "eyes": [(107, 40, 115, 45), (122, 40, 129, 46)], "skin_y": 74,
          "chest": (104, 68, 132, 74), "hands": [(20, 185, 75, 235), (140, 185, 200, 235)]},
    "f": {"hair_y": 80, "face": (102, 22, 134, 60), "eyes": [(106, 27, 114, 32), (122, 27, 130, 33)], "skin_y": 67,
          "chest": (104, 56, 133, 98), "hands": [(15, 180, 70, 232), (130, 180, 195, 232)]},
}
# Choix du jeu (Cheveux, Yeux, Teint) : None garde les couleurs du dessin.
AV_HAIR = {"Brun": None,
           "Noir": ["#131119", "#211d29", "#302a3a", "#443c50", "#5d536b", "#7a6f8a"],
           "Blond": ["#5e4426", "#87663a", "#b08a52", "#d0ac6c", "#e8cc90", "#f7e6b8"],
           "Roux": ["#3e160f", "#6a2615", "#93391b", "#bb5424", "#dc7a3a", "#f2a466"]}
AV_EYES = {"Noisette": None, "Bleu": ["#14243d", "#26466f", "#3d6ea3", "#6c9cc9"],
           "Vert": ["#142a17", "#24492a", "#3c7343", "#68a06a"], "Marron": ["#1c100b", "#331d13", "#4e2e1d", "#6e4429"]}
# Teints de l'écran de création (mêmes nuanciers que le jeu) ; le dessin correspond au teint 2 (index 1).
AV_TONES = ["#f5d4bd", "#dcb092", "#b98265", "#8a5942", "#5a382c"]
AV_DRAWN_TONE = 1


def _hex(s):
    return tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))


def _hsv(c):
    return colorsys.rgb_to_hsv(*(v / 255 for v in c[:3]))


def _lum(c):
    return .299 * c[0] + .587 * c[1] + .114 * c[2]


def _inside(x, y, b):
    return b[0] <= x < b[2] and b[1] <= y < b[3]


def _tone_ramp(hexc):
    H, S, V = _hsv(_hex(hexc))
    out = []
    for kv, ds, dh in [(.6, .12, -.022), (.8, .06, -.011), (1, 0, 0), (1.08, -.07, .01)]:
        r, g, b = colorsys.hsv_to_rgb((H + dh) % 1, min(1, max(0, S + ds)), min(1, V * kv))
        out.append((round(r * 255), round(g * 255), round(b * 255)))
    return out


def _layer(im, mask, ramp=None):
    """Calque de la zone : couleurs d'origine, ou luminance projetée sur une rampe (une couleur source, une couleur cible)."""
    px = im.load()
    lut = {}
    if ramp:
        ramp = [_hex(c) if isinstance(c, str) else c for c in ramp]
        cols = sorted({px[x, y][:3] for (x, y) in mask}, key=_lum)
        lo, hi = _lum(cols[0]), _lum(cols[-1])
        for c in cols:
            lut[c] = ramp[min(len(ramp) - 1, int((_lum(c) - lo) / max(1, hi - lo) * len(ramp)))]
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0))
    lp = lay.load()
    for (x, y) in mask:
        lp[x, y] = (lut[px[x, y][:3]] if ramp else px[x, y][:3]) + (255,)
    return lay


def _save(img, rel):
    img.save(os.path.join(ROOT, rel), "WEBP", lossless=True, quality=100, method=4)
    return rel


def avatar(g):
    rel, fig = AVATARS[g]
    src = Image.open(os.path.join(ROOT, rel)).convert("RGBA")
    src = src.crop(src.getchannel("A").getbbox())
    size = (round(src.width * fig / src.height), fig)
    alpha = src.getchannel("A").resize(size, Image.BOX).point(lambda v: 255 if v > 120 else 0)
    rgb = src.convert("RGB").resize(size, Image.LANCZOS)
    rgb = rgb.quantize(colors=CHAR_COLORS, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    im = rgb.convert("RGBA")
    im.putalpha(alpha)
    z, px = AV_ZONES[g], im.load()
    hair, skin, eyes = set(), set(), set()
    for y in range(im.height):
        for x in range(im.width):
            c = px[x, y]
            if not c[3]:
                continue
            H, S, V = _hsv(c)
            brownish = 5 <= H * 360 <= 38
            in_eye = any(_inside(x, y, b) for b in z["eyes"])
            if in_eye and brownish and .12 <= V <= .6 and S >= .2:
                eyes.add((x, y))
                continue
            in_face, in_chest = _inside(x, y, z["face"]), _inside(x, y, z["chest"])
            if (y < z["hair_y"] and not in_eye and not in_chest and brownish
                    and ((not in_face and S >= .36 and V <= .68) or (in_face and S >= .42 and V <= .5))):
                hair.add((x, y))
                continue
            if ((y < z["skin_y"] or any(_inside(x, y, b) for b in z["hands"]))
                    and brownish and S >= (.28 if y >= 58 else .2) and V >= .5):
                skin.add((x, y))
    # pixels de cheveux isolés écartés (moins de deux voisins)
    hair = {(x, y) for (x, y) in hair if sum((x + dx, y + dy) in hair for dx in (-1, 0, 1) for dy in (-1, 0, 1)) >= 3}
    base = f"assets/pixel-hd/avatars/{g}"
    out = {"file": _save(im, base + "-base.webp"), "w": im.width, "h": im.height, "source": rel,
           "sourceSha1": sha1(os.path.join(ROOT, rel)), "hair": {}, "eyes": {}, "tones": []}
    for k, ramp in AV_HAIR.items():
        out["hair"][k] = _save(_layer(im, hair, ramp), f"{base}-hair-{k.lower()}.webp")
    for i, t in enumerate(AV_TONES):
        out["tones"].append(_save(_layer(im, skin, None if i == AV_DRAWN_TONE else _tone_ramp(t)), f"{base}-skin-{i}.webp"))
    for k, ramp in AV_EYES.items():
        out["eyes"][k] = _save(_layer(im, eyes, ramp), f"{base}-eyes-{k.lower()}.webp")
    return out


def logo():
    rel = "assets/pixel-hd/ui/logo.webp"
    if not os.path.exists(LOGO_FONT):
        im = Image.open(os.path.join(ROOT, rel))
        return {"file": rel, "w": im.width, "h": im.height}
    W, H, S = 340, 104, 4
    font = ImageFont.truetype(LOGO_FONT, 104 * S)
    tmp = Image.new("L", (W * S, H * S), 0)
    d = ImageDraw.Draw(tmp)
    bb = d.textbbox((0, 0), "Afterglow", font=font)
    d.text(((W * S - (bb[2] - bb[0])) // 2 - bb[0], (H * S - (bb[3] - bb[1])) // 2 - bb[1]), "Afterglow", font=font, fill=255)
    mask = tmp.resize((W, H), Image.BOX).point(lambda v: 255 if v > 92 else 0)
    top, bot = mask.getbbox()[1], mask.getbbox()[3]
    # rampe cuivre-champagne en six bandes, reflet clair d'un pixel sur les bords hauts, contour prune
    ramp = [(255, 246, 228), (248, 228, 196), (240, 206, 160), (226, 176, 126), (201, 140, 98), (170, 104, 78)]
    face = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    px, m = face.load(), mask.load()
    for y in range(H):
        band = ramp[min(len(ramp) - 1, max(0, int((y - top) / max(1, bot - top) * len(ramp))))]
        for x in range(W):
            if m[x, y]:
                px[x, y] = ((255, 251, 240) if y and not m[x, y - 1] else band) + (255,)
    edge = mask.filter(ImageFilter.MaxFilter(3))
    outline = Image.new("RGBA", (W, H), (46, 22, 40, 255))
    outline.putalpha(edge)
    shadow = Image.new("RGBA", (W, H), (20, 10, 24, 255))
    shadow.putalpha(edge)
    final = Image.new("RGBA", (W, H + 2), (0, 0, 0, 0))
    final.alpha_composite(shadow, (0, 2))
    final.alpha_composite(outline, (0, 0))
    final.alpha_composite(face, (0, 0))
    final = final.crop(final.getchannel("A").getbbox())
    return {"file": _save(final, rel), "w": final.width, "h": final.height, "font": "Gabriola"}


def emblem():
    ic = Image.open(os.path.join(ROOT, EMBLEM)).convert("RGB").crop((14, 14, 498, 498)).resize((64, 64), Image.LANCZOS)
    ic = ic.quantize(colors=64, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGBA")
    disc = Image.new("L", (256, 256), 0)
    ImageDraw.Draw(disc).ellipse((6, 6, 250, 250), fill=255)
    ic.putalpha(disc.resize((64, 64), Image.BOX).point(lambda v: 255 if v > 128 else 0))
    return {"file": _save(ic, "assets/pixel-hd/ui/emblem.webp"), "w": 64, "h": 64, "source": EMBLEM}


def menu(manifest):
    for d in ("scenes", "ui", "avatars"):
        os.makedirs(os.path.join(OUT, d), exist_ok=True)
    manifest["title"] = decor("title", TITLE, "assets/pixel-hd/scenes/title-lunea.webp")
    manifest["ui"] = {"logo": logo(), "emblem": emblem()}
    manifest["avatars"] = {g: avatar(g) for g in AVATARS}


def write(manifest):
    with open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1)
    with open(os.path.join(OUT, "manifest.js"), "w", encoding="utf-8") as f:
        f.write("// Généré par tools/pixel-hd.py — ne pas modifier à la main.\n")
        f.write("window.AG_PIXEL_HD=" + json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + ";\n")


def main():
    if sys.argv[1:] == ["menu"]:
        # Menu seul : les décors et personnages déjà produits ne sont pas recalculés.
        with open(os.path.join(OUT, "manifest.json"), encoding="utf-8") as f:
            manifest = json.load(f)
        menu(manifest)
        write(manifest)
        print("menu : titre, logo, médaillon, 2 avatars")
        return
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

    menu(manifest)
    write(manifest)
    total = sum(os.path.getsize(os.path.join(dp, n)) for dp, _, ns in os.walk(OUT) for n in ns if n.endswith(".webp"))
    print(f"{sum(len(v) for v in manifest['decor'].values())} décors, {len(manifest['characters'])} personnages, {total / 1e6:.1f} Mo")


if __name__ == "__main__":
    main()

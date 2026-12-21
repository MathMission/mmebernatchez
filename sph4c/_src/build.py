#!/usr/bin/env python3
"""Construit les pages de leçon SPH4C (non répertoriées) à partir de _src/uN/*.js.
Chaque leçon reçoit une adresse fixe et difficile à deviner, gardée dans slugs.json.
Usage : python3 _src/build.py   (depuis le dossier sph4c)"""
import json, os, random, string, glob, re

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
SLUGS = os.path.join(ICI, 'slugs.json')
slugs = json.load(open(SLUGS)) if os.path.exists(SLUGS) else {}

PAGE = '''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>SPH4C {id} – {titre} | Mme Bernatchez</title>
<link rel="icon" href="logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Space+Grotesk:wght@500;700&display=swap">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">
<link rel="stylesheet" href="moteur.css">
</head>
<body>
<div id="app"><p style="padding:20px">Chargement de la leçon…</p></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="outils.js"></script>
<script>
{contenu}
</script>
<script src="moteur.js"></script>
</body>
</html>
'''

def slug(lid):
    if lid not in slugs:
        r = ''.join(random.choice(string.ascii_lowercase + string.digits) for _ in range(6))
        slugs[lid] = lid.replace('.', '-') + '-' + r
    return slugs[lid]

for f in sorted(glob.glob(os.path.join(ICI, 'u*', '*.js'))):
    src = open(f, encoding='utf-8').read()
    lid = re.search(r"id:\s*'([^']+)'", src).group(1)
    titre = re.search(r"titre:\s*'((?:[^'\\]|\\.)*)'", src).group(1).replace("\\'", "'")
    out = os.path.join(RACINE, slug(lid) + '.html')
    open(out, 'w', encoding='utf-8').write(PAGE.replace('{id}', lid).replace('{titre}', titre).replace('{contenu}', src.strip()))
    print(lid, '->', os.path.basename(out))

json.dump(slugs, open(SLUGS, 'w'), indent=1, sort_keys=True)

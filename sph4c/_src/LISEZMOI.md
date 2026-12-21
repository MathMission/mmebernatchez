# SPH4C — leçons autonomes

Pages web non répertoriées (aucun lien dans le menu du site). Les élèves y accèdent par le calendrier SPH4C.

- `moteur.js` / `moteur.css` : le moteur commun (questions vérifiées dans la page, simulations, PDF, courriel).
- `outils.js` : graphiques SVG.
- `_src/uN/*.js` : le contenu de chaque leçon. Après une modification : `python3 _src/build.py` (depuis `sph4c/`).
- `_src/slugs.json` : l'adresse fixe de chaque leçon (ne pas modifier, sinon les liens du calendrier changent).

À la fin d'une leçon, l'élève crée un PDF (réponses, nombre d'essais, temps passé sur la page) et l'envoie à bernatcheza@csviamonde.ca avec le titre « SPH4C – 1.3 – Prénom Nom ».

## Sources LaTeX (dossier `_latex/`)

Cahier d’exercices et test pratique de chaque unité, dans le même gabarit que les autres cours. **Les vrais tests et leurs corrigés ne sont jamais dans ce dépôt public** : ils sont dans Google Drive, dossier « Tests et corrigés (PRIVÉ) » (le `.gitignore` les bloque ici). Compiler : `./compiler.sh cahier_u1.tex` (version élève et version enseignante dans `out/`). Les PDF publiés sont dans `pdf/`.

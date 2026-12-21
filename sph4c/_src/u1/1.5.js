const R = String.raw;
const H = [10, 20, 45, 80];
const tc = h => Math.sqrt(2 * h / 9.8);
window.LECON = {
id: '1.5',
cahier: { url: 'pdf/SPH4C_U1_Cahier_exercices.pdf', pages: '10 et 11' },
titre: 'La chute libre',
intro: R`Un objet en <b>chute libre</b> tombe avec une accélération constante. Tu vas mesurer cette accélération, $g$, avec une tour virtuelle, puis l’utiliser dans les équations de la leçon 1.4.`,
blocs: [
{ type: 'partie', titre: 'Partie A — L’accélération gravitationnelle' },
{ type: 'texte', html: R`<p>Un objet est en <b>chute libre</b> quand la seule force qui agit sur lui est la gravité. Près de la surface de la Terre, si on néglige la résistance de l’air, <b>tous les objets</b> tombent avec la même accélération, peu importe leur masse.</p>` },
{ type: 'retenir', html: R`<p>$$g = 9{,}8\ \text{m/s}^2 \ \text{[vers le bas]}$$</p>
<p>Pour un objet <b>lâché</b> (sans vitesse initiale), choisis le bas comme sens positif : $v_i = 0$ et $a = +9{,}8\ \text{m/s}^2$. Les équations deviennent :</p>
<p>$$v_f = 9{,}8\,\Delta t \qquad \Delta d = \tfrac{1}{2}(9{,}8)(\Delta t)^2 \qquad v_f^2 = 2(9{,}8)\,\Delta d$$</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>On lâche une balle du haut d’un édifice de 20 m. Combien de temps prend-elle pour toucher le sol ? À quelle vitesse arrive-t-elle ?</p>`, solution: R`<p>$\Delta t = \sqrt{\dfrac{2\,\Delta d}{g}} = \sqrt{\dfrac{2 \times 20}{9{,}8}} = 2{,}0\ \text{s}$</p><p>$v_f = g\,\Delta t = 9{,}8 \times 2{,}02 = 19{,}8\ \text{m/s} \approx 20\ \text{m/s}$ [vers le bas]</p>` },
{ type: 'texte', html: R`<p><b>Et la résistance de l’air ?</b> Dans la réalité, l’air pousse contre un objet qui tombe. Plus l’objet va vite, plus cette force est grande. Pour un parachutiste, elle finit par égaler son poids : il arrête alors d’accélérer et tombe à une vitesse constante, la <b>vitesse limite</b>.</p>` },
{ type: 'question', id: 'a1', kind: 'choix', enonce: 'Sur la Lune (pas d’air), un astronaute lâche en même temps un marteau et une plume de la même hauteur. Que se passe-t-il ?', choix: ['Le marteau touche le sol en premier', 'La plume touche le sol en premier', 'Ils touchent le sol en même temps', 'La plume flotte'], bonne: 2, explication: 'Sans air, tous les objets ont la même accélération : ils tombent ensemble.' },

{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : mesurer g' },
{ type: 'texte', html: R`<p><b>But :</b> mesurer l’accélération gravitationnelle.</p>
<p><b>Méthode :</b> règle la hauteur avec le curseur, lâche la balle et note le temps de chute affiché. Fais-le pour chaque hauteur du tableau. Ensuite, calcule $g$ pour chaque ligne avec $g = \dfrac{2\,h}{t^2}$ (c’est l’équation (2) avec $v_i = 0$, où on a isolé $a$).</p>` },
{ type: 'sim', id: 'tour', sim: 'chute', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Temps de chute', colonnes: ['Hauteur h (m)', 'Temps t (s)', 'g calculée (m/s²)'], lignes: 4,
  fixes: H.map(h => [h]),
  remplir: () => H.map(h => [h, tc(h), 2 * h / tc(h) ** 2]),
  verifier: t => {
    if (!t.every(l => Math.abs(l[1] - tc(l[0])) <= 0.03)) return { ok: false, msg: 'Certains temps ne correspondent pas à la simulation pour cette hauteur.' };
    if (!t.every(l => Math.abs(l[2] - 2 * l[0] / l[1] ** 2) <= 0.03 * l[2])) return { ok: false, msg: 'Vérifie tes calculs de g : g = 2h ÷ t².' };
    return { ok: true, msg: 'Mesures et calculs cohérents.' };
  } },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Calcule la moyenne de tes quatre valeurs de g.', rep: (p, S) => { const t = S.tab.donnees || []; const v = t.map(l => parseFloat(String(l[2]).replace(',', '.'))).filter(isFinite); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 9.8; }, tol: 0.02, unite: 'm/s²', montre: 'la moyenne des quatre valeurs de ta colonne g', indice: 'Additionne les quatre valeurs et divise par 4.' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Calcule le pourcentage d’écart entre ta moyenne et la valeur acceptée 9,8 m/s² : écart = |ta valeur − 9,8| ÷ 9,8 × 100.', rep: (p, S) => { const t = S.tab.donnees || []; const v = t.map(l => parseFloat(String(l[2]).replace(',', '.'))).filter(isFinite); const m = v.length ? v.reduce((a, b) => a + b, 0) / v.length : 9.8; return Math.abs(m - 9.8) / 9.8 * 100; }, abs: 0.3, unite: '%' },
{ type: 'question', id: 'b3', kind: 'texte', enonce: 'Dans un vrai labo, on mesure le temps de chute avec un chronomètre à la main. Nomme une source d’erreur et explique comment elle changerait la valeur de g.', min: 30 },

{ type: 'partie', titre: 'Partie C — Problèmes' },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'On lâche une roche dans un puits. Elle touche l’eau après 2,5 s. Quelle est la profondeur jusqu’à l’eau ?', rep: 30.6, unite: 'm', indice: R`$\Delta d = \tfrac{1}{2}\,g\,(\Delta t)^2$` },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'À quelle vitesse la roche frappe-t-elle l’eau ?', rep: 24.5, unite: 'm/s', indice: R`$v_f = g\,\Delta t$` },
{ type: 'question', id: 'c3', kind: 'num', enonce: 'Une pomme tombe d’une branche à 3,2 m du sol. Combien de temps dure sa chute ?', rep: 0.808, unite: 's' },
{ type: 'question', id: 'c4', kind: 'num', enonce: 'Un plongeur saute d’un tremplin de 10 m (sans vitesse initiale). À quelle vitesse entre-t-il dans l’eau ?', rep: 14.0, unite: 'm/s', indice: R`$v_f^2 = 2\,g\,\Delta d$` },
{ type: 'question', id: 'c5', kind: 'texte', enonce: 'Explique pourquoi un parachutiste finit par tomber à vitesse constante, même si la gravité continue d’agir sur lui.', min: 30 }
]
};

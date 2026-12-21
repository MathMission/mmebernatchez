const R = String.raw;
const gv = graphique({ xmax: 10, ymax: 20, sx: 1, sy: 5, xl: 'Temps (s)', yl: 'Vitesse (m/s)', aria: 'Graphique vitesse-temps',
  series: [{ pts: [[0, 0], [4, 12], [8, 12], [10, 0]] }], etiquettes: [[1.6, 9, 'A'], [6, 14.5, 'B'], [9.3, 9, 'C']],
  legende: 'Une voiture démarre à un feu, roule, puis s’arrête au feu suivant.' });
window.LECON = {
id: '1.3',
cahier: { url: 'pdf/SPH4C_U1_Cahier_exercices.pdf', pages: '6 et 7' },
titre: 'Accélération et graphiques vitesse-temps',
intro: R`Quand la vitesse change, il y a une <b>accélération</b>. Tu vas la calculer, la lire sur un graphique vitesse-temps et utiliser l’<b>aire</b> sous ce graphique pour trouver un déplacement.`,
params: r => ({ a: (8 + Math.floor(r() * 13)) / 10 }),
blocs: [
{ type: 'partie', titre: 'Partie A — L’accélération' },
{ type: 'texte', html: R`<p>L’<b>accélération</b> est le taux de variation de la vitesse : elle dit de combien la vitesse change à chaque seconde.</p>` },
{ type: 'retenir', html: R`<p>$$a = \frac{\Delta v}{\Delta t} = \frac{v_f - v_i}{\Delta t}$$</p><p>Unité : $\dfrac{\text{m/s}}{\text{s}} = \text{m/s}^2$. Une accélération de 3 m/s² veut dire que la vitesse augmente de 3 m/s à chaque seconde.</p>
<p>Si l’objet <b>ralentit</b>, $v_f < v_i$ et l’accélération est <b>négative</b> (on dit aussi une décélération).</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une voiture passe de 0 à 27 m/s en 9,0 s. Quelle est son accélération ?</p>`, solution: R`<p>$a = \dfrac{27\ \text{m/s} - 0\ \text{m/s}}{9{,}0\ \text{s}} = 3{,}0\ \text{m/s}^2$</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Un autobus roule à 15 m/s et s’arrête en 5,0 s. Quelle est son accélération ? Garde le signe.', rep: -3.0, unite: 'm/s²', indice: 'La vitesse finale est 0 m/s.' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Une moto accélère à 4,0 m/s² à partir de 6,0 m/s. Quelle est sa vitesse après 3,0 s ?', rep: 18, unite: 'm/s', indice: R`Isole $v_f$ : $v_f = v_i + a\,\Delta t$.` },

{ type: 'partie', titre: 'Partie B — Le graphique vitesse-temps' },
{ type: 'retenir', html: R`<p>Dans un graphique vitesse-temps :</p><ul>
<li>la <b>pente</b> est l’accélération : $a = \dfrac{\Delta v}{\Delta t}$ ;</li>
<li>une droite horizontale : vitesse constante, $a = 0$ ;</li>
<li>l’<b>aire sous la courbe</b> est le déplacement : rectangle $= b \times h$, triangle $= \frac{1}{2}\,b \times h$.</li></ul>` },
{ type: 'texte', html: gv },
{ type: 'exemple', titre: 'Exemple 2', enonce: R`<p>Quel est le déplacement de la voiture pendant le segment A (de 0 à 4 s) ?</p>`, solution: R`<p>C’est un triangle : $\Delta d = \frac{1}{2} \times 4\ \text{s} \times 12\ \text{m/s} = 24\ \text{m}$.</p>` },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Quelle est l’accélération pendant le segment A ?', rep: 3.0, unite: 'm/s²' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Quel est le déplacement pendant le segment B (de 4 à 8 s) ?', rep: 48, unite: 'm', indice: 'C’est un rectangle : base × hauteur.' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Quelle est l’accélération pendant le segment C ? Garde le signe.', rep: -6.0, unite: 'm/s²' },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Quel est le déplacement total de la voiture entre les deux feux (0 à 10 s) ?', rep: 84, unite: 'm', indice: 'Additionne les aires A, B et C.' },

{ type: 'partie', titre: 'Partie C — Laboratoire virtuel : le chariot qui accélère' },
{ type: 'texte', html: R`<p><b>But :</b> mesurer l’accélération d’un chariot à partir de son graphique vitesse-temps.</p>
<p><b>Méthode :</b> avance de seconde en seconde avec <b>+ 1 s</b>. Aux temps du tableau, note la vitesse affichée sous la simulation (en m/s). Ton chariot a sa propre accélération.</p>` },
{ type: 'sim', id: 'chariot', sim: 'mua', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Vitesse du chariot', colonnes: ['Temps (s)', 'Vitesse (m/s)'], lignes: 5,
  fixes: [[0], [2], [4], [6], [8]],
  remplir: p => [0, 2, 4, 6, 8].map(t => [t, p.a * t]),
  verifier: (t, p) => t.every(l => Math.abs(l[1] - p.a * l[0]) <= 0.15) ? { ok: true, msg: 'Tes vitesses correspondent à la simulation.' } : { ok: false, msg: 'Certaines vitesses ne correspondent pas. Réinitialise et arrête-toi pile au bon temps avec + 1 s.' } },
{ type: 'graphe', tab: 'donnees', x: 0, y: 1, xl: 'Temps (s)', yl: 'Vitesse (m/s)', titre: 'Graphique vitesse-temps de ton chariot' },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Calcule la pente de ton graphique. Quelle est l’accélération de ton chariot ?', rep: p => p.a, tol: 0.04, unite: 'm/s²' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Avec l’aire sous ton graphique, calcule le déplacement du chariot de 0 à 8 s.', rep: p => 32 * p.a, tol: 0.04, unite: 'm', indice: R`C’est un triangle : $\frac{1}{2} \times 8\ \text{s} \times v(8\ \text{s})$.` },
{ type: 'question', id: 'c3', kind: 'texte', enonce: 'Vérifie ta réponse précédente : quelle position la simulation affiche-t-elle à t = 8 s ? Compare avec ton calcul et explique.', min: 20 },
{ type: 'question', id: 'c4', kind: 'choix', enonce: 'Dans ton graphique vitesse-temps, pourquoi les points forment-ils une droite qui monte ?', choix: ['La vitesse est constante', 'La vitesse augmente de la même quantité à chaque seconde', 'Le chariot recule', 'La position est constante'], bonne: 1, explication: 'Une accélération constante donne une droite dans le graphique vitesse-temps.' }
]
};

const R = String.raw;
window.LECON = {
id: '5.2',
cahier: { url: 'pdf/SPH4C_U5_Cahier_exercices.pdf', pages: '3' },
titre: 'La résistance et la loi d’Ohm',
intro: R`Pourquoi le filament d’une ampoule chauffe-t-il, mais pas le fil qui l’alimente ? Tu vas découvrir la <b>résistance</b> et mesurer une résistance inconnue avec la <b>loi d’Ohm</b>.`,
params: r => ({ R: [10, 15, 22, 33, 47][Math.floor(r() * 5)] }),
blocs: [
{ type: 'partie', titre: 'Partie A — La loi d’Ohm' },
{ type: 'retenir', html: R`<p>La <b>résistance</b> d’un élément s’oppose au passage du courant. Elle se mesure en <b>ohms (Ω)</b>.</p>
<p>$$V = I\,R \qquad I = \frac{V}{R} \qquad R = \frac{V}{I}$$</p>
<p>Pour une résistance fixe, si la tension double, le courant double.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une ampoule de 240 Ω est branchée sur 120 V. Quel courant la traverse ?</p>`, solution: R`<p>$I = \dfrac{V}{R} = \dfrac{120}{240} = 0{,}50\ \text{A}$</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Une résistance de 4,0 Ω est branchée sur une pile de 12 V. Quel est le courant ?', rep: 3.0, unite: 'A' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Un courant de 0,25 A traverse une résistance de 20 Ω. Quelle est la tension à ses bornes ?', rep: 5.0, unite: 'V' },
{ type: 'question', id: 'a3', kind: 'num', enonce: 'Un grille-pain branché sur 120 V laisse passer 7,5 A. Quelle est sa résistance ?', rep: 16, unite: 'Ω' },
{ type: 'question', id: 'a4', kind: 'choix', enonce: 'Avec la même tension, que devient le courant si on double la résistance ?', choix: ['Il double', 'Il diminue de moitié', 'Il ne change pas', 'Il quadruple'], bonne: 1 },
{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : la résistance inconnue' },
{ type: 'texte', html: R`<p><b>Méthode :</b> règle la tension de la source aux valeurs du tableau et note le courant de l’ampèremètre. Le graphique tension-courant a une pente égale à la résistance.</p>` },
{ type: 'sim', id: 'ohm', sim: 'ohm', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Tension et courant', colonnes: ['Tension (V)', 'Courant (A)'], lignes: 4, fixes: [[3], [6], [9], [12]],
  remplir: p => [3, 6, 9, 12].map(v => [v, v / p.R]),
  verifier: (t, p) => t.every(l => Math.abs(l[1] - l[0] / p.R) <= 0.0011) ? { ok: true, msg: 'Tes lectures correspondent à la simulation.' } : { ok: false, msg: 'Certaines lectures ne correspondent pas à la simulation (note les 3 décimales).' } },
{ type: 'graphe', tab: 'donnees', x: 1, y: 0, xl: 'Courant (A)', yl: 'Tension (V)', titre: 'Graphique tension-courant' },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Calcule la pente de ton graphique. Quelle est la résistance inconnue ?', rep: p => p.R, tol: 0.03, unite: 'Ω' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Quel courant traverserait cette résistance avec une tension de 24 V ?', rep: p => 24 / p.R, tol: 0.03, unite: 'A' },
{ type: 'question', id: 'b3', kind: 'texte', enonce: 'Ton graphique est une droite qui passe par l’origine. Qu’est-ce que ça veut dire sur le lien entre la tension et le courant ?', min: 30 }
]
};

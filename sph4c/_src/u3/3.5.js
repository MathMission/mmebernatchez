const R = String.raw;
const tps = (m, P) => Math.round(m * 9.8 * 10 / P * 10) / 10;
window.LECON = {
id: '3.5',
cahier: { url: 'pdf/SPH4C_U3_Cahier_exercices.pdf', pages: '8 et 9' },
titre: 'La puissance',
intro: R`Deux grues peuvent soulever la même charge, mais l’une le fait plus vite : elle est plus <b>puissante</b>. Tu vas calculer la puissance et mesurer celle d’un moteur de treuil.`,
params: r => ({ P: [750, 1000, 1250, 1500][Math.floor(r() * 4)] }),
blocs: [
{ type: 'partie', titre: 'Partie A — La puissance' },
{ type: 'retenir', html: R`<p>La <b>puissance</b> est la vitesse à laquelle on fait un travail ou on transforme de l’énergie : $$P = \frac{W}{\Delta t} = \frac{E}{\Delta t}$$ $P$ en <b>watts (W)</b> ; 1 W = 1 J/s ; 1 kW = 1000 W. Pour soulever une charge : $P = \dfrac{m\,g\,h}{\Delta t}$.</p>
<p>On voit parfois aussi le <b>cheval-vapeur</b> (hp) pour les moteurs : 1 hp ≈ 746 W.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une élève de 60 kg monte un escalier de 4,0 m de haut en 5,0 s. Quelle puissance développe-t-elle ?</p>`, solution: R`<p>$W = m\,g\,h = 60 \times 9{,}8 \times 4{,}0 = 2352\ \text{J}$ ; $P = \dfrac{2352}{5{,}0} = 470\ \text{W}$</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Une bouilloire transforme 1500 J d’énergie électrique chaque seconde. Combien d’énergie utilise-t-elle en 2,0 minutes ?', rep: 180000, unite: 'J', indice: R`$E = P\,\Delta t$, avec $\Delta t$ en secondes.` },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Un moteur de 2,0 kW doit faire un travail de 50 kJ. Combien de temps lui faut-il ?', rep: 25, unite: 's' },
{ type: 'question', id: 'a3', kind: 'num', enonce: 'Un haltérophile soulève 150 kg de 2,0 m en 1,5 s. Quelle puissance développe-t-il ?', rep: 1960, unite: 'W' },
{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : la puissance d’un treuil' },
{ type: 'texte', html: R`<p><b>But :</b> trouver la puissance du moteur d’un treuil.</p><p><b>Méthode :</b> pour chaque masse, monte la charge de 10 m et note le temps affiché. Calcule ensuite la puissance $P = \dfrac{m\,g\,h}{\Delta t}$.</p>` },
{ type: 'sim', id: 'treuil', sim: 'treuil', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Treuil', colonnes: ['Masse (kg)', 'Temps (s)', 'Puissance (W)'], lignes: 3, fixes: [[50], [100], [150]],
  remplir: p => [50, 100, 150].map(m => [m, tps(m, p.P), m * 98 / tps(m, p.P)]),
  verifier: (t, p) => {
    if (!t.every(l => Math.abs(l[1] - tps(l[0], p.P)) <= 0.1)) return { ok: false, msg: 'Certains temps ne correspondent pas à la simulation.' };
    if (!t.every(l => Math.abs(l[2] - l[0] * 98 / l[1]) <= 0.03 * l[2])) return { ok: false, msg: 'Vérifie tes calculs : P = m × 9,8 × 10 ÷ t.' };
    return { ok: true, msg: 'Mesures et calculs cohérents.' }; } },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Que remarques-tu dans ta dernière colonne ?', choix: ['La puissance est à peu près la même pour toutes les masses', 'La puissance double quand la masse double', 'La puissance diminue quand la masse augmente', 'La puissance est nulle'], bonne: 0, explication: 'Le moteur a une puissance fixe : une charge plus lourde prend plus de temps.' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Quelle est la puissance moyenne du moteur de ton treuil ?', rep: p => p.P, tol: 0.03, unite: 'W' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Combien de temps faudrait-il à ce treuil pour monter 300 kg de 10 m ?', rep: p => 300 * 98 / p.P, tol: 0.03, unite: 's' },
{ type: 'question', id: 'b4', kind: 'texte', enonce: 'Toi et ton ami montez le même escalier. Tu as la même masse que lui, mais tu montes en courant et lui en marchant. Qui fait le plus de travail ? Qui développe la plus grande puissance ? Explique.', min: 40 }
]
};

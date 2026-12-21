const R = String.raw;
window.LECON = {
id: '4.2',
cahier: { url: 'pdf/SPH4C_U4_Cahier_exercices.pdf', pages: '3 et 4' },
titre: 'La pression dans les liquides',
intro: R`Plus un plongeur descend, plus ses oreilles « bouchent ». Tu vas découvrir comment la pression change avec la profondeur, puis trouver la masse volumique d’un liquide inconnu.`,
params: r => ({ rho: [800, 900, 1000, 1030, 1260][Math.floor(r() * 5)] }),
blocs: [
{ type: 'partie', titre: 'Partie A — La pression augmente avec la profondeur' },
{ type: 'retenir', html: R`<p>La pression due à un liquide à une profondeur $h$ est : $$P = \rho\,g\,h$$ $\rho$ (« rho ») : masse volumique du liquide en kg/m³ (eau : 1000 kg/m³ ; eau de mer : environ 1030 kg/m³) ; $g = 9{,}8\ \text{N/kg}$ ; $h$ en m ; $P$ en Pa.</p>
<p>La pression <b>totale</b> sous l’eau est cette pression plus la pression atmosphérique (101,3 kPa).</p>
<p>La pression ne dépend que de la profondeur et du liquide, pas de la forme du contenant. Elle pousse dans <b>toutes les directions</b>.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Quelle est la pression due à l’eau à 10 m de profondeur dans un lac ? Quelle est la pression totale ?</p>`, solution: R`<p>$P = 1000 \times 9{,}8 \times 10 = 98\,000\ \text{Pa} = 98\ \text{kPa}$. Totale : $98 + 101{,}3 = 199{,}3\ \text{kPa}$, environ le double de la pression de l’air.</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Quelle est la pression due à l’eau au fond d’une piscine de 3,0 m, en kPa ?', rep: 29.4, unite: 'kPa' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Une plongeuse est à 25 m dans l’eau de mer (1030 kg/m³). Quelle est la pression totale sur elle, en kPa ?', rep: 353.65, tol: 0.01, unite: 'kPa' },
{ type: 'question', id: 'a3', kind: 'choix', enonce: 'Pourquoi un barrage est-il beaucoup plus épais à sa base qu’en haut ?', choix: ['La pression de l’eau est plus grande au fond', 'L’eau est plus froide au fond', 'Le béton est plus léger en haut', 'La pression est la même partout'], bonne: 0 },
{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : le liquide inconnu' },
{ type: 'texte', html: R`<p><b>But :</b> trouver la masse volumique d’un liquide inconnu.</p><p><b>Méthode :</b> descends la sonde aux profondeurs du tableau et note la pression du manomètre. Le graphique pression-profondeur a une pente égale à $\rho\,g$ (en kPa/m) : on peut en tirer $\rho$.</p>` },
{ type: 'sim', id: 'bassin', sim: 'profondeur', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Pression et profondeur', colonnes: ['Profondeur (m)', 'Pression (kPa)'], lignes: 4, fixes: [[1], [2], [3], [4]],
  remplir: p => [1, 2, 3, 4].map(x => [x, p.rho * 9.8 * x / 1000]),
  verifier: (t, p) => t.every(l => Math.abs(l[1] - p.rho * 9.8 * l[0] / 1000) <= 0.011) ? { ok: true, msg: 'Tes lectures correspondent à la simulation.' } : { ok: false, msg: 'Certaines lectures ne correspondent pas à la simulation.' } },
{ type: 'graphe', tab: 'donnees', x: 0, y: 1, xl: 'Profondeur (m)', yl: 'Pression (kPa)', titre: 'Graphique pression-profondeur' },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Calcule la pente de ton graphique, en kPa/m.', rep: p => p.rho * 9.8 / 1000, tol: 0.02, unite: 'kPa/m' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'La pente vaut $\rho\,g \div 1000$. Calcule la masse volumique du liquide : $\rho = \text{pente} \times 1000 \div 9{,}8$.', rep: p => p.rho, tol: 0.02, unite: 'kg/m³' },
{ type: 'question', id: 'b3', kind: 'choix', enonce: 'Ce liquide est-il plus dense ou moins dense que l’eau (1000 kg/m³) ?', choix: ['Plus dense', 'Moins dense', 'Comme l’eau'], bonne: p => p.rho > 1000 ? 0 : p.rho < 1000 ? 1 : 2, explication: 'Compare ta réponse à 1000 kg/m³.' },
{ type: 'question', id: 'b4', kind: 'texte', enonce: 'Explique pourquoi tes oreilles te font mal quand tu plonges au fond d’une piscine profonde, et pourquoi ça empire en descendant.', min: 40 }
]
};

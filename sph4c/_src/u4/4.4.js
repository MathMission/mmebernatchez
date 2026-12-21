const R = String.raw;
const Pb = V => 101.3 * 60 / V;
window.LECON = {
id: '4.4',
cahier: { url: 'pdf/SPH4C_U4_Cahier_exercices.pdf', pages: '7 et 8' },
titre: 'Les systèmes pneumatiques et la loi de Boyle',
intro: R`Les cloueuses, les freins des camions et les outils du dentiste fonctionnent avec de l’air comprimé. Tu vas découvrir comment la pression d’un gaz change quand on le comprime : la <b>loi de Boyle</b>.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Les gaz se compriment' },
{ type: 'texte', html: R`<p>Contrairement aux liquides, les gaz sont <b>compressibles</b> : on peut réduire leur volume en les poussant. Un système <b>pneumatique</b> utilise de l’air comprimé, gardé dans un réservoir par un compresseur.</p>` },
{ type: 'retenir', html: R`<p><b>Loi de Boyle</b> (température constante) : $$P_1\,V_1 = P_2\,V_2$$ Si le volume diminue de moitié, la pression double. Utilise la pression <b>totale</b> (avec la pression atmosphérique), pas seulement la pression du manomètre.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une seringue bouchée contient 60 mL d’air à 101,3 kPa. On pousse le piston jusqu’à 20 mL. Quelle est la nouvelle pression ?</p>`, solution: R`<p>$P_2 = \dfrac{P_1\,V_1}{V_2} = \dfrac{101{,}3 \times 60}{20} = 304\ \text{kPa}$ — trois fois plus, car le volume est trois fois plus petit.</p>` },
{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : la seringue bouchée' },
{ type: 'texte', html: R`<p>Déplace le piston aux volumes du tableau et note la pression. Calcule ensuite le produit $P \times V$.</p>` },
{ type: 'sim', id: 'seringue', sim: 'seringue', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Seringue bouchée', colonnes: ['Volume (mL)', 'Pression (kPa)', 'P × V (kPa·mL)'], lignes: 4, fixes: [[60], [40], [30], [20]],
  remplir: () => [60, 40, 30, 20].map(v => [v, Math.round(Pb(v) * 10) / 10, Math.round(Pb(v) * 10) / 10 * v]),
  verifier: t => {
    if (!t.every(l => Math.abs(l[1] - Pb(l[0])) <= 0.1)) return { ok: false, msg: 'Certaines pressions ne correspondent pas à la simulation.' };
    if (!t.every(l => Math.abs(l[2] - l[0] * l[1]) <= 0.01 * l[2])) return { ok: false, msg: 'Vérifie tes produits P × V.' };
    return { ok: true, msg: 'Mesures et calculs cohérents.' }; } },
{ type: 'graphe', tab: 'donnees', x: 0, y: 1, xl: 'Volume (mL)', yl: 'Pression (kPa)', titre: 'Graphique pression-volume' },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Que remarques-tu dans la dernière colonne ?', choix: ['P × V est à peu près constant', 'P × V double à chaque ligne', 'P × V diminue', 'P et V augmentent ensemble'], bonne: 0 },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Prédis la pression quand le volume est de 15 mL. Vérifie ensuite avec la simulation.', rep: 405.2, tol: 0.01, unite: 'kPa' },
{ type: 'partie', titre: 'Partie C — Problèmes' },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Un ballon contient 3,0 L d’air à 100 kPa. On le comprime à 2,0 L (même température). Quelle est la nouvelle pression ?', rep: 150, unite: 'kPa' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Un réservoir de compresseur contient de l’air à 800 kPa dans 20 L. Quel volume cet air occuperait-il à 100 kPa ?', rep: 160, unite: 'L' },
{ type: 'question', id: 'c3', kind: 'choix', enonce: 'Quel est un avantage d’un système pneumatique par rapport à un système hydraulique ?', choix: ['L’air est propre, gratuit et une fuite ne salit rien', 'L’air est incompressible', 'Il donne toujours plus de force', 'Il n’a jamais besoin de compresseur'], bonne: 0 },
{ type: 'question', id: 'c4', kind: 'texte', enonce: 'Une pompe à vélo est un système pneumatique. Explique avec la loi de Boyle ce qui arrive à l’air quand tu pousses la poignée, et pourquoi il finit par entrer dans le pneu.', min: 50 }
]
};

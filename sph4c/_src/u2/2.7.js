const R = String.raw;
window.LECON = {
id: '2.7',
cahier: { url: 'pdf/SPH4C_U2_Cahier_exercices.pdf', pages: '13 et 14' },
titre: 'Les poulies et les plans inclinés',
intro: R`Les grues, les dépanneuses et les voiliers utilisent des poulies pour soulever de lourdes charges. Tu vas découvrir comment le nombre de brins de corde change la force nécessaire, puis comparer avec le plan incliné.`,
params: r => ({ charge: [20, 25, 30, 40][Math.floor(r() * 4)] }),
blocs: [
{ type: 'partie', titre: 'Partie A — Les poulies' },
{ type: 'texte', html: R`<ul><li>Une <b>poulie fixe</b> ne bouge pas : elle change seulement la direction de la force ($AMI = 1$). Tu peux tirer vers le bas pour soulever vers le haut.</li>
<li>Une <b>poulie mobile</b> monte avec la charge : deux brins soutiennent la charge ($AMI = 2$).</li>
<li>Un <b>palan</b> combine plusieurs poulies.</li></ul>` },
{ type: 'retenir', html: R`<p>Pour un système de poulies : $AMI = $ <b>nombre de brins qui soutiennent la charge</b>.</p><p>Si 4 brins soutiennent la charge, la force idéale est 4 fois plus petite, mais il faut tirer 4 fois plus de corde.</p>` },
{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : le palan' },
{ type: 'texte', html: R`<p><b>But :</b> mesurer l’avantage mécanique d’un palan.</p><p><b>Méthode :</b> pour 1, 2, 3 et 4 brins, soulève la charge de 1,0 m et note la force d’effort indiquée par le dynamomètre. Calcule la force résistante (le poids de la charge, $F_r = m\,g$), puis $AM = F_r \div F_e$.</p>` },
{ type: 'sim', id: 'palan', sim: 'poulie', requis: true },
{ type: 'question', id: 'b0', kind: 'num', enonce: 'Quel est le poids de la charge (la force résistante) ?', rep: p => p.charge * 9.8, tol: 0.01, unite: 'N' },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Palan', colonnes: ['Nombre de brins', 'Force d’effort (N)', 'Corde tirée (m)', 'AM réel'], lignes: 4, fixes: [[1], [2], [3], [4]],
  remplir: p => [1, 2, 3, 4].map(n => { const e = n === 1 ? 1 : 1 - 0.05 * (n - 1); const Fe = Math.round(p.charge * 9.8 / (n * e) * 10) / 10; return [n, Fe, n, p.charge * 9.8 / Fe]; }),
  verifier: (t, p) => {
    const Fe = n => { const e = n === 1 ? 1 : 1 - 0.05 * (n - 1); return p.charge * 9.8 / (n * e); };
    if (!t.every(l => Math.abs(l[1] - Fe(l[0])) <= 0.15 && Math.abs(l[2] - l[0]) <= 0.05)) return { ok: false, msg: 'Certaines lectures ne correspondent pas à la simulation.' };
    if (!t.every(l => Math.abs(l[3] - p.charge * 9.8 / l[1]) <= 0.03 * l[3])) return { ok: false, msg: 'Vérifie tes calculs d’AM : AM = force résistante ÷ force d’effort.' };
    return { ok: true, msg: 'Mesures et calculs cohérents.' }; } },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Compare l’AM réel et le nombre de brins (l’AMI). Que remarques-tu ?', choix: ['L’AM réel est toujours plus grand que l’AMI', 'L’AM réel est un peu plus petit que l’AMI, sauf pour 1 brin', 'L’AM réel ne dépend pas du nombre de brins', 'L’AM réel est toujours égal à 1'], bonne: 1, explication: 'Chaque poulie ajoute du frottement : l’AM réel est un peu plus petit que l’AMI.' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Calcule le rendement du palan à 4 brins : rendement = AM ÷ AMI × 100.', rep: 85, abs: 1.5, unite: '%' },
{ type: 'question', id: 'b3', kind: 'texte', enonce: 'Avec 4 brins, la force est plus petite qu’avec 1 brin. Est-ce que le palan diminue aussi le travail à faire ? Explique avec tes mesures (force et longueur de corde tirée).', min: 40 },

{ type: 'partie', titre: 'Partie C — Le plan incliné' },
{ type: 'retenir', html: R`<p>Pour un plan incliné : $AMI = \dfrac{\text{longueur de la rampe}}{\text{hauteur}}$. Une rampe plus longue et moins à pic demande moins de force.</p>` },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Une rampe de chargement mesure 8,0 m et monte de 2,0 m. Quel est son AMI ?', rep: 4.0, unite: '' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Sans frottement, quelle force faut-il pour pousser un réfrigérateur de 600 N sur cette rampe ?', rep: 150, unite: 'N' },
{ type: 'question', id: 'c3', kind: 'num', enonce: 'En réalité, il faut pousser avec 200 N. Quel est le rendement de la rampe ?', rep: 75, unite: '%', indice: 'AM réel = 600 ÷ 200.' }
]
};

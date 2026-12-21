const R = String.raw;
window.LECON = {
id: '5.5',
cahier: { url: 'pdf/SPH4C_U5_Cahier_exercices.pdf', pages: '6' },
titre: 'Le magnétisme et les électroaimants',
intro: R`Un courant électrique crée un champ magnétique. Tu vas utiliser la <b>règle de la main droite</b> et découvrir comment rendre un <b>électroaimant</b> plus fort.`,
params: r => ({ k: [0.2, 0.3, 0.4][Math.floor(r() * 3)] }),
blocs: [
{ type: 'partie', titre: 'Partie A — Aimants et champ magnétique' },
{ type: 'texte', html: R`<p>Un aimant a un pôle <b>nord</b> et un pôle <b>sud</b>. Des pôles semblables se repoussent ; des pôles contraires s’attirent. Les <b>lignes de champ magnétique</b> sortent du pôle nord et entrent dans le pôle sud. Une boussole s’aligne avec ces lignes.</p>` },
{ type: 'retenir', html: R`<p><b>Un courant crée un champ magnétique</b> (Ørsted, 1820). Autour d’un fil droit, les lignes de champ forment des cercles.</p>
<p><b>Règle de la main droite (fil droit)</b> : pouce dans le sens du courant conventionnel, les doigts s’enroulent dans le sens du champ.</p>
<p><b>Bobine (solénoïde)</b> : doigts dans le sens du courant dans les spires, le pouce pointe vers le pôle nord de la bobine.</p>
<p>Un <b>électroaimant</b> est plus fort si on augmente le <b>nombre de spires</b>, le <b>courant</b>, ou si on met un <b>noyau de fer</b>. On peut l’éteindre en coupant le courant.</p>` },
{ type: 'question', id: 'a1', kind: 'choix', enonce: 'Deux aimants sont placés pôle nord contre pôle nord. Que se passe-t-il ?', choix: ['Ils se repoussent', 'Ils s’attirent', 'Rien', 'Ils deviennent un seul aimant'], bonne: 0 },
{ type: 'question', id: 'a2', kind: 'choix', enonce: 'Un fil vertical transporte un courant vers le haut. Vu d’en haut, dans quel sens tourne le champ magnétique ?', choix: ['Dans le sens antihoraire', 'Dans le sens horaire', 'Il n’y a pas de champ', 'Vers le haut, comme le courant'], bonne: 0, explication: 'Pouce vers le haut (vers toi, vu d’en haut) : les doigts tournent dans le sens antihoraire.' },
{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : l’électroaimant' },
{ type: 'texte', html: R`<p><b>But :</b> trouver comment le nombre de spires et le courant changent la force d’un électroaimant (mesurée par le nombre de trombones soulevés).</p>
<p><b>Méthode :</b> garde le courant à 1,0 A et change le nombre de spires selon le tableau. Note le nombre de trombones.</p>` },
{ type: 'sim', id: 'aimant', sim: 'electroaimant', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Spires et trombones (courant de 1,0 A)', colonnes: ['Nombre de spires', 'Trombones soulevés'], lignes: 4, fixes: [[10], [20], [30], [40]],
  remplir: p => [10, 20, 30, 40].map(n => [n, Math.round(p.k * n)]),
  verifier: (t, p) => t.every(l => l[1] === Math.round(p.k * l[0])) ? { ok: true, msg: 'Tes mesures correspondent à la simulation (courant de 1,0 A).' } : { ok: false, msg: 'Certaines mesures ne correspondent pas. As-tu gardé le courant à 1,0 A ?' } },
{ type: 'graphe', tab: 'donnees', x: 0, y: 1, xl: 'Nombre de spires', yl: 'Trombones', titre: 'Graphique trombones-spires' },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Que se passe-t-il quand le nombre de spires double ?', choix: ['Le nombre de trombones double', 'Le nombre de trombones ne change pas', 'Le nombre de trombones diminue', 'Il y a toujours un seul trombone'], bonne: 0 },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Prédis le nombre de trombones avec 40 spires et un courant de 2,0 A. Vérifie ensuite avec la simulation.', rep: p => Math.round(p.k * 80), abs: 0.5, unite: 'trombones' },
{ type: 'question', id: 'b3', kind: 'texte', enonce: 'Dans un centre de recyclage, une grue utilise un gros électroaimant pour soulever des voitures écrasées. Pourquoi un électroaimant est-il plus pratique qu’un aimant permanent pour ce travail ?', min: 40 }
]
};

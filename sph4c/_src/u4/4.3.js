const R = String.raw;
window.LECON = {
id: '4.3',
cahier: { url: 'pdf/SPH4C_U4_Cahier_exercices.pdf', pages: '5 et 6' },
titre: 'Le principe de Pascal et les systèmes hydrauliques',
intro: R`Comment un mécanicien soulève-t-il une voiture de 1500 kg avec un petit levier ? Tu vas découvrir le <b>principe de Pascal</b> et calculer la force d’une presse hydraulique.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Le principe de Pascal' },
{ type: 'retenir', html: R`<p><b>Principe de Pascal</b> : une pression appliquée sur un liquide enfermé se transmet également partout dans le liquide.</p>
<p>Dans un système hydraulique, la pression est la même sous les deux pistons : $$\frac{F_1}{A_1} = \frac{F_2}{A_2} \qquad \text{donc} \qquad F_2 = F_1 \times \frac{A_2}{A_1}$$ $AMI = \dfrac{A_2}{A_1}$. Mais le petit piston doit parcourir une plus grande distance : $d_1\,A_1 = d_2\,A_2$ (le volume de liquide déplacé est le même).</p>
<p>On utilise de l’huile parce qu’un liquide est presque <b>incompressible</b>.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Dans un élévateur de garage, le petit piston a une aire de 0,0020 m² et le grand piston 0,20 m². On applique 150 N sur le petit piston. Quelle force soulève la voiture ?</p>`, solution: R`<p>$F_2 = 150 \times \dfrac{0{,}20}{0{,}0020} = 150 \times 100 = 15\,000\ \text{N}$ — assez pour une voiture d’environ 1500 kg.</p>` },
{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : la presse hydraulique' },
{ type: 'texte', html: R`<p>Le petit piston a une aire de 5,0 cm² et on pousse dessus avec 50 N. Change l’aire du grand piston et note la force de sortie.</p>` },
{ type: 'sim', id: 'presse', sim: 'presse', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Presse hydraulique', colonnes: ['Aire du grand piston (cm²)', 'Force de sortie (N)', 'AMI = A₂ ÷ A₁'], lignes: 4, fixes: [[10], [20], [50], [100]],
  remplir: () => [10, 20, 50, 100].map(a => [a, 10 * a, a / 5]),
  verifier: t => {
    if (!t.every(l => Math.abs(l[1] - 10 * l[0]) <= 1)) return { ok: false, msg: 'Certaines forces ne correspondent pas à la simulation.' };
    if (!t.every(l => Math.abs(l[2] - l[0] / 5) <= 0.05)) return { ok: false, msg: 'Vérifie l’AMI : aire du grand piston ÷ 5,0.' };
    return { ok: true, msg: 'Mesures et calculs cohérents.' }; } },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Que remarques-tu ?', choix: ['La force de sortie est égale à 50 N × AMI', 'La force de sortie ne change pas', 'La force de sortie diminue quand le grand piston grandit', 'L’AMI est toujours 1'], bonne: 0 },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Quelle est la pression dans l’huile (50 N sur 5,0 cm² = 0,000 50 m²), en kPa ?', rep: 100, unite: 'kPa' },
{ type: 'partie', titre: 'Partie C — Problèmes' },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Une presse a un petit piston de 0,010 m² et un grand piston de 0,50 m². Quelle force faut-il sur le petit piston pour soulever 20 000 N ?', rep: 400, unite: 'N' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Dans l’élévateur de l’exemple 1 (AMI de 100), de quelle distance totale le petit piston doit-il descendre pour monter la voiture de 0,10 m ?', rep: 10, unite: 'm', indice: R`$d_1 = d_2 \times \dfrac{A_2}{A_1}$. En réalité, on pompe plusieurs fois.` },
{ type: 'question', id: 'c3', kind: 'choix', enonce: 'Pourquoi les freins d’une voiture utilisent-ils un liquide plutôt que de l’air ?', choix: ['Le liquide est presque incompressible : la pression se transmet tout de suite', 'L’air est trop lourd', 'Le liquide est moins cher', 'L’air coule plus lentement'], bonne: 0 },
{ type: 'question', id: 'c4', kind: 'texte', enonce: 'Nomme deux machines qui utilisent un système hydraulique (sur un chantier, dans un garage, à la ferme…). Pour une d’entre elles, explique comment elle multiplie la force.', min: 50 }
]
};

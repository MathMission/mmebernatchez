const R = String.raw;
window.LECON = {
id: '5.1',
cahier: { url: 'pdf/SPH4C_U5_Cahier_exercices.pdf', pages: '1 et 2' },
titre: 'La charge, le courant et la tension',
intro: R`Qu’est-ce qui circule vraiment dans un fil électrique ? Tu vas définir le <b>courant</b> et la <b>tension</b>, et apprendre à brancher un ampèremètre et un voltmètre.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Le courant' },
{ type: 'retenir', html: R`<p>Le <b>courant électrique</b> est la quantité de charge qui passe en un point chaque seconde : $$I = \frac{Q}{\Delta t}$$ $I$ en <b>ampères (A)</b> ; $Q$ en <b>coulombs (C)</b> ; $\Delta t$ en s.</p>
<p>Par convention, le courant va de la borne <b>+</b> à la borne <b>−</b> de la source, en passant par le circuit (courant conventionnel). Dans les fils, ce sont les électrons qui bougent, dans l’autre sens.</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: '30 C de charge passent dans une ampoule en 10 s. Quel est le courant ?', rep: 3.0, unite: 'A' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Un courant de 0,50 A circule dans un appareil pendant 2,0 minutes. Combien de charge est passée ?', rep: 60, unite: 'C', indice: 'Convertis les minutes en secondes.' },
{ type: 'partie', titre: 'Partie B — La tension' },
{ type: 'retenir', html: R`<p>La <b>tension</b> (ou différence de potentiel) est l’énergie donnée à chaque coulomb de charge : $$V = \frac{E}{Q}$$ $V$ en <b>volts (V)</b> ; 1 V = 1 J/C. Une pile de 9 V donne 9 J à chaque coulomb qui la traverse.</p>` },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Une pile de 9,0 V fait circuler 2,0 C. Combien d’énergie donne-t-elle à cette charge ?', rep: 18, unite: 'J' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Une source donne 600 J à 5,0 C de charge. Quelle est sa tension ?', rep: 120, unite: 'V' },
{ type: 'partie', titre: 'Partie C — Les instruments de mesure' },
{ type: 'retenir', html: R`<ul><li>L’<b>ampèremètre</b> mesure le courant. On le branche <b>en série</b> : le courant doit passer à travers lui.</li>
<li>Le <b>voltmètre</b> mesure la tension. On le branche <b>en parallèle</b> : ses fils touchent les deux côtés de l’élément.</li></ul>` },
{ type: 'question', id: 'c1', kind: 'choix', enonce: 'Comment branche-t-on un ampèremètre pour mesurer le courant dans une ampoule ?', choix: ['En série avec l’ampoule', 'En parallèle avec l’ampoule', 'Directement sur la pile, sans l’ampoule', 'On ne peut pas le mesurer'], bonne: 0 },
{ type: 'question', id: 'c2', kind: 'choix', enonce: 'Comment branche-t-on un voltmètre pour mesurer la tension aux bornes d’une ampoule ?', choix: ['En série avec l’ampoule', 'En parallèle avec l’ampoule (un fil de chaque côté)', 'À la place de l’ampoule', 'Loin du circuit'], bonne: 1 },
{ type: 'question', id: 'c3', kind: 'texte', enonce: 'On compare souvent un circuit à de l’eau dans des tuyaux. Dans cette analogie, à quoi correspondent le courant, la tension et la pile ? Explique.', min: 50 }
]
};

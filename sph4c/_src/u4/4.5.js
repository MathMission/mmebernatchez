const R = String.raw;
window.LECON = {
id: '4.5',
cahier: { url: 'pdf/SPH4C_U4_Cahier_exercices.pdf', pages: '9 et 10' },
titre: 'Les applications, le débit et la sécurité',
intro: R`Excavatrices, freins, chaises de dentiste, outils pneumatiques : tu vas comparer les systèmes hydrauliques et pneumatiques, calculer un <b>débit</b> et connaître les règles de sécurité de ces systèmes à haute pression.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Hydraulique ou pneumatique ?' },
{ type: 'texte', html: R`<div class="scroll"><table><tr><th></th><th>Hydraulique (huile)</th><th>Pneumatique (air)</th></tr>
<tr><td>Fluide</td><td>incompressible</td><td>compressible</td></tr>
<tr><td>Force</td><td>très grande, précise</td><td>moyenne, mouvement rapide</td></tr>
<tr><td>Exemples</td><td>excavatrice, élévateur, freins d’auto, presse</td><td>cloueuse, clé à chocs, freins de camion, perceuse du dentiste</td></tr>
<tr><td>Inconvénients</td><td>fuites d’huile salissantes, inflammables</td><td>bruyant, moins précis</td></tr></table></div>` },
{ type: 'question', id: 'a1', kind: 'choix', enonce: 'Quel système utilise une excavatrice pour bouger son bras ?', choix: ['Hydraulique', 'Pneumatique'], bonne: 0 },
{ type: 'question', id: 'a2', kind: 'choix', enonce: 'Quel système utilise une cloueuse de chantier ?', choix: ['Hydraulique', 'Pneumatique'], bonne: 1 },
{ type: 'question', id: 'a3', kind: 'choix', enonce: 'Pourquoi les gros camions utilisent-ils des freins pneumatiques (à air) ?', choix: ['Une fuite d’air ne vide pas le système de liquide et le compresseur refait le plein d’air', 'L’air est incompressible', 'L’air est plus lourd que l’huile', 'Les freins à air ne s’usent jamais'], bonne: 0 },
{ type: 'partie', titre: 'Partie B — Le débit' },
{ type: 'retenir', html: R`<p>Le <b>débit</b> est le volume de fluide qui passe par seconde ou par minute : $$Q = \frac{V}{\Delta t}$$ en L/s ou L/min. Une pompe hydraulique est souvent décrite par son débit.</p>` },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Une pompe déplace 120 L d’huile en 2,0 min. Quel est son débit, en L/min ?', rep: 60, unite: 'L/min' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Combien de temps faut-il pour remplir une piscine gonflable de 900 L avec un boyau de 15 L/min ?', rep: 60, unite: 'min' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Un vérin hydraulique a besoin de 3,0 L d’huile pour sortir complètement. La pompe a un débit de 12 L/min. Combien de secondes prend le vérin pour sortir ?', rep: 15, unite: 's' },
{ type: 'partie', titre: 'Partie C — La sécurité' },
{ type: 'securite', html: R`<ul><li>Ne jamais mettre la main devant une fuite : un jet d’huile sous haute pression peut traverser la peau (injection).</li>
<li>Dépressuriser le système avant de le réparer ou de débrancher un boyau.</li>
<li>Porter des lunettes de sécurité et des protecteurs auditifs avec les outils pneumatiques.</li>
<li>Ne jamais diriger de l’air comprimé vers une personne.</li>
<li>Garder les mains loin des points de pincement (vérins, bras mobiles).</li></ul>` },
{ type: 'question', id: 'c1', kind: 'choix', enonce: 'Que faut-il faire avant de débrancher un boyau d’un système hydraulique ?', choix: ['Dépressuriser le système', 'Augmenter la pression', 'Le chauffer', 'Rien, c’est sans danger'], bonne: 0 },
{ type: 'question', id: 'c2', kind: 'texte', enonce: 'Imagine un bras robotisé fait avec des seringues reliées par des tubes, un projet classique en techno. Explique s’il vaut mieux remplir les tubes d’eau ou d’air, et pourquoi. Décris ce qui se passe quand tu pousses une seringue de petit diamètre reliée à une seringue de grand diamètre.', min: 60 }
]
};

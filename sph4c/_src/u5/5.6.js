const R = String.raw;
window.LECON = {
id: '5.6',
cahier: { url: 'pdf/SPH4C_U5_Cahier_exercices.pdf', pages: '7 et 8' },
titre: 'Les moteurs, les générateurs et les transformateurs',
intro: R`Un moteur change l’électricité en mouvement ; un générateur fait l’inverse. Tu vas comprendre le principe de ces deux machines et calculer la tension de sortie d’un <b>transformateur</b>.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Le moteur électrique' },
{ type: 'texte', html: R`<p>Un fil qui transporte un courant dans un champ magnétique subit une <b>force</b>. Dans un moteur, une bobine de fil est placée entre deux aimants : les forces la font tourner. Un <b>commutateur</b> inverse le courant à chaque demi-tour pour que la rotation continue.</p><p>Transformation : électrique → cinétique (et un peu de chaleur).</p>` },
{ type: 'partie', titre: 'Partie B — Le générateur et l’induction' },
{ type: 'retenir', html: R`<p><b>Induction électromagnétique</b> (Faraday, 1831) : quand un champ magnétique <b>change</b> dans une bobine (on approche ou on éloigne un aimant, ou la bobine tourne), une tension apparaît et un courant peut circuler.</p>
<p>Un <b>générateur</b> fait tourner une bobine dans un champ magnétique : cinétique → électrique. La tension est plus grande si on tourne plus vite, si on a plus de spires ou un aimant plus fort.</p>
<p>Un générateur produit du <b>courant alternatif (CA)</b> : il change de sens 60 fois par seconde (60 Hz) en Amérique du Nord. Une pile donne du <b>courant continu (CC)</b>.</p>` },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Quelle est la transformation d’énergie dans un générateur ?', choix: ['Cinétique → électrique', 'Électrique → cinétique', 'Chimique → électrique', 'Électrique → rayonnante'], bonne: 0 },
{ type: 'question', id: 'b2', kind: 'choix', enonce: 'On tient un aimant immobile dans une bobine reliée à un ampèremètre. Que montre l’ampèremètre ?', choix: ['Aucun courant : le champ ne change pas', 'Un grand courant constant', 'Un courant qui augmente toujours', 'La tension de la pile'], bonne: 0 },
{ type: 'question', id: 'b3', kind: 'choix', enonce: 'Quelle est la différence entre le courant d’une prise murale et celui d’une pile ?', choix: ['La prise donne du courant alternatif, la pile du courant continu', 'La prise donne du courant continu, la pile du courant alternatif', 'Il n’y a aucune différence', 'La pile n’a pas de tension'], bonne: 0 },
{ type: 'partie', titre: 'Partie C — Le transformateur' },
{ type: 'retenir', html: R`<p>Un <b>transformateur</b> change la tension d’un courant alternatif avec deux bobines enroulées sur un même noyau de fer : $$\frac{V_s}{V_p} = \frac{N_s}{N_p}$$ $p$ : primaire (entrée) ; $s$ : secondaire (sortie) ; $N$ : nombre de spires. Plus de spires au secondaire : <b>élévateur</b> de tension. Moins de spires : <b>abaisseur</b>.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Un chargeur a un transformateur avec 400 spires au primaire et 20 spires au secondaire. On le branche sur 120 V. Quelle est la tension de sortie ?</p>`, solution: R`<p>$V_s = 120 \times \dfrac{20}{400} = 6{,}0\ \text{V}$ : c’est un abaisseur.</p>` },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Un transformateur a 200 spires au primaire et 4000 au secondaire. La tension d’entrée est de 600 V. Quelle est la tension de sortie ?', rep: 12000, unite: 'V' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Un transformateur doit abaisser 240 V à 12 V. Son primaire a 1000 spires. Combien de spires faut-il au secondaire ?', rep: 50, unite: 'spires' },
{ type: 'question', id: 'c3', kind: 'texte', enonce: 'Explique pourquoi on ne peut pas utiliser un transformateur avec une pile, en t’appuyant sur l’induction électromagnétique.', min: 40 }
]
};

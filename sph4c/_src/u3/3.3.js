const R = String.raw;
window.LECON = {
id: '3.3',
cahier: { url: 'pdf/SPH4C_U3_Cahier_exercices.pdf', pages: '4 et 5' },
titre: 'L’énergie potentielle gravitationnelle',
intro: R`Un objet placé en hauteur peut tomber et faire un travail : il a de l’<b>énergie potentielle gravitationnelle</b>. Tu vas la calculer et voir comment on s’en sert pour produire de l’électricité.`,
blocs: [
{ type: 'partie', titre: 'Partie A — La formule' },
{ type: 'retenir', html: R`<p>$$E_p = m\,g\,h$$ $E_p$ en J ; $m$ en kg ; $g = 9{,}8\ \text{N/kg}$ ; $h$ : hauteur en m au-dessus d’un <b>niveau de référence</b> (souvent le sol).</p>
<p>C’est aussi le travail qu’il faut faire pour monter l’objet à cette hauteur (leçon 2.4).</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Un livre de 1,2 kg est sur une tablette à 2,0 m du plancher. Quelle est son énergie potentielle par rapport au plancher ?</p>`, solution: R`<p>$E_p = 1{,}2 \times 9{,}8 \times 2{,}0 = 23{,}5\ \text{J}$</p>` },
{ type: 'partie', titre: 'Partie B — Pratique' },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Une grimpeuse de 60 kg monte une paroi de 300 m. Quel est son gain d’énergie potentielle, en kilojoules ?', rep: 176.4, unite: 'kJ' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Un pot de fleurs de 3,0 kg est sur un balcon à 12 m du sol. Quelle est son énergie potentielle ?', rep: 352.8, unite: 'J' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Une balle de 0,50 kg a 49 J d’énergie potentielle. À quelle hauteur est-elle ?', rep: 10, unite: 'm', indice: R`$h = \dfrac{E_p}{m\,g}$` },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Un monte-charge donne 29 400 J d’énergie potentielle à une charge en la montant de 15 m. Quelle est la masse de la charge ?', rep: 200, unite: 'kg' },
{ type: 'question', id: 'b5', kind: 'choix', enonce: 'Tu calcules l’énergie potentielle d’un livre sur ton bureau. Ton amie trouve une autre valeur avec la même masse. Quelle est l’explication la plus probable ?', choix: ['Elle a utilisé un autre niveau de référence (le bureau au lieu du plancher, par exemple)', 'La gravité est différente chez elle', 'L’énergie potentielle n’existe pas pour un livre', 'Elle a utilisé la vitesse du livre'], bonne: 0 },
{ type: 'question', id: 'b6', kind: 'num', enonce: 'Dans une centrale hydroélectrique, 1000 kg d’eau tombent de 50 m. Combien d’énergie potentielle cette eau perd-elle, en kilojoules ?', rep: 490, unite: 'kJ' },
{ type: 'question', id: 'b7', kind: 'texte', enonce: 'Explique pourquoi on construit les barrages hydroélectriques là où l’eau peut tomber d’une grande hauteur. Utilise la formule de l’énergie potentielle.', min: 40 }
]
};

const R = String.raw;
window.LECON = {
id: '5.4',
cahier: { url: 'pdf/SPH4C_U5_Cahier_exercices.pdf', pages: '5' },
titre: 'La puissance électrique et la sécurité',
intro: R`Pourquoi le disjoncteur saute-t-il quand on branche la bouilloire et le grille-pain en même temps ? Tu vas calculer la <b>puissance électrique</b> et le courant des appareils, puis voir comment les dispositifs de sécurité nous protègent.`,
blocs: [
{ type: 'partie', titre: 'Partie A — La puissance électrique' },
{ type: 'retenir', html: R`<p>$$P = V\,I$$ $P$ en W ; $V$ en V ; $I$ en A. Avec la loi d’Ohm, on peut aussi écrire $P = I^2 R$.</p>
<p>Au Canada, les prises ordinaires d’une maison fournissent 120 V. Les gros appareils (cuisinière, sécheuse) utilisent 240 V.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une bouilloire branchée sur 120 V laisse passer 12,5 A. Quelle est sa puissance ?</p>`, solution: R`<p>$P = 120 \times 12{,}5 = 1500\ \text{W}$</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Un séchoir à cheveux de 1800 W est branché sur 120 V. Quel courant utilise-t-il ?', rep: 15, unite: 'A' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Un chargeur de téléphone fonctionne à 5,0 V et 2,0 A. Quelle est sa puissance ?', rep: 10, unite: 'W' },
{ type: 'question', id: 'a3', kind: 'num', enonce: 'Une résistance chauffante de 24 Ω est traversée par un courant de 5,0 A. Quelle est sa puissance ?', rep: 600, unite: 'W', indice: R`$P = I^2 R$` },
{ type: 'partie', titre: 'Partie B — Les dispositifs de sécurité' },
{ type: 'texte', html: R`<ul><li><b>Fusible et disjoncteur</b> : ils coupent le circuit si le courant dépasse une limite (souvent 15 A pour un circuit de prises). Trop de courant fait chauffer les fils et peut causer un incendie.</li>
<li><b>Prise DDFT</b> (disjoncteur différentiel de fuite à la terre) : dans les salles de bain, les cuisines et dehors. Elle coupe le courant très vite si une partie du courant « fuit » par une personne vers la terre.</li>
<li><b>Mise à la terre</b> (la 3<sup>e</sup> broche ronde) : si un fil touche le boîtier métallique d’un appareil, le courant part vers la terre plutôt que dans ta main.</li>
<li><b>Fiche polarisée</b> : une broche plus large pour brancher l’appareil dans le bon sens.</li></ul>` },
{ type: 'exemple', titre: 'Exemple 2', enonce: R`<p>Un circuit de cuisine est protégé par un disjoncteur de 15 A (120 V). Peut-on y brancher en même temps une bouilloire de 1500 W et un grille-pain de 900 W ?</p>`, solution: R`<p>Puissance totale : 2400 W. Courant : $I = \dfrac{2400}{120} = 20\ \text{A}$ : plus que 15 A. Le disjoncteur va sauter.</p>` },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Quelle puissance maximale peut-on brancher sur un circuit de 120 V protégé par un disjoncteur de 15 A ?', rep: 1800, unite: 'W' },
{ type: 'question', id: 'b2', kind: 'choix', enonce: 'Où le code de l’électricité exige-t-il des prises DDFT ?', choix: ['Près de l’eau : salle de bain, cuisine, extérieur', 'Seulement dans les chambres', 'Seulement dans le grenier', 'Nulle part'], bonne: 0 },
{ type: 'question', id: 'b3', kind: 'choix', enonce: 'Pourquoi ne faut-il jamais couper la 3e broche ronde d’une fiche ?', choix: ['C’est la mise à la terre qui protège en cas de défaut', 'Elle rend l’appareil plus puissant', 'Elle sert seulement à tenir la fiche', 'Elle diminue la facture'], bonne: 0 },
{ type: 'question', id: 'b4', kind: 'texte', enonce: 'Ton cousin veut remplacer un fusible de 15 A qui saute souvent par un fusible de 30 A. Explique pourquoi c’est dangereux et ce qu’il devrait faire plutôt.', min: 50 }
]
};

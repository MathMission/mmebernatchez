const R = String.raw;
window.LECON = {
id: '3.1',
cahier: { url: 'pdf/SPH4C_U3_Cahier_exercices.pdf', pages: '1 et 2' },
titre: 'Les formes d’énergie et leurs transformations',
intro: R`L’énergie est partout : dans la nourriture, l’essence, le vent et la lumière. Tu vas nommer les formes d’énergie et décrire les <b>transformations</b> qui se produisent dans des appareils de tous les jours.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Les formes d’énergie' },
{ type: 'texte', html: R`<p>L’<b>énergie</b> est la capacité de faire un travail. Elle se mesure en <b>joules (J)</b>, comme le travail.</p>
<div class="scroll"><table><tr><th>Forme</th><th>Exemple</th></tr>
<tr><td>Cinétique (mouvement)</td><td>une voiture qui roule</td></tr>
<tr><td>Potentielle gravitationnelle (hauteur)</td><td>l’eau en haut d’un barrage</td></tr>
<tr><td>Potentielle élastique</td><td>un ressort comprimé, un arc tendu</td></tr>
<tr><td>Chimique</td><td>la nourriture, l’essence, une pile</td></tr>
<tr><td>Thermique (chaleur)</td><td>l’eau chaude</td></tr>
<tr><td>Électrique</td><td>le courant dans un fil</td></tr>
<tr><td>Rayonnante (lumière)</td><td>la lumière du Soleil</td></tr>
<tr><td>Sonore</td><td>la musique d’un haut-parleur</td></tr>
<tr><td>Nucléaire</td><td>le noyau des atomes d’uranium</td></tr></table></div>` },
{ type: 'retenir', html: R`<p><b>Loi de la conservation de l’énergie</b> : l’énergie ne peut pas être créée ni détruite ; elle se transforme d’une forme à une autre. L’énergie totale reste la même.</p>
<p>Dans une machine, une partie de l’énergie devient de l’<b>énergie utile</b> ; le reste est « perdu », surtout sous forme de <b>chaleur</b> (énergie thermique) à cause du frottement.</p>` },
{ type: 'question', id: 'a1', kind: 'choix', enonce: 'Quelle forme d’énergie est emmagasinée dans une collation ?', choix: ['Cinétique', 'Chimique', 'Sonore', 'Rayonnante'], bonne: 1 },
{ type: 'question', id: 'a2', kind: 'choix', enonce: 'Une flèche est dans un arc complètement tendu, prête à partir. Quelle forme d’énergie l’arc a-t-il ?', choix: ['Potentielle élastique', 'Thermique', 'Électrique', 'Nucléaire'], bonne: 0 },
{ type: 'partie', titre: 'Partie B — Les chaînes de transformations' },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Décris les transformations d’énergie dans une voiture à essence.</p>`, solution: R`<p>Chimique (essence) → thermique (combustion dans le moteur) → cinétique (la voiture roule). Une grande partie devient de la chaleur perdue et un peu de son.</p>` },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Quelle chaîne décrit un grille-pain ?', choix: ['Électrique → thermique (et un peu de lumière)', 'Chimique → électrique', 'Thermique → électrique', 'Sonore → thermique'], bonne: 0 },
{ type: 'question', id: 'b2', kind: 'choix', enonce: 'Quelle chaîne décrit une centrale hydroélectrique ?', choix: ['Potentielle gravitationnelle (eau en hauteur) → cinétique (eau qui tombe, turbine qui tourne) → électrique', 'Chimique → thermique → électrique', 'Rayonnante → électrique', 'Nucléaire → thermique → électrique'], bonne: 0 },
{ type: 'question', id: 'b3', kind: 'choix', enonce: 'Quelle chaîne décrit un panneau solaire qui allume une lampe ?', choix: ['Rayonnante → électrique → rayonnante (et thermique)', 'Thermique → chimique → électrique', 'Cinétique → électrique → sonore', 'Électrique → rayonnante → chimique'], bonne: 0 },
{ type: 'question', id: 'b4', kind: 'choix', enonce: 'Dans la plupart des appareils, sous quelle forme se retrouve surtout l’énergie « perdue » ?', choix: ['Thermique (chaleur)', 'Nucléaire', 'Chimique', 'Potentielle élastique'], bonne: 0 },
{ type: 'question', id: 'b5', kind: 'texte', enonce: 'Décris la chaîne de transformations d’énergie quand tu recharges ton téléphone, puis que tu regardes une vidéo avec le son. Commence à la prise de courant.', min: 50 }
]
};

const R = String.raw;
window.LECON = {
id: '5.7',
cahier: { url: 'pdf/SPH4C_U5_Cahier_exercices.pdf', pages: '9' },
titre: 'Le réseau électrique, de la centrale à la prise',
intro: R`Entre la centrale et ta prise de courant, l’électricité voyage parfois des centaines de kilomètres. Tu vas suivre ce trajet et comprendre pourquoi on transporte l’électricité à très haute tension.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Le trajet de l’électricité' },
{ type: 'texte', html: R`<ol><li><b>Centrale</b> : un générateur produit du courant alternatif (souvent quelques dizaines de milliers de volts).</li>
<li><b>Transformateur élévateur</b> : la tension monte à des centaines de milliers de volts.</li>
<li><b>Lignes de transport</b> à haute tension, sur de grands pylônes.</li>
<li><b>Postes de transformation</b> : la tension est abaissée par étapes.</li>
<li><b>Transformateur de quartier</b> (sur un poteau ou dans une boîte verte) : 120 V / 240 V pour les maisons.</li>
<li><b>Panneau électrique</b> de la maison, avec ses disjoncteurs, puis les prises.</li></ol>` },
{ type: 'retenir', html: R`<p>Les fils chauffent quand un courant les traverse : la puissance perdue est $P_{\text{perdue}} = I^2 R$. Pour transporter la même puissance ($P = V\,I$) avec <b>moins de courant</b>, on augmente la tension. Si le courant est 10 fois plus petit, les pertes sont 100 fois plus petites.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une ligne doit transporter 10 MW (10 000 000 W). Quel est le courant à 10 000 V ? à 100 000 V ?</p>`, solution: R`<p>À 10 000 V : $I = \dfrac{10\,000\,000}{10\,000} = 1000\ \text{A}$. À 100 000 V : $I = 100\ \text{A}$, dix fois moins : les pertes sont cent fois plus petites.</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Une ligne transporte 50 MW à 250 000 V. Quel est le courant ?', rep: 200, unite: 'A' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'La ligne a une résistance de 5,0 Ω. Quelle puissance est perdue en chaleur avec un courant de 200 A, en kW ?', rep: 200, unite: 'kW' },
{ type: 'question', id: 'a3', kind: 'num', enonce: 'Si on transportait la même puissance avec un courant 2 fois plus grand, par combien les pertes seraient-elles multipliées ?', rep: 4, unite: '' },
{ type: 'question', id: 'a4', kind: 'choix', enonce: 'Quel appareil abaisse la tension avant qu’elle arrive dans les maisons ?', choix: ['Un transformateur abaisseur', 'Un générateur', 'Un disjoncteur', 'Un moteur'], bonne: 0 },
{ type: 'partie', titre: 'Partie B — La demande d’électricité' },
{ type: 'texte', html: R`<p>La demande d’électricité varie pendant la journée : elle est plus forte en fin d’après-midi et en début de soirée (les <b>heures de pointe</b>). Les centrales doivent produire exactement ce que les gens consomment, à chaque instant. Utiliser les gros appareils en dehors des heures de pointe aide le réseau, et peut coûter moins cher selon le tarif.</p>` },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Pourquoi demande-t-on parfois de ne pas faire fonctionner le lave-vaisselle à 18 h ?', choix: ['C’est une heure de pointe : la demande est déjà forte', 'Le courant est continu le soir', 'Les transformateurs sont éteints le soir', 'L’eau est plus froide le soir'], bonne: 0 },
{ type: 'question', id: 'b2', kind: 'texte', enonce: 'Décris le trajet de l’électricité depuis une centrale hydroélectrique jusqu’à ton chargeur de téléphone. Nomme au moins trois appareils (générateur, transformateurs, chargeur…) et la transformation de la tension à chaque étape.', min: 60 }
]
};

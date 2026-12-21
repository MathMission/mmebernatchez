const R = String.raw;
window.LECON = {
id: '2.8',
cahier: { url: 'pdf/SPH4C_U2_Cahier_exercices.pdf', pages: '15 et 16' },
titre: 'Les engrenages et la transmission',
intro: R`Les engrenages transmettent une rotation d’un arbre à un autre : dans un vélo, une perceuse ou une boîte de vitesses. Tu vas calculer le <b>rapport de transmission</b> et prédire la vitesse de rotation.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Le rapport de transmission' },
{ type: 'texte', html: R`<p>La roue dentée qu’on fait tourner est la <b>menante</b> (l’entrée). Celle qu’elle entraîne est la <b>menée</b> (la sortie). Deux roues qui s’engrènent tournent en sens contraires.</p>` },
{ type: 'retenir', html: R`<p>$$\text{rapport} = \frac{\text{dents de la menée}}{\text{dents de la menante}} \qquad \text{vitesse de la menée} = \frac{\text{vitesse de la menante}}{\text{rapport}}$$</p>
<ul><li>Menée <b>plus grande</b> (rapport > 1) : elle tourne plus lentement, mais avec plus de force (plus de moment de force). Bon pour monter une côte.</li>
<li>Menée <b>plus petite</b> (rapport < 1) : elle tourne plus vite, mais avec moins de force. Bon pour la vitesse.</li></ul>
<p>Les vitesses de rotation se mesurent en <b>tours par minute (tr/min)</b>.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une roue menante de 12 dents tourne à 90 tr/min et entraîne une roue de 36 dents. Trouve le rapport et la vitesse de la menée.</p>`, solution: R`<p>Rapport $= \dfrac{36}{12} = 3$ ; vitesse de la menée $= \dfrac{90}{3} = 30\ \text{tr/min}$.</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Une roue menante de 20 dents entraîne une roue de 60 dents. Quel est le rapport de transmission ?', rep: 3.0, unite: '' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Si la menante de 20 dents tourne à 150 tr/min, à quelle vitesse tourne la menée de 60 dents ?', rep: 50, unite: 'tr/min' },
{ type: 'question', id: 'a3', kind: 'num', enonce: 'Un moteur fait tourner une petite roue de 10 dents à 1200 tr/min. Elle entraîne une roue de 40 dents. Quelle est la vitesse de la roue de 40 dents ?', rep: 300, unite: 'tr/min' },
{ type: 'partie', titre: 'Partie B — Le vélo' },
{ type: 'texte', html: R`<p>Sur un vélo, le plateau (à l’avant, où sont les pédales) est la menante et le pignon (sur la roue arrière) est la menée. Un tour de pédale fait tourner la roue arrière de $\dfrac{\text{dents du plateau}}{\text{dents du pignon}}$ tours.</p>` },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Le plateau a 48 dents et le pignon 16 dents. Combien de tours fait la roue arrière pour un tour de pédale ?', rep: 3, unite: 'tours' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'La circonférence de la roue est de 2,1 m. Quelle distance le vélo parcourt-il pour un tour de pédale ?', rep: 6.3, unite: 'm' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Avec un pignon de 32 dents (même plateau de 48 dents), quelle distance parcourt-on pour un tour de pédale ?', rep: 3.15, unite: 'm' },
{ type: 'question', id: 'b4', kind: 'choix', enonce: 'Pour monter une côte à pic, quel pignon arrière vaut-il mieux choisir ?', choix: ['Un grand pignon (beaucoup de dents)', 'Un petit pignon (peu de dents)', 'Ça ne change rien'], bonne: 0, explication: 'Un grand pignon donne plus de moment de force à la roue : on pédale plus facilement, mais on avance moins à chaque tour.' },
{ type: 'question', id: 'b5', kind: 'texte', enonce: 'Explique le compromis entre force et vitesse quand on change de vitesse sur un vélo. Utilise les mots « rapport », « force » et « distance ».', min: 50 }
]
};

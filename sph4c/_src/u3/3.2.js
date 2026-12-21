const R = String.raw;
window.LECON = {
id: '3.2',
cahier: { url: 'pdf/SPH4C_U3_Cahier_exercices.pdf', pages: '3' },
titre: 'L’énergie cinétique',
intro: R`Tout objet en mouvement a de l’<b>énergie cinétique</b>. Tu vas la calculer et découvrir pourquoi la vitesse compte beaucoup plus que la masse.`,
blocs: [
{ type: 'partie', titre: 'Partie A — La formule' },
{ type: 'retenir', html: R`<p>$$E_k = \tfrac{1}{2}\,m\,v^2$$ $E_k$ en J ; $m$ en kg ; $v$ en m/s.</p><p>La vitesse est <b>au carré</b> : si la vitesse double, l’énergie cinétique est multipliée par 4. Si la masse double, l’énergie cinétique double.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Quelle est l’énergie cinétique d’une voiture de 1200 kg qui roule à 25 m/s (90 km/h) ?</p>`, solution: R`<p>$E_k = \tfrac{1}{2}(1200)(25)^2 = 375\,000\ \text{J} = 375\ \text{kJ}$</p>` },
{ type: 'exemple', titre: 'Exemple 2', enonce: R`<p>Une balle de 0,50 kg a 100 J d’énergie cinétique. Quelle est sa vitesse ?</p>`, solution: R`<p>On isole $v$ : $v = \sqrt{\dfrac{2\,E_k}{m}} = \sqrt{\dfrac{2 \times 100}{0{,}50}} = \sqrt{400} = 20\ \text{m/s}$</p>` },
{ type: 'partie', titre: 'Partie B — Pratique' },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Une balle de baseball de 0,15 kg est lancée à 40 m/s. Quelle est son énergie cinétique ?', rep: 120, unite: 'J' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Une cycliste et son vélo (70 kg au total) roulent à 8,0 m/s. Quelle est leur énergie cinétique ?', rep: 2240, unite: 'J' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Un camion de 9000 kg roule à 90 km/h. Quelle est son énergie cinétique, en kilojoules ?', rep: 2812.5, unite: 'kJ', indice: 'Convertis d’abord la vitesse en m/s (÷ 3,6).' },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Une rondelle de hockey de 0,17 kg a 34 J d’énergie cinétique. Quelle est sa vitesse ?', rep: 20, unite: 'm/s' },
{ type: 'question', id: 'b5', kind: 'num', enonce: 'Un objet qui roule à 6,0 m/s a 900 J d’énergie cinétique. Quelle est sa masse ?', rep: 50, unite: 'kg', indice: R`$m = \dfrac{2\,E_k}{v^2}$` },
{ type: 'question', id: 'b6', kind: 'choix', enonce: 'Une voiture passe de 50 km/h à 100 km/h. Son énergie cinétique est…', choix: ['multipliée par 2', 'multipliée par 4', 'divisée par 2', 'la même'], bonne: 1 },
{ type: 'question', id: 'b7', kind: 'texte', enonce: 'Lors d’une collision, l’énergie cinétique d’une voiture doit être absorbée (déformation, chaleur, son). Utilise la formule de l’énergie cinétique pour expliquer pourquoi une petite hausse de vitesse rend une collision beaucoup plus dangereuse.', min: 50 }
]
};

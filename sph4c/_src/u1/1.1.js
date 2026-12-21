const R = String.raw;
window.LECON = {
id: '1.1',
cahier: { url: 'pdf/SPH4C_U1_Cahier_exercices.pdf', pages: '1 et 2' },
titre: 'Distance, déplacement et vitesse',
intro: R`Dans cette leçon, tu vas distinguer une quantité <b>scalaire</b> d’une quantité <b>vectorielle</b>, calculer une distance, un déplacement et une vitesse moyenne, et convertir des km/h en m/s.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Scalaires et vecteurs' },
{ type: 'texte', html: R`<p>En physique, certaines quantités n’ont qu’une <b>grandeur</b> (un nombre et une unité). D’autres ont aussi une <b>direction</b>.</p>
<ul><li>Une <b>quantité scalaire</b> : grandeur seulement. Ex. : 15 m, 30 s, 22 °C, 4 kg.</li>
<li>Une <b>quantité vectorielle</b> : grandeur <b>et</b> direction. Ex. : 15 m [E], 8 m/s [vers le haut].</li></ul>
<p>On écrit la direction entre crochets : [N], [S], [E], [O]. On peut aussi utiliser les signes + et − sur une droite (par exemple + vers la droite, − vers la gauche).</p>` },
{ type: 'retenir', html: R`<p><b>Scalaires</b> : distance $d$, temps $t$, vitesse scalaire.<br><b>Vecteurs</b> : déplacement $\vec{d}$, vitesse vectorielle $\vec{v}$, accélération $\vec{a}$, force.</p>` },
{ type: 'question', id: 'a1', kind: 'choix', enonce: 'Laquelle de ces quantités est vectorielle ?', choix: ['20 minutes', '3,5 km', '60 km/h [N]', '18 °C'], bonne: 2, explication: 'Seule « 60 km/h [N] » donne une direction.' },

{ type: 'partie', titre: 'Partie B — Distance et déplacement' },
{ type: 'texte', html: R`<p>La <b>distance</b> $d$ est la longueur totale du trajet parcouru. Elle est toujours positive.</p>
<p>Le <b>déplacement</b> $\Delta\vec{d}$ est le changement de position : il va en ligne droite du point de départ au point d’arrivée, avec une direction.</p>
<p>$$\Delta\vec{d} = \vec{d}_f - \vec{d}_i$$</p>
<figure><svg viewBox="0 0 520 120" role="img" aria-label="Trajet de 300 m vers l’est puis 100 m vers l’ouest">
<defs><marker id="f1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#1F5FA8"/></marker><marker id="f2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#C62828"/></marker></defs>
<line x1="40" y1="40" x2="460" y2="40" stroke="#1F5FA8" stroke-width="3" marker-end="url(#f1)"/><text x="250" y="28" text-anchor="middle" font-size="15">300 m [E]</text>
<line x1="460" y1="60" x2="320" y2="60" stroke="#1F5FA8" stroke-width="3" marker-end="url(#f1)"/><text x="390" y="82" text-anchor="middle" font-size="15">100 m [O]</text>
<line x1="40" y1="100" x2="318" y2="100" stroke="#C62828" stroke-width="3" marker-end="url(#f2)"/><text x="180" y="117" text-anchor="middle" font-size="15" fill="#C62828">déplacement : 200 m [E]</text>
<circle cx="40" cy="40" r="5" fill="#111416"/><text x="40" y="20" text-anchor="middle" font-size="13">départ</text></svg>
<figcaption>Distance : 300 + 100 = 400 m. Déplacement : 200 m [E].</figcaption></figure>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une coureuse fait un tour complet d’une piste de 400 m et revient à son point de départ. Quelle est sa distance ? Son déplacement ?</p>`, solution: R`<p>Distance : $d = 400\ \text{m}$. Déplacement : elle revient au départ, donc $\Delta\vec{d} = 0\ \text{m}$.</p>` },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Tu marches 120 m [N], puis 50 m [S]. Quelle distance as-tu parcourue ?', rep: 170, unite: 'm', indice: 'La distance additionne toutes les parties du trajet.' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Pour le même trajet (120 m [N], puis 50 m [S]), quelle est la grandeur de ton déplacement ? (Sa direction est [N].)', rep: 70, unite: 'm', indice: 'Le trajet vers le sud te ramène en arrière : soustrais.' },
{ type: 'question', id: 'b3', kind: 'choix', enonce: 'Dans quel cas la distance et la grandeur du déplacement sont-elles <b>égales</b> ?', choix: ['Quand on revient au point de départ', 'Quand on se déplace en ligne droite sans jamais reculer', 'Quand on se déplace très vite', 'Jamais'], bonne: 1, explication: 'Sans demi-tour et en ligne droite, le chemin parcouru est la même longueur que la flèche du départ à l’arrivée.' },

{ type: 'partie', titre: 'Partie C — Vitesse moyenne' },
{ type: 'texte', html: R`<p>La <b>vitesse scalaire moyenne</b> utilise la distance. La <b>vitesse vectorielle moyenne</b> utilise le déplacement.</p>` },
{ type: 'retenir', html: R`<p>$$v_{moy} = \frac{d}{\Delta t} \qquad\qquad \vec{v}_{moy} = \frac{\Delta\vec{d}}{\Delta t}$$</p><p>Unité SI : mètres par seconde (m/s). Le symbole $\Delta$ (delta) veut dire « variation de ».</p>` },
{ type: 'exemple', titre: 'Exemple 2', enonce: R`<p>Un autobus roule 6,0 km [E] en 0,25 h. Quelle est sa vitesse vectorielle moyenne ?</p>`, solution: R`<p>$\vec{v}_{moy} = \dfrac{\Delta\vec{d}}{\Delta t} = \dfrac{6{,}0\ \text{km [E]}}{0{,}25\ \text{h}} = 24\ \text{km/h [E]}$</p>` },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Une élève parcourt 170 m en 85 s. Quelle est sa vitesse scalaire moyenne ?', rep: 2.0, unite: 'm/s', indice: R`$v = d \div \Delta t$` },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Une voiture parcourt 150 km en 1,5 h. À cette vitesse moyenne, combien de temps lui faut-il pour parcourir 250 km ?', rep: 2.5, unite: 'h', indice: R`Trouve d’abord la vitesse (km/h), puis isole le temps : $\Delta t = d \div v$.` },

{ type: 'partie', titre: 'Partie D — Convertir des km/h en m/s' },
{ type: 'texte', html: R`<p>1 km = 1000 m et 1 h = 3600 s. Donc :</p>
<p>$$1\ \frac{\text{km}}{\text{h}} = \frac{1000\ \text{m}}{3600\ \text{s}} = \frac{1}{3{,}6}\ \frac{\text{m}}{\text{s}}$$</p>` },
{ type: 'retenir', html: R`<p>km/h → m/s : <b>diviser par 3,6</b>.&nbsp;&nbsp;&nbsp; m/s → km/h : <b>multiplier par 3,6</b>.</p>` },
{ type: 'exemple', titre: 'Exemple 3', enonce: R`<p>Convertis 72 km/h en m/s.</p>`, solution: R`<p>$72 \div 3{,}6 = 20\ \text{m/s}$</p>` },
{ type: 'question', id: 'd1', kind: 'num', enonce: 'Convertis 90 km/h en m/s.', rep: 25, unite: 'm/s' },
{ type: 'question', id: 'd2', kind: 'num', enonce: 'Un cycliste roule à 12 m/s. Quelle est sa vitesse en km/h ?', rep: 43.2, unite: 'km/h', indice: 'm/s → km/h : multiplie par 3,6.' },
{ type: 'question', id: 'd3', kind: 'num', enonce: 'Un TGV roule à 300 km/h. Quelle distance (en mètres) parcourt-il en 1,0 s ?', rep: 83.3, unite: 'm', indice: 'Convertis la vitesse en m/s d’abord.' },

{ type: 'partie', titre: 'Partie E — Dans tes mots' },
{ type: 'question', id: 'e1', kind: 'texte', enonce: 'Invente un trajet de ta vie de tous les jours (par exemple, aller à l’école). Utilise-le pour expliquer la différence entre la distance et le déplacement.', min: 40 }
]
};

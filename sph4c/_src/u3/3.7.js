const R = String.raw;
window.LECON = {
id: '3.7',
cahier: { url: 'pdf/SPH4C_U3_Cahier_exercices.pdf', pages: '12 et 13' },
titre: 'Les sources d’énergie et la société',
intro: R`D’où vient l’électricité qui arrive dans ta maison ? Tu vas comparer les sources d’énergie renouvelables et non renouvelables, et réfléchir à leurs effets sur l’environnement et la société.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Renouvelables et non renouvelables' },
{ type: 'retenir', html: R`<p><b>Renouvelable</b> : se renouvelle naturellement à l’échelle d’une vie humaine (hydroélectricité, solaire, éolien, géothermie, biomasse).<br><b>Non renouvelable</b> : en quantité limitée, se forme en millions d’années (pétrole, gaz naturel, charbon, uranium).</p>
<p>Les <b>combustibles fossiles</b> (pétrole, gaz, charbon) libèrent du dioxyde de carbone en brûlant : c’est un <b>gaz à effet de serre</b> qui contribue aux changements climatiques.</p>` },
{ type: 'texte', html: R`<div class="scroll"><table><tr><th>Source</th><th>Transformation</th><th>Un avantage</th><th>Un inconvénient</th></tr>
<tr><td>Hydroélectricité</td><td>potentielle → cinétique → électrique</td><td>pas de combustion, stable</td><td>inonde des terres, change les rivières</td></tr>
<tr><td>Éolien</td><td>cinétique (vent) → électrique</td><td>aucune émission en fonctionnement</td><td>intermittent (pas de vent, pas d’électricité)</td></tr>
<tr><td>Solaire</td><td>rayonnante → électrique</td><td>s’installe sur un toit</td><td>rien la nuit, moins l’hiver</td></tr>
<tr><td>Nucléaire</td><td>nucléaire → thermique → cinétique → électrique</td><td>beaucoup d’énergie, peu d’émissions</td><td>déchets radioactifs à gérer très longtemps</td></tr>
<tr><td>Gaz naturel</td><td>chimique → thermique → cinétique → électrique</td><td>démarre vite quand la demande monte</td><td>émet des gaz à effet de serre</td></tr></table></div>` },
{ type: 'question', id: 'a1', kind: 'choix', enonce: 'Laquelle de ces sources est non renouvelable ?', choix: ['Le vent', 'Le Soleil', 'Le gaz naturel', 'La chaleur de la Terre (géothermie)'], bonne: 2 },
{ type: 'question', id: 'a2', kind: 'choix', enonce: 'Laquelle de ces sources émet directement des gaz à effet de serre quand elle produit de l’électricité ?', choix: ['Une centrale au charbon', 'Une éolienne', 'Un barrage hydroélectrique', 'Un panneau solaire'], bonne: 0 },
{ type: 'question', id: 'a3', kind: 'choix', enonce: 'Que veut dire qu’une source d’énergie est « intermittente » ?', choix: ['Elle ne produit pas toujours, selon la météo ou l’heure', 'Elle produit des déchets radioactifs', 'Elle est non renouvelable', 'Elle produit toujours la même quantité'], bonne: 0 },
{ type: 'question', id: 'a4', kind: 'choix', enonce: 'Quelle est la chaîne de transformations dans une éolienne ?', choix: ['Cinétique (vent) → cinétique (pales) → électrique', 'Chimique → thermique → électrique', 'Rayonnante → électrique', 'Potentielle → thermique'], bonne: 0 },
{ type: 'partie', titre: 'Partie B — Réflexion' },
{ type: 'question', id: 'b1', kind: 'texte', enonce: 'Choisis une source d’énergie. Décris sa chaîne de transformations, puis donne un avantage et un inconvénient pour l’environnement ou la société, en tes mots.', min: 60 },
{ type: 'question', id: 'b2', kind: 'texte', enonce: 'Propose trois gestes concrets qui réduiraient la consommation d’énergie à l’école ou à la maison. Pour chacun, explique quelle énergie est économisée.', min: 60 }
]
};

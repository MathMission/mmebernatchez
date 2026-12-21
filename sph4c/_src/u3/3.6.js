const R = String.raw;
window.LECON = {
id: '3.6',
cahier: { url: 'pdf/SPH4C_U3_Cahier_exercices.pdf', pages: '10 et 11' },
titre: 'Le rendement énergétique et le coût de l’électricité',
intro: R`Pourquoi une ampoule DEL coûte-t-elle moins cher à utiliser qu’une vieille ampoule à incandescence ? Tu vas calculer le <b>rendement</b> d’un appareil et le <b>coût</b> de l’électricité qu’il consomme.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Le rendement' },
{ type: 'retenir', html: R`<p>$$\text{rendement} = \frac{E_{\text{utile}}}{E_{\text{totale}}} \times 100\,\%$$ L’énergie qui n’est pas utile devient surtout de la chaleur. Un appareil plus efficace gaspille moins d’énergie pour le même travail utile.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Un moteur électrique reçoit 2000 J et produit 1500 J d’énergie cinétique utile. Quel est son rendement ? Combien d’énergie est perdue ?</p>`, solution: R`<p>Rendement $= \dfrac{1500}{2000} \times 100 = 75\,\%$. Énergie perdue : $2000 - 1500 = 500\ \text{J}$, surtout en chaleur.</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Une bouilloire utilise 180 000 J et 150 000 J servent à chauffer l’eau. Quel est son rendement ?', rep: 83.3, unite: '%' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Une ampoule reçoit 60 J d’énergie électrique chaque seconde et produit 6 J de lumière. Quel est son rendement ?', rep: 10, unite: '%' },
{ type: 'question', id: 'a3', kind: 'num', enonce: 'Un moteur a un rendement de 80 %. Combien d’énergie utile produit-il s’il reçoit 5000 J ?', rep: 4000, unite: 'J' },
{ type: 'partie', titre: 'Partie B — Le coût de l’électricité' },
{ type: 'retenir', html: R`<p>Les compagnies d’électricité facturent l’énergie en <b>kilowattheures (kWh)</b> : $$E\ (\text{kWh}) = P\ (\text{kW}) \times \Delta t\ (\text{h}) \qquad \text{coût} = E\ (\text{kWh}) \times \text{prix par kWh}$$ 1 kWh, c’est l’énergie utilisée par un appareil de 1000 W pendant 1 heure.</p>` },
{ type: 'exemple', titre: 'Exemple 2', enonce: R`<p>Une ampoule de 60 W est allumée 4,0 h par jour pendant 30 jours. Combien d’énergie utilise-t-elle ? Combien cela coûte-t-il si on suppose un prix de 0,13 $/kWh ?</p>`, solution: R`<p>$P = 0{,}060\ \text{kW}$ ; $\Delta t = 4{,}0 \times 30 = 120\ \text{h}$ ; $E = 0{,}060 \times 120 = 7{,}2\ \text{kWh}$ ; coût $= 7{,}2 \times 0{,}13 = 0{,}94\ \$$</p>` },
{ type: 'texte', html: R`<p>Dans les questions suivantes, utilise un prix de <b>0,13 $/kWh</b>. Le vrai prix dépend de l’heure et du tarif : regarde une facture d’électricité de ta famille pour voir le tien.</p>` },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Une chaufferette de 1,5 kW fonctionne pendant 3,0 h. Combien d’énergie utilise-t-elle, en kWh ?', rep: 4.5, unite: 'kWh' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Combien coûte l’utilisation de cette chaufferette pendant 3,0 h ?', rep: 0.585, tol: 0.02, unite: '$' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'On remplace l’ampoule de 60 W de l’exemple 2 par une DEL de 9 W, allumée aussi 120 h. Combien d’argent économise-t-on par mois ?', rep: 0.796, tol: 0.03, unite: '$', indice: 'Calcule le coût de la DEL, puis fais la différence avec 0,94 $.' },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Une console de jeu de 200 W est utilisée 3,0 h par jour pendant 365 jours. Combien coûte son utilisation pour une année ?', rep: 28.47, tol: 0.02, unite: '$' },
{ type: 'question', id: 'b5', kind: 'texte', enonce: 'Les appareils neufs ont une étiquette ÉnerGuide ou ENERGY STAR. Explique pourquoi un appareil plus efficace peut coûter plus cher à l’achat, mais moins cher au total après quelques années.', min: 50 }
]
};

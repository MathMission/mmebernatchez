const R = String.raw;
window.LECON = {
id: '5.3',
cahier: { url: 'pdf/SPH4C_U5_Cahier_exercices.pdf', pages: '4' },
titre: 'Les circuits en série et en parallèle',
intro: R`Si une ampoule grille, est-ce que toutes les autres s’éteignent ? Ça dépend du type de circuit. Tu vas comparer les circuits <b>en série</b> et <b>en parallèle</b> et calculer leur résistance totale.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Deux façons de brancher' },
{ type: 'retenir', html: R`<div class="scroll"><table><tr><th></th><th>En série (un seul chemin)</th><th>En parallèle (plusieurs branches)</th></tr>
<tr><td>Courant</td><td>le même partout : $I_T = I_1 = I_2$</td><td>se divise : $I_T = I_1 + I_2$</td></tr>
<tr><td>Tension</td><td>se partage : $V_T = V_1 + V_2$</td><td>la même : $V_T = V_1 = V_2$</td></tr>
<tr><td>Résistance totale</td><td>$R_T = R_1 + R_2 + \dots$</td><td>$\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$</td></tr>
<tr><td>Si un élément brûle</td><td>tout s’éteint</td><td>les autres branches fonctionnent</td></tr></table></div>` },
{ type: 'exemple', titre: 'Exemple 1 — En série', enonce: R`<p>Trois résistances de 10 Ω, 20 Ω et 30 Ω sont en série sur 12 V. Trouve la résistance totale, le courant et la tension aux bornes de la résistance de 30 Ω.</p>`, solution: R`<p>$R_T = 10 + 20 + 30 = 60\ Ω$ ; $I = \dfrac{12}{60} = 0{,}20\ \text{A}$ ; $V_3 = 0{,}20 \times 30 = 6{,}0\ \text{V}$</p>` },
{ type: 'exemple', titre: 'Exemple 2 — En parallèle', enonce: R`<p>Deux résistances de 6,0 Ω et 3,0 Ω sont en parallèle sur 12 V. Trouve la résistance totale et le courant dans chaque branche.</p>`, solution: R`<p>$\dfrac{1}{R_T} = \dfrac{1}{6} + \dfrac{1}{3} = \dfrac{3}{6}$, donc $R_T = 2{,}0\ Ω$. Branches : $\dfrac{12}{6} = 2{,}0\ \text{A}$ et $\dfrac{12}{3} = 4{,}0\ \text{A}$ ; total $6{,}0\ \text{A}$.</p>` },
{ type: 'lien', url: 'https://phet.colorado.edu/fr/simulations/circuit-construction-kit-dc', texte: 'Facultatif : construis ces circuits dans la simulation PhET', note: '(s’ouvre dans un nouvel onglet)' },
{ type: 'partie', titre: 'Partie B — Pratique' },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Deux résistances de 15 Ω et 25 Ω sont en série. Quelle est la résistance totale ?', rep: 40, unite: 'Ω' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'On branche ces deux résistances en série sur 20 V. Quel est le courant ?', rep: 0.50, unite: 'A' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Quelle est la tension aux bornes de la résistance de 25 Ω ?', rep: 12.5, unite: 'V' },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Deux résistances de 12 Ω sont en parallèle. Quelle est la résistance totale ?', rep: 6.0, unite: 'Ω' },
{ type: 'question', id: 'b5', kind: 'num', enonce: 'Une résistance de 4,0 Ω et une de 12 Ω sont en parallèle sur 12 V. Quel est le courant total fourni par la source ?', rep: 4.0, unite: 'A', indice: 'Calcule le courant dans chaque branche, puis additionne.' },
{ type: 'question', id: 'b6', kind: 'choix', enonce: 'Comment les prises et les lumières d’une maison sont-elles branchées ?', choix: ['En parallèle : chaque appareil a 120 V et fonctionne seul', 'En série : si on éteint une lampe, tout s’éteint', 'Ni l’un ni l’autre', 'En série pour les prises, en parallèle pour les lumières'], bonne: 0 },
{ type: 'question', id: 'b7', kind: 'texte', enonce: 'Quand on ajoute une branche à un circuit en parallèle, la résistance totale diminue et le courant total augmente. Explique pourquoi brancher trop d’appareils sur une même prise peut être dangereux.', min: 50 }
]
};

const R = String.raw;
const ex12 = graphique({ xmax: 12, ymax: 25, sx: 1, sy: 5, xl: 'Temps (s)', yl: 'Position (m)', aria: 'Graphique position-temps en trois segments',
  series: [{ pts: [[0, 0], [4, 20], [7, 20], [12, 0]] }], etiquettes: [[2, 15, 'A'], [5.5, 23, 'B'], [9.8, 15, 'C']],
  legende: 'Le trajet d’un élève qui va chercher un livre dans son casier.' });
window.LECON = {
id: '1.2',
cahier: { url: 'pdf/SPH4C_U1_Cahier_exercices.pdf', pages: '3 à 5' },
titre: 'Mouvement uniforme et graphiques position-temps',
intro: R`Un objet en <b>mouvement uniforme</b> garde la même vitesse. Tu vas voir que son graphique position-temps est une droite, et que la <b>pente</b> de cette droite est sa vitesse.`,
params: r => ({ v: (20 + Math.floor(r() * 31)) / 10, x0: 2 + Math.floor(r() * 9) }),
blocs: [
{ type: 'partie', titre: 'Partie A — Le mouvement uniforme' },
{ type: 'texte', html: R`<p>Un objet a un <b>mouvement uniforme</b> (ou mouvement rectiligne uniforme, MRU) quand il parcourt des <b>distances égales pendant des intervalles de temps égaux</b> : sa vitesse ne change pas.</p>
<p>Si on place ses positions sur un graphique position-temps, les points forment une <b>droite</b>.</p>` },
{ type: 'retenir', html: R`<p>Dans un graphique position-temps :</p><ul>
<li>la <b>pente</b> est la vitesse : $v = \text{pente} = \dfrac{\Delta d}{\Delta t} = \dfrac{d_2 - d_1}{t_2 - t_1}$ ;</li>
<li>une droite qui <b>monte</b> : vitesse positive ; qui <b>descend</b> : vitesse négative (l’objet revient) ;</li>
<li>une droite <b>horizontale</b> : vitesse nulle, l’objet est au repos ;</li>
<li>l’<b>ordonnée à l’origine</b> est la position initiale.</li></ul>` },
{ type: 'texte', html: ex12 },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Dans le graphique ci-dessus, quelle est la vitesse de l’élève pendant le segment A ?</p>`, solution: R`<p>On prend deux points de la droite : (0 s ; 0 m) et (4 s ; 20 m).</p><p>$v = \dfrac{20\ \text{m} - 0\ \text{m}}{4\ \text{s} - 0\ \text{s}} = 5{,}0\ \text{m/s}$</p>` },
{ type: 'question', id: 'a1', kind: 'choix', enonce: 'Que fait l’élève pendant le segment B (de 4 s à 7 s) ?', choix: ['Il avance de plus en plus vite', 'Il est au repos', 'Il recule', 'Il avance à vitesse constante'], bonne: 1, explication: 'La droite est horizontale : la position ne change pas.' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Quelle est sa vitesse pendant le segment C (de 7 s à 12 s) ? Garde le signe.', rep: -4.0, unite: 'm/s', indice: R`Pente $= \dfrac{0 - 20}{12 - 7}$. La réponse est négative.` },
{ type: 'question', id: 'a3', kind: 'num', enonce: 'Quelle <b>distance totale</b> l’élève a-t-il parcourue pendant les 12 s ?', rep: 40, unite: 'm', indice: 'Il fait 20 m à l’aller et 20 m au retour.' },

{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : la voiture à vitesse constante' },
{ type: 'texte', html: R`<p><b>But :</b> trouver la vitesse d’une voiture téléguidée à partir de son graphique position-temps.</p>
<p><b>Méthode :</b> clique sur <b>+ 1 s</b> pour faire avancer le temps seconde par seconde. Aux temps indiqués dans le tableau, lis la position de l’avant de la voiture (ligne rouge) sous la simulation et note-la. Ta voiture a sa propre vitesse : ne copie pas les données d’une autre personne !</p>` },
{ type: 'sim', id: 'piste', sim: 'mru', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Position de la voiture', colonnes: ['Temps (s)', 'Position (m)'], lignes: 6,
  fixes: [[0], [2], [4], [6], [8], [10]],
  remplir: p => [0, 2, 4, 6, 8, 10].map(t => [t, p.x0 + p.v * t]),
  verifier: (t, p) => t.every(l => Math.abs(l[1] - (p.x0 + p.v * l[0])) <= 0.6) ? { ok: true, msg: 'Tes positions correspondent à la simulation.' } : { ok: false, msg: 'Certaines positions ne correspondent pas. Réinitialise et arrête-toi pile au bon temps avec + 1 s.' } },
{ type: 'graphe', tab: 'donnees', x: 0, y: 1, xl: 'Temps (s)', yl: 'Position (m)', titre: 'Graphique position-temps de ta voiture' },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Calcule la pente de ton graphique avec deux points éloignés. Quelle est la vitesse de ta voiture ?', rep: p => p.v, tol: 0.03, unite: 'm/s', indice: R`Utilise par exemple les points à 0 s et à 10 s : $v = \dfrac{d_2 - d_1}{t_2 - t_1}$.` },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Quelle était la position initiale de ta voiture (à t = 0 s) ?', rep: p => p.x0, abs: 0.3, unite: 'm' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Prédis la position de ta voiture à t = 15 s, si elle garde la même vitesse.', rep: p => p.x0 + 15 * p.v, tol: 0.02, unite: 'm', indice: R`$d = d_i + v\,t$` },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Combien de temps faut-il à ta voiture pour atteindre la marque de 100 m ?', rep: p => (100 - p.x0) / p.v, tol: 0.03, unite: 's', indice: R`Il lui reste $100 - d_i$ mètres à parcourir. $\Delta t = \Delta d \div v$.` },
{ type: 'question', id: 'b5', kind: 'texte', enonce: 'Vérifie ta prédiction de la question précédente avec la simulation (bouton Démarrer). Était-elle juste ? Explique ce qui pourrait causer un petit écart.', min: 25 },

{ type: 'partie', titre: 'Partie C — Pratique' },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Un graphique position-temps passe par les points (2 s ; 8 m) et (6 s ; 32 m). Quelle est la vitesse ?', rep: 6.0, unite: 'm/s' },
{ type: 'question', id: 'c2', kind: 'choix', enonce: 'Deux droites partent du même point. La droite de Mia est plus inclinée que celle de Léo. Que peux-tu conclure ?', choix: ['Mia va plus vite que Léo', 'Léo va plus vite que Mia', 'Ils vont à la même vitesse', 'Mia est au repos'], bonne: 0, explication: 'Une pente plus forte veut dire une plus grande vitesse.' },
{ type: 'question', id: 'c3', kind: 'num', enonce: 'Un camion roule à 22 m/s pendant 45 s. Quelle distance parcourt-il ?', rep: 990, unite: 'm', indice: R`$d = v\,\Delta t$` }
]
};

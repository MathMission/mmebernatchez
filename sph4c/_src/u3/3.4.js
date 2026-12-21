const R = String.raw;
const vth = h => Math.sqrt(2 * 9.8 * h);
window.LECON = {
id: '3.4',
cahier: { url: 'pdf/SPH4C_U3_Cahier_exercices.pdf', pages: '6 et 7' },
titre: 'La conservation de l’énergie mécanique',
intro: R`Dans des montagnes russes, l’énergie potentielle se change en énergie cinétique, et inversement. Tu vas utiliser la conservation de l’énergie pour prédire une vitesse, puis tenir compte du frottement.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Ep et Ek s’échangent' },
{ type: 'retenir', html: R`<p>Sans frottement, l’<b>énergie mécanique</b> $E_m = E_p + E_k$ reste constante.</p>
<p>Un objet qui tombe ou descend d’une hauteur $h$ à partir du repos : $m\,g\,h = \tfrac{1}{2}\,m\,v^2$, donc $$v = \sqrt{2\,g\,h}$$ La masse s’annule : la vitesse ne dépend pas de la masse !</p>
<p>Avec du frottement, une partie de l’énergie devient de la chaleur : $E_{\text{perdue}} = E_{\text{départ}} - E_{\text{arrivée}}$.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Le wagon d’une montagne russe part du repos du haut d’une pente de 45 m. Sans frottement, quelle est sa vitesse en bas ?</p>`, solution: R`<p>$v = \sqrt{2 \times 9{,}8 \times 45} = \sqrt{882} = 29{,}7\ \text{m/s}$ (environ 107 km/h)</p>` },
{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : la rampe' },
{ type: 'texte', html: R`<p><b>But :</b> vérifier la conservation de l’énergie. La rampe n’a pas de frottement.</p><p><b>Méthode :</b> pour chaque hauteur, lâche la balle et note sa vitesse au bas. Calcule ensuite la vitesse prédite avec $v = \sqrt{2\,g\,h}$. Observe aussi les barres d’énergie pendant la descente.</p>` },
{ type: 'sim', id: 'rampe', sim: 'rampe', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Vitesse au bas de la rampe', colonnes: ['Hauteur (m)', 'Vitesse mesurée (m/s)', 'Vitesse prédite (m/s)'], lignes: 4, fixes: [[1], [2], [4], [8]],
  remplir: () => [1, 2, 4, 8].map(h => [h, Math.round(vth(h) * 10) / 10, vth(h)]),
  verifier: t => {
    if (!t.every(l => Math.abs(l[1] - vth(l[0])) <= 0.1)) return { ok: false, msg: 'Certaines vitesses mesurées ne correspondent pas à la simulation.' };
    if (!t.every(l => Math.abs(l[2] - vth(l[0])) <= 0.1)) return { ok: false, msg: 'Vérifie tes vitesses prédites : v = racine de (2 × 9,8 × h).' };
    return { ok: true, msg: 'Mesures et calculs cohérents.' }; } },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Que montrent les barres pendant la descente ?', choix: ['Ep diminue, Ek augmente, et le total reste le même', 'Ep et Ek augmentent toutes les deux', 'Le total diminue', 'Ek diminue pendant la descente'], bonne: 0 },
{ type: 'question', id: 'b2', kind: 'choix', enonce: 'Quand la hauteur est multipliée par 4 (de 2 m à 8 m), la vitesse au bas est…', choix: ['multipliée par 4', 'multipliée par 2', 'la même', 'divisée par 2'], bonne: 1, explication: R`$v = \sqrt{2gh}$ : $\sqrt{4} = 2$.` },
{ type: 'partie', titre: 'Partie C — Problèmes' },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Un pendule passe au point le plus bas à 3,0 m/s. Jusqu’à quelle hauteur (au-dessus de ce point) peut-il monter ?', rep: 0.459, unite: 'm', indice: R`$h = \dfrac{v^2}{2g}$` },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Une pomme tombe d’un arbre de 5,0 m. À quelle vitesse touche-t-elle le sol ?', rep: 9.90, unite: 'm/s' },
{ type: 'question', id: 'c3', kind: 'num', enonce: 'Un skieur de 70 kg part du repos en haut d’une pente de 20 m de dénivelé. Quelle est son énergie potentielle au départ ?', rep: 13720, unite: 'J' },
{ type: 'question', id: 'c4', kind: 'num', enonce: 'En bas, ce skieur va à 15 m/s. Quelle est son énergie cinétique en bas ?', rep: 7875, unite: 'J' },
{ type: 'question', id: 'c5', kind: 'num', enonce: 'Combien d’énergie a été transformée en chaleur par le frottement et la résistance de l’air ?', rep: 5845, unite: 'J' },
{ type: 'question', id: 'c6', kind: 'texte', enonce: 'Dans les montagnes russes, la première bosse est toujours la plus haute. Explique pourquoi avec la conservation de l’énergie et le frottement.', min: 50 }
]
};

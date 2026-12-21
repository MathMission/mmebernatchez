const R = String.raw;
window.LECON = {
id: '2.2',
cahier: { url: 'pdf/SPH4C_U2_Cahier_exercices.pdf', pages: '3 et 4' },
titre: 'Les lois de Newton',
intro: R`Isaac Newton a résumé le lien entre les forces et le mouvement en trois lois. Tu vas les appliquer à des situations de tous les jours et mesurer la masse d’un chariot avec la deuxième loi.`,
params: r => ({ m: [2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0][Math.floor(r() * 7)] }),
blocs: [
{ type: 'partie', titre: 'Partie A — Les trois lois' },
{ type: 'retenir', html: R`<p><b>1<sup>re</sup> loi (inertie)</b> : un objet reste au repos ou garde une vitesse constante en ligne droite, sauf si une force nette agit sur lui.</p>
<p><b>2<sup>e</sup> loi</b> : la force nette fait accélérer l’objet. $$F_{nette} = m\,a$$ avec $F$ en N, $m$ en kg et $a$ en m/s². Donc 1 N = 1 kg·m/s².</p>
<p><b>3<sup>e</sup> loi (action-réaction)</b> : si A exerce une force sur B, B exerce une force égale et opposée sur A.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Quelle force nette faut-il pour donner une accélération de 2,5 m/s² à une voiture de 1200 kg ?</p>`, solution: R`<p>$F_{nette} = m\,a = 1200 \times 2{,}5 = 3000\ \text{N}$</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Une force nette de 600 N agit sur un cycliste et son vélo (masse totale 75 kg). Quelle est leur accélération ?', rep: 8.0, unite: 'm/s²', indice: R`$a = F \div m$` },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Une force nette de 24 N donne à un objet une accélération de 3,0 m/s². Quelle est sa masse ?', rep: 8.0, unite: 'kg' },
{ type: 'question', id: 'a3', kind: 'choix', enonce: 'Quand l’autobus freine brusquement, les passagers penchent vers l’avant. Quelle loi l’explique ?', choix: ['La 1re loi (inertie)', 'La 2e loi', 'La 3e loi', 'La loi de la gravitation'], bonne: 0, explication: 'Les passagers ont tendance à garder leur vitesse quand l’autobus ralentit.' },
{ type: 'question', id: 'a4', kind: 'choix', enonce: 'Une nageuse pousse l’eau vers l’arrière avec ses mains. Pourquoi avance-t-elle ?', choix: ['L’eau la pousse vers l’avant (3e loi)', 'Elle n’a plus d’inertie', 'Son poids diminue', 'La force normale la pousse vers l’avant'], bonne: 0 },

{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : la masse mystère' },
{ type: 'texte', html: R`<p><b>But :</b> trouver la masse d’un chariot avec la 2<sup>e</sup> loi de Newton. Le chariot roule sans frottement.</p>
<p><b>Méthode :</b> pour chaque force du tableau, règle le curseur, pousse le chariot et note l’accélération affichée par l’accéléromètre.</p>` },
{ type: 'sim', id: 'chariot', sim: 'newton', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Force et accélération', colonnes: ['Force (N)', 'Accélération (m/s²)'], lignes: 4, fixes: [[4], [8], [12], [16]],
  remplir: p => [4, 8, 12, 16].map(F => [F, F / p.m]),
  verifier: (t, p) => t.every(l => Math.abs(l[1] - l[0] / p.m) <= 0.011) ? { ok: true, msg: 'Tes mesures correspondent à la simulation.' } : { ok: false, msg: 'Certaines accélérations ne correspondent pas. Vérifie la force choisie.' } },
{ type: 'graphe', tab: 'donnees', x: 0, y: 1, xl: 'Force (N)', yl: 'Accélération (m/s²)', titre: 'Graphique accélération-force' },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Que se passe-t-il avec l’accélération quand la force double ?', choix: ['Elle double aussi', 'Elle diminue de moitié', 'Elle ne change pas', 'Elle quadruple'], bonne: 0, explication: 'L’accélération est proportionnelle à la force : $a = F \div m$.' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Utilise une ligne de ton tableau et $m = F \div a$ pour calculer la masse du chariot.', rep: p => p.m, tol: 0.03, unite: 'kg' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Prédis l’accélération de ton chariot si on le poussait avec 30 N.', rep: p => 30 / p.m, tol: 0.03, unite: 'm/s²' },
{ type: 'question', id: 'b4', kind: 'texte', enonce: 'Explique, avec la 1re loi de Newton, pourquoi la ceinture de sécurité est importante lors d’un accident.', min: 40 }
]
};

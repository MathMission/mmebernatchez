const R = String.raw;
window.LECON = {
id: '2.3',
cahier: { url: 'pdf/SPH4C_U2_Cahier_exercices.pdf', pages: '5 et 6' },
titre: 'Le poids, la force normale et le frottement',
intro: R`Pourquoi est-il plus difficile de pousser une boîte pleine qu’une boîte vide ? Tu vas calculer le poids d’un objet et mesurer le <b>coefficient de frottement</b> d’une surface.`,
params: r => ({ mu: [0.20, 0.25, 0.30, 0.35, 0.40, 0.45][Math.floor(r() * 6)], surface: 'inconnue' }),
blocs: [
{ type: 'partie', titre: 'Partie A — Masse et poids' },
{ type: 'texte', html: R`<p>La <b>masse</b> (en kg) est la quantité de matière : elle est la même partout. Le <b>poids</b> (en N) est la force de gravité sur l’objet : il dépend de l’endroit.</p>` },
{ type: 'retenir', html: R`<p>$$F_g = m\,g$$ Sur la Terre, $g = 9{,}8\ \text{N/kg}$. Sur la Lune, $g = 1{,}6\ \text{N/kg}$.</p><p>Sur une surface horizontale, si rien ne pousse vers le haut ou vers le bas, la force normale est égale au poids : $F_N = F_g$.</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Quel est le poids d’un sac à dos de 8,5 kg sur la Terre ?', rep: 83.3, unite: 'N' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Un astronaute a une masse de 60 kg. Quel est son poids sur la Lune ?', rep: 96, unite: 'N' },
{ type: 'question', id: 'a3', kind: 'choix', enonce: 'Ce même astronaute va sur la Lune. Que devient sa masse ?', choix: ['Elle est 6 fois plus petite', 'Elle reste 60 kg', 'Elle devient 96 kg', 'Elle devient nulle'], bonne: 1 },

{ type: 'partie', titre: 'Partie B — Le frottement' },
{ type: 'texte', html: R`<p>Le frottement dépend de deux choses : <b>les surfaces en contact</b> (caoutchouc sur asphalte, métal sur glace…) et <b>la force qui presse les surfaces l’une contre l’autre</b>, la force normale.</p>` },
{ type: 'retenir', html: R`<p>$$F_f = \mu\,F_N$$ $\mu$ (« mu ») est le <b>coefficient de frottement</b>, sans unité. Plus il est grand, plus les surfaces « accrochent ». Exemples approximatifs : caoutchouc sur asphalte sec 0,7 ; bois sur bois 0,3 ; patin sur glace 0,02.</p>
<p>Pour pousser un objet à <b>vitesse constante</b>, il faut une force égale au frottement (forces équilibrées).</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une boîte de 30 kg glisse sur un plancher ($\mu = 0{,}40$). Quelle force faut-il pour la pousser à vitesse constante ?</p>`, solution: R`<p>$F_N = F_g = 30 \times 9{,}8 = 294\ \text{N}$ ; $F_f = 0{,}40 \times 294 = 118\ \text{N}$. Il faut pousser avec 118 N.</p>` },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Un traîneau de 25 kg glisse sur la neige ($\mu = 0{,}10$). Quelle est la force de frottement ?', rep: 24.5, unite: 'N' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Il faut 147 N pour pousser une caisse de 50 kg à vitesse constante. Quel est le coefficient de frottement ?', rep: 0.30, unite: '', indice: R`$\mu = F_f \div F_N$, et $F_N = m\,g$.` },

{ type: 'partie', titre: 'Partie C — Laboratoire virtuel : mesurer μ' },
{ type: 'texte', html: R`<p><b>But :</b> trouver le coefficient de frottement d’une surface inconnue.</p><p><b>Méthode :</b> pour chaque masse, tire le bloc à vitesse constante et note la lecture du dynamomètre (c’est la force de frottement). Calcule aussi la force normale $F_N = m\,g$.</p>` },
{ type: 'sim', id: 'bloc', sim: 'frottement', requis: true },
{ type: 'tableau', id: 'donnees', titre: 'Tableau 1 — Frottement et force normale', colonnes: ['Masse (kg)', 'Force normale (N)', 'Frottement (N)'], lignes: 4, fixes: [[1], [2], [3], [4]],
  remplir: p => [1, 2, 3, 4].map(m => [m, m * 9.8, Math.round(p.mu * m * 98) / 10]),
  verifier: (t, p) => {
    if (!t.every(l => Math.abs(l[1] - 9.8 * l[0]) <= 0.1)) return { ok: false, msg: 'Vérifie tes forces normales : force normale = masse × 9,8.' };
    if (!t.every(l => Math.abs(l[2] - p.mu * 9.8 * l[0]) <= 0.15)) return { ok: false, msg: 'Certaines lectures du dynamomètre ne correspondent pas à la simulation.' };
    return { ok: true, msg: 'Mesures et calculs cohérents.' }; } },
{ type: 'graphe', tab: 'donnees', x: 1, y: 2, xl: 'Force normale (N)', yl: 'Frottement (N)', titre: 'Graphique frottement-force normale' },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Calcule la pente de ton graphique. C’est le coefficient de frottement de la surface. Quelle est sa valeur ?', rep: p => p.mu, tol: 0.04, unite: '' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Avec ce coefficient, quelle force faut-il pour tirer à vitesse constante un bloc de 12 kg sur la même surface ?', rep: p => p.mu * 12 * 9.8, tol: 0.03, unite: 'N' },
{ type: 'question', id: 'c3', kind: 'texte', enonce: 'L’hiver, on met du sable sur les trottoirs glacés et des pneus d’hiver sur les voitures. Explique pourquoi avec le coefficient de frottement.', min: 40 }
]
};

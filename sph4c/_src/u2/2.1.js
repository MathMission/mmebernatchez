const R = String.raw;
const fbd = R`<figure><svg viewBox="0 0 420 260" role="img" aria-label="Diagramme de forces d’une boîte poussée sur le sol">
<defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#C62828"/></marker></defs>
<circle cx="210" cy="130" r="7" fill="#111416"/>
<line x1="210" y1="130" x2="210" y2="30" stroke="#C62828" stroke-width="3" marker-end="url(#pf)"/><text x="222" y="40" font-size="15">force normale F<tspan baseline-shift="sub" font-size="11">N</tspan></text>
<line x1="210" y1="130" x2="210" y2="230" stroke="#C62828" stroke-width="3" marker-end="url(#pf)"/><text x="222" y="228" font-size="15">poids F<tspan baseline-shift="sub" font-size="11">g</tspan></text>
<line x1="210" y1="130" x2="360" y2="130" stroke="#C62828" stroke-width="3" marker-end="url(#pf)"/><text x="300" y="120" font-size="15">poussée F<tspan baseline-shift="sub" font-size="11">a</tspan></text>
<line x1="210" y1="130" x2="110" y2="130" stroke="#C62828" stroke-width="3" marker-end="url(#pf)"/><text x="40" y="120" font-size="15">frottement F<tspan baseline-shift="sub" font-size="11">f</tspan></text>
</svg><figcaption>Diagramme de forces d’une boîte qu’on pousse vers la droite sur le plancher.</figcaption></figure>`;
window.LECON = {
id: '2.1',
cahier: { url: 'pdf/SPH4C_U2_Cahier_exercices.pdf', pages: '1 et 2' },
titre: 'Les forces et les diagrammes de forces',
intro: R`Une <b>force</b> est une poussée ou une traction. Tu vas reconnaître les forces courantes, les représenter dans un diagramme de forces et calculer la <b>force nette</b>.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Qu’est-ce qu’une force ?' },
{ type: 'texte', html: R`<p>Une force peut mettre un objet en mouvement, l’arrêter, changer sa direction ou le déformer. C’est une quantité <b>vectorielle</b> : elle a une grandeur et une direction. On la mesure en <b>newtons (N)</b> avec un dynamomètre.</p>` },
{ type: 'retenir', html: R`<ul>
<li><b>Poids</b> $F_g$ : la gravité tire l’objet vers le bas.</li>
<li><b>Force normale</b> $F_N$ : une surface pousse l’objet, perpendiculairement à la surface.</li>
<li><b>Frottement</b> $F_f$ : s’oppose au glissement entre deux surfaces.</li>
<li><b>Tension</b> $F_T$ : une corde ou un câble tire l’objet.</li>
<li><b>Force appliquée</b> $F_a$ : une personne ou une machine pousse ou tire l’objet.</li>
<li><b>Résistance de l’air</b> : s’oppose au mouvement dans l’air.</li></ul>` },
{ type: 'partie', titre: 'Partie B — Le diagramme de forces' },
{ type: 'texte', html: R`<p>Dans un <b>diagramme de forces</b> (ou diagramme du corps libre), on dessine l’objet comme un point, puis une flèche pour chaque force qui agit <b>sur</b> l’objet. La longueur de la flèche montre la grandeur de la force.</p>` + fbd },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Un livre est posé sur une table. Quelles forces agissent sur le livre ?', choix: ['Seulement le poids', 'Le poids et la force normale', 'Le poids, la force normale et le frottement', 'Aucune force, car il ne bouge pas'], bonne: 1, explication: 'La gravité tire le livre vers le bas et la table le pousse vers le haut. Personne ne le pousse de côté, donc pas de frottement.' },
{ type: 'question', id: 'b2', kind: 'choix', enonce: 'Une lampe est suspendue au plafond par un câble. Quelles forces agissent sur la lampe ?', choix: ['Le poids et la tension', 'Le poids et la force normale', 'La tension seulement', 'Le poids et le frottement'], bonne: 0 },

{ type: 'partie', titre: 'Partie C — La force nette' },
{ type: 'texte', html: R`<p>La <b>force nette</b> $F_{nette}$ est la somme de toutes les forces. Sur une ligne, on choisit un sens positif : les forces dans ce sens sont positives, les autres négatives.</p>` },
{ type: 'retenir', html: R`<p>Si $F_{nette} = 0$, les forces sont <b>équilibrées</b> : l’objet reste au repos ou garde une vitesse constante.<br>Si $F_{nette} \neq 0$, l’objet <b>accélère</b> dans la direction de la force nette.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>On pousse un traîneau avec 60 N [E]. Le frottement est de 25 N [O]. Quelle est la force nette ?</p>`, solution: R`<p>Est positif : $F_{nette} = 60 + (-25) = 35\ \text{N}$, donc 35 N [E].</p>` },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Deux forces agissent sur une boîte : 30 N [E] et 12 N [O]. Quelle est la grandeur de la force nette ? (Sa direction est [E].)', rep: 18, unite: 'N' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Au tir à la corde, l’équipe de gauche tire avec 250 N et celle de droite avec 230 N. Quelle est la grandeur de la force nette sur la corde ?', rep: 20, unite: 'N', indice: 'Les deux équipes tirent dans des sens opposés.' },
{ type: 'question', id: 'c3', kind: 'num', enonce: 'Trois forces agissent sur un chariot : 40 N [E], 15 N [O] et 10 N [O]. Quelle est la grandeur de la force nette ?', rep: 15, unite: 'N' },
{ type: 'question', id: 'c4', kind: 'choix', enonce: 'Une voiture roule sur l’autoroute à vitesse constante. Que peut-on dire de la force nette sur la voiture ?', choix: ['Elle pointe vers l’avant', 'Elle pointe vers l’arrière', 'Elle est nulle', 'Elle est égale au poids'], bonne: 2, explication: 'Vitesse constante : pas d’accélération, donc les forces sont équilibrées.' },
{ type: 'question', id: 'c5', kind: 'texte', enonce: 'Un parachutiste tombe à sa vitesse limite (vitesse constante). Nomme les forces qui agissent sur lui et compare leurs grandeurs. Explique ta réponse.', min: 40 }
]
};

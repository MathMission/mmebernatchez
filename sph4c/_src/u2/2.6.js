const R = String.raw;
window.LECON = {
id: '2.6',
cahier: { url: 'pdf/SPH4C_U2_Cahier_exercices.pdf', pages: '11 et 12' },
titre: 'Les leviers et le moment de force',
intro: R`Pourquoi la poignée d’une porte est-elle loin des charnières ? Tu vas découvrir le <b>moment de force</b>, l’effet de rotation d’une force, et l’utiliser pour équilibrer un levier.`,
params: r => ({ M: [1.5, 2.0, 2.5][Math.floor(r() * 3)] }),
blocs: [
{ type: 'partie', titre: 'Partie A — Le moment de force' },
{ type: 'retenir', html: R`<p>$$\tau = F\,d$$ $\tau$ (« tau ») : moment de force en <b>N·m</b> ; $F$ : force en N ; $d$ : distance entre le pivot et l’endroit où la force est appliquée (perpendiculaire à la force), en m.</p>
<p>Un levier est en <b>équilibre</b> quand les moments qui le font tourner dans un sens égalent ceux qui le font tourner dans l’autre sens : $F_1\,d_1 = F_2\,d_2$.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Sur une balançoire à bascule, Léa (30 kg) est assise à 2,0 m du pivot. À quelle distance Malik (40 kg) doit-il s’asseoir pour équilibrer ?</p>`, solution: R`<p>Le poids est proportionnel à la masse, donc on peut écrire $m_1\,d_1 = m_2\,d_2$ : $30 \times 2{,}0 = 40 \times d$, donc $d = 1{,}5\ \text{m}$.</p>` },
{ type: 'question', id: 'a1', kind: 'num', enonce: 'Tu serres un écrou avec une clé de 0,25 m en appliquant 40 N au bout de la clé. Quel est le moment de force ?', rep: 10, unite: 'N·m' },
{ type: 'question', id: 'a2', kind: 'num', enonce: 'Pour obtenir le même moment de force avec une clé de 0,40 m, quelle force faut-il appliquer au bout ?', rep: 25, unite: 'N' },
{ type: 'question', id: 'a3', kind: 'choix', enonce: 'Pourquoi la poignée d’une porte est-elle placée loin des charnières ?', choix: ['Pour que la porte soit plus légère', 'Une grande distance donne un plus grand moment de force avec la même force', 'Pour diminuer le frottement', 'Pour que la porte reste fermée'], bonne: 1 },

{ type: 'partie', titre: 'Partie B — Les trois genres de leviers' },
{ type: 'texte', html: R`<ul><li><b>Levier inter-appui</b> : le pivot est entre l’effort et la charge (balançoire à bascule, pied-de-biche, ciseaux).</li>
<li><b>Levier inter-résistant</b> : la charge est entre le pivot et l’effort (brouette, casse-noisette, décapsuleur).</li>
<li><b>Levier inter-moteur</b> : l’effort est entre le pivot et la charge (pince à épiler, canne à pêche, ton avant-bras).</li></ul>
<p>Pour un levier, $AMI = \dfrac{d_e}{d_r}$ : distance pivot-effort divisée par distance pivot-charge.</p>` },
{ type: 'question', id: 'b1', kind: 'choix', enonce: 'Dans une brouette, la roue est le pivot, la charge est dans la caisse et tu soulèves les poignées. Quel genre de levier est-ce ?', choix: ['Inter-appui', 'Inter-résistant', 'Inter-moteur'], bonne: 1 },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Les poignées d’une brouette sont à 1,2 m de la roue et la charge est à 0,30 m de la roue. Quel est l’AMI ?', rep: 4.0, unite: '' },

{ type: 'partie', titre: 'Partie C — Laboratoire virtuel : la masse inconnue' },
{ type: 'texte', html: R`<p><b>But :</b> trouver une masse inconnue avec un levier. La masse inconnue est à 0,40 m à gauche du pivot. Déplace la masse de 1,0 kg à droite jusqu’à l’équilibre.</p>` },
{ type: 'sim', id: 'levier', sim: 'levier', requis: true },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'À quelle distance du pivot la masse de 1,0 kg équilibre-t-elle le levier ?', rep: p => 0.4 * p.M, abs: 0.03, unite: 'm' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Utilise $m_1\,d_1 = m_2\,d_2$ pour calculer la masse inconnue.', rep: p => p.M, tol: 0.04, unite: 'kg' },
{ type: 'question', id: 'c3', kind: 'num', enonce: 'Si on remplaçait la masse de 1,0 kg par une masse de 2,0 kg, à quelle distance faudrait-il la placer pour garder l’équilibre ?', rep: p => 0.2 * p.M, abs: 0.02, unite: 'm' },
{ type: 'question', id: 'c4', kind: 'texte', enonce: 'Tu veux enlever un clou très enfoncé avec un marteau. Explique, avec le moment de force, pourquoi il vaut mieux tenir le manche par le bout.', min: 40 }
]
};

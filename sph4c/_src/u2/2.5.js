const R = String.raw;
window.LECON = {
id: '2.5',
cahier: { url: 'pdf/SPH4C_U2_Cahier_exercices.pdf', pages: '9 et 10' },
titre: 'Machines simples et avantage mécanique',
intro: R`Une rampe, un tournevis ou une brouette sont des <b>machines simples</b>. Elles ne diminuent pas le travail à faire, mais elles changent la force nécessaire. Tu vas calculer l’<b>avantage mécanique</b> et le <b>rendement</b> d’une machine.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Les six machines simples' },
{ type: 'texte', html: R`<p>Le levier, la poulie, le plan incliné, le coin, la vis et la roue et l’essieu. Dans chaque machine :</p><ul><li>la <b>force d’effort</b> $F_e$ est la force que tu appliques, sur une distance $d_e$ ;</li><li>la <b>force résistante</b> $F_r$ est la force que la machine doit vaincre (souvent le poids de la charge), sur une distance $d_r$.</li></ul>` },
{ type: 'retenir', html: R`<p><b>Avantage mécanique réel</b> : $AM = \dfrac{F_r}{F_e}$ &nbsp;&nbsp; <b>Avantage mécanique idéal</b> (sans frottement) : $AMI = \dfrac{d_e}{d_r}$</p>
<p><b>Rendement</b> : $\text{rendement} = \dfrac{AM}{AMI} \times 100\,\% = \dfrac{W_{\text{sortie}}}{W_{\text{entrée}}} \times 100\,\%$, avec $W_{\text{sortie}} = F_r\,d_r$ et $W_{\text{entrée}} = F_e\,d_e$.</p>
<p>Une machine qui diminue la force demande une plus grande distance. Le rendement est toujours inférieur à 100 % à cause du frottement.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>On monte un baril de 800 N dans une camionnette avec une rampe de 6,0 m de long et 1,5 m de haut. Il faut pousser avec 250 N. Trouve l’AMI, l’AM et le rendement.</p>`, solution: R`<p>$AMI = \dfrac{6{,}0}{1{,}5} = 4{,}0$ ; $AM = \dfrac{800}{250} = 3{,}2$ ; rendement $= \dfrac{3{,}2}{4{,}0} \times 100 = 80\,\%$.</p>` },
{ type: 'partie', titre: 'Partie B — Pratique' },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Avec un pied-de-biche, tu appliques 120 N pour soulever une roche de 600 N. Quel est l’avantage mécanique réel ?', rep: 5.0, unite: '' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Une rampe mesure 5,0 m de long et monte de 0,80 m. Quel est son avantage mécanique idéal ?', rep: 6.25, unite: '' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Une machine a un AM de 2,7 et un AMI de 3,0. Quel est son rendement ?', rep: 90, unite: '%' },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Une ouvrière pousse avec 300 N sur 4,0 m pour monter une charge de 900 N de 1,2 m. Calcule le travail d’entrée (J).', rep: 1200, unite: 'J' },
{ type: 'question', id: 'b5', kind: 'num', enonce: 'Même situation : calcule le travail de sortie (J).', rep: 1080, unite: 'J' },
{ type: 'question', id: 'b6', kind: 'num', enonce: 'Même situation : calcule le rendement.', rep: 90, unite: '%' },
{ type: 'question', id: 'b7', kind: 'choix', enonce: 'Avec une machine simple idéale, si la force d’effort est 4 fois plus petite que la charge…', choix: ['la distance d’effort est 4 fois plus petite', 'la distance d’effort est 4 fois plus grande', 'le travail est 4 fois plus petit', 'le travail est 4 fois plus grand'], bonne: 1, explication: 'Le travail reste le même : moins de force, mais plus de distance.' },
{ type: 'question', id: 'b8', kind: 'texte', enonce: 'Trouve une machine simple chez toi ou à l’école (ouvre-boîte, rampe, poignée de porte, vis…). Nomme le type de machine et explique comment elle t’aide.', min: 40 }
]
};

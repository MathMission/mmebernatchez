const R = String.raw;
window.LECON = {
id: '2.4',
cahier: { url: 'pdf/SPH4C_U2_Cahier_exercices.pdf', pages: '7 et 8' },
titre: 'Le travail mécanique',
intro: R`En physique, le mot <b>travail</b> a un sens précis : une force fait du travail quand elle déplace un objet. Tu vas calculer le travail fait par une force et reconnaître les cas où il n’y a pas de travail.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Définition' },
{ type: 'retenir', html: R`<p>$$W = F\,d$$ $W$ : travail en <b>joules (J)</b> ; $F$ : force en N ; $d$ : déplacement en m, dans la direction de la force. 1 J = 1 N·m.</p>
<p>Pour <b>soulever</b> un objet à vitesse constante, la force égale son poids : $W = m\,g\,h$.</p>` },
{ type: 'texte', html: R`<p><b>Pas de travail</b> ($W = 0$) quand :</p><ul><li>l’objet ne bouge pas (tu pousses un mur) ;</li><li>la force est perpendiculaire au déplacement (tu portes un sac en marchant à l’horizontale : ta force est vers le haut, le déplacement est horizontal).</li></ul>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Tu soulèves une boîte de 12 kg du plancher jusqu’à une tablette à 1,8 m. Quel travail fais-tu ?</p>`, solution: R`<p>$W = m\,g\,h = 12 \times 9{,}8 \times 1{,}8 = 212\ \text{J}$</p>` },
{ type: 'partie', titre: 'Partie B — Pratique' },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Tu pousses un chariot d’épicerie avec une force de 50 N sur 12 m. Quel travail fais-tu ?', rep: 600, unite: 'J' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Un déménageur soulève une boîte de 20 kg à une hauteur de 1,5 m. Quel travail fait-il ?', rep: 294, unite: 'J' },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Un travail de 900 J est fait pour tirer un traîneau sur 15 m. Quelle force a été exercée ?', rep: 60, unite: 'N' },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Avec une force de 80 N, sur quelle distance faut-il pousser un objet pour faire 2400 J de travail ?', rep: 30, unite: 'm' },
{ type: 'question', id: 'b5', kind: 'choix', enonce: 'Dans lequel de ces cas fais-tu du travail (au sens de la physique) sur l’objet ?', choix: ['Tu tiens un sac lourd sans bouger pendant 5 minutes', 'Tu pousses de toutes tes forces sur un mur', 'Tu montes un sac à dos par l’escalier', 'Tu portes un plateau en marchant sur un plancher horizontal'], bonne: 2, explication: 'Le sac monte : ta force vers le haut et le déplacement vers le haut sont dans la même direction.' },
{ type: 'question', id: 'b6', kind: 'num', enonce: 'Une grue soulève une poutre de 450 kg jusqu’au 3e étage, à 9,0 m. Quel travail fait la grue ? Donne ta réponse en kilojoules (kJ).', rep: 39.7, unite: 'kJ', indice: '1 kJ = 1000 J.' },
{ type: 'question', id: 'b7', kind: 'texte', enonce: 'Ton ami dit : « J’ai tenu ce sac lourd pendant 10 minutes, j’ai fait beaucoup de travail ! » Explique pourquoi, en physique, il n’a pas fait de travail sur le sac, même s’il est fatigué.', min: 40 }
]
};

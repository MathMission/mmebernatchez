const R = String.raw;
window.LECON = {
id: '4.1',
cahier: { url: 'pdf/SPH4C_U4_Cahier_exercices.pdf', pages: '1 et 2' },
titre: 'La pression',
intro: R`Pourquoi des raquettes empêchent-elles de s’enfoncer dans la neige ? Pourquoi un couteau aiguisé coupe-t-il mieux ? Tu vas découvrir la <b>pression</b>, la base des systèmes hydrauliques et pneumatiques.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Force et surface' },
{ type: 'retenir', html: R`<p>$$P = \frac{F}{A}$$ $P$ : pression en <b>pascals (Pa)</b> ; $F$ : force en N ; $A$ : aire en m². 1 Pa = 1 N/m² ; 1 kPa = 1000 Pa.</p>
<p>La même force sur une <b>petite</b> surface donne une <b>grande</b> pression ; sur une grande surface, une petite pression.</p>
<p>L’air autour de nous exerce une <b>pression atmosphérique</b> d’environ 101,3 kPa au niveau de la mer.</p>` },
{ type: 'texte', html: R`<p><b>Attention aux unités :</b> 1 m² = 10 000 cm². Pour convertir des cm² en m², divise par 10 000.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une personne de 600 N se tient debout. Ses chaussures touchent le sol sur 0,040 m². Quelle pression exerce-t-elle sur le sol ?</p>`, solution: R`<p>$P = \dfrac{600}{0{,}040} = 15\,000\ \text{Pa} = 15\ \text{kPa}$</p>` },
{ type: 'partie', titre: 'Partie B — Pratique' },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Avec des raquettes, la même personne de 600 N touche la neige sur 0,30 m². Quelle pression exerce-t-elle, en kPa ?', rep: 2.0, unite: 'kPa' },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Un pneu de vélo est gonflé à 200 kPa (au-dessus de la pression de l’air). Quelle force l’air exerce-t-il sur une surface de 0,015 m² de l’intérieur du pneu ?', rep: 3000, unite: 'N', indice: R`$F = P\,A$, avec $P$ en Pa.` },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Une caisse de 900 N exerce une pression de 30 kPa sur le plancher. Quelle est l’aire de sa base, en m² ?', rep: 0.030, unite: 'm²' },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Tu appuies avec 20 N sur une punaise dont la pointe a une aire de 0,000 000 1 m² (1 × 10⁻⁷ m²). Quelle pression la pointe exerce-t-elle, en kPa ?', rep: 200000, unite: 'kPa' },
{ type: 'question', id: 'b5', kind: 'choix', enonce: 'Pourquoi un couteau bien aiguisé coupe-t-il mieux ?', choix: ['La lame a une plus petite surface de contact, donc une plus grande pression', 'La lame est plus lourde', 'La lame a une plus grande surface, donc plus de force', 'Le frottement est plus grand'], bonne: 0 },
{ type: 'question', id: 'b6', kind: 'num', enonce: 'Convertis 250 cm² en m².', rep: 0.025, unite: 'm²' },
{ type: 'question', id: 'b7', kind: 'texte', enonce: 'Un camion très lourd a souvent beaucoup de roues. Explique pourquoi avec la notion de pression, pour la route ou un terrain mou.', min: 40 }
]
};

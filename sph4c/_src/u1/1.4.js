const R = String.raw;
window.LECON = {
id: '1.4',
cahier: { url: 'pdf/SPH4C_U1_Cahier_exercices.pdf', pages: '8 et 9' },
titre: 'Les équations du mouvement uniformément accéléré',
intro: R`Quand l’accélération est constante, quatre équations relient la vitesse, le déplacement, l’accélération et le temps. Tu vas apprendre à choisir la bonne et à résoudre des problèmes étape par étape.`,
blocs: [
{ type: 'partie', titre: 'Partie A — Les quatre équations' },
{ type: 'texte', html: R`<p>Les symboles : $v_i$ vitesse initiale, $v_f$ vitesse finale, $a$ accélération, $\Delta t$ intervalle de temps, $\Delta d$ déplacement.</p>` },
{ type: 'retenir', html: R`<p><b>(1)</b>&nbsp; $v_f = v_i + a\,\Delta t$</p>
<p><b>(2)</b>&nbsp; $\Delta d = v_i\,\Delta t + \tfrac{1}{2}\,a\,(\Delta t)^2$</p>
<p><b>(3)</b>&nbsp; $v_f^2 = v_i^2 + 2\,a\,\Delta d$</p>
<p><b>(4)</b>&nbsp; $\Delta d = \dfrac{v_i + v_f}{2}\,\Delta t$</p>
<p><b>Astuce :</b> chaque équation oublie une variable. Choisis celle qui ne contient pas la variable dont tu n’as pas besoin.</p>
<div class="scroll"><table><tr><th>Équation</th><th>(1)</th><th>(2)</th><th>(3)</th><th>(4)</th></tr><tr><td>Variable absente</td><td>$\Delta d$</td><td>$v_f$</td><td>$\Delta t$</td><td>$a$</td></tr></table></div>` },
{ type: 'partie', titre: 'Partie B — La méthode de résolution' },
{ type: 'texte', html: R`<ol><li><b>Données :</b> écris les valeurs connues avec leurs symboles. « Part du repos » veut dire $v_i = 0$. « S’arrête » veut dire $v_f = 0$.</li>
<li><b>Inconnue :</b> écris ce que tu cherches.</li>
<li><b>Équation :</b> choisis celle qui contient les données et l’inconnue.</li>
<li><b>Calcul :</b> isole l’inconnue, puis remplace par les valeurs avec les unités.</li>
<li><b>Réponse :</b> une phrase, avec le bon nombre de chiffres significatifs et l’unité.</li></ol>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une voiture part du repos et accélère à 3,0 m/s² pendant 4,0 s. Quelle distance parcourt-elle ?</p>`, solution: R`<p><b>Données :</b> $v_i = 0$, $a = 3{,}0\ \text{m/s}^2$, $\Delta t = 4{,}0\ \text{s}$. <b>Inconnue :</b> $\Delta d$. Pas de $v_f$ → équation (2).</p>
<p>$\Delta d = 0 \times 4{,}0 + \tfrac{1}{2}(3{,}0)(4{,}0)^2 = 24\ \text{m}$</p><p>La voiture parcourt 24 m.</p>` },
{ type: 'exemple', titre: 'Exemple 2', enonce: R`<p>Une voiture roule à 25 m/s. La conductrice freine et s’arrête sur 50 m. Quelle est l’accélération ?</p>`, solution: R`<p><b>Données :</b> $v_i = 25\ \text{m/s}$, $v_f = 0$, $\Delta d = 50\ \text{m}$. <b>Inconnue :</b> $a$. Pas de temps → équation (3).</p>
<p>$a = \dfrac{v_f^2 - v_i^2}{2\,\Delta d} = \dfrac{0 - 25^2}{2 \times 50} = -6{,}25\ \text{m/s}^2 \approx -6{,}3\ \text{m/s}^2$</p><p>Le signe négatif indique que la voiture ralentit.</p>` },
{ type: 'question', id: 'b0', kind: 'choix', enonce: 'Un problème donne $v_i$, $v_f$ et $\Delta d$, et demande $a$. Quelle équation faut-il utiliser ?', choix: ['(1) $v_f = v_i + a\,\Delta t$', '(2) $\Delta d = v_i\,\Delta t + \frac{1}{2}a(\Delta t)^2$', '(3) $v_f^2 = v_i^2 + 2a\,\Delta d$', '(4) $\Delta d = \frac{v_i + v_f}{2}\,\Delta t$'], bonne: 2, explication: 'Le temps n’est ni donné ni demandé : l’équation (3) ne contient pas Δt.' },

{ type: 'partie', titre: 'Partie C — Problèmes' },
{ type: 'texte', html: R`<p>Fais chaque problème sur une feuille avec la méthode en 5 étapes, puis écris ta réponse finale ici.</p>` },
{ type: 'question', id: 'c1', kind: 'num', enonce: 'Une cycliste roule à 2,0 m/s et accélère à 0,50 m/s² pendant 6,0 s. Quelle est sa vitesse finale ?', rep: 5.0, unite: 'm/s', indice: 'Pas de Δd : équation (1).' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Un train passe de 10 m/s à 30 m/s en 20 s. Quelle distance parcourt-il pendant ce temps ?', rep: 400, unite: 'm', indice: 'Pas d’accélération : équation (4).' },
{ type: 'question', id: 'c3', kind: 'num', enonce: 'Un avion part du repos et accélère à 2,5 m/s². Il doit atteindre 60 m/s pour décoller. Quelle longueur de piste lui faut-il ?', rep: 720, unite: 'm', indice: R`Pas de temps : équation (3), isole $\Delta d = \dfrac{v_f^2 - v_i^2}{2a}$.` },
{ type: 'question', id: 'c4', kind: 'num', enonce: 'Un skieur part du repos et accélère à 1,8 m/s² sur une pente de 50 m. Combien de temps prend-il pour descendre ?', rep: 7.45, unite: 's', indice: R`Équation (2) avec $v_i = 0$ : $\Delta t = \sqrt{\dfrac{2\,\Delta d}{a}}$.` },
{ type: 'question', id: 'c5', kind: 'num', enonce: 'Un camion roule à 20 m/s et freine avec une accélération de −4,0 m/s². Combien de temps lui faut-il pour s’arrêter ?', rep: 5.0, unite: 's', indice: R`Équation (1) avec $v_f = 0$ : $\Delta t = \dfrac{v_f - v_i}{a}$.` },
{ type: 'question', id: 'c6', kind: 'num', enonce: 'Le même camion (20 m/s, −4,0 m/s²) : quelle distance parcourt-il pendant le freinage ?', rep: 50, unite: 'm' },
{ type: 'question', id: 'c7', kind: 'num', enonce: 'Le camion roulait plutôt à 40 m/s (deux fois plus vite), avec le même freinage. Quelle serait sa distance de freinage ?', rep: 200, unite: 'm', indice: 'Équation (3).' },
{ type: 'question', id: 'c8', kind: 'texte', enonce: 'Compare tes réponses aux deux questions précédentes. Quand la vitesse double, par combien la distance de freinage est-elle multipliée ? Utilise l’équation (3) pour expliquer pourquoi.', min: 30 }
]
};

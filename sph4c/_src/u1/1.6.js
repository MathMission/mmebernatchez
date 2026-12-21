const R = String.raw;
const moy = S => (S.sim.reac && S.sim.reac.moy) || 0.25;
window.LECON = {
id: '1.6',
cahier: { url: 'pdf/SPH4C_U1_Cahier_exercices.pdf', pages: '12 et 13' },
titre: 'Temps de réaction, distance d’arrêt et technologies',
intro: R`Pourquoi la limite de vitesse est-elle plus basse près d’une école ? Tu vas mesurer ton propre temps de réaction, calculer des distances d’arrêt, puis voir comment des technologies mesurent et contrôlent le mouvement.`,
blocs: [
{ type: 'partie', titre: 'Partie A — La distance d’arrêt' },
{ type: 'texte', html: R`<p>Quand un danger apparaît, une voiture ne s’arrête pas tout de suite. La <b>distance d’arrêt</b> a deux parties :</p>
<ol><li><b>La distance de réaction</b> : pendant ton temps de réaction $t_r$, ton pied n’a pas encore touché le frein. La voiture garde sa vitesse : mouvement uniforme.</li>
<li><b>La distance de freinage</b> : les freins ralentissent la voiture jusqu’à l’arrêt : mouvement accéléré (équation (3) de la leçon 1.4 avec $v_f = 0$).</li></ol>` },
{ type: 'retenir', html: R`<p>$$d_{\text{arrêt}} = \underbrace{v\,t_r}_{\text{réaction}} + \underbrace{\frac{v^2}{2\,a}}_{\text{freinage}}$$</p>
<p>Ici $a$ est la grandeur de la décélération (environ 7 m/s² sur une route sèche, beaucoup moins sur la glace). La vitesse doit être en m/s.</p>` },
{ type: 'exemple', titre: 'Exemple 1', enonce: R`<p>Une voiture roule à 50 km/h. Le temps de réaction de la conductrice est de 1,0 s et la décélération est de 7,0 m/s². Quelle est la distance d’arrêt ?</p>`, solution: R`<p>$v = 50 \div 3{,}6 = 13{,}9\ \text{m/s}$</p><p>Réaction : $13{,}9 \times 1{,}0 = 13{,}9\ \text{m}$. Freinage : $\dfrac{13{,}9^2}{2 \times 7{,}0} = 13{,}8\ \text{m}$.</p><p>Distance d’arrêt : $13{,}9 + 13{,}8 \approx 28\ \text{m}$.</p>` },

{ type: 'partie', titre: 'Partie B — Laboratoire virtuel : ton temps de réaction' },
{ type: 'texte', html: R`<p>Touche la zone pour commencer. Quand elle devient <b>verte</b>, touche-la le plus vite possible. Fais 5 essais. Si tu touches trop tôt, l’essai ne compte pas.</p>` },
{ type: 'sim', id: 'reac', sim: 'reaction', requis: true },
{ type: 'question', id: 'b1', kind: 'num', enonce: 'Quel est ton temps de réaction moyen (affiché après 5 essais) ?', rep: (p, S) => moy(S), tol: 0.02, unite: 's', cs: 3 },
{ type: 'question', id: 'b2', kind: 'num', enonce: 'Avec ton temps de réaction, quelle distance une voiture à 80 km/h parcourt-elle avant que tu commences à freiner ?', rep: (p, S) => (80 / 3.6) * moy(S), tol: 0.03, unite: 'm', indice: 'Convertis 80 km/h en m/s, puis multiplie par ton temps de réaction.' },
{ type: 'texte', html: R`<p><b>Attention :</b> ici, tu attendais le signal et tu ne faisais rien d’autre. Sur la route, il faut voir le danger, comprendre, puis bouger le pied : le temps de réaction d’un conducteur est plutôt de 1 à 1,5 s, et beaucoup plus s’il regarde son téléphone.</p>` },
{ type: 'question', id: 'b3', kind: 'num', enonce: 'Une voiture roule à 80 km/h sur une route sèche (décélération 7,0 m/s²). Quelle est sa distance de freinage ?', rep: 35.3, unite: 'm', indice: R`$v = 80 \div 3{,}6$, puis $\dfrac{v^2}{2a}$.` },
{ type: 'question', id: 'b4', kind: 'num', enonce: 'Le conducteur de cette voiture (80 km/h, 7,0 m/s²) est distrait : son temps de réaction est de 2,0 s. Quelle est sa distance d’arrêt totale ?', rep: 79.7, unite: 'm', indice: 'Distance de réaction + distance de freinage.' },
{ type: 'question', id: 'b5', kind: 'num', enonce: 'Même voiture et même conducteur distrait, mais sur la glace (décélération 1,5 m/s²). Quelle est la distance d’arrêt totale ?', rep: 209, unite: 'm' },
{ type: 'question', id: 'b6', kind: 'choix', enonce: 'Si on double la vitesse d’une voiture, la distance de <b>freinage</b> est multipliée par…', choix: ['2', '3', '4', '8'], bonne: 2, explication: R`La vitesse est au carré : $(2v)^2 = 4v^2$.` },

{ type: 'partie', titre: 'Partie C — Des technologies du mouvement' },
{ type: 'texte', html: R`<ul>
<li><b>Le radar et le lidar de police</b> envoient des ondes (radio ou laser) qui rebondissent sur la voiture. Le lidar mesure plusieurs distances en très peu de temps et calcule $v = \Delta d \div \Delta t$. Le radar utilise le changement de fréquence de l’onde réfléchie (l’effet Doppler).</li>
<li><b>Le GPS</b> calcule ta position à partir du temps que prennent les signaux de plusieurs satellites pour arriver. En comparant des positions dans le temps, il calcule ta vitesse.</li>
<li><b>Les freins ABS</b> empêchent les roues de bloquer : la voiture reste dirigeable pendant le freinage.</li>
<li><b>Le freinage d’urgence automatique</b> utilise des capteurs (radar, caméra) pour freiner si le conducteur ne réagit pas assez vite : il réduit la distance de réaction presque à zéro.</li>
<li><b>Les coussins gonflables</b> allongent le temps de l’arrêt du passager : la décélération est plus petite, donc moins dangereuse.</li></ul>` },
{ type: 'question', id: 'c1', kind: 'choix', enonce: 'Quelle technologie diminue surtout la <b>distance de réaction</b> ?', choix: ['Les freins ABS', 'Le freinage d’urgence automatique', 'Les pneus d’hiver', 'Le GPS'], bonne: 1, explication: 'Les capteurs réagissent beaucoup plus vite qu’un humain.' },
{ type: 'question', id: 'c2', kind: 'num', enonce: 'Un lidar mesure qu’une voiture parcourt 9,5 m en 0,30 s. Quelle est sa vitesse en km/h ?', rep: 114, unite: 'km/h', indice: 'Calcule v en m/s, puis multiplie par 3,6.' },
{ type: 'question', id: 'c3', kind: 'texte', enonce: 'Choisis une technologie de la liste (ou une autre que tu connais). Explique comment elle utilise la vitesse, le temps ou la distance, et décris un effet positif ou négatif qu’elle a sur la société.', min: 60 }
]
};

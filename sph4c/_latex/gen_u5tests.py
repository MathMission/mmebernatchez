T = r"""\documentclass{mmebernatchez}
\lecon{<<LECON>>}\titrelecon{<<TITRE>>}\typedoc{<<TYPE>>}
\def\pasdentete{}
\begin{document}
\entetetest{40}
Les prises d'une maison fournissent 120 V. Montre ta démarche : données, équation, calcul, réponse avec unité.

\categorie{Connaissance et compréhension (12 points)}

\begin{question}Donne l'unité de chaque quantité : a) le courant ; b) la tension ; c) la résistance ; d) la puissance. \pts{4}
\rep{30pt}{a) ampère (A) \quad b) volt (V) \quad c) ohm ($\Omega$) \quad d) watt (W)}
\end{question}

\begin{question}Comment branche-t-on un ampèremètre ? un voltmètre ? \pts{2}
\rep{30pt}{Ampèremètre en série ; voltmètre en parallèle (aux bornes de l'élément).}
\end{question}

\begin{question}<<Q3>> \pts{2}
\rep{35pt}{<<RQ3>>}
\end{question}

\begin{question}Nomme deux façons de rendre un électroaimant plus fort. \pts{2}
\rep{30pt}{Plus de spires ; plus de courant ; un noyau de fer (deux parmi ces trois).}
\end{question}

\begin{question}<<Q5>> \pts{2}
\rep{30pt}{<<RQ5>>}
\end{question}

\categorie{Habiletés de la pensée (10 points)}

\begin{question}On mesure le courant dans une résistance inconnue. \pts{5}
\begin{center}\renewcommand{\arraystretch}{1.4}\begin{tabular}{|c|c|c|c|}\hline Tension (V) & <<V1>> & <<V2>> & <<V3>>\\\hline Courant (A) & <<I1>> & <<I2>> & <<I3>>\\\hline\end{tabular}\end{center}
a) Calcule la résistance. Est-elle la même pour chaque mesure ? \quad b) Que vaut la pente du graphique tension-courant ? \quad c) Prédis le courant à <<V4>> V.
\rep{60pt}{a) $R=\dfrac{V}{I}=<<R>>\ \Omega$ pour chaque colonne : oui, la même. \quad b) La pente est la résistance : <<R>> $\Omega$. \quad c) $I=\dfrac{<<V4>>}{<<R>>}=<<I4>>$ A}
\end{question}

\begin{question}Une ligne électrique de résistance <<RL>> $\Omega$ doit transporter <<PMW>> MW. a) Calcule le courant à <<VA>> V et à <<VB>> V. b) Calcule la puissance perdue ($I^2R$) dans chaque cas. c) Pourquoi transporte-t-on l'électricité à très haute tension ? \pts{5}
\rep{75pt}{a) $<<IA>>$ A ; $<<IB>>$ A \quad b) $<<IA>>^2(<<RL>>)=$ <<PA>> ; $<<IB>>^2(<<RL>>)=$ <<PB>> \quad c) Pour la même puissance, le courant est plus petit, donc les pertes en chaleur ($I^2R$) sont beaucoup plus petites (ici 100 fois).}
\end{question}

\categorie{Mise en application (12 points)}

\begin{question}Trois résistances de <<S1>> $\Omega$, <<S2>> $\Omega$ et <<S3>> $\Omega$ sont en série sur <<SV>> V. Trouve : a) la résistance totale ; b) le courant ; c) la tension aux bornes de la résistance de <<S3>> $\Omega$. \pts{4}
\rep{55pt}{a) $R_T=<<ST>>\ \Omega$ \quad b) $I=\dfrac{<<SV>>}{<<ST>>}=<<SI>>$ A \quad c) $V_3=<<SI>>(<<S3>>)=<<S3V>>$ V}
\end{question}

\begin{question}Deux résistances de <<P1>> $\Omega$ et <<P2>> $\Omega$ sont en parallèle sur <<PV>> V. Trouve : a) la résistance totale ; b) le courant dans chaque branche ; c) le courant total. \pts{4}
\rep{55pt}{a) $\dfrac1{R_T}=\dfrac1{<<P1>>}+\dfrac1{<<P2>>}$ : $R_T=<<PT>>\ \Omega$ \quad b) <<PI1>> A et <<PI2>> A \quad c) <<PIT>> A}
\end{question}

\begin{question}Sur un circuit de cuisine protégé par un disjoncteur de 15 A, on branche <<A1>> de <<W1>> W et <<A2>> de <<W2>> W. a) Quel courant utilise <<A1C>> ? b) Le disjoncteur va-t-il sauter si les deux fonctionnent en même temps ? Justifie. \pts{4}
\rep{55pt}{a) $I=\dfrac{<<W1>>}{120}=<<IW1>>$ A \quad b) $<<W1>>+<<W2>>=<<WT>>$ W ; $I=\dfrac{<<WT>>}{120}\approx<<IT>>$ A $>15$ A : oui.}
\end{question}

\categorie{Communication (6 points)}

\begin{question}<<C>> \pts{6}
\rep{110pt}{<<RC>>}
\end{question}
\end{document}
"""
TXT = {'LECON','TITRE','TYPE','Q3','RQ3','Q5','RQ5','A1','A2','A1C','C','RC','PA','PB'}
P = dict(LECON='5.P', TITRE='Test pratique — L’électricité et le magnétisme', TYPE='Test pratique',
 Q3="Dans un circuit en série de trois ampoules, une ampoule grille. Que se passe-t-il avec les deux autres ? Pourquoi ?",
 RQ3="Elles s'éteignent : il n'y a qu'un seul chemin et il est maintenant ouvert.",
 Q5="Quelle est la transformation d'énergie dans un moteur électrique ?", RQ5="Électrique $\\rightarrow$ cinétique (et un peu de chaleur).",
 V1='2,0', V2='4,0', V3='6,0', I1='0,080', I2='0,16', I3='0,24', R='25', V4='10', I4='0,40',
 RL='1,5', PMW='20', VA='20 000', VB='200 000', IA='1000', IB='100', PA='1\\,500\\,000 W (1,5 MW)', PB='15\\,000 W (15 kW)',
 S1='10', S2='15', S3='25', SV='10', ST='50', SI='0,20', S3V='5,0',
 P1='6,0', P2='12', PV='12', PT='4,0', PI1='2,0', PI2='1,0', PIT='3,0',
 A1='une bouilloire', W1='1200', A2='un grille-pain', W2='900', A1C='la bouilloire', IW1='10', WT='2100', IT='17,5',
 C="Ton petit frère demande pourquoi on ne doit jamais utiliser un séchoir à cheveux près d'une baignoire pleine, et à quoi sert la prise spéciale avec les boutons « TEST » et « RESET » dans la salle de bain. Explique-lui clairement.",
 RC="L'eau (surtout avec des sels) conduit le courant : si le séchoir tombe dans l'eau, le courant peut passer par son corps et causer une électrocution. La prise DDFT compare le courant qui sort et celui qui revient ; s'il en manque (fuite par une personne), elle coupe le courant en une fraction de seconde. TEST permet de vérifier qu'elle fonctionne, RESET de la remettre en marche. Évaluer la clarté et le vocabulaire.")
Tt = dict(P, LECON='Test 5', TITRE='L’électricité et le magnétisme', TYPE='Test',
 Q3="Dans une maison, les lumières et les prises sont branchées en parallèle. Que se passe-t-il avec les autres lampes quand une ampoule grille ? Pourquoi ?",
 RQ3="Elles restent allumées : chaque lampe a sa propre branche, avec la même tension.",
 Q5="Quelle est la transformation d'énergie dans un générateur ?", RQ5="Cinétique $\\rightarrow$ électrique.",
 V1='3,0', V2='6,0', V3='9,0', I1='0,10', I2='0,20', I3='0,30', R='30', V4='12', I4='0,40',
 RL='2,0', PMW='30', VA='30 000', VB='300 000', IA='1000', IB='100', PA='2\\,000\\,000 W (2,0 MW)', PB='20\\,000 W (20 kW)',
 S1='20', S2='30', S3='50', SV='25', ST='100', SI='0,25', S3V='12,5',
 P1='10', P2='15', PV='30', PT='6,0', PI1='3,0', PI2='2,0', PIT='5,0',
 A1='un séchoir à cheveux', W1='1500', A2='un fer à repasser', W2='1000', A1C='le séchoir', IW1='12,5', WT='2500', IT='20,8',
 C="Ton cousin veut brancher une longue rallonge avec une multiprise pour faire fonctionner en même temps une chaufferette, une bouilloire et un four grille-pain dans sa chambre. Explique-lui le danger avec les mots « parallèle », « courant », « disjoncteur » et « surchauffe », et propose une solution plus sécuritaire.",
 RC="Les appareils sont en parallèle : chaque appareil ajoute son courant, donc le courant total dans la rallonge et le circuit devient très grand ($I=P\\div V$). Trop de courant fait chauffer les fils (risque d'incendie) ; le disjoncteur devrait sauter, mais une rallonge mince peut surchauffer avant. Solution : brancher les gros appareils sur des circuits différents, éviter les rallonges pour les appareils chauffants, ne pas les faire fonctionner en même temps. Évaluer la clarté et le vocabulaire.")
for name, D in [('5.P_pratique', P), ('5.T_test', Tt)]:
    s = T
    for k, v in D.items(): s = s.replace('<<' + k + '>>', v if k in TXT else v.replace(',', '{,}').replace(' 000', '\\,000'))
    assert '<<' not in s, name
    open(name + '.tex', 'w').write(s)

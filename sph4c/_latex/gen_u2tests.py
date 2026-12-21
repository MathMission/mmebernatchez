T = r"""\documentclass{mmebernatchez}
\lecon{<<LECON>>}\titrelecon{<<TITRE>>}\typedoc{<<TYPE>>}
\def\pasdentete{}
\begin{document}
\entetetest{40}
Utilise $g=9{,}8$ N/kg. Montre ta démarche : données, équation, calcul, réponse avec unité.

\categorie{Connaissance et compréhension (12 points)}

\begin{question}<<Q1>> Dessine son diagramme de forces et nomme chaque force. \pts{4}
\rep{110pt}{<<R1>>}
\end{question}

\begin{question}Explique la différence entre la masse et le poids. Donne l'unité de chacun. \pts{2}
\rep{55pt}{La masse est la quantité de matière, en kg ; elle ne change pas d'un endroit à l'autre. Le poids est la force de gravité, en N ; il dépend de $g$ ($F_g=m\,g$).}
\end{question}

\begin{question}Nomme la machine simple : a) <<M1>> \quad b) <<M2>> \pts{2}
\rep{30pt}{a) <<RM1>> \quad b) <<RM2>>}
\end{question}

\begin{question}Nomme la loi de Newton (1\textsuperscript{re}, 2\textsuperscript{e} ou 3\textsuperscript{e}) qui explique chaque situation. \pts{4}

a) <<L1>>\par b) <<L2>>\par c) <<L3>>\par d) <<L4>>
\rep{40pt}{a) <<RL1>> \quad b) <<RL2>> \quad c) <<RL3>> \quad d) <<RL4>>}
\end{question}

\categorie{Habiletés de la pensée (10 points)}

\begin{question}Au labo, <<NOM1>> tire un bloc à vitesse constante sur une surface et note la lecture du dynamomètre. \pts{5}
\begin{center}\renewcommand{\arraystretch}{1.4}\begin{tabular}{|c|c|c|}\hline Masse (kg) & Force normale (N) & Frottement (N)\\\hline
1,0 & \cel{9,8} & <<F1>>\\\hline 2,0 & \cel{19,6} & <<F2>>\\\hline 3,0 & \cel{29,4} & <<F3>>\\\hline\end{tabular}\end{center}
a) Complète la colonne de la force normale. \quad b) Calcule le coefficient de frottement pour chaque ligne, puis la moyenne. \quad c) Que remarques-tu sur le lien entre le frottement et la force normale ?
\rep{70pt}{b) $\mu=\dfrac{F_f}{F_N}$ : <<MUS>> ; moyenne $\approx$ <<MU>>\par c) Le frottement est proportionnel à la force normale : si la force normale double, le frottement double.}
\end{question}

\begin{question}Un palan a <<N>> brins qui soutiennent une charge de <<FR>> N. Il faut tirer avec <<FE>> N pour la soulever. a) Quel est l'AMI ? b) Calcule l'AM réel. c) Calcule le rendement. d) Pourquoi le rendement n'est-il pas 100 \% ? \pts{5}
\rep{75pt}{a) $AMI=<<N>>$ \quad b) $AM=\dfrac{<<FR>>}{<<FE>>}\approx<<AM>>$ \quad c) $\dfrac{<<AM>>}{<<N>>}\times100\approx<<REND>>\,\%$\par d) Le frottement dans les poulies (et le poids des poulies mobiles) gaspille une partie du travail.}
\end{question}

\categorie{Mise en application (12 points)}

\begin{question}Une voiture de <<MV>> kg est poussée vers l'avant par une force de <<FA>> N. Le frottement et la résistance de l'air totalisent <<FF>> N. a) Quelle est la force nette ? b) Quelle est l'accélération de la voiture ? \pts{4}
\rep{60pt}{a) $<<FA>>-<<FF>>=<<FN>>$ N [avant] \qquad b) $a=\dfrac{<<FN>>}{<<MV>>}=<<A>>$ m/s$^2$}
\end{question}

\begin{question}a) Quel travail faut-il pour soulever une boîte de <<MB>> kg à <<H>> m ? b) Quel travail fais-tu en tirant une valise avec <<FT>> N sur <<D>> m ? \pts{4}
\rep{55pt}{a) $W=<<MB>>(9{,}8)(<<H>>)\approx<<W1>>$ J \qquad b) $W=<<FT>>(<<D>>)=<<W2>>$ J}
\end{question}

\begin{question}a) Sur une balançoire à bascule, un enfant de <<M1E>> kg est assis à <<D1>> m du pivot. Un autre enfant s'assoit à <<D2>> m de l'autre côté et la balançoire est en équilibre. Quelle est sa masse ? \pts{4}

b) Une roue menante de <<Z1>> dents tourne à <<V1>> tr/min et entraîne une roue de <<Z2>> dents. À quelle vitesse tourne la roue menée ?
\rep{60pt}{a) $<<M1E>>(<<D1>>)=m(<<D2>>)$ \ $\Rightarrow$ \ $m=<<M2E>>$ kg \qquad b) rapport $=\dfrac{<<Z2>>}{<<Z1>>}=<<RAP>>$ ; vitesse $=\dfrac{<<V1>>}{<<RAP>>}=<<V2>>$ tr/min}
\end{question}

\categorie{Communication (6 points)}

\begin{question}<<C>> \pts{6}
\rep{120pt}{<<RC>>}
\end{question}
\end{document}
"""
P = dict(LECON='2.P', TITRE='Test pratique — Les systèmes mécaniques', TYPE='Test pratique',
 Q1="Une boîte est poussée vers la droite à vitesse constante sur le plancher.",
 R1="Poids vers le bas ; force normale vers le haut (même longueur) ; poussée vers la droite ; frottement vers la gauche (même longueur que la poussée, car vitesse constante).",
 M1='une rampe d’accès', M2='un pied-de-biche', RM1='plan incliné', RM2='levier',
 L1="Un passager glisse vers la portière quand la voiture tourne brusquement.", RL1='1\\textsuperscript{re}',
 L2="Un fusil recule quand la balle part vers l'avant.", RL2='3\\textsuperscript{e}',
 L3="Avec la même force, un ballon de plage accélère plus qu'une boule de quilles.", RL3='2\\textsuperscript{e}',
 L4="Une skieuse pousse sur ses bâtons vers l'arrière et la neige la pousse vers l'avant.", RL4='3\\textsuperscript{e}',
 NOM1='Noah', F1='3,9', F2='7,8', F3='11,8', MUS='0,40 ; 0,40 ; 0,40', MU='0,40',
 N='4', FR='800', FE='240', AM='3,33', REND='83',
 MV='1100', FA='4000', FF='700', FN='3300', A='3,0',
 MB='15', H='1,6', W1='235', FT='40', D='8,0', W2='320',
 M1E='32', D1='1,5', D2='1,2', M2E='40', Z1='12', V1='200', Z2='48', RAP='4', V2='50',
 C="Ton ami doit monter une lourde boîte dans un camion. Il hésite entre la soulever directement ou utiliser une longue rampe. Explique-lui ce que la rampe change (force et distance), si elle diminue le travail à faire, et pourquoi, en réalité, la rampe demande un peu plus de travail que de soulever la boîte. Utilise les mots « avantage mécanique », « travail » et « frottement ».",
 RC="La rampe a un avantage mécanique idéal de longueur $\\div$ hauteur : la force nécessaire est plus petite, mais il faut pousser sur une plus grande distance. Le travail idéal est le même ($W=F\\,d$ : moins de force, plus de distance). En réalité, le frottement sur la rampe ajoute du travail : le travail d'entrée est plus grand que le travail de sortie (rendement $<100$ \\%). La rampe rend la tâche plus facile, pas moins de travail.")
Tt = dict(P, LECON='Test 2', TITRE='Les systèmes mécaniques', TYPE='Test',
 Q1="Un traîneau est tiré vers la gauche par une corde à vitesse constante sur la neige.",
 R1="Poids vers le bas ; force normale vers le haut (même longueur) ; tension vers la gauche ; frottement vers la droite (même longueur que la tension, car vitesse constante).",
 M1='une vis', M2='une poulie au sommet d’un mât', RM1='vis', RM2='poulie',
 L1="Un objet posé sur le tableau de bord glisse vers l'avant quand l'automobiliste freine.", RL1='1\\textsuperscript{re}',
 L2="Un ballon qui se dégonfle file dans la direction opposée à l'air qui sort.", RL2='3\\textsuperscript{e}',
 L3="Un camion chargé accélère moins qu'un camion vide avec le même moteur.", RL3='2\\textsuperscript{e}',
 L4="Quand tu sautes d'une chaloupe vers le quai, la chaloupe recule.", RL4='3\\textsuperscript{e}',
 NOM1='Maya', F1='2,9', F2='5,9', F3='8,8', MUS='0,30 ; 0,30 ; 0,30', MU='0,30',
 N='3', FR='600', FE='250', AM='2,4', REND='80',
 MV='1400', FA='5000', FF='800', FN='4200', A='3,0',
 MB='25', H='1,2', W1='294', FT='60', D='15', W2='900',
 M1E='30', D1='2,0', D2='1,5', M2E='40', Z1='10', V1='450', Z2='30', RAP='3', V2='150',
 C="Ta cousine utilise un palan à 4 brins pour soulever un moteur dans son garage. Elle dit : « Avec le palan, je fais 4 fois moins de travail ! » Explique-lui ce que le palan change (force et longueur de corde), s'il diminue vraiment le travail, et pourquoi elle doit en réalité faire un peu plus de travail que sans palan. Utilise les mots « avantage mécanique », « travail » et « rendement ».",
 RC="Le palan a un avantage mécanique idéal de 4 : la force est environ 4 fois plus petite, mais il faut tirer 4 fois plus de corde. Le travail idéal est le même ($W=F\\,d$). À cause du frottement dans les poulies, le rendement est inférieur à 100 \\% : le travail d'entrée est un peu plus grand que le travail utile. Le palan rend la tâche plus facile, mais ne diminue pas le travail.")
for name, D in [('2.P_pratique', P), ('2.T_test', Tt)]:
    s = T
    TXT = {'Q1','R1','M1','M2','RM1','RM2','L1','L2','L3','L4','RL1','RL2','RL3','RL4','NOM1','C','RC','TITRE','TYPE','LECON'}
    for k, v in D.items(): s = s.replace('<<' + k + '>>', v if k in TXT else v.replace(',', '{,}'))
    assert '<<' not in s, name
    open(name + '.tex', 'w').write(s)

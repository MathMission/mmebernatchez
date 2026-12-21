T = r"""\documentclass{mmebernatchez}
\lecon{<<LECON>>}\titrelecon{<<TITRE>>}\typedoc{<<TYPE>>}
\def\pasdentete{}
\begin{document}
\entetetest{40}
Utilise $g=9{,}8$ N/kg et $P_{\text{atm}}=101{,}3$ kPa. Montre ta démarche : données, équation, calcul, réponse avec unité.

\categorie{Connaissance et compréhension (12 points)}

\begin{question}Définis la pression et donne son unité. \pts{2}
\rep{35pt}{La pression est la force par unité de surface, $P=\dfrac{F}{A}$, en pascals (1 Pa $=$ 1 N/m$^2$).}
\end{question}

\begin{question}Écris H (hydraulique) ou P (pneumatique) : a) <<S1>> \quad b) <<S2>> \quad c) <<S3>> \quad d) <<S4>> \pts{4}
\rep{30pt}{a) <<R1>> \quad b) <<R2>> \quad c) <<R3>> \quad d) <<R4>>}
\end{question}

\begin{question}Énonce le principe de Pascal. \pts{2}
\rep{35pt}{Une pression appliquée sur un fluide enfermé se transmet également partout dans le fluide.}
\end{question}

\begin{question}<<Q4>> \pts{2}
\rep{40pt}{<<RQ4>>}
\end{question}

\begin{question}Nomme une règle de sécurité pour les systèmes hydrauliques ou pneumatiques et explique le danger qu'elle évite. \pts{2}
\rep{35pt}{Ex. : dépressuriser avant de débrancher un boyau (le fluide pourrait gicler) ; jamais la main devant une fuite (injection d'huile sous la peau).}
\end{question}

\categorie{Habiletés de la pensée (10 points)}

\begin{question}Au labo, on mesure la pression due à un liquide inconnu à différentes profondeurs. \pts{5}
\begin{center}\renewcommand{\arraystretch}{1.4}\begin{tabular}{|c|c|c|c|}\hline Profondeur (m) & 1,0 & 2,0 & 3,0\\\hline Pression (kPa) & <<P1>> & <<P2>> & <<P3>>\\\hline\end{tabular}\end{center}
a) Calcule la pente du graphique pression-profondeur (kPa/m). \quad b) Trouve la masse volumique du liquide. \quad c) Ce liquide est-il plus ou moins dense que l'eau ?
\rep{60pt}{a) $\dfrac{<<P3>>-<<P1>>}{3{,}0-1{,}0}\approx<<PENTE>>$ kPa/m \quad b) $\rho=\dfrac{<<PENTE>>\times1000}{9{,}8}\approx<<RHO>>$ kg/m$^3$ \quad c) <<DENSE>>}
\end{question}

\begin{question}On comprime l'air d'une seringue bouchée. \pts{5}
\begin{center}\renewcommand{\arraystretch}{1.4}\begin{tabular}{|c|c|c|c|}\hline Volume (mL) & <<V1>> & <<V2>> & <<V3>>\\\hline Pression (kPa) & <<B1>> & <<B2>> & <<B3>>\\\hline\end{tabular}\end{center}
a) Calcule $P\times V$ pour chaque colonne. Que remarques-tu ? \quad b) Prédis la pression à <<V4>> mL. \quad c) Nomme la loi illustrée.
\rep{60pt}{a) <<PV>> kPa$\cdot$mL chaque fois : $P\times V$ est constant. \quad b) $\dfrac{<<PV>>}{<<V4>>}=<<B4>>$ kPa \quad c) La loi de Boyle.}
\end{question}

\categorie{Mise en application (12 points)}

\begin{question}a) Une caisse de <<F8>> N repose sur une surface de <<A8>> m$^2$. Quelle pression exerce-t-elle, en kPa ? b) Quelle force exerce un air à <<P8>> kPa sur une surface de <<A8B>> m$^2$ ? \pts{4}
\rep{50pt}{a) $P=\dfrac{<<F8>>}{<<A8>>}=<<R8A>>$ Pa $=<<R8AK>>$ kPa \quad b) $F=<<P8>>\,000(<<A8B>>)=<<R8B>>$ N}
\end{question}

\begin{question}Une presse hydraulique a un petit piston de <<A1>> m$^2$ et un grand piston de <<A2>> m$^2$. On pousse avec <<F1>> N sur le petit piston. a) Quel est l'AMI ? b) Quelle force le grand piston exerce-t-il ? \pts{4}
\rep{50pt}{a) $AMI=\dfrac{<<A2>>}{<<A1>>}=<<AMI>>$ \quad b) $F_2=<<F1>>\times<<AMI>>=<<F2>>$ N}
\end{question}

\begin{question}Une plongeuse est à <<H10>> m sous la surface <<LIEU>> ($\rho=<<RHO10>>$ kg/m$^3$). a) Quelle est la pression due à l'eau ? b) Quelle est la pression totale ? \pts{4}
\rep{50pt}{a) $<<RHO10>>(9{,}8)(<<H10>>)\approx<<PE10>>$ kPa \quad b) $<<PE10>>+101{,}3=<<PT10>>$ kPa}
\end{question}

\categorie{Communication (6 points)}

\begin{question}<<C>> \pts{6}
\rep{110pt}{<<RC>>}
\end{question}
\end{document}
"""
TXT = {'LECON','TITRE','TYPE','S1','S2','S3','S4','R1','R2','R3','R4','Q4','RQ4','DENSE','LIEU','C','RC'}
P = dict(LECON='4.P', TITRE='Test pratique — Les systèmes hydrauliques et pneumatiques', TYPE='Test pratique',
 S1="le bras d'une excavatrice", S2='une cloueuse', S3="les freins d'une voiture", S4='la perceuse du dentiste', R1='H', R2='P', R3='H', R4='P',
 Q4="Pourquoi utilise-t-on un liquide plutôt qu'un gaz dans les freins d'une voiture ?",
 RQ4="Un liquide est presque incompressible : la pression se transmet tout de suite aux roues. Un gaz se comprimerait et la pédale serait « molle ».",
 P1='8,8', P2='17,6', P3='26,5', PENTE='8,85', RHO='900', DENSE="Moins dense que l'eau (900 < 1000).",
 V1='60', V2='40', V3='30', B1='100', B2='150', B3='200', PV='6000', V4='20', B4='300',
 F8='720', A8='0,060', R8A='12000', R8AK='12', P8='250', A8B='0,0040', R8B='1000',
 A1='0,0040', A2='0,20', F1='250', AMI='50', F2='12500',
 H10='12', LIEU="d'un lac", RHO10='1000', PE10='117,6', PT10='218,9',
 C="Un garage veut acheter un élévateur pour soulever des voitures. Le vendeur propose un modèle hydraulique et un modèle pneumatique. Recommande un des deux. Explique ton choix avec la compressibilité des fluides, la force nécessaire et la sécurité.",
 RC="Hydraulique : l'huile est incompressible, la pression se transmet entièrement (principe de Pascal) et un grand piston multiplie la force ($F_2=F_1\\times A_2/A_1$) : idéal pour soulever 10\\,000 N ou plus avec précision, et la voiture reste stable. L'air, compressible, donnerait un mouvement moins stable. Sécurité : verrous mécaniques, dépressuriser avant l'entretien.")
Tt = dict(P, LECON='Test 4', TITRE='Les systèmes hydrauliques et pneumatiques', TYPE='Test',
 S1="les freins d'un camion lourd", S2="un élévateur de garage", S3='une clé à chocs', S4="le bras d'une rétrocaveuse", R1='P', R2='H', R3='P', R4='H',
 Q4="Pourquoi peut-on comprimer l'air d'une seringue bouchée, mais pas l'eau ?",
 RQ4="Les particules d'un gaz sont très éloignées les unes des autres : on peut les rapprocher. Dans un liquide, elles se touchent déjà : il est presque incompressible.",
 P1='10,1', P2='20,2', P3='30,3', PENTE='10,1', RHO='1030', DENSE="Plus dense que l'eau (1030 > 1000).",
 V1='50', V2='25', V3='20', B1='120', B2='240', B3='300', PV='6000', V4='15', B4='400',
 F8='1500', A8='0,050', R8A='30000', R8AK='30', P8='300', A8B='0,0050', R8B='1500',
 A1='0,0025', A2='0,15', F1='300', AMI='60', F2='18000',
 H10='8,0', LIEU='de la mer', RHO10='1030', PE10='80,8', PT10='182,1',
 C="Une entreprise de construction hésite entre une cloueuse pneumatique et une cloueuse hydraulique pour ses charpentiers. Recommande un des deux. Explique ton choix avec la compressibilité des fluides, la vitesse et la force nécessaires, et la sécurité.",
 RC="Pneumatique : l'air comprimé donne des coups rapides et répétés avec assez de force pour un clou ; l'air est propre (une fuite ne salit pas le bois) et le compresseur refait le plein. L'hydraulique donnerait beaucoup plus de force que nécessaire, serait plus lourd et une fuite d'huile salirait le chantier. Sécurité : lunettes, protecteurs auditifs, ne jamais pointer l'outil ni l'air comprimé vers quelqu'un.")
for name, D in [('4.P_pratique', P), ('4.T_test', Tt)]:
    s = T
    for k, v in D.items(): s = s.replace('<<' + k + '>>', v if k in TXT else v.replace(',', '{,}'))
    assert '<<' not in s, name
    open(name + '.tex', 'w').write(s)

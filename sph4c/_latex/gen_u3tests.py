T = r"""\documentclass{mmebernatchez}
\lecon{<<LECON>>}\titrelecon{<<TITRE>>}\typedoc{<<TYPE>>}
\def\pasdentete{}
\begin{document}
\entetetest{40}
Utilise $g=9{,}8$ N/kg et un prix de 0,13 \$/kWh. Montre ta démarche : données, équation, calcul, réponse avec unité.

\categorie{Connaissance et compréhension (12 points)}

\begin{question}Nomme la forme d'énergie principale : a) <<F1>> \quad b) <<F2>> \quad c) <<F3>> \quad d) <<F4>> \pts{4}
\rep{35pt}{a) <<RF1>> \quad b) <<RF2>> \quad c) <<RF3>> \quad d) <<RF4>>}
\end{question}

\begin{question}Écris la chaîne de transformations d'énergie dans <<CH>>. \pts{2}
\rep{40pt}{<<RCH>>}
\end{question}

\begin{question}Définis la puissance et donne son unité. \pts{2}
\rep{40pt}{La puissance est la vitesse à laquelle on fait un travail ou on transforme de l'énergie : $P=\dfrac{E}{\Delta t}$, en watts (W), 1 W $=$ 1 J/s.}
\end{question}

\begin{question}Écris R (renouvelable) ou NR (non renouvelable) : a) <<S1>> \quad b) <<S2>> \quad c) <<S3>> \quad d) <<S4>> \pts{4}
\rep{30pt}{a) <<RS1>> \quad b) <<RS2>> \quad c) <<RS3>> \quad d) <<RS4>>}
\end{question}

\categorie{Habiletés de la pensée (10 points)}

\begin{question}Un planchiste de <<MP>> kg part du repos en haut d'une rampe de <<HP>> m de haut. En bas, il va à <<VP>> m/s. a) Calcule son énergie potentielle au départ. b) Calcule son énergie cinétique en bas. c) Combien d'énergie a été transformée en chaleur ? d) Calcule le rendement de la descente ($E_k \div E_p \times 100$). \pts{5}
\rep{75pt}{a) $E_p=<<MP>>(9{,}8)(<<HP>>)=<<EP>>$ J \quad b) $E_k=\tfrac12(<<MP>>)(<<VP>>)^2=<<EK>>$ J \quad c) $<<EP>>-<<EK>>=<<PERTE>>$ J \quad d) $\dfrac{<<EK>>}{<<EP>>}\times100\approx<<REND>>\,\%$}
\end{question}

\begin{question}Une ampoule à incandescence de <<PI>> W et une DEL de <<PD>> W donnent autant de lumière. Chacune est allumée <<HJ>> h par jour pendant 30 jours. a) Calcule l'énergie utilisée par chacune, en kWh. b) Combien d'argent la DEL fait-elle économiser en 30 jours ? c) Pourquoi la DEL utilise-t-elle moins d'énergie pour la même lumière ? \pts{5}
\rep{80pt}{a) $<<PIK>>\times<<HJ>>\times30=<<EI>>$ kWh ; \ $<<PDK>>\times<<HJ>>\times30=<<ED>>$ kWh \quad b) $(<<EI>>-<<ED>>)\times0{,}13\approx<<ECO>>$ \$\par c) Son rendement est plus grand : elle transforme moins d'énergie en chaleur.}
\end{question}

\categorie{Mise en application (12 points)}

\begin{question}a) Quelle est l'énergie cinétique d'un véhicule de <<MV>> kg qui roule à <<KMH>> km/h ? b) Une balle de <<MB>> kg a <<EKB>> J d'énergie cinétique. Quelle est sa vitesse ? \pts{4}
\rep{60pt}{a) $v=<<KMH>>\div3{,}6=<<VV>>$ m/s ; $E_k=\tfrac12(<<MV>>)(<<VV>>)^2=<<EKV>>$ J \quad b) $v=\sqrt{\dfrac{2(<<EKB>>)}{<<MB>>}}=<<VB>>$ m/s}
\end{question}

\begin{question}a) Quelle est l'énergie potentielle d'une caisse de <<MC>> kg sur une tablette à <<HC>> m ? b) Un objet de <<MO>> kg a <<EPO>> J d'énergie potentielle. À quelle hauteur est-il ? \pts{4}
\rep{55pt}{a) $<<MC>>(9{,}8)(<<HC>>)=<<EPC>>$ J \quad b) $h=\dfrac{<<EPO>>}{<<MO>>(9{,}8)}=<<HO>>$ m}
\end{question}

\begin{question}Une élève de <<ME>> kg monte un escalier de <<HE>> m de haut en <<TE>> s. a) Quel travail fait-elle ? b) Quelle puissance développe-t-elle ? \pts{4}
\rep{55pt}{a) $W=<<ME>>(9{,}8)(<<HE>>)=<<WE>>$ J \quad b) $P=\dfrac{<<WE>>}{<<TE>>}\approx<<PE>>$ W}
\end{question}

\categorie{Communication (6 points)}

\begin{question}<<C>> \pts{6}
\rep{120pt}{<<RC>>}
\end{question}
\end{document}
"""
TXT = {'LECON','TITRE','TYPE','F1','F2','F3','F4','RF1','RF2','RF3','RF4','CH','RCH','S1','S2','S3','S4','RS1','RS2','RS3','RS4','C','RC'}
P = dict(LECON='3.P', TITRE='Test pratique — Les transformations d’énergie', TYPE='Test pratique',
 F1='une pile', F2='une voiture qui roule', F3='un arc tendu', F4='la lumière du Soleil', RF1='chimique', RF2='cinétique', RF3='potentielle élastique', RF4='rayonnante',
 CH='une centrale hydroélectrique', RCH='potentielle gravitationnelle (eau en hauteur) $\\rightarrow$ cinétique (eau qui tombe, turbine qui tourne) $\\rightarrow$ électrique',
 S1='le pétrole', S2='le vent', S3="l'uranium", S4='la biomasse', RS1='NR', RS2='R', RS3='NR', RS4='R',
 MP='60', HP='5,0', VP='9,0', EP='2940', EK='2430', PERTE='510', REND='83',
 PI='60', PD='9', HJ='6,0', PIK='0,060', PDK='0,009', EI='10,8', ED='1,62', ECO='1,19',
 MV='1000', KMH='72', VV='20', EKV='200000', MB='0,40', EKB='20', VB='10',
 MC='25', HC='3,0', EPC='735', MO='2,0', EPO='392', HO='20',
 ME='60', HE='6,0', TE='8,0', WE='3528', PE='441',
 C="Ta municipalité veut ajouter une nouvelle source d'électricité : un parc d'éoliennes ou une centrale au gaz naturel. Pour chaque option, décris la chaîne de transformations d'énergie et donne un avantage et un inconvénient. Termine par ta recommandation, avec une justification.",
 RC="Éolien : cinétique (vent) $\\rightarrow$ cinétique (pales) $\\rightarrow$ électrique ; renouvelable, aucune émission en fonctionnement, mais intermittent. Gaz naturel : chimique $\\rightarrow$ thermique $\\rightarrow$ cinétique $\\rightarrow$ électrique ; produit sur demande, mais non renouvelable et émet du CO$_2$. Recommandation justifiée (évaluer la clarté et l'utilisation des termes).")
Tt = dict(P, LECON='Test 3', TITRE='Les transformations d’énergie', TYPE='Test',
 F1="l'essence", F2='un ressort comprimé', F3='une guitare qui joue', F4="l'eau chaude", RF1='chimique', RF2='potentielle élastique', RF3='sonore', RF4='thermique',
 CH='une éolienne', RCH='cinétique (vent) $\\rightarrow$ cinétique (pales, turbine) $\\rightarrow$ électrique',
 S1='le charbon', S2='le Soleil', S3='le gaz naturel', S4='la géothermie', RS1='NR', RS2='R', RS3='NR', RS4='R',
 MP='50', HP='6,0', VP='10', EP='2940', EK='2500', PERTE='440', REND='85',
 PI='75', PD='11', HJ='5,0', PIK='0,075', PDK='0,011', EI='11,25', ED='1,65', ECO='1,25',
 MV='2000', KMH='54', VV='15', EKV='225000', MB='0,50', EKB='36', VB='12',
 MC='40', HC='2,5', EPC='980', MO='3,0', EPO='441', HO='15',
 ME='55', HE='8,0', TE='10', WE='4312', PE='431',
 C="Ta communauté veut une nouvelle source d'électricité : des panneaux solaires ou une centrale nucléaire. Pour chaque option, décris la chaîne de transformations d'énergie et donne un avantage et un inconvénient. Termine par ta recommandation, avec une justification.",
 RC="Solaire : rayonnante $\\rightarrow$ électrique ; renouvelable, aucune émission en fonctionnement, mais rien la nuit et moins l'hiver. Nucléaire : nucléaire $\\rightarrow$ thermique $\\rightarrow$ cinétique $\\rightarrow$ électrique ; beaucoup d'énergie, stable, peu d'émissions, mais déchets radioactifs à gérer très longtemps. Recommandation justifiée (évaluer la clarté et l'utilisation des termes).")
for name, D in [('3.P_pratique', P), ('3.T_test', Tt)]:
    s = T
    for k, v in D.items(): s = s.replace('<<' + k + '>>', v if k in TXT else v.replace(',', '{,}'))
    assert '<<' not in s, name
    open(name + '.tex', 'w').write(s)

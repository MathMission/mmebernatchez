import docx, copy, zipfile, shutil, re
d=docx.Document('MHF4U.docx')
P=d.paragraphs
def setpar(p,text):
    runs=p.runs
    runs[0].text=text
    for r in runs[1:]: r._r.getparent().remove(r._r)
desc=("Ce cours permet à l’élève d’approfondir sa compréhension des concepts de la physique et de les appliquer à des situations concrètes de la vie quotidienne et du monde du travail. "
"L’élève étudie le mouvement, les systèmes mécaniques, les transformations d’énergie, les systèmes hydrauliques et pneumatiques, ainsi que l’électricité et le magnétisme. "
"Il ou elle développe ses habiletés en recherche scientifique, notamment à l’aide de laboratoires virtuels, et examine l’incidence des technologies liées à la physique sur la société et l’environnement. "
"Ce cours est offert en mode autonome : l’élève suit des leçons web interactives sur mmebernatchez.ca, envoie chaque jour le PDF de sa leçon terminée et complète un cahier d’exercices sur papier, avec l’accompagnement de l’enseignante en classe.")
setpar(P[9],desc)
r=P[22].runs
assert r[1].text=='Teams'
r[0].text=r[0].text.replace('sur la plateforme du cours Microsoft ','sur le site du cours ')
r[1].text='mmebernatchez.ca'
# exemple de date de remise : octobre -> mars
for r in P[41].runs:
    r.text=r.text.replace('octobre','mars')
units=[
 ("1","Le mouvement",["-Distance, déplacement et vitesse","-Graphiques position-temps et vitesse-temps","-Équations du MUA et chute libre","-Distance d'arrêt et technologies"],"2 semaines","-Leçons web (PDF), cahier, test pratique, Test 1"),
 ("2","Les systèmes mécaniques",["-Forces et lois de Newton","-Frottement et travail","-Machines simples, leviers et poulies","-Engrenages et transmission"],"4 semaines","-Leçons web (PDF), cahier, test pratique, Test 2"),
 ("3","Les transformations d'énergie",["-Énergie cinétique et potentielle","-Conservation de l'énergie","-Puissance, rendement et coût de l'électricité","-Sources d'énergie et société"],"4 semaines","-Leçons web (PDF), cahier, test pratique, Test 3"),
 ("4","Les systèmes hydrauliques et pneumatiques",["-Pression et pression dans les liquides","-Principe de Pascal","-Loi de Boyle","-Applications et sécurité"],"3 semaines","-Leçons web (PDF), cahier, test pratique, Test 4"),
 ("5","L'électricité et le magnétisme",["-Loi d'Ohm et circuits","-Puissance électrique et sécurité","-Électroaimants, moteurs et générateurs","-Transformateurs et réseau électrique"],"4 semaines","-Leçons web (PDF), cahier, test pratique, Test 5"),
 ("","Examen final",["- Résolution de problèmes et compétences acquises dans les 5 unités d’étude"],"120 minutes","-Examen écrit"),
]
t=d.tables[1]
rows=t.rows
tmpl=copy.deepcopy(rows[1]._tr)
need=len(units)-(len(rows)-1)
last=rows[-1]._tr
for _ in range(need):
    last.addprevious(copy.deepcopy(tmpl))
def setcell(cell,lines):
    ps=cell.paragraphs
    p0=ps[0]
    for p in ps[1:]: p._p.getparent().remove(p._p)
    if not p0.runs: p0.add_run('')
    setpar(p0,lines[0])
    prev=p0._p
    for ln in lines[1:]:
        np_=copy.deepcopy(p0._p); prev.addnext(np_); prev=np_
        from docx.text.paragraph import Paragraph
        setpar(Paragraph(np_,cell),ln)
while len(t.rows)-1>len(units):
    t.rows[-1]._tr.getparent().remove(t.rows[-1]._tr)
for i,u in enumerate(units):
    cells=t.rows[i+1].cells
    setcell(cells[0],[u[0]]); setcell(cells[1],[u[1]]); setcell(cells[2],u[2]); setcell(cells[3],[u[3]]); setcell(cells[4],[u[4]])
from docx.oxml.ns import qn
for r in t.rows[0:]:
    trPr=r._tr.trPr
    if trPr is not None:
        for h in trPr.findall(qn("w:trHeight")): trPr.remove(h)
    from docx.oxml import OxmlElement
    tp=r._tr.get_or_add_trPr()
    for c in tp.findall(qn("w:cantSplit")): tp.remove(c)
    tp.insert(0,OxmlElement("w:cantSplit"))
for r in P[33].runs:
    r.text=r.text.replace("des tests d'unités et potentiellement","des tests d'unités, les PDF des leçons autonomes et potentiellement")
d.save("SPH4C_tmp.docx")
# remplacements dans l'en-tête (texte exact)
rep={
 'Titre du cours\xa0:\xa0Fonctions avancées':'Titre du cours\xa0:\xa0Physique',
 'Code de cours\xa0: MHF4U':'Code de cours\xa0: SPH4C',
 'Préalable : MCR3U':'Préalable : SNC2D ou SNC2P',
 'Année scolaire : 2025-2026':'Année scolaire : 2026-2027',
 'Semestre : 1':'Semestre : 2',
 'Dates : 2 septembre 2025 - 22 janvier 2026':'Dates : 8 février 2027 - 22 juin 2027',
 'Examens : 23-29 janvier 2026':'Examens : 23-29 juin 2027',
 'Période : 3 et 4':'Période : à confirmer',
 'Local : 204':'Local : à confirmer',
 'Type de cours\xa0: préuniversitaire':'Type de cours\xa0: précollégial',
}
zin=zipfile.ZipFile('SPH4C_tmp.docx'); zout=zipfile.ZipFile('0.2-SPH4C-26-27-Syllabus-bernatchez.docx','w',zipfile.ZIP_DEFLATED)
for it in zin.infolist():
    data=zin.read(it.filename)
    if it.filename=='word/document.xml':
        s=data.decode('utf8'); 
        for a,b in rep.items():
            n=s.count('>'+a+'<'); assert n==1,(a,n); s=s.replace('>'+a+'<','>'+b+'<')
        a="Le curriculum de l'Ontario, 11e et 12e année, Mathématiques, 2007"; assert s.count(a)==1; s=s.replace(a,"Le curriculum de l'Ontario, 11e et 12e année, Sciences, 2008")
        data=s.encode('utf8')
    if it.filename=='word/_rels/document.xml.rels':
        data=data.decode('utf8').replace('math1112currb.pdf#page=109','2009science11_12Fr.pdf').encode('utf8')
    zout.writestr(it,data)
zout.close()
print('ok')

/* Atelier de codage autoguidé — éditeur, exécution Python (Pyodide) et SQL (sql.js) */
{
const $ = s => document.querySelector(s);
const mode = document.body.dataset.mode;           // "python" ou "sql"
const cle = 'atelier-' + (document.body.dataset.cle || location.pathname);
const code = $('#code'), sortie = $('#console'), etat = $('#etat'), graph = $('#graph');
const depart = code.value;
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

try { const s = localStorage.getItem(cle); if (s) code.value = s; } catch (e) {}
const sauver = () => { try { localStorage.setItem(cle, code.value); } catch (e) {} };
code.addEventListener('input', sauver);

// Tab = espaces, Ctrl/Cmd+Entrée = exécuter
code.addEventListener('keydown', e => {
  if (e.key === 'Tab' && !e.shiftKey) {
    e.preventDefault();
    const n = mode === 'sql' ? '  ' : '    ', a = code.selectionStart;
    code.setRangeText(n, a, code.selectionEnd, 'end'); sauver();
  }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); executer(); }
});

const ecrire = (t, cls) => {
  const s = document.createElement('span');
  if (cls) s.className = cls;
  s.textContent = t.endsWith('\n') ? t : t + '\n';
  sortie.appendChild(s); sortie.scrollTop = sortie.scrollHeight;
};
const vider = () => { sortie.textContent = ''; if (graph) { graph.innerHTML = ''; graph.classList.remove('actif'); series = []; } };
const statut = t => { etat.textContent = t; };

// Boutons « Mettre dans l'éditeur »
document.querySelectorAll('.charger').forEach(b => b.addEventListener('click', () => {
  const bloc = b.dataset.cible ? document.getElementById(b.dataset.cible) : b.parentElement.querySelector('pre.exemple');
  if (!bloc) return;
  code.value = bloc.textContent.replace(/\n$/, ''); sauver();
  if (window.innerWidth < 1000) code.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
  code.focus();
  statut('Code placé dans l’éditeur. Clique sur « Exécuter » (ou Ctrl+Entrée).');
}));
$('#reset').addEventListener('click', () => { code.value = depart; sauver(); vider(); statut('Éditeur remis à zéro.'); });
$('#run').addEventListener('click', () => executer());
$('#effacer')?.addEventListener('click', vider);

/* ---------- Graphiques (appelés depuis Python) ---------- */
let series = [];
const couleurs = ['#3776ab', '#e34f26', '#00a651', '#7a4fd6'];
function dessinerSeries() {
  graph.classList.add('actif');
  let fig = graph.querySelector('.fig');
  if (!fig) { fig = document.createElement('div'); fig.className = 'fig'; fig.innerHTML = '<svg role="img"></svg>'; graph.prepend(fig); new ResizeObserver(dessinerSeries).observe(fig); }
  const s = fig.querySelector('svg'), W = s.clientWidth || 500, H = s.clientHeight || 300;
  const tous = series.flatMap(r => r.x.map((x, i) => [x, r.y[i]]));
  if (!tous.length) return;
  let [x0, x1] = [Math.min(...tous.map(p => p[0])), Math.max(...tous.map(p => p[0]))];
  let [y0, y1] = [Math.min(...tous.map(p => p[1])), Math.max(...tous.map(p => p[1]))];
  if (x0 === x1) x1 = x0 + 1; if (y0 === y1) y1 = y0 + 1;
  const py = (y1 - y0) * .08; y0 -= py; y1 += py;
  const m = {g: 58, d: 16, h: 34, b: 44};
  const X = x => m.g + (x - x0) / (x1 - x0) * (W - m.g - m.d);
  const Y = y => H - m.b - (y - y0) / (y1 - y0) * (H - m.h - m.b);
  const nt = W < 520 ? 4 : 6, ticks = (a, b) => Array.from({length: nt + 1}, (_, i) => a + (b - a) * i / nt);
  const f = v => Math.abs(v) >= 100 ? Math.round(v) : +v.toFixed(1);
  let h = `<text x="${m.g}" y="20" font-size="14" font-weight="600" fill="#0b0b10">${esc(series[0].titre)}</text>`;
  h += ticks(y0, y1).map(v => `<line x1="${m.g}" x2="${W - m.d}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e3e7f5"/><text x="${m.g - 6}" y="${Y(v) + 4}" font-size="12" text-anchor="end" fill="#4a5070">${f(v)}</text>`).join('');
  h += ticks(x0, x1).map(v => `<text x="${X(v)}" y="${H - m.b + 18}" font-size="12" text-anchor="middle" fill="#4a5070">${f(v)}</text>`).join('');
  h += `<text x="${(m.g + W - m.d) / 2}" y="${H - 6}" font-size="12" text-anchor="middle" fill="#0b0b10">${esc(series[0].ax)}</text>`;
  h += `<text transform="translate(14 ${(m.h + H - m.b) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="#0b0b10">${esc(series[0].ay)}</text>`;
  series.forEach((r, k) => {
    const c = couleurs[k % couleurs.length];
    h += `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${r.x.map((x, i) => X(x) + ',' + Y(r.y[i])).join(' ')}"/>`;
    if (r.x.length <= 40) h += r.x.map((x, i) => `<circle cx="${X(x)}" cy="${Y(r.y[i])}" r="3.5" fill="${c}"/>`).join('');
  });
  s.innerHTML = h;
}
window.tracerGraphique = (xs, ys, titre, ax, ay) => {
  const x = JSON.parse(xs), y = JSON.parse(ys);
  if (x.length !== y.length) { ecrire('tracer() : les deux listes doivent avoir la même longueur.', 'err'); return; }
  series.push({x, y, titre, ax, ay}); dessinerSeries();
};
window.dessinerPolygone = n => {
  if (n < 3 || n > 60) { ecrire('dessiner_polygone() : choisis un nombre de côtés entre 3 et 60.', 'err'); return; }
  graph.classList.add('actif');
  let g = graph.querySelector('.galerie');
  if (!g) { g = document.createElement('div'); g.className = 'galerie'; graph.appendChild(g); }
  const pts = Array.from({length: n}, (_, i) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [60 + 48 * Math.cos(a), 62 + 48 * Math.sin(a)]; });
  const ai = 180 - 360 / n;
  g.insertAdjacentHTML('beforeend', `<figure><svg viewBox="0 0 120 120"><polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="#ffd43b" stroke="#3776ab" stroke-width="3" stroke-linejoin="round"/></svg><figcaption>${n} côtés · ${+ai.toFixed(2)}°</figcaption></figure>`);
};
window.prochaineEntree = () => {
  const box = $('#stdin'); if (!box) return null;
  if (!window._entrees) window._entrees = box.value.split('\n').filter(l => l !== '');
  return window._entrees.length ? window._entrees.shift() : null;
};

/* ---------- Python ---------- */
const PRELUDE = `
import builtins, js, json
def _input(msg=""):
    v = js.prochaineEntree()
    if v is None:
        raise EOFError("Écris une réponse dans la case « Réponses à input() » sous l'éditeur.")
    print(str(msg) + v)
    return v
builtins.input = _input
def tracer(x, y, titre="", axe_x="", axe_y=""):
    js.tracerGraphique(json.dumps([float(v) for v in x]), json.dumps([float(v) for v in y]), str(titre), str(axe_x), str(axe_y))
def dessiner_polygone(n):
    js.dessinerPolygone(int(n))
`;
let pyodide = null, base = null;
function chargerScript(src) {
  return new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error('script')); document.head.appendChild(s); });
}
async function obtenirPython() {
  if (pyodide) return pyodide;
  statut('Chargement de Python… (environ 10 secondes la première fois)');
  await chargerScript('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
  pyodide = await loadPyodide();
  pyodide.setStdout({batched: t => ecrire(t)});
  pyodide.setStderr({batched: t => ecrire(t, 'err')});
  await pyodide.runPythonAsync(PRELUDE + '\n' + ($('#prelude-page')?.textContent || ''));
  base = pyodide.globals.copy();
  return pyodide;
}
function aidePython(msg) {
  const lignes = msg.split('\n').filter(l => l.trim());
  const utile = [];
  let garder = false;
  for (const l of lignes) {
    if (l.includes('File "<exec>"')) { garder = true; utile.length = 0; }
    if (garder) utile.push(l.replace('File "<exec>", line', 'Ligne'));
  }
  const texte = (utile.length ? utile : lignes.slice(-2)).join('\n');
  const fin = lignes[lignes.length - 1] || '';
  let conseil = '';
  if (/IndentationError/.test(fin)) conseil = 'Indentation : les lignes à l’intérieur d’un for, if ou def doivent commencer par 4 espaces (touche Tab).';
  else if (/SyntaxError/.test(fin)) conseil = 'Syntaxe : vérifie les deux-points (:) après for/if/def, les parenthèses et les guillemets qui ferment.';
  else if (/NameError/.test(fin)) conseil = 'Nom inconnu : une variable ou une fonction est mal écrite, ou utilisée avant d’être créée. Python distingue majuscules et minuscules.';
  else if (/TypeError/.test(fin)) conseil = 'Type : tu combines peut-être du texte et un nombre. Essaie str(nombre) ou int(texte).';
  else if (/ZeroDivisionError/.test(fin)) conseil = 'Division par zéro : vérifie le dénominateur.';
  else if (/IndexError/.test(fin)) conseil = 'Indice : tu demandes une position qui n’existe pas dans la liste. Une liste de longueur n va de 0 à n − 1.';
  else if (/EOFError/.test(fin)) conseil = '';
  return {texte, conseil};
}
async function executerPython() {
  const py = await obtenirPython();
  window._entrees = null;
  statut('Exécution…');
  const ns = base.copy();
  try {
    await py.runPythonAsync(code.value, {globals: ns});
    if (!sortie.textContent && !graph?.classList.contains('actif')) ecrire('(Le programme s’est exécuté sans rien afficher. Ajoute un print() pour voir un résultat.)', 'aide');
    statut('Terminé.');
  } catch (e) {
    const {texte, conseil} = aidePython(String(e.message || e));
    ecrire(texte, 'err'); if (conseil) ecrire('💡 ' + conseil, 'aide');
    statut('Il y a une erreur : lis le message en rouge.');
  } finally { ns.destroy?.(); }
}

/* ---------- SQL ---------- */
let db = null, dernier = null;
async function obtenirSQL() {
  if (db) return db;
  statut('Chargement de la base de données…');
  await chargerScript('https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.js');
  const SQL = await initSqlJs({locateFile: f => 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/' + f});
  db = new SQL.Database();
  db.run($('#schema').textContent);
  return db;
}
function afficherTable(r) {
  const zone = $('#resultat'); zone.innerHTML = '';
  if (!r) { zone.innerHTML = '<p style="padding:10px 14px;margin:0">Aucune ligne ne correspond.</p>'; return; }
  const num = r.values.length ? r.values[0].map(v => typeof v === 'number') : [];
  zone.innerHTML = `<table><thead><tr>${r.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${
    r.values.map(l => `<tr>${l.map((v, i) => `<td class="${num[i] ? 'num' : ''}">${esc(v === null ? '—' : (typeof v === 'number' && !Number.isInteger(v) ? +v.toFixed(2) : v))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function aideSQL(m) {
  if (/no such table/.test(m)) return 'Table inconnue : vérifie le nom de la table (liste à gauche, en MAJUSCULES).';
  if (/no such column/.test(m)) return 'Colonne inconnue : vérifie l’orthographe de la colonne, ou de quelle table elle vient.';
  if (/ambiguous column/.test(m)) return 'Colonne ambiguë : elle existe dans deux tables. Écris table.colonne (ou alias.colonne).';
  if (/syntax error/.test(m)) return 'Syntaxe : vérifie l’ordre SELECT → FROM → JOIN → WHERE → GROUP BY → ORDER BY, les virgules et les guillemets.';
  if (/incomplete input/.test(m)) return 'Requête incomplète : il manque peut-être un guillemet ou une parenthèse.';
  return '';
}
async function executerSQL() {
  const d = await obtenirSQL();
  statut('Exécution…');
  try {
    const t = code.value.trim();
    if (/^\s*(drop|delete|update|insert|alter|create)\b/im.test(t)) { ecrire('Dans cet atelier, on lit les données seulement (SELECT). La base reste intacte.', 'aide'); statut('Requête non exécutée.'); return; }
    const res = d.exec(t);
    dernier = res.length ? res[res.length - 1] : null;
    afficherTable(dernier);
    ecrire(dernier ? `${dernier.values.length} ligne(s).` : 'Requête exécutée : 0 ligne.');
    statut('Terminé.');
  } catch (e) {
    ecrire('Erreur : ' + e.message, 'err'); const c = aideSQL(e.message); if (c) ecrire('💡 ' + c, 'aide');
    statut('Il y a une erreur : lis le message en rouge.');
  }
}
// Vérification automatique des défis SQL
const norm = (r, ordre) => { if (!r) return '[]'; const l = r.values.map(v => JSON.stringify(v.map(x => typeof x === 'number' ? Math.round(x * 100) / 100 : x))); return JSON.stringify(ordre ? l : l.sort()); };
document.querySelectorAll('.verifier').forEach(b => b.addEventListener('click', async () => {
  const defi = b.closest('.defi'), sol = defi.dataset.solution;
  await executerSQL();
  const d = await obtenirSQL();
  const att = d.exec(sol); const r = att.length ? att[att.length - 1] : null;
  const ordre = /order\s+by/i.test(sol);
  const msg = defi.querySelector('.verdict');
  if (norm(dernier, ordre) === norm(r, ordre)) { msg.textContent = '✔ Bravo ! Ton résultat est exact.'; msg.style.color = 'var(--ok)'; ecrire('✔ Défi réussi !', 'bravo'); }
  else {
    const n = r ? r.values.length : 0, m = dernier ? dernier.values.length : 0;
    msg.textContent = `Pas encore : on attend ${n} ligne(s), ton résultat en a ${m}.` + (ordre ? ' Vérifie aussi l’ordre.' : '') + ' Relis les indices.';
    msg.style.color = 'var(--accent)';
  }
}));

async function executer() {
  vider();
  try { mode === 'sql' ? await executerSQL() : await executerPython(); }
  catch (e) { ecrire('Impossible de charger l’outil. Vérifie ta connexion Internet, puis recharge la page.', 'err'); statut('Erreur de chargement.'); }
}
}

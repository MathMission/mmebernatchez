/* SPH4C — moteur des leçons autonomes (Mme Bernatchez)
   Chaque page de leçon définit window.LECON puis charge ce fichier.
   Les réponses restent dans le navigateur de l'élève ; à la fin, il crée un PDF
   et l'envoie par courriel avec un titre fixe. */
{
const L = window.LECON;
const COURS = 'SPH4C';
const COURRIEL = 'bernatcheza@csviamonde.ca';
const K = 'sph4c:' + L.id, KN = 'sph4c:eleve';

const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
let S = lire(K, null);
if (!S || typeof S !== 'object') S = {};
S.rep ??= {}; S.tab ??= {}; S.sim ??= {}; S.temps ??= 0; S.debut ??= Date.now();
let nom = lire(KN, '');
sauver_init: { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} }
const sauver = () => ecrire(K, S);

/* ---------- outils ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = s => {
  if (typeof s === 'number') return s;
  let t = String(s ?? '').trim().replace(/\s/g, '').replace(/,/g, '.').replace(/[×x]10\^?/i, 'e').replace(/−/g, '-');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)) return NaN;
  return parseFloat(t);
};
const fmt = (x, cs = 3) => {
  if (!isFinite(x)) return '—';
  const v = Number(Number(x).toPrecision(cs));
  return String(v).replace('.', ',');
};
function hasard(graine) {
  let h = 2166136261;
  for (const c of String(graine)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
}
if (!S.p && L.params) { S.p = L.params(hasard(L.id + ':' + Date.now())); sauver(); }
const P = () => S.p || {};
const maths = el => { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); };
const val = x => typeof x === 'function' ? x(P(), S) : x;

/* ---------- squelette de la page ---------- */
document.title = `${COURS} ${L.id} – ${L.titre} | Mme Bernatchez`;
const app = document.getElementById('app');
app.innerHTML = `
<header class="entete"><img src="logo.png" alt=""><span class="marque">Mme Bernatchez</span><span class="pill">${COURS}</span><span class="type">Leçon autonome</span></header>
<div class="barre"><div><span id="pct">0 %</span><span class="jauge"><i id="jg"></i></span><span id="chrono"></span></div></div>
<main>
  <h1><b>${esc(L.id)}</b>${esc(L.titre)}</h1>
  ${L.intro ? `<p class="intro">${L.intro}</p>` : ''}
  <div class="nom"><label for="nomEleve"><b>Ton nom :</b></label><input type="text" id="nomEleve" autocomplete="name" placeholder="Prénom Nom" value="${esc(nom)}"></div>
  <div id="contenu"></div>
  ${L.cahier ? `<section class="retenir" style="margin-top:40px"><h2 style="margin-top:0">Pratique supplémentaire (papier-crayon)</h2><p>Fais la section <b>${esc(L.id)}</b> du <a href="${L.cahier.url}" target="_blank" rel="noopener">cahier d’exercices de l’unité</a> (page${/ et | à /.test(L.cahier.pages) ? 's' : ''} ${L.cahier.pages}). Imprime-la ou fais-la dans ton cahier. Les réponses finales sont dans l’encadré à la fin de la section : vérifie tes réponses toi-même.</p></section>` : ''}
  <section class="fin" id="fin"></section>
</main>
<footer>mmebernatchez.ca · ${COURS} · ${esc(L.id)} ${esc(L.titre)}${L.credit ? `<br>${esc(L.credit)}` : ''}</footer>`;
$('#nomEleve').addEventListener('input', e => { nom = e.target.value.trim(); ecrire(KN, nom); majFin(); });

/* ---------- blocs ---------- */
const items = [];          // éléments requis pour terminer
let nq = 0;
const C = document.getElementById('contenu');


/* ---------- questions ---------- */
function question(d, b) {
  nq++;
  const no = nq;
  const r = S.rep[b.id] ??= { val: '', essais: 0, ok: false, revele: false };
  d.className = 'q'; d.id = 'q-' + b.id;
  let corps = '';
  if (b.kind === 'choix') {
    corps = `<div class="choix">${b.choix.map((c, i) => `<label><input type="radio" name="r-${b.id}" value="${i}"><span>${c}</span></label>`).join('')}</div>
      <button type="button">Vérifier</button>`;
  } else if (b.kind === 'num') {
    corps = `<div class="ligne num"><input type="text" inputmode="decimal" id="in-${b.id}" aria-label="Réponse"> <span>${b.unite || ''}</span><button type="button">Vérifier</button></div>`;
  } else {
    corps = `<textarea id="in-${b.id}" aria-label="Ta réponse" placeholder="Écris ta réponse en phrases complètes."></textarea>`;
  }
  d.innerHTML = `<div class="qn">Question ${no}</div><div class="enonce">${b.enonce}</div>${corps}<div class="fb" aria-live="polite"></div>`;
  const fb = d.querySelector('.fb');
  const item = { b, no, fait: () => b.kind === 'texte' ? (r.val || '').trim().length >= (b.min ?? 15) : (r.ok || r.revele) };
  items.push(item);

  const verrouiller = () => { d.querySelectorAll('input,button').forEach(x => x.disabled = true); };
  const bonneTxt = () => b.kind === 'choix' ? b.choix[val(b.bonne)] : (b.montre ? val(b.montre) : fmt(val(b.rep), b.cs || 3) + (b.unite ? ' ' + b.unite : ''));
  const afficher = () => {
    d.classList.toggle('ok', r.ok); d.classList.toggle('revele', r.revele);
    if (r.ok) { fb.innerHTML = `<span class="oui">✔ Bonne réponse${r.essais > 1 ? ` (${r.essais} essais)` : ''}.</span> ${b.explication || ''}`; verrouiller(); }
    else if (r.revele) { fb.innerHTML = `<span class="non">Réponse :</span> ${bonneTxt()}. ${b.explication || ''}`; verrouiller(); }
    else if (r.essais) {
      fb.innerHTML = `<span class="non">✘ Pas tout à fait.</span> ${r.essais >= 1 && b.indice ? `<span class="ind">Indice : ${b.indice}</span>` : ''} ${r.essais === 2 ? '<em>Dernier essai avant que la réponse s’affiche.</em>' : ''}`;
    } else fb.innerHTML = '';
    maths(fb);
  };

  if (b.kind === 'texte') {
    const ta = d.querySelector('textarea');
    ta.value = r.val || '';
    const min = b.min ?? 15;
    const etat = () => {
      const n = (r.val || '').trim().length, ok = n >= min;
      d.classList.toggle('ok', ok);
      fb.innerHTML = ok ? '<span class="oui">✔ Réponse enregistrée.</span>' : n ? `<span class="ind">Développe un peu plus ta réponse (encore ${min - n} caractères au minimum).</span>` : '';
    };
    ta.addEventListener('input', () => { r.val = ta.value; sauver(); etat(); maj(); });
    etat();
    return;
  }
  if (b.kind === 'choix' && r.val !== '') { const x = d.querySelector(`input[value="${r.val}"]`); if (x) x.checked = true; }
  if (b.kind === 'num') d.querySelector('input').value = r.val || '';
  d.querySelector('button').onclick = () => {
    let bon;
    if (b.kind === 'choix') {
      const x = d.querySelector('input:checked');
      if (!x) { fb.innerHTML = '<span class="non">Choisis une réponse.</span>'; return; }
      r.val = x.value; bon = +x.value === val(b.bonne);
    } else {
      const brut = d.querySelector('input').value; const x = num(brut);
      if (isNaN(x)) { fb.innerHTML = '<span class="non">Écris seulement un nombre (ex. 4,5).</span>'; return; }
      r.val = brut;
      const t = val(b.rep), tol = b.tol ?? 0.02;
      bon = Math.abs(x - t) <= Math.max(Math.abs(t) * tol, b.abs ?? 1e-9);
    }
    r.essais++;
    if (bon) r.ok = true; else if (r.essais >= 3) r.revele = true;
    sauver(); afficher(); maj();
  };
  afficher();
}

/* ---------- tableaux de données ---------- */
function tableau(d, b) {
  const t = S.tab[b.id] ??= Array.from({ length: b.lignes }, () => b.colonnes.map(() => ''));
  d.className = 'scroll'; d.id = 't-' + b.id;
  const fixe = (i, j) => b.fixes && b.fixes[i] && b.fixes[i][j] != null ? val(b.fixes[i][j]) : null;
  d.innerHTML = `${b.titre ? `<p><b>${b.titre}</b></p>` : ''}<table class="tab"><tr>${b.colonnes.map(c => `<th>${c}</th>`).join('')}</tr>
    ${t.map((l, i) => `<tr>${l.map((c, j) => { const f = fixe(i, j); return `<td>${f != null ? esc(f) : `<input type="text" inputmode="decimal" data-i="${i}" data-j="${j}" value="${esc(c)}" aria-label="${esc(b.colonnes[j])}, ligne ${i + 1}">`}</td>`; }).join('')}</tr>`).join('')}</table><div class="fb"></div>`;
  t.forEach((l, i) => l.forEach((c, j) => { const f = fixe(i, j); if (f != null) t[i][j] = String(f); }));
  const fb = d.querySelector('.fb');
  const item = {
    b, tab: true,
    fait: () => t.every(l => l.every(c => !isNaN(num(c)))),
    verif: () => b.verifier ? b.verifier(t.map(l => l.map(num)), P()) : null
  };
  items.push(item);
  const montrer = () => {
    if (!item.fait()) { fb.innerHTML = ''; return; }
    const v = item.verif();
    fb.innerHTML = v ? (v.ok ? `<span class="oui">✔ ${v.msg || 'Données complètes.'}</span>` : `<span class="non">À vérifier :</span> ${v.msg}`) : '<span class="oui">✔ Tableau complet.</span>';
  };
  d.querySelectorAll('input').forEach(x => x.addEventListener('input', () => { t[x.dataset.i][x.dataset.j] = x.value.trim(); sauver(); montrer(); maj(); document.dispatchEvent(new CustomEvent('tab', { detail: b.id })); }));
  montrer();
}

/* ---------- graphique tracé à partir d'un tableau ---------- */
function graphe(d, b) {
  d.className = 'sim';
  d.innerHTML = `<p style="margin:0 0 6px"><b>${b.titre || 'Ton graphique'}</b> (il se trace tout seul avec tes données)</p>`;
  const { g, w, h } = toile(d, 620, 340);
  const ml = 62, mb = 46, mt = 14, mr = 18;
  function dessiner() {
    const t = (S.tab[b.tab] || []).map(l => [num(l[b.x]), num(l[b.y])]).filter(p => isFinite(p[0]) && isFinite(p[1]));
    g.clearRect(0, 0, w, h);
    const xm = Math.max(1, ...t.map(p => p[0])), ym = Math.max(1, ...t.map(p => p[1]));
    const pas = v => { const e = Math.pow(10, Math.floor(Math.log10(v)) - 1); return [1, 2, 5, 10, 20, 50].map(k => k * e).find(k => v / k <= 10); };
    const sx = pas(xm), sy = pas(ym), X1 = Math.ceil(xm / sx) * sx, Y1 = Math.ceil(ym / sy) * sy;
    const X = x => ml + (w - ml - mr) * x / X1, Y = y => h - mb - (h - mb - mt) * y / Y1;
    g.strokeStyle = '#D5DEDD'; g.lineWidth = 1;
    for (let x = 0; x <= X1 + 1e-9; x += sx) { g.beginPath(); g.moveTo(X(x), Y(0)); g.lineTo(X(x), Y(Y1)); g.stroke(); T(g, fmt(x), X(x), h - mb + 18); }
    for (let y = 0; y <= Y1 + 1e-9; y += sy) { g.beginPath(); g.moveTo(X(0), Y(y)); g.lineTo(X(X1), Y(y)); g.stroke(); T(g, fmt(y), ml - 8, Y(y) + 4, { a: 'right' }); }
    g.strokeStyle = '#111416'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(0), Y(Y1)); g.lineTo(X(0), Y(0)); g.lineTo(X(X1), Y(0)); g.stroke();
    T(g, b.xl, (ml + w - mr) / 2, h - 8, { b: 1 });
    g.save(); g.translate(16, (h - mb + mt) / 2); g.rotate(-Math.PI / 2); T(g, b.yl, 0, 0, { b: 1 }); g.restore();
    const pts = t.sort((a, c) => a[0] - c[0]);
    g.strokeStyle = '#1F5FA8'; g.lineWidth = 2; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.stroke();
    g.fillStyle = '#C62828'; pts.forEach(p => { g.beginPath(); g.arc(X(p[0]), Y(p[1]), 4.5, 0, 7); g.fill(); });
  }
  document.addEventListener('tab', e => { if (e.detail === b.tab) dessiner(); });
  dessiner();
}

/* ---------- simulations ---------- */
function simulation(d, b) {
  d.className = 'sim'; d.id = 's-' + b.id;
  const st = S.sim[b.id] ??= {};
  const f = SIMS[b.sim];
  const item = { b, sim: true, fait: () => !b.requis || !!st.fini };
  if (b.requis) items.push(item);
  f(d, P(), st, () => { sauver(); maj(); }, b);
}

const SIMS = {};
function toile(d, w, h) {
  const c = document.createElement('canvas');
  const r = Math.min(2, window.devicePixelRatio || 1);
  c.width = w * r; c.height = h * r; c.style.aspectRatio = `${w}/${h}`;
  d.appendChild(c);
  const g = c.getContext('2d'); g.scale(r, r);
  return { c, g, w, h };
}
function boutons(d, defs) {
  const z = document.createElement('div'); z.className = 'ctrl'; d.appendChild(z);
  const o = {};
  for (const [k, txt, cls] of defs) {
    if (k === 'lect') { const s = document.createElement('span'); s.className = 'lect'; z.appendChild(s); o[k] = s; continue; }
    const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = txt; if (cls) btn.className = cls; z.appendChild(btn); o[k] = btn;
  }
  return o;
}
const T = (g, txt, x, y, opts = {}) => { g.fillStyle = opts.c || '#111416'; g.font = `${opts.b ? '700 ' : ''}${opts.s || 13}px "Atkinson Hyperlegible",sans-serif`; g.textAlign = opts.a || 'center'; g.fillText(txt, x, y); };

/* Piste horizontale : mouvement uniforme (mode 'mru') ou accéléré (mode 'mua') */
function piste(d, p, st, fini, b, mode) {
  const { g, w, h } = toile(d, 760, 210);
  const L0 = 40, L1 = 720, MAX = 100;
  const X = x => L0 + (L1 - L0) * x / MAX;
  let t = 0, run = false, last = 0;
  const pos = t => mode === 'mru' ? p.x0 + p.v * t : 0.5 * p.a * t * t;
  const vit = t => mode === 'mru' ? p.v : p.a * t;
  const tmax = mode === 'mru' ? (MAX - p.x0) / p.v : Math.sqrt(2 * MAX / p.a);
  const ui = boutons(d, [['go', 'Démarrer'], ['pas', '+ 1 s', 'second'], ['zero', 'Réinitialiser', 'second'], ['lect']]);
  function dessiner() {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#EAF0F8'; g.fillRect(0, 150, w, 60);
    g.strokeStyle = '#1F4E8C'; g.lineWidth = 2; g.beginPath(); g.moveTo(L0, 150); g.lineTo(L1, 150); g.stroke();
    for (let x = 0; x <= MAX; x += 5) {
      const big = x % 10 === 0;
      g.strokeStyle = '#1F4E8C'; g.lineWidth = 1; g.beginPath(); g.moveTo(X(x), 150); g.lineTo(X(x), big ? 166 : 158); g.stroke();
      if (big) T(g, x + ' m', X(x), 184);
    }
    const x = pos(t), cx = X(x);
    // véhicule
    g.fillStyle = mode === 'mru' ? '#1F5FA8' : '#3B3F8F';
    g.beginPath(); g.roundRect(cx - 34, 112, 40, 26, 5); g.fill();
    g.fillRect(cx - 26, 100, 22, 14);
    g.fillStyle = '#111416';
    g.beginPath(); g.arc(cx - 26, 141, 7, 0, 7); g.arc(cx - 2, 141, 7, 0, 7); g.fill();
    g.fillStyle = '#F2B233'; g.beginPath(); g.moveTo(cx, 120); g.lineTo(cx, 128); g.lineTo(cx + 6, 124); g.fill();
    g.strokeStyle = '#C62828'; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(cx, 60); g.lineTo(cx, 150); g.stroke(); g.setLineDash([]);
    T(g, 'avant du véhicule', cx, 54, { c: '#C62828', s: 12 });
    T(g, `t = ${fmt(t, 3)} s`, 60, 26, { a: 'left', b: 1, s: 18 });
    if (mode === 'mua') T(g, `compteur : ${fmt(vit(t) * 3.6, 3)} km/h`, 700, 26, { a: 'right', b: 1, s: 16, c: '#3B3F8F' });
    ui.lect.textContent = `t = ${t.toFixed(1).replace('.', ',')} s   ·   position = ${pos(t).toFixed(1).replace('.', ',')} m${mode === 'mua' ? `   ·   vitesse = ${vit(t).toFixed(1).replace('.', ',')} m/s` : ''}`;
  }
  function boucle(now) {
    if (!run) return;
    t = Math.min(tmax, t + (now - last) / 1000); last = now;
    if (t >= tmax) { run = false; ui.go.textContent = 'Démarrer'; }
    dessiner(); if (run) requestAnimationFrame(boucle);
  }
  ui.go.onclick = () => { if (t >= tmax) t = 0; run = !run; ui.go.textContent = run ? 'Pause' : 'Démarrer'; last = performance.now(); if (run) requestAnimationFrame(boucle); st.fini = true; fini(); };
  ui.pas.onclick = () => { run = false; ui.go.textContent = 'Démarrer'; t = Math.min(tmax, Math.round(t) + 1); dessiner(); st.fini = true; fini(); };
  ui.zero.onclick = () => { run = false; t = 0; ui.go.textContent = 'Démarrer'; dessiner(); };
  dessiner();
}
SIMS.mru = (d, p, st, fini, b) => piste(d, p, st, fini, b, 'mru');
SIMS.mua = (d, p, st, fini, b) => piste(d, p, st, fini, b, 'mua');

/* Chute libre depuis une tour : choisir la hauteur, mesurer le temps de chute */
SIMS.chute = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 360);
  const sol = 330, haut = 30, HM = 80;
  const Y = y => sol - (sol - haut) * y / HM;
  let H = 20, t = 0, run = false, last = 0, mesure = null;
  const gg = 9.8, tchute = H => Math.sqrt(2 * H / gg);
  const z = document.createElement('div'); z.className = 'ctrl';
  z.innerHTML = `<label for="hsl">Hauteur : <b id="hv">20</b> m</label><input type="range" id="hsl" min="5" max="80" step="5" value="20" style="width:220px">`;
  d.appendChild(z);
  const ui = boutons(d, [['go', 'Lâcher la balle'], ['lect']]);
  const sl = z.querySelector('input');
  function dessiner() {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#EAF0F8'; g.fillRect(0, sol, w, h - sol);
    // tour graduée
    g.fillStyle = '#d8dde6'; g.fillRect(250, Y(HM), 60, sol - Y(HM));
    g.strokeStyle = '#1F4E8C'; g.lineWidth = 1;
    for (let y = 0; y <= HM; y += 10) { g.beginPath(); g.moveTo(240, Y(y)); g.lineTo(250, Y(y)); g.stroke(); T(g, y + ' m', 222, Y(y) + 4, { a: 'right' }); }
    // plateforme
    g.fillStyle = '#1F4E8C'; g.fillRect(310, Y(H) - 4, 70, 5);
    const y = run || mesure != null ? Math.max(0, H - 0.5 * gg * t * t) : H;
    g.fillStyle = '#C62828'; g.beginPath(); g.arc(360, Y(y) - 13, 9, 0, 7); g.fill();
    T(g, `chronomètre : ${t.toFixed(2).replace('.', ',')} s`, 560, 60, { b: 1, s: 20 });
    T(g, `hauteur de chute : ${H} m`, 560, 92, { s: 16 });
    ui.lect.textContent = mesure != null ? `Dernière mesure : h = ${H} m, t = ${mesure.toFixed(2).replace('.', ',')} s` : 'Choisis une hauteur, puis lâche la balle.';
  }
  function boucle(now) {
    if (!run) return;
    t += (now - last) / 1000; last = now;
    const tc = tchute(H) + (st.bruit ?? 0);
    if (t >= tc) { t = tc; run = false; mesure = tc; st.fini = true; fini(); }
    dessiner(); if (run) requestAnimationFrame(boucle);
  }
  sl.oninput = () => { H = +sl.value; z.querySelector('#hv').textContent = H; t = 0; mesure = null; dessiner(); };
  ui.go.onclick = () => { t = 0; mesure = null; st.bruit = Math.round((Math.random() - 0.5) * 2) / 100; run = true; last = performance.now(); requestAnimationFrame(boucle); };
  dessiner();
};

/* Temps de réaction : cliquer dès que le feu passe au vert (5 essais) */
SIMS.reaction = (d, p, st, fini) => {
  st.essais ??= [];
  const zone = document.createElement('button');
  zone.type = 'button';
  zone.style.cssText = 'width:100%;min-height:170px;font-size:22px;border-radius:8px';
  d.appendChild(zone);
  const info = document.createElement('div'); info.className = 'ctrl'; d.appendChild(info);
  let etat = 'pret', depart = 0, minuterie;
  const peindre = () => {
    const c = { pret: ['#1F4E8C', 'Touche ici pour commencer un essai'], attente: ['#C62828', 'Attends le vert…'], vert: ['#2E7D32', 'MAINTENANT !'], tot: ['#7a5a00', 'Trop tôt ! Touche pour recommencer.'] }[etat];
    zone.style.background = c[0]; zone.style.color = '#fff'; zone.textContent = c[1];
    const n = st.essais.length;
    const moy = n ? st.essais.reduce((a, b) => a + b, 0) / n : 0;
    info.innerHTML = `<span class="lect">Essais : ${n} / 5</span>${n ? `<span>${st.essais.map(x => x.toFixed(3).replace('.', ',') + ' s').join(' · ')}</span>` : ''}${n >= 5 ? `<span class="lect">Moyenne : ${moy.toFixed(3).replace('.', ',')} s</span><button type="button" class="second" id="refaire">Refaire les 5 essais</button>` : ''}`;
    const rf = info.querySelector('#refaire');
    if (rf) rf.onclick = () => { st.essais = []; st.fini = false; etat = 'pret'; fini(); peindre(); };
  };
  zone.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (etat === 'pret' || etat === 'tot') {
      if (st.essais.length >= 5) return;
      etat = 'attente'; peindre();
      minuterie = setTimeout(() => { etat = 'vert'; depart = performance.now(); peindre(); }, 1500 + Math.random() * 2500);
    } else if (etat === 'attente') { clearTimeout(minuterie); etat = 'tot'; peindre(); }
    else if (etat === 'vert') {
      st.essais.push((performance.now() - depart) / 1000);
      if (st.essais.length >= 5) { st.fini = true; st.moy = st.essais.reduce((a, b) => a + b, 0) / 5; }
      etat = 'pret'; fini(); peindre();
    }
  });
  peindre();
};

/* ---------- Unité 2 : systèmes mécaniques ---------- */
const v1 = x => x.toFixed(1).replace('.', ','), v2 = x => x.toFixed(2).replace('.', ',');
function curseur(d, id, lab, min, max, pas, v0, unite) {
  const z = document.createElement('div'); z.className = 'ctrl';
  z.innerHTML = `<label for="${id}">${lab} : <b id="${id}-v">${String(v0).replace('.', ',')}</b> ${unite}</label><input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${v0}" style="width:220px">`;
  d.appendChild(z);
  const inp = z.querySelector('input'), out = z.querySelector('b');
  return { inp, get v() { return +inp.value; }, maj() { out.textContent = String(+inp.value).replace('.', ','); } };
}

/* Deuxième loi de Newton : on applique une force à un chariot de masse inconnue */
SIMS.newton = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 200);
  const F = curseur(d, 'fN', 'Force appliquée', 2, 20, 2, 4, 'N');
  const ui = boutons(d, [['go', 'Pousser pendant 2 s'], ['lect']]);
  let x = 0, t = 0, run = false, last = 0;
  const a = () => F.v / p.m;
  function dessiner() {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#EAF0F8'; g.fillRect(0, 150, w, 50);
    const cx = 80 + Math.min(560, x * 25);
    g.fillStyle = '#3B3F8F'; g.fillRect(cx, 100, 90, 40);
    T(g, '? kg', cx + 45, 126, { c: '#fff', b: 1, s: 16 });
    g.fillStyle = '#111416'; g.beginPath(); g.arc(cx + 20, 145, 7, 0, 7); g.arc(cx + 70, 145, 7, 0, 7); g.fill();
    g.strokeStyle = '#C62828'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 10 - F.v * 3, 120); g.lineTo(cx - 6, 120); g.stroke();
    g.fillStyle = '#C62828'; g.beginPath(); g.moveTo(cx - 2, 120); g.lineTo(cx - 14, 112); g.lineTo(cx - 14, 128); g.fill();
    T(g, `F = ${F.v} N`, cx - 30 - F.v * 1.5, 100, { c: '#C62828', b: 1 });
    T(g, `accéléromètre : ${run || t ? v2(a()) : '0,00'} m/s²`, 600, 34, { b: 1, s: 18, c: '#1F4E8C' });
    ui.lect.textContent = t ? `F = ${F.v} N  ·  a = ${v2(a())} m/s²` : 'Choisis une force, puis pousse le chariot.';
  }
  function boucle(now) { if (!run) return; const dt = (now - last) / 1000; last = now; t += dt; x = 0.5 * a() * t * t; if (t >= 2) { run = false; st.fini = true; fini(); } dessiner(); if (run) requestAnimationFrame(boucle); }
  F.inp.oninput = () => { F.maj(); x = 0; t = 0; run = false; dessiner(); };
  ui.go.onclick = () => { x = 0; t = 0; run = true; last = performance.now(); requestAnimationFrame(boucle); };
  dessiner();
};

/* Frottement : tirer un bloc à vitesse constante avec un dynamomètre */
SIMS.frottement = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 200);
  const M = curseur(d, 'mb', 'Masse du bloc', 1, 4, 1, 1, 'kg');
  const ui = boutons(d, [['go', 'Tirer à vitesse constante'], ['lect']]);
  let x = 0, run = false, last = 0, lu = null;
  const Ff = () => Math.round(p.mu * M.v * 9.8 * 10) / 10;
  function dessiner() {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#d9cbb0'; g.fillRect(0, 150, w, 50);
    T(g, 'surface : ' + p.surface, 70, 185, { a: 'left', c: '#5a4a2a' });
    const bx = 60 + x, bw = 50 + M.v * 14;
    g.fillStyle = '#1F5FA8'; g.fillRect(bx, 150 - 40 - M.v * 6, bw, 40 + M.v * 6);
    T(g, M.v + ' kg', bx + bw / 2, 140, { c: '#fff', b: 1, s: 15 });
    const dx = bx + bw;
    g.strokeStyle = '#111416'; g.lineWidth = 2; g.beginPath(); g.moveTo(dx, 125); g.lineTo(dx + 40, 125); g.stroke();
    g.fillStyle = '#F2B233'; g.fillRect(dx + 40, 112, 90, 26); g.strokeRect(dx + 40, 112, 90, 26);
    T(g, lu != null ? v1(lu) + ' N' : '0,0 N', dx + 85, 130, { b: 1 });
    T(g, 'dynamomètre', dx + 85, 104, { s: 12 });
    ui.lect.textContent = lu != null ? `Masse ${M.v} kg : le dynamomètre indique ${v1(lu)} N à vitesse constante.` : 'Choisis une masse, puis tire le bloc.';
  }
  function boucle(now) { if (!run) return; x += (now - last) / 1000 * 120; last = now; lu = Ff(); if (x > 420) { run = false; st.fini = true; fini(); } dessiner(); if (run) requestAnimationFrame(boucle); }
  M.inp.oninput = () => { M.maj(); x = 0; lu = null; run = false; dessiner(); };
  ui.go.onclick = () => { x = 0; run = true; last = performance.now(); requestAnimationFrame(boucle); };
  dessiner();
};

/* Levier : équilibrer une masse inconnue avec une masse de 1,0 kg */
SIMS.levier = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 260);
  const D = curseur(d, 'dl', 'Position de la masse de 1,0 kg', 0.1, 1.2, 0.05, 0.3, 'm du pivot');
  const ui = boutons(d, [['lect']]);
  const cx = 380, sc = 260;
  function dessiner() {
    g.clearRect(0, 0, w, h);
    const tg = p.M * 0.4, td = 1 * D.v, net = td - tg;
    const ang = Math.max(-0.18, Math.min(0.18, net * 0.25));
    const eq = Math.abs(net) < 0.026;
    g.fillStyle = '#555'; g.beginPath(); g.moveTo(cx, 170); g.lineTo(cx - 24, 220); g.lineTo(cx + 24, 220); g.fill();
    g.save(); g.translate(cx, 168); g.rotate(eq ? 0 : ang);
    g.fillStyle = '#b08850'; g.fillRect(-340, -6, 680, 12);
    for (let k = -12; k <= 12; k++) { g.fillStyle = '#111416'; g.fillRect(k * sc / 10 - 0.5, -6, 1, k % 5 === 0 ? 12 : 6); }
    for (const k of [-1, 1]) for (let m = 0.2; m <= 1.21; m += 0.2) T(g, String(+m.toFixed(1)).replace('.', ','), k * m * sc, 26, { s: 11 });
    g.fillStyle = '#3B3F8F'; g.fillRect(-0.4 * sc - 22, -50, 44, 44); T(g, '?', -0.4 * sc, -22, { c: '#fff', b: 1, s: 20 });
    g.fillStyle = '#1F5FA8'; g.fillRect(D.v * sc - 16, -38, 32, 32); T(g, '1,0 kg', D.v * sc, -44, { s: 12, b: 1 });
    g.restore();
    T(g, 'masse inconnue à 0,40 m', cx - 0.4 * sc, 245, { s: 13 });
    T(g, eq ? 'Équilibre !' : net > 0 ? 'penche à droite' : 'penche à gauche', cx, 40, { b: 1, s: 20, c: eq ? '#2E7D32' : '#C62828' });
    ui.lect.textContent = `Masse de 1,0 kg à ${v2(D.v)} m du pivot — ${eq ? 'équilibre' : 'pas en équilibre'}`;
    if (eq && !st.fini) { st.fini = true; fini(); }
  }
  D.inp.oninput = () => { D.maj(); dessiner(); };
  dessiner();
};

/* Palan : soulever une charge avec 1 à 4 brins de corde */
SIMS.poulie = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 300);
  const N = curseur(d, 'nb', 'Nombre de brins qui soutiennent la charge', 1, 4, 1, 1, '');
  const ui = boutons(d, [['go', 'Soulever la charge de 1,0 m'], ['lect']]);
  let y = 0, run = false, last = 0, fait = false;
  const eff = n => n === 1 ? 1 : 1 - 0.05 * (n - 1);
  const Fe = () => Math.round(p.charge * 9.8 / (N.v * eff(N.v)) * 10) / 10;
  function dessiner() {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#555'; g.fillRect(200, 20, 300, 10);
    const n = N.v, haut = 60, cy = 220 - y * 80;
    g.strokeStyle = '#111416'; g.lineWidth = 2;
    for (let k = 0; k < n; k++) { const xx = 300 + k * 30; g.beginPath(); g.moveTo(xx, 30); g.lineTo(xx, cy - 30); g.stroke(); }
    g.beginPath(); g.moveTo(300 + (n - 1) * 30 + 30, 30); g.lineTo(560, 30); g.lineTo(560, 150 + y * 80 * n * 0.25); g.stroke();
    g.fillStyle = '#C62828'; T(g, 'effort', 600, 160 + y * 20 * n, { c: '#C62828', b: 1 });
    g.fillStyle = '#3B3F8F'; g.fillRect(280, cy - 30, 30 + n * 30, 50); T(g, p.charge + ' kg', 295 + n * 15, cy + 2, { c: '#fff', b: 1 });
    T(g, `dynamomètre : ${fait || run ? v1(Fe()) : '—'} N`, 150, 120, { b: 1, s: 16, c: '#1F4E8C' });
    T(g, `corde tirée : ${v2(y * n)} m`, 150, 150, { s: 15 });
    T(g, `hauteur de la charge : ${v2(y)} m`, 150, 176, { s: 15 });
    ui.lect.textContent = fait ? `${n} brin${n > 1 ? 's' : ''} : force d’effort ${v1(Fe())} N, corde tirée ${v1(n * 1)} m` : 'Choisis le nombre de brins, puis soulève la charge.';
  }
  function boucle(now) { if (!run) return; y = Math.min(1, y + (now - last) / 1000 * 0.5); last = now; if (y >= 1) { run = false; fait = true; st.fini = true; fini(); } dessiner(); if (run) requestAnimationFrame(boucle); }
  N.inp.oninput = () => { N.maj(); y = 0; fait = false; run = false; dessiner(); };
  ui.go.onclick = () => { y = 0; fait = false; run = true; last = performance.now(); requestAnimationFrame(boucle); };
  dessiner();
};


/* ---------- Unité 3 : énergie ---------- */
/* Rampe sans frottement : on lâche une balle d'une hauteur h */
SIMS.rampe = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 300);
  const H = curseur(d, 'hr', 'Hauteur de départ', 1, 10, 1, 2, 'm');
  const ui = boutons(d, [['go', 'Lâcher la balle'], ['lect']]);
  let s = 0, run = false, last = 0, fait = false;
  const sol = 250, Y = y => sol - y * 20, x0 = 60, xb = 360, xf = 720;
  const piste = u => { // u de 0 à 1 sur la pente, puis plat
    const x = x0 + (xb - x0) * u; const y = H.v * (1 - u) * (1 - u); return [x, y]; };
  function dessiner() {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#1F4E8C'; g.lineWidth = 4; g.beginPath();
    for (let k = 0; k <= 40; k++) { const [x, y] = piste(k / 40); k ? g.lineTo(x, Y(y)) : g.moveTo(x, Y(y)); }
    g.lineTo(xf, sol); g.stroke();
    for (let y = 0; y <= 10; y += 2) { g.fillStyle = '#777'; T(g, y + ' m', 30, Y(y) + 4, { s: 11 }); }
    let x, y;
    if (s <= 1) [x, y] = piste(s); else { x = xb + (xf - xb) * Math.min(1, s - 1); y = 0; }
    const v = Math.sqrt(2 * 9.8 * (H.v - y));
    g.fillStyle = '#C62828'; g.beginPath(); g.arc(x, Y(y) - 9, 9, 0, 7); g.fill();
    const m = 0.5, Ep = m * 9.8 * y, Ek = 0.5 * m * v * v, E = m * 9.8 * H.v;
    const bar = (lab, val, cx, c) => { const hh = 120 * val / (m * 9.8 * 10); g.fillStyle = c; g.fillRect(cx, 150 - hh, 34, hh); T(g, lab, cx + 17, 168, { s: 12, b: 1 }); };
    bar('Ep', Ep, 560, '#3B3F8F'); bar('Ek', Ek, 610, '#F2B233'); bar('Total', E, 660, '#1F5FA8');
    T(g, 'balle de 0,50 kg', 620, 190, { s: 12 });
    T(g, `vitesse : ${v1(v)} m/s`, 420, 40, { b: 1, s: 18, c: '#1F4E8C' });
    ui.lect.textContent = fait ? `Départ à ${H.v} m : vitesse au bas = ${v1(v)} m/s` : 'Choisis la hauteur, puis lâche la balle.';
  }
  function boucle(now) { if (!run) return; const dt = (now - last) / 1000; last = now; s += dt * (s < 1 ? 0.6 : 1.2); if (s >= 2) { s = 2; run = false; fait = true; st.fini = true; fini(); } dessiner(); if (run) requestAnimationFrame(boucle); }
  H.inp.oninput = () => { H.maj(); s = 0; fait = false; run = false; dessiner(); };
  ui.go.onclick = () => { s = 0; fait = false; run = true; last = performance.now(); requestAnimationFrame(boucle); };
  dessiner();
};

/* Treuil électrique : monter une charge de 10 m et mesurer le temps */
SIMS.treuil = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 300);
  const M = curseur(d, 'mt', 'Masse de la charge', 50, 150, 25, 50, 'kg');
  const ui = boutons(d, [['go', 'Monter la charge de 10 m'], ['lect']]);
  let y = 0, run = false, last = 0, fait = false;
  const tt = () => Math.round(M.v * 9.8 * 10 / p.P * 10) / 10;
  function dessiner() {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#d8dde6'; g.fillRect(320, 20, 20, 260); g.fillRect(320, 20, 160, 14);
    g.fillStyle = '#1F4E8C'; g.fillRect(250, 240, 70, 40); T(g, 'moteur', 285, 265, { c: '#fff', s: 12, b: 1 });
    const cy = 260 - y * 22;
    g.strokeStyle = '#111416'; g.lineWidth = 2; g.beginPath(); g.moveTo(320, 250); g.lineTo(330, 34); g.moveTo(470, 34); g.lineTo(470, cy - 30); g.stroke();
    g.fillStyle = '#3B3F8F'; g.fillRect(445, cy - 30, 50, 40); T(g, M.v + ' kg', 470, cy - 5, { c: '#fff', b: 1, s: 13 });
    for (let k = 0; k <= 10; k += 2) T(g, k + ' m', 530, 266 - k * 22, { s: 11, a: 'left' });
    T(g, `chronomètre : ${(y / 10 * tt()).toFixed(1).replace('.', ',')} s`, 140, 60, { b: 1, s: 18, c: '#1F4E8C' });
    ui.lect.textContent = fait ? `${M.v} kg montés de 10 m en ${v1(tt())} s` : 'Choisis la masse, puis monte la charge.';
  }
  function boucle(now) { if (!run) return; y = Math.min(10, y + (now - last) / 1000 * 10 / Math.min(tt(), 3)); last = now; if (y >= 10) { run = false; fait = true; st.fini = true; fini(); } dessiner(); if (run) requestAnimationFrame(boucle); }
  M.inp.oninput = () => { M.maj(); y = 0; fait = false; run = false; dessiner(); };
  ui.go.onclick = () => { y = 0; fait = false; run = true; last = performance.now(); requestAnimationFrame(boucle); };
  dessiner();
};


/* ---------- Unité 4 : fluides ---------- */
/* Pression selon la profondeur dans un liquide inconnu */
SIMS.profondeur = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 320);
  const H = curseur(d, 'hp', 'Profondeur de la sonde', 0, 5, 0.5, 0, 'm');
  const ui = boutons(d, [['lect']]);
  const top = 50, bas = 300, Y = y => top + (bas - top) * y / 5;
  function dessiner() {
    g.clearRect(0, 0, w, h);
    g.fillStyle = 'rgba(31,95,168,0.25)'; g.fillRect(160, top, 300, bas - top);
    g.strokeStyle = '#1F4E8C'; g.lineWidth = 3; g.strokeRect(160, top, 300, bas - top);
    for (let y = 0; y <= 5; y++) T(g, y + ' m', 140, Y(y) + 4, { a: 'right', s: 12 });
    const P = p.rho * 9.8 * H.v / 1000;
    g.strokeStyle = '#111416'; g.lineWidth = 2; g.beginPath(); g.moveTo(560, 30); g.lineTo(310, 30); g.lineTo(310, Y(H.v)); g.stroke();
    g.fillStyle = '#C62828'; g.beginPath(); g.arc(310, Y(H.v), 8, 0, 7); g.fill();
    g.fillStyle = '#F2B233'; g.beginPath(); g.arc(600, 90, 50, 0, 7); g.fill(); g.strokeStyle = '#111416'; g.stroke();
    T(g, v2(P), 600, 92, { b: 1, s: 20 }); T(g, 'kPa', 600, 112, { s: 13 });
    T(g, 'manomètre', 600, 160, { s: 13 }); T(g, 'liquide inconnu', 310, bas + 16, { s: 13 });
    ui.lect.textContent = `Profondeur ${String(H.v).replace('.', ',')} m : pression (en plus de l’air) = ${v2(P)} kPa`;
    if (H.v > 0 && !st.fini) { st.fini = true; fini(); }
  }
  H.inp.oninput = () => { H.maj(); dessiner(); };
  dessiner();
};

/* Presse hydraulique : petit piston de 5,0 cm², force d'effort de 50 N */
SIMS.presse = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 300);
  const A = curseur(d, 'ag', 'Aire du grand piston', 10, 100, 5, 10, 'cm²');
  const ui = boutons(d, [['lect']]);
  function dessiner() {
    g.clearRect(0, 0, w, h);
    const F2 = 50 * A.v / 5, lg = 40 + A.v * 2.2;
    g.fillStyle = 'rgba(242,178,51,0.5)';
    g.fillRect(120, 150, 40, 120); g.fillRect(120, 240, 300 + lg, 30); g.fillRect(420, 150, lg, 120);
    g.strokeStyle = '#111416'; g.lineWidth = 2; g.strokeRect(120, 150, 40, 120); g.strokeRect(420, 150, lg, 120);
    g.fillStyle = '#555'; g.fillRect(118, 140, 44, 12); g.fillRect(418, 140, lg + 4, 12);
    g.fillStyle = '#C62828'; g.beginPath(); g.moveTo(140, 136); g.lineTo(130, 110); g.lineTo(150, 110); g.fill(); g.fillRect(137, 70, 6, 42);
    T(g, '50 N', 140, 62, { b: 1, c: '#C62828' }); T(g, '5,0 cm²', 140, 290, { s: 12 });
    g.fillStyle = '#1F4E8C'; g.beginPath(); g.moveTo(420 + lg / 2, 70); g.lineTo(410 + lg / 2, 96); g.lineTo(430 + lg / 2, 96); g.fill(); g.fillRect(417 + lg / 2, 96, 6, 42);
    T(g, `${String(Math.round(F2)).replace('.', ',')} N`, 420 + lg / 2, 60, { b: 1, s: 18, c: '#1F4E8C' }); T(g, `${A.v} cm²`, 420 + lg / 2, 290, { s: 12 });
    T(g, 'huile', 300, 262, { s: 13 });
    ui.lect.textContent = `Grand piston de ${A.v} cm² : force de sortie = ${Math.round(F2)} N`;
    if (A.v !== 10 && !st.fini) { st.fini = true; fini(); }
  }
  A.inp.oninput = () => { A.maj(); dessiner(); };
  dessiner();
};

/* Seringue fermée : loi de Boyle */
SIMS.seringue = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 220);
  const V = curseur(d, 'vs', 'Volume de l’air dans la seringue', 15, 60, 5, 60, 'mL');
  const ui = boutons(d, [['lect']]);
  function dessiner() {
    g.clearRect(0, 0, w, h);
    const P = 101.3 * 60 / V.v, x0 = 100, L = 8 * V.v;
    g.strokeStyle = '#111416'; g.lineWidth = 2; g.strokeRect(x0, 70, 500, 70);
    g.fillStyle = 'rgba(31,95,168,' + (0.1 + 0.5 * (60 / V.v - 1) / 3) + ')'; g.fillRect(x0, 70, L, 70);
    g.fillStyle = '#555'; g.fillRect(x0 + L, 62, 10, 86); g.fillRect(x0 + L + 10, 100, 200, 10);
    g.fillStyle = '#111416'; g.fillRect(x0 - 20, 95, 20, 20);
    for (let v = 10; v <= 60; v += 10) { g.fillRect(x0 + 8 * v, 140, 1, 10); T(g, v + ' mL', x0 + 8 * v, 165, { s: 11 }); }
    T(g, `pression : ${v1(P)} kPa`, 380, 40, { b: 1, s: 18, c: '#1F4E8C' });
    T(g, 'bouchon', x0 - 10, 130, { s: 11 });
    ui.lect.textContent = `Volume ${V.v} mL : pression = ${v1(P)} kPa`;
    if (V.v !== 60 && !st.fini) { st.fini = true; fini(); }
  }
  V.inp.oninput = () => { V.maj(); dessiner(); };
  dessiner();
};


/* ---------- Unité 5 : électricité ---------- */
/* Loi d'Ohm : résistance inconnue, tension réglable */
SIMS.ohm = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 280);
  const V = curseur(d, 'vo', 'Tension de la source', 0, 12, 1.5, 0, 'V');
  const ui = boutons(d, [['lect']]);
  function dessiner() {
    g.clearRect(0, 0, w, h);
    const I = V.v / p.R;
    g.strokeStyle = '#111416'; g.lineWidth = 3; g.strokeRect(120, 60, 520, 160);
    g.fillStyle = '#fff'; g.fillRect(100, 110, 40, 60);
    g.fillStyle = '#111416'; g.fillRect(104, 125, 32, 4); g.fillRect(112, 145, 16, 4);
    T(g, 'source', 70, 145, { s: 12 });
    g.fillStyle = '#fff'; g.fillRect(330, 48, 110, 24); g.strokeStyle = '#3B3F8F'; g.lineWidth = 3; g.strokeRect(330, 48, 110, 24);
    T(g, 'R = ?', 385, 40, { b: 1, c: '#3B3F8F' });
    const ampe = (x, y, lab, val, c) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill(); g.strokeStyle = c; g.lineWidth = 3; g.stroke(); T(g, lab, x, y - 6, { b: 1, c }); T(g, val, x, y + 14, { s: 13, b: 1 }); };
    ampe(640, 140, 'A', I.toFixed(3).replace('.', ','), '#C62828');
    g.strokeStyle = '#1F5FA8'; g.lineWidth = 2; g.beginPath(); g.moveTo(330, 60); g.lineTo(330, 120); g.lineTo(355, 120); g.moveTo(440, 60); g.lineTo(440, 120); g.lineTo(415, 120); g.stroke();
    ampe(385, 125, 'V', v1(V.v), '#1F5FA8');
    ui.lect.textContent = `Voltmètre : ${v1(V.v)} V  ·  ampèremètre : ${I.toFixed(3).replace('.', ',')} A`;
    if (V.v > 0 && !st.fini) { st.fini = true; fini(); }
  }
  V.inp.oninput = () => { V.maj(); dessiner(); };
  dessiner();
};

/* Électroaimant : nombre de spires et courant -> nombre de trombones soulevés */
SIMS.electroaimant = (d, p, st, fini) => {
  const { g, w, h } = toile(d, 760, 260);
  const N = curseur(d, 'ns', 'Nombre de spires', 10, 50, 10, 10, '');
  const I = curseur(d, 'ic', 'Courant', 0.5, 2, 0.5, 1, 'A');
  const ui = boutons(d, [['lect']]);
  function dessiner() {
    g.clearRect(0, 0, w, h);
    const n = Math.round(p.k * N.v * I.v);
    g.fillStyle = '#8a8f99'; g.fillRect(300, 30, 40, 140);
    g.strokeStyle = '#b5651d'; g.lineWidth = 3;
    const k = N.v / 2;
    for (let i = 0; i < k; i++) { const y = 40 + i * 120 / k; g.beginPath(); g.ellipse(320, y, 30, 5, 0, 0, Math.PI * 2); g.stroke(); }
    T(g, 'clou de fer', 220, 60, { s: 12 });
    for (let i = 0; i < n; i++) { const y = 180 + (i % 8) * 9, x = 290 + Math.floor(i / 8) * 18; g.strokeStyle = '#555'; g.lineWidth = 2; g.strokeRect(x, y, 14, 7); }
    T(g, `${n} trombone${n > 1 ? 's' : ''}`, 560, 120, { b: 1, s: 22, c: '#1F4E8C' });
    ui.lect.textContent = `${N.v} spires, ${v1(I.v)} A : ${n} trombone${n > 1 ? 's' : ''} soulevé${n > 1 ? 's' : ''}`;
    if ((N.v !== 10 || I.v !== 1) && !st.fini) { st.fini = true; fini(); }
  }
  N.inp.oninput = () => { N.maj(); dessiner(); };
  I.inp.oninput = () => { I.maj(); dessiner(); };
  dessiner();
};

for (const k in (window.SIMS_EXTRA || {})) SIMS[k] = window.SIMS_EXTRA[k];

/* ---------- progression, chrono ---------- */
function maj() {
  const n = items.length, f = items.filter(i => i.fait()).length;
  const pc = n ? Math.round(100 * f / n) : 100;
  $('#pct').textContent = pc + ' %'; $('#jg').style.width = pc + '%';
  majFin();
}
const hms = s => `${Math.floor(s / 60)} min`;
setInterval(() => {
  if (document.visibilityState === 'visible' && !S.fini) { S.temps += 5; if (S.temps % 30 === 0) sauver(); }
  $('#chrono').textContent = hms(S.temps);
}, 5000);
addEventListener('pagehide', sauver);

/* ---------- fin de leçon : PDF + courriel ---------- */
const sujet = () => `${COURS} – ${L.id} – ${nom || 'Prénom Nom'}`;
const fichier = () => `${COURS}_${L.id}_${(nom || 'eleve').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '_')}.pdf`;
function majFin() {
  const n = items.length, f = items.filter(i => i.fait()).length, reste = n - f;
  const pret = reste === 0 && nom.length >= 3;
  $('#fin').innerHTML = `<h2 style="margin-top:0">Terminer la leçon</h2>
    ${reste ? `<p>Il te reste <b>${reste}</b> élément${reste > 1 ? 's' : ''} à compléter : ${items.filter(i => !i.fait()).map(i => i.tab ? `<a href="#t-${i.b.id}">le tableau</a>` : i.sim ? `<a href="#s-${i.b.id}">la simulation</a>` : `<a href="#q-${i.b.id}">question ${i.no}</a>`).join(', ')}.</p>` : ''}
    ${!nom || nom.length < 3 ? '<p>Écris ton nom en haut de la page.</p>' : ''}
    <ol>
      <li><button type="button" id="pdf" ${pret ? '' : 'disabled'}>Créer mon PDF</button> <span id="pdfmsg"></span></li>
      <li>Envoie le PDF par courriel à :<div class="copie"><code>${COURRIEL}</code><button type="button" class="second" data-c="${COURRIEL}">Copier</button></div></li>
      <li>Utilise exactement ce titre :<div class="copie"><code>${esc(sujet())}</code><button type="button" class="second" data-c="${esc(sujet())}">Copier</button></div></li>
    </ol>
    <p><a href="mailto:${COURRIEL}?subject=${encodeURIComponent(sujet())}&body=${encodeURIComponent('Bonjour Mme Bernatchez,\n\nVoici mon PDF pour la leçon ' + L.id + '.\n\n' + (nom || ''))}">Ouvrir un courriel déjà rempli</a> (n’oublie pas de joindre le PDF).</p>
    ${S.fini ? `<p class="oui">PDF créé le ${new Date(S.fini).toLocaleDateString('fr-CA')}. Tu peux le recréer au besoin.</p>` : ''}`;
  $('#fin').querySelectorAll('[data-c]').forEach(bt => bt.onclick = async () => { try { await navigator.clipboard.writeText(bt.dataset.c); bt.textContent = 'Copié ✔'; } catch (e) { bt.textContent = 'Sélectionne le texte'; } });
  const bp = $('#pdf'); if (bp) bp.onclick = creerPDF;
}

/* LaTeX et HTML → texte simple pour le PDF */
function texte(s) {
  let t = String(s ?? '');
  t = t.replace(/\$\$?([^$]+)\$\$?/g, (_, m) => latex(m));
  t = t.replace(/<sup>(.*?)<\/sup>/g, (_, m) => m === '2' ? '²' : m === '3' ? '³' : '^' + m).replace(/<sub>(.*?)<\/sub>/g, '_$1');
  t = t.replace(/<br\s*\/?>/g, '\n').replace(/<\/(p|li|div)>/g, '\n').replace(/<li>/g, '• ').replace(/<[^>]+>/g, '');
  const ta = document.createElement('textarea'); ta.innerHTML = t; t = ta.value;
  return t.replace(/→/g, '->').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
}
function latex(m) {
  let t = m;
  for (let k = 0; k < 4; k++) t = t.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)');
  t = t.replace(/\\(text|mathrm|mathbf|operatorname)\{([^{}]*)\}/g, '$2').replace(/\\vec\{([^{}]*)\}/g, '$1').replace(/\\vec\s*(\w)/g, '$1');
  const map = { '\\Delta': 'Δ', '\\times': '×', '\\cdot': '·', '\\approx': '≈', '\\pm': '±', '\\leq': '≤', '\\geq': '≥', '\\le': '≤', '\\ge': '≥', '\\pi': 'π', '\\sqrt': '√', '\\Omega': 'Ω', '\\mu': 'µ', '\\degree': '°', '\\circ': '°', '\\left': '', '\\right': '', '\\quad': '  ', '\\qquad': '   ', '\\,': ' ', '\\;': ' ', '\\ ': ' ', '\\%': '%', '{,}': ',' };
  for (const [a, b] of Object.entries(map)) t = t.split(a).join(b);
  t = t.replace(/\^\{?2\}?/g, '²').replace(/\^\{?3\}?/g, '³').replace(/\^\{([^{}]*)\}/g, '^$1').replace(/_\{([^{}]*)\}/g, '_$1');
  return t.replace(/[{}]/g, '').replace(/\\/g, '');
}
async function b64(url) {
  const r = await fetch(url); const buf = new Uint8Array(await r.arrayBuffer());
  let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return btoa(s);
}
async function creerPDF() {
  const msg = $('#pdfmsg'); msg.textContent = 'Création…';
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'letter' });
    doc.addFileToVFS('A.ttf', await b64('fonts/AtkinsonHyperlegible-Regular.ttf')); doc.addFont('A.ttf', 'A', 'normal');
    doc.addFileToVFS('AB.ttf', await b64('fonts/AtkinsonHyperlegible-Bold.ttf')); doc.addFont('AB.ttf', 'A', 'bold');
    const logo = 'data:image/png;base64,' + await b64('logo.png');
    const W = 612, M = 54, LW = W - 2 * M, BAS = 730;
    let y;
    const bleu = [31, 78, 140], indigo = [59, 63, 143], rouge = [198, 40, 40], vert = [46, 125, 50], gris = [90, 90, 90];
    const entete = () => {
      doc.addImage(logo, 'PNG', M, 26, 30, 30);
      doc.setFont('A', 'bold'); doc.setFontSize(15); doc.setTextColor(...bleu); doc.text('Mme Bernatchez', M + 36, 46);
      const x2 = M + 36 + doc.getTextWidth('Mme Bernatchez') + 10;
      doc.setFontSize(10); doc.setTextColor(...indigo); doc.setDrawColor(...indigo); doc.setLineWidth(0.8);
      doc.roundedRect(x2, 34, doc.getTextWidth(COURS) + 10, 16, 3, 3); doc.text(COURS, x2 + 5, 46);
      doc.setFont('A', 'normal'); doc.setFontSize(11); doc.setTextColor(17, 20, 22); doc.text('Rapport de leçon', x2 + doc.getTextWidth(COURS) + 18, 46);
      doc.setDrawColor(...bleu); doc.setLineWidth(1.2); doc.line(M, 64, W - M, 64);
      y = 90;
    };
    const place = hauteur => { if (y + hauteur > BAS) { doc.addPage(); entete(); } };
    const para = (txt, { taille = 11, gras = false, couleur = [17, 20, 22], ret = 0, apres = 4 } = {}) => {
      doc.setFont('A', gras ? 'bold' : 'normal'); doc.setFontSize(taille); doc.setTextColor(...couleur);
      for (const l of doc.splitTextToSize(txt, LW - ret)) { place(taille * 1.35); doc.text(l, M + ret, y); y += taille * 1.35; }
      y += apres;
    };
    entete();
    doc.setFont('A', 'bold'); doc.setFontSize(20); doc.setTextColor(...bleu); doc.text(L.id, M, y);
    doc.setTextColor(17, 20, 22); doc.text(doc.splitTextToSize(L.titre, LW - 50)[0], M + doc.getTextWidth(L.id) + 12, y); y += 28;
    const qs = items.filter(i => i.b.kind && i.b.kind !== 'texte');
    const prem = qs.filter(i => S.rep[i.b.id].ok && S.rep[i.b.id].essais === 1).length;
    const rev = qs.filter(i => S.rep[i.b.id].revele).length;
    S.fini = Date.now(); sauver();
    para(`Nom : ${nom}`, { gras: true, taille: 12, apres: 0 });
    para(`Terminé le ${new Date().toLocaleString('fr-CA')}   ·   temps actif sur la page : ${hms(S.temps)}`, { apres: 0 });
    para(`Réussies du premier coup : ${prem} / ${qs.length}   ·   réponses affichées après 3 essais : ${rev}`, { gras: true, couleur: bleu, apres: 12 });
    for (const it of items) {
      const b = it.b;
      if (it.tab) {
        place(60); para(texte(b.titre || 'Tableau de données'), { gras: true, apres: 2 });
        const t = S.tab[b.id], cw = Math.min(110, LW / b.colonnes.length), rh = 18;
        doc.setFontSize(10);
        const lignes = [b.colonnes.map(texte), ...t];
        lignes.forEach((l, i) => { place(rh); l.forEach((c, j) => { doc.setDrawColor(180); doc.setLineWidth(0.5); doc.rect(M + j * cw, y - 12, cw, rh); doc.setFont('A', i ? 'normal' : 'bold'); doc.setTextColor(17, 20, 22); doc.text(doc.splitTextToSize(String(c), cw - 6)[0] || '', M + j * cw + cw / 2, y + 1, { align: 'center' }); }); y += rh; });
        const v = it.verif(); y += 6;
        if (v) para(v.ok ? 'Données cohérentes avec la simulation.' : 'À vérifier : ' + texte(v.msg), { couleur: v.ok ? vert : rouge, taille: 10 });
        y += 6; continue;
      }
      if (it.sim) {
        if (b.sim === 'reaction' && S.sim[b.id] && S.sim[b.id].essais) para(`Temps de réaction mesurés : ${S.sim[b.id].essais.map(x => x.toFixed(3).replace('.', ',')).join(' ; ')} s (moyenne ${fmt(S.sim[b.id].moy || 0, 3)} s)`, { apres: 10 });
        continue;
      }
      const r = S.rep[b.id];
      place(50);
      para(`Question ${it.no}. ${texte(b.enonce)}`, { gras: true, taille: 10.5, apres: 2 });
      let rep = r.val;
      if (b.kind === 'choix') rep = r.val !== '' ? texte(b.choix[+r.val]) : '';
      if (b.kind === 'num' && rep) rep += b.unite ? ' ' + texte(b.unite) : '';
      para('Réponse : ' + (rep || '(vide)'), { ret: 12, apres: 1, taille: 10.5 });
      if (b.kind !== 'texte') {
        const s = r.ok ? (r.essais === 1 ? 'Réussie du premier coup' : `Réussie après ${r.essais} essais`) : r.revele ? 'Réponse affichée après 3 essais' : '—';
        para(s, { ret: 12, couleur: r.ok ? (r.essais === 1 ? vert : [122, 90, 0]) : rouge, taille: 10, apres: 8 });
      } else y += 6;
    }
    const n = doc.getNumberOfPages();
    for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFont('A', 'normal'); doc.setFontSize(9); doc.setTextColor(...gris); doc.text(`mmebernatchez.ca · ${COURS} · ${L.id} ${L.titre} · page ${i} de ${n}`, W / 2, 760, { align: 'center' }); }
    doc.save(fichier());
    msg.textContent = 'PDF téléchargé : ' + fichier();
    majFin(); $('#pdfmsg').textContent = 'PDF téléchargé : ' + fichier();
  } catch (e) { console.error(e); msg.textContent = 'Erreur : ' + e.message; }
}
function rendre() {
for (const b of L.blocs) {
  const d = document.createElement('div');
  C.appendChild(d);
  switch (b.type) {
    case 'partie': d.outerHTML = `<h2>${b.titre}</h2>`; break;
    case 'sous': d.outerHTML = `<h3>${b.titre}</h3>`; break;
    case 'texte': d.innerHTML = b.html; break;
    case 'retenir': d.className = 'retenir'; d.innerHTML = b.html; break;
    case 'securite': d.className = 'securite'; d.innerHTML = b.html; break;
    case 'exemple':
      d.className = 'exemple';
      d.innerHTML = `<div class="t">${b.titre || 'Exemple'}</div><div>${b.enonce}</div>
        <button class="second" type="button">Voir la solution</button><div class="sol" hidden>${b.solution}</div>`;
      d.querySelector('button').onclick = e => { const s = d.querySelector('.sol'); s.hidden = !s.hidden; e.target.textContent = s.hidden ? 'Voir la solution' : 'Cacher la solution'; };
      break;
    case 'question': question(d, b); break;
    case 'tableau': tableau(d, b); break;
    case 'sim': simulation(d, b); break;
    case 'graphe': graphe(d, b); break;
    case 'lien': d.innerHTML = `<a class="lien" href="${b.url}" target="_blank" rel="noopener">${b.texte} ↗</a>${b.note ? ` <span>${b.note}</span>` : ''}`; break;
    default: d.innerHTML = b.html || '';
  }
}
maths(app);
}
rendre();
maj();
}

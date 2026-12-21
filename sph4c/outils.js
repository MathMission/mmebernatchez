/* Outils partagés par les pages de leçon SPH4C : graphiques SVG statiques */
window.graphique = function (o) {
  const w = o.w || 520, h = o.h || 300, ml = 56, mb = 44, mt = 14, mr = 16;
  const X = x => ml + (w - ml - mr) * (x - (o.xmin || 0)) / (o.xmax - (o.xmin || 0));
  const Y = y => h - mb - (h - mb - mt) * (y - (o.ymin || 0)) / (o.ymax - (o.ymin || 0));
  let s = `<figure><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${o.aria || 'Graphique'}" style="max-width:${w}px">`;
  for (let x = o.xmin || 0; x <= o.xmax + 1e-9; x += o.sx) s += `<line x1="${X(x)}" y1="${Y(o.ymin || 0)}" x2="${X(x)}" y2="${Y(o.ymax)}" stroke="#D5DEDD"/><text x="${X(x)}" y="${h - mb + 18}" font-size="13" text-anchor="middle">${String(+x.toFixed(3)).replace('.', ',')}</text>`;
  for (let y = o.ymin || 0; y <= o.ymax + 1e-9; y += o.sy) s += `<line x1="${X(o.xmin || 0)}" y1="${Y(y)}" x2="${X(o.xmax)}" y2="${Y(y)}" stroke="#D5DEDD"/><text x="${ml - 7}" y="${Y(y) + 4}" font-size="13" text-anchor="end">${String(+y.toFixed(3)).replace('.', ',')}</text>`;
  s += `<line x1="${X(o.xmin || 0)}" y1="${Y(0)}" x2="${X(o.xmax)}" y2="${Y(0)}" stroke="#111416" stroke-width="1.5"/><line x1="${X(o.xmin || 0)}" y1="${Y(o.ymin || 0)}" x2="${X(o.xmin || 0)}" y2="${Y(o.ymax)}" stroke="#111416" stroke-width="1.5"/>`;
  s += `<text x="${(ml + w - mr) / 2}" y="${h - 6}" font-size="14" font-weight="700" text-anchor="middle">${o.xl}</text><text transform="translate(15 ${(h - mb + mt) / 2}) rotate(-90)" font-size="14" font-weight="700" text-anchor="middle">${o.yl}</text>`;
  for (const se of o.series) {
    s += `<polyline fill="none" stroke="${se.c || '#1F5FA8'}" stroke-width="3" points="${se.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}"/>`;
    if (se.nom) { const p = se.pts[se.pts.length - 1]; s += `<text x="${X(p[0]) - 4}" y="${Y(p[1]) - 8}" font-size="14" font-weight="700" fill="${se.c || '#1F5FA8'}" text-anchor="end">${se.nom}</text>`; }
  }
  for (const e of (o.etiquettes || [])) s += `<text x="${X(e[0])}" y="${Y(e[1])}" font-size="14" font-weight="700" fill="${e[3] || '#3B3F8F'}" text-anchor="middle">${e[2]}</text>`;
  return s + `</svg>${o.legende ? `<figcaption>${o.legende}</figcaption>` : ''}</figure>`;
};

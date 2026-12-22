// Jazzapalooza! career stage backgrounds (generated from the Career Stages page)
window.JZS = (function () {
const st = document.createElement("style"); st.textContent = "/* environmental animation */\n.cstars .cg{opacity:0;transition:opacity .6s}.cstars.lit .cg{opacity:1}\nsvg .sway{animation:sway 4.5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}\nsvg .bob{animation:bob 1.1s ease-in-out infinite alternate;transform-box:fill-box}\nsvg .bobs{animation:bob 3s ease-in-out infinite alternate;transform-box:fill-box}\nsvg .spin{animation:spin 40s linear infinite;transform-box:fill-box;transform-origin:50% 50%}\nsvg .spinr{animation:spin 18s linear infinite reverse;transform-box:fill-box;transform-origin:50% 50%}\nsvg .flick{animation:flick 2.6s steps(2,jump-none) infinite}\nsvg .tw{animation:tw 1.8s ease-in-out infinite alternate}\nsvg .pulse{animation:pulse .6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}\nsvg .sweep{animation:sweep 7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}\nsvg .sweepT{animation:sweep 6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0%}\nsvg .swing{animation:swing 3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0%}\nsvg .rise{animation:rise 4s ease-out infinite;transform-box:fill-box}\nsvg .drive{animation:drive 22s linear infinite}\nsvg .driveL{animation:driveL 26s linear infinite}\nsvg .train{animation:drive 14s linear infinite}\nsvg .cloud{animation:cloud 90s linear infinite}\nsvg .wave{animation:wave 3.5s ease-in-out infinite alternate}\nsvg .flash{animation:flash 3.2s steps(1,end) infinite}\nsvg .burst{animation:burst 2.8s ease-out infinite;transform-box:fill-box;transform-origin:50% 50%}\nsvg .flame{animation:flame .25s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}\nsvg .flameD{animation:flame .25s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0%}\nsvg .fly{animation:fly 30s linear infinite}\nsvg .parade{animation:parade 46s linear infinite}\n@keyframes parade{from{transform:translateX(-1300px)}to{transform:translateX(2700px)}}\nsvg .snow{animation:fall 12s linear infinite}\n@keyframes fall{from{transform:translate(0,-120px)}to{transform:translate(40px,980px)}}\nsvg .flap{animation:flap .25s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}\n@keyframes flap{from{transform:scaleY(1)}to{transform:scaleY(.3)}}\n@keyframes sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}\n@keyframes bob{from{transform:translateY(0)}to{transform:translateY(-6px)}}\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes flick{0%,70%{opacity:1}75%{opacity:.25}80%,100%{opacity:1}}\n@keyframes tw{from{opacity:.25}to{opacity:1}}\n@keyframes pulse{from{transform:scale(1)}to{transform:scale(1.08)}}\n@keyframes sweep{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}\n@keyframes swing{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}\n@keyframes rise{0%{transform:translateY(0) scale(.6);opacity:.8}100%{transform:translateY(-120px) scale(1.6);opacity:0}}\n@keyframes drive{from{transform:translateX(-600px)}to{transform:translateX(3000px)}}\n@keyframes driveL{from{transform:translateX(3000px)}to{transform:translateX(-600px)}}\n@keyframes cloud{from{transform:translateX(-500px)}to{transform:translateX(2900px)}}\n@keyframes wave{from{transform:translateX(-18px)}to{transform:translateX(18px)}}\n@keyframes flash{0%{opacity:0}2%{opacity:1}5%{opacity:0}100%{opacity:0}}\n@keyframes burst{0%{transform:scale(.1);opacity:1}70%{opacity:1}100%{transform:scale(1.4);opacity:0}}\n@keyframes flame{from{transform:scaleY(.8)}to{transform:scaleY(1.15)}}\n@keyframes fly{from{transform:translate(-200px,0)}50%{transform:translate(1300px,-60px)}to{transform:translate(2800px,0)}}\n@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}\n.jzs-paused svg *{animation-play-state:paused!important}\n\n.jzs-cam{position:absolute;inset:0;transform-origin:50% 70%}\n.jzs-cam .layer{position:absolute;top:0;left:0;height:100%;will-change:transform}\n.jzs-cam .layer svg{display:block;height:100%;width:auto}\n"; document.head.appendChild(st);

// ================= silhouette kit =================
const W = 2400, H = 900;
let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const rr = (a, b) => a + R() * (b - a), ri = (a, b) => Math.floor(rr(a, b + 1)), pick = a => a[Math.floor(R() * a.length)];
const f = n => (+n).toFixed(1);
const dl = () => `animation-delay:-${rr(0, 6).toFixed(2)}s`;
const path = (d, fill, ex = "") => `<path d="${d}" fill="${fill}" ${ex}/>`;
const rect = (x, y, w, h, fill, ex = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" ${ex}/>`;
const circ = (x, y, r, fill, ex = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${ex}/>`;
const ell = (x, y, rx, ry, fill, ex = "") => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" ${ex}/>`;
const poly = (pts, fill, ex = "") => `<polygon points="${pts.map(p => f(p[0]) + "," + f(p[1])).join(" ")}" fill="${fill}" ${ex}/>`;
const strk = (d, col, w, ex = "") => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const g = (cls, inner, st = "", ex = "") => `<g class="${cls}" style="${st}" ${ex}>${inner}</g>`;
const KEEP = new Set(["DRINK ¥600", "CD $5", "$20", "TOUR TEE £95", "PROGRAM £60", "ライブハウス", "BOOGIE HOLLER"]);
const tx = (x, y, s, t, fill, ex = "") => !KEEP.has(t) ? "" : `<text x="${f(x)}" y="${f(y)}" font-family="Permanent Marker" font-size="${s}" fill="${fill}" text-anchor="middle" ${ex}>${t}</text>`;
const glow = (x, y, r, col, op = .5, cls = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${col}" opacity="${op}" filter="url(#blur)" class="${cls}" style="${cls ? dl() : ""}"/>`;
const neon = (x, y, s, t, col, cls = "flick") => g(cls, tx(x, y, s, t, col, `filter="url(#blurS)" opacity=".9"`) + tx(x, y, s, t, "#fff8ef", 'opacity=".9"'), dl());
const star5 = (x, y, r, fill, ex = "") => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p.push([x + q * Math.cos(a), y + q * Math.sin(a)]); } return poly(p, fill, ex); };
const easter = (x, y, s = 12, hit) => `<g class="rstar">${star5(x, y, s, "#D9452B")}<circle cx="${x}" cy="${y}" r="${hit || Math.max(s * 2.4, 22)}" fill="#000" fill-opacity="0"/></g>`;
// smooth ridge
const ridge = (pts, fill, base = H + 10) => { let d = `M${pts[0][0]} ${base} L${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2; d += ` C${f(mx)} ${y0} ${f(mx)} ${y1} ${x1} ${y1}`; } return path(d + ` L${pts[pts.length - 1][0]} ${base} Z`, fill); };
const rolling = (y, amp, n, fill, x0 = -40, x1 = W + 40) => { const pts = []; for (let i = 0; i <= n; i++) pts.push([x0 + (x1 - x0) * i / n, y + rr(-amp, amp)]); return ridge(pts, fill); };
const skyG = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map((c, i) => `<stop offset="${(i / (stops.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const defs = `<defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter><filter id="blurS" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="4"/></filter><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
const beam = (x, y, len, wid, col, op = .35, cls = "sweepT", st = "") => g(cls, `<path d="M${x} ${y} L${x - wid} ${y + len} L${x + wid} ${y + len} Z" fill="${col}" opacity="${op}" filter="url(#blurS)"/>`, st || dl());
const cloudS = (x, y, s, col, op = .9) => g("cloud", [[0, 0, 70, 22], [40, -14, 50, 26], [-40, -6, 40, 18], [10, 6, 90, 14]].map(([dx, dy, rx, ry]) => ell(x + dx * s, y + dy * s, rx * s, ry * s, col)).join(""), `${dl()};animation-duration:${rr(80, 150).toFixed(0)}s`, `opacity="${op}"`);

// ---- figures ----
function fig(x, y, s, c, o = {}) {
  const u = s, w = (o.w || rr(.9, 1.12)), X = d => f(x + d * u * w), Y = d => f(y - d * u);
  const hx = x + (o.lean || 0) * u;
  let b = "";
  // body
  if (o.dress) b += path(`M${X(-2)} ${Y(52)} C${X(-8)} ${Y(51)} ${X(-10)} ${Y(49)} ${X(-10)} ${Y(44)} L${X(-8)} ${Y(30)} L${X(-15)} ${Y(4)} L${X(15)} ${Y(4)} L${X(8)} ${Y(30)} L${X(10)} ${Y(44)} C${X(10)} ${Y(49)} ${X(8)} ${Y(51)} ${X(2)} ${Y(52)} Z`, c) + rect(x - 6 * u, y - 5 * u, 3 * u, 5 * u, c) + rect(x + 3 * u, y - 5 * u, 3 * u, 5 * u, c);
  else b += path(`M${X(-2)} ${Y(52)} C${X(-8)} ${Y(51)} ${X(-10)} ${Y(49)} ${X(-10)} ${Y(44)} L${X(-8.5)} ${Y(30)} C${X(-8.5)} ${Y(27)} ${X(-8)} ${Y(25)} ${X(-7.5)} ${Y(22)} L${X(-6.5)} ${Y(0)} L${X(-2.6)} ${Y(0)} L${X(-1)} ${Y(18)} L${X(1)} ${Y(18)} L${X(2.6)} ${Y(0)} L${X(6.5)} ${Y(0)} L${X(7.5)} ${Y(22)} C${X(8)} ${Y(25)} ${X(8.5)} ${Y(27)} ${X(8.5)} ${Y(30)} L${X(10)} ${Y(44)} C${X(10)} ${Y(49)} ${X(8)} ${Y(51)} ${X(2)} ${Y(52)} Z`, c);
  b += rect(hx - 2.2 * u, y - 56 * u, 4.4 * u, 6 * u, c) + circ(hx, y - 61 * u, 6.2 * u, c);
  const arm = (sx, ex2, ey) => strk(`M${f(x + sx * u * w)} ${f(y - 47 * u)} Q${f(x + (sx + ex2) / 2 * u * w + (ex2 > sx ? 2 : -2) * u)} ${f(y - (47 + ey) / 2 * u)} ${f(x + ex2 * u * w)} ${f(y - ey * u)}`, c, 3.6 * u);
  const pose = o.pose || pick(["down", "down", "hip", "up", "one"]);
  if (pose === "down") b += arm(-9, -11, 24) + arm(9, 11, 24);
  if (pose === "hip") b += arm(-9, -14, 34) + strk(`M${f(x - 14 * u * w)} ${f(y - 34 * u)} L${f(x - 8 * u * w)} ${f(y - 28 * u)}`, c, 3.4 * u) + arm(9, 11, 24);
  if (pose === "up") b += arm(-9, -15, 74) + arm(9, 15, 74);
  if (pose === "one") b += arm(-9, -11, 24) + arm(9, 16, 76);
  if (pose === "play") b += arm(-9, 2, 36) + arm(9, 8, 32);
  if (pose === "horn") b += arm(-9, 2, 52) + arm(9, 6, 48);
  const hat = o.hat || pick(["none", "none", "short", "cap", "bun", "afro", "pony"]);
  const hc = o.hatc || c;
  if (hat === "short") b += path(`M${f(hx - 6.6 * u)} ${f(y - 61 * u)} Q${f(hx)} ${f(y - 72 * u)} ${f(hx + 6.6 * u)} ${f(y - 61 * u)} Z`, c);
  if (hat === "afro") b += circ(hx, y - 64 * u, 10 * u, c);
  if (hat === "bun") b += circ(hx, y - 69.5 * u, 3.6 * u, c);
  if (hat === "pony") b += strk(`M${f(hx + 5 * u)} ${f(y - 64 * u)} Q${f(hx + 12 * u)} ${f(y - 60 * u)} ${f(hx + 10 * u)} ${f(y - 50 * u)}`, c, 3 * u);
  if (hat === "cap") b += path(`M${f(hx - 6.5 * u)} ${f(y - 63 * u)} Q${f(hx)} ${f(y - 72 * u)} ${f(hx + 6.5 * u)} ${f(y - 63 * u)} L${f(hx + 13 * u)} ${f(y - 62 * u)} L${f(hx + 6.5 * u)} ${f(y - 61 * u)} Z`, hc);
  if (hat === "top") b += rect(hx - 5.5 * u, y - 82 * u, 11 * u, 16 * u, hc) + rect(hx - 9 * u, y - 67 * u, 18 * u, 2.4 * u, hc);
  if (hat === "cowboy") b += ell(hx, y - 65 * u, 13 * u, 2.6 * u, hc) + path(`M${f(hx - 6 * u)} ${f(y - 65 * u)} Q${f(hx - 6 * u)} ${f(y - 75 * u)} ${f(hx)} ${f(y - 73 * u)} Q${f(hx + 6 * u)} ${f(y - 75 * u)} ${f(hx + 6 * u)} ${f(y - 65 * u)} Z`, hc);
  if (hat === "wig") b += circ(hx - 7 * u, y - 60 * u, 4.6 * u, hc) + circ(hx + 7 * u, y - 60 * u, 4.6 * u, hc) + ell(hx, y - 67 * u, 8 * u, 4.6 * u, hc) + strk(`M${f(hx)} ${f(y - 56 * u)} L${f(hx - 2 * u)} ${f(y - 46 * u)}`, hc, 2.4 * u);
  if (hat === "tallwig") b += ell(hx, y - 80 * u, 8 * u, 16 * u, hc);
  if (hat === "dread") for (let i = -3; i <= 3; i++) b += strk(`M${f(hx + i * 2 * u)} ${f(y - 66 * u)} Q${f(hx + i * 3.2 * u)} ${f(y - 58 * u)} ${f(hx + i * 3.6 * u)} ${f(y - 46 * u)}`, c, 2 * u);
  if (hat === "fedora") b += ell(hx, y - 65 * u, 11 * u, 2.2 * u, hc) + path(`M${f(hx - 6 * u)} ${f(y - 65 * u)} L${f(hx - 5 * u)} ${f(y - 73 * u)} Q${f(hx)} ${f(y - 70 * u)} ${f(hx + 5 * u)} ${f(y - 73 * u)} L${f(hx + 6 * u)} ${f(y - 65 * u)} Z`, hc);
  if (hat === "ushanka") b += ell(hx, y - 67 * u, 10 * u, 6.5 * u, hc) + ell(hx - 8.5 * u, y - 59 * u, 3.4 * u, 6.5 * u, hc) + ell(hx + 8.5 * u, y - 59 * u, 3.4 * u, 6.5 * u, hc);
  if (hat === "jester") b += [-1, 0, 1].map(k => path(`M${f(hx - 6 * u)} ${f(y - 64 * u)} Q${f(hx + k * 8 * u)} ${f(y - 78 * u)} ${f(hx + k * 13 * u)} ${f(y - (k ? 70 : 82) * u)} Q${f(hx + k * 4 * u)} ${f(y - 70 * u)} ${f(hx + 6 * u)} ${f(y - 64 * u)} Z`, hc) + circ(hx + k * 13 * u, y - (k ? 70 : 82) * u, 2.4 * u, hc)).join("");
  if (hat === "helmet") b += circ(hx, y - 61 * u, 9 * u, c);
  const ins = o.ins || "none", ac = o.acc || "#ffd27a";
  if (ins === "guitar" || ins === "bass") b += ell(x - 3 * u, y - 28 * u, 7 * u, 6 * u, c) + ell(x + 1 * u, y - 34 * u, 5.5 * u, 4.6 * u, c) + strk(`M${f(x)} ${f(y - 32 * u)} L${f(x + 22 * u)} ${f(y - 52 * u)}`, c, 2.4 * u);
  if (ins === "sax") b += strk(`M${f(x + 3 * u)} ${f(y - 53 * u)} L${f(x + 7 * u)} ${f(y - 30 * u)} Q${f(x + 9 * u)} ${f(y - 22 * u)} ${f(x + 16 * u)} ${f(y - 27 * u)} L${f(x + 18 * u)} ${f(y - 34 * u)}`, c, 4 * u) + circ(x + 18 * u, y - 35 * u, 3 * u, ac, 'opacity=".9"');
  if (ins === "trumpet") b += strk(`M${f(x + 4 * u)} ${f(y - 56 * u)} L${f(x + 26 * u)} ${f(y - 60 * u)}`, c, 2.6 * u) + poly([[x + 24 * u, y - 60 * u], [x + 32 * u, y - 66 * u], [x + 32 * u, y - 53 * u]], c);
  if (ins === "fiddle") b += ell(x + 9 * u, y - 48 * u, 4.4 * u, 7 * u, c, `transform="rotate(-50 ${f(x + 9 * u)} ${f(y - 48 * u)})"`) + strk(`M${f(x - 6 * u)} ${f(y - 34 * u)} L${f(x + 24 * u)} ${f(y - 62 * u)}`, c, 1.2 * u);
  if (ins === "banjo") b += circ(x - 2 * u, y - 30 * u, 7.5 * u, c) + strk(`M${f(x + 3 * u)} ${f(y - 34 * u)} L${f(x + 24 * u)} ${f(y - 54 * u)}`, c, 2.2 * u);
  if (ins === "accordion") b += rect(x - 12 * u, y - 44 * u, 24 * u, 17 * u, c);
  if (ins === "drum") b += rect(x - 12 * u, y - 28 * u, 24 * u, 14 * u, c) + ell(x, y - 28 * u, 12 * u, 3.4 * u, c);
  if (ins === "whistle") b += strk(`M${f(hx + 3 * u)} ${f(y - 58 * u)} L${f(hx + 16 * u)} ${f(y - 48 * u)}`, c, 1.8 * u);
  if (ins === "phone") b += rect(x + 14 * u, y - 82 * u, 5 * u, 8 * u, c) + rect(x + 14.8 * u, y - 81 * u, 3.4 * u, 6 * u, "#fffbe0", `class="tw" style="${dl()}"`) + glow(x + 16.5 * u, y - 78 * u, 7 * u, "#fffbe0", .5);
  if (ins === "baton") b += strk(`M${f(x + 15 * u)} ${f(y - 74 * u)} L${f(x + 30 * u)} ${f(y - 92 * u)}`, c, 1.4 * u);
  if (ins === "sign") b += strk(`M${f(x + 15 * u)} ${f(y - 74 * u)} L${f(x + 15 * u)} ${f(y - 110 * u)}`, c, 2 * u) + rect(x - 10 * u, y - 136 * u, 50 * u, 28 * u, "#fffbe0") + tx(x + 15 * u, y - 117 * u, 10 * u, o.say || "♪", "#D9452B");
  if (o.phones) b += strk(`M${f(hx - 7 * u)} ${f(y - 62 * u)} Q${f(hx)} ${f(y - 74 * u)} ${f(hx + 7 * u)} ${f(y - 62 * u)}`, c, 1.6 * u) + circ(hx - 7 * u, y - 61 * u, 2.6 * u, o.phc || c) + circ(hx + 7 * u, y - 61 * u, 2.6 * u, o.phc || c);
  if (o.shades) b += rect(hx - 5 * u, y - 63 * u, 10 * u, 2.2 * u, "#9fd3ff", 'opacity=".85"');
  return g(o.cls || "", b, o.st || "");
}
const crowd = (x0, x1, y, n, s, c, o = {}) => { let out = ""; const xs = Array.from({ length: n }, () => rr(x0, x1)).sort((a, b) => a - b); for (const x of xs) out += fig(x, y + rr(-8, 8) * s, s * rr(.88, 1.1), c, Object.assign({ cls: R() < (o.bob ?? .5) ? "bob" : "", st: dl() }, o, { ins: o.ins ? pick(o.ins) : "none", hat: o.hats ? pick(o.hats) : undefined, pose: o.poses ? pick(o.poses) : undefined })); return out; };
// buildings & windows
const lit = (x, y, w, h, col, p = .45, fl = .12) => R() < p ? rect(x, y, w, h, col, R() < fl ? `class="flick" style="${dl()}"` : "") : "";
const grid = (x, y, w, h, cols, rows, col, p, ww = .45, wh = .55, fl) => { let s = ""; for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) s += lit(x + (c + (1 - ww) / 2) * w / cols, y + (r + (1 - wh) / 2) * h / rows, w / cols * ww, h / rows * wh, col, p, fl); return s; };
// trees
const palm = (x, y, h, c, lean = 20) => { let p = strk(`M${x} ${y} Q${x - lean * .3} ${y - h * .55} ${x + lean} ${y - h}`, c, h * .045); const tx2 = x + lean, ty = y - h; for (let i = 0; i < 9; i++) { const a = -Math.PI * .98 + i * Math.PI / 8.2, L = h * rr(.38, .5); p += path(`M${f(tx2)} ${f(ty)} Q${f(tx2 + Math.cos(a) * L * .6)} ${f(ty + Math.sin(a) * L * .6 - L * .25)} ${f(tx2 + Math.cos(a) * L)} ${f(ty + Math.sin(a) * L * .5 + L * .35)} Q${f(tx2 + Math.cos(a) * L * .55)} ${f(ty + Math.sin(a) * L * .5 - L * .1)} ${f(tx2)} ${f(ty)}`, c); } return g("sway", p, dl() + ";animation-duration:" + rr(4, 7).toFixed(1) + "s"); };
const tree = (x, y, h, c) => rect(x - h * .04, y - h * .5, h * .08, h * .5, c) + [[0, -.62, .3], [-.18, -.5, .22], [.18, -.52, .24], [0, -.8, .22]].map(([dx, dy, r]) => circ(x + dx * h, y + dy * h, r * h, c)).join("");
const pine = (x, y, h, c) => poly([[x, y - h], [x - h * .22, y - h * .35], [x - h * .12, y - h * .38], [x - h * .3, y], [x + h * .3, y], [x + h * .12, y - h * .38], [x + h * .22, y - h * .35]], c);
const smoke = (x, y, n = 3, col = "#fff", op = .35, sz = 18) => Array.from({ length: n }, (_, k) => g("rise", circ(x, y, sz, col, `opacity="${op}" filter="url(#blurS)"`), `animation-delay:-${(k * 4 / n).toFixed(2)}s`)).join("");
const mist = (y0, col, op) => `<linearGradient id="m${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity="0"/><stop offset="1" stop-color="${col}" stop-opacity="${op}"/></linearGradient><rect x="0" y="${y0}" width="${W}" height="${H - y0}" fill="url(#m${seed})"/>`;
const lights = (x0, x1, y0, sag, col, n) => { let s = strk(`M${x0} ${y0} Q${(x0 + x1) / 2} ${y0 + sag} ${x1} ${y0}`, "#0006", 1.6); for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag) + t * t * y0; const c = pick(col); s += circ(x, y + 4, 4, c, `class="tw" style="${dl()}"`) + glow(x, y + 4, 10, c, .45); } return s; };


// seated guitarist (on a swing seat / bench): hip at (x, sy), facing right
function seated(x, sy, s, c, gtr = true) {
  const u = s, F = v => f(v);
  let b = path(`M${F(x - 6 * u)} ${F(sy)} L${F(x - 7.5 * u)} ${F(sy - 26 * u)} Q${F(x - 7 * u)} ${F(sy - 33 * u)} ${F(x - 1 * u)} ${F(sy - 34 * u)} L${F(x + 4 * u)} ${F(sy - 33 * u)} Q${F(x + 8.5 * u)} ${F(sy - 31 * u)} ${F(x + 7.5 * u)} ${F(sy - 24 * u)} L${F(x + 6 * u)} ${F(sy)} Z`, c);
  b += path(`M${F(x - 5 * u)} ${F(sy - 7 * u)} L${F(x + 17 * u)} ${F(sy - 7 * u)} Q${F(x + 21 * u)} ${F(sy - 6 * u)} ${F(x + 21 * u)} ${F(sy - 1 * u)} L${F(x - 5 * u)} ${F(sy)} Z`, c);
  b += strk(`M${F(x + 18.5 * u)} ${F(sy - 3 * u)} L${F(x + 21 * u)} ${F(sy + 21 * u)}`, c, 5.2 * u) + ell(x + 23.5 * u, sy + 22.5 * u, 4.6 * u, 2 * u, c);
  b += rect(x + .2 * u, sy - 39 * u, 4.2 * u, 7 * u, c, `transform="rotate(14 ${F(x + 2 * u)} ${F(sy - 35 * u)})"`) + circ(x + 4.5 * u, sy - 42 * u, 6.2 * u, c) + path(`M${F(x + 11 * u)} ${F(sy - 43 * u)} Q${F(x + 5 * u)} ${F(sy - 56 * u)} ${F(x - 3 * u)} ${F(sy - 45 * u)} Q${F(x - 9 * u)} ${F(sy - 36 * u)} ${F(x - 10 * u)} ${F(sy - 18 * u)} L${F(x - 6 * u)} ${F(sy - 20 * u)} Q${F(x - 4 * u)} ${F(sy - 32 * u)} ${F(x - 1 * u)} ${F(sy - 38 * u)} L${F(x + 8 * u)} ${F(sy - 39 * u)} L${F(x + 10 * u)} ${F(sy - 30 * u)} L${F(x + 12 * u)} ${F(sy - 31 * u)} Z`, c);
  if (gtr) b += ell(x + 8 * u, sy - 11 * u, 9.5 * u, 7 * u, c, `transform="rotate(-18 ${F(x + 8 * u)} ${F(sy - 11 * u)})"`) + circ(x + 15 * u, sy - 16 * u, 6 * u, c);
  if (gtr) b += strk(`M${F(x + 17 * u)} ${F(sy - 17 * u)} L${F(x + 33 * u)} ${F(sy - 42 * u)}`, c, 2.4 * u) + rect(x + 31.5 * u, sy - 48 * u, 3.6 * u, 7 * u, c, `transform="rotate(33 ${F(x + 33 * u)} ${F(sy - 44 * u)})"`);
  b += strk(`M${F(x + 3 * u)} ${F(sy - 31 * u)} Q${F(x + 18 * u)} ${F(sy - 26 * u)} ${F(x + 27 * u)} ${F(sy - 33 * u)}`, c, 3.4 * u);
  b += strk(`M${F(x - 3 * u)} ${F(sy - 30 * u)} Q${F(x - 1 * u)} ${F(sy - 17 * u)} ${F(x + 8 * u)} ${F(sy - 12 * u)}`, c, 3.4 * u);
  return b;
}

// ---- landmark & prop helpers ----
function eiffel(bx, base, h, c) {
  const X = k => bx + k * h, Y = k => base - k * h;
  // outer half-width as a function of height (0..1), with the classic concave flare
  const ow = y => y <= .29 ? .2 + .16 * Math.pow(1 - y / .29, 1.7) : y <= .54 ? .092 + (.15 - .092) * Math.pow(1 - (y - .29) / .25, 1.3) : .056 * Math.pow(1 - (y - .54) / .43, 1.15) + .006;
  const iw = y => .25 - (.25 - .12) * (y / .29); // inner edge of each leg (below 1st platform)
  let s = "", L = (pts, w) => strk("M" + pts.map(([a, b]) => f(X(a)) + " " + f(Y(b))).join(" L"), c, w);
  const edge = (y0, y1, fn, sign, n = 18) => Array.from({ length: n + 1 }, (_, i) => { const y = y0 + (y1 - y0) * i / n; return [sign * fn(y), y]; });
  // legs (below first platform)
  for (const sg of [-1, 1]) {
    s += L(edge(0, .29, ow, sg), 4) + L(edge(0, .262, iw, sg), 3);
    for (let i = 0; i < 9; i++) { const y0 = i * .029, y1 = y0 + .029; s += L([[sg * ow(y0), y0], [sg * iw(y1), y1]], 1.4) + L([[sg * iw(y0), y0], [sg * ow(y1), y1]], 1.4) + L([[sg * ow(y1), y1], [sg * iw(y1), y1]], 1); }
  }
  s += `<path d="M${f(X(-.25))} ${f(Y(0))} Q${f(X(0))} ${f(Y(.27))} ${f(X(.25))} ${f(Y(0))}" fill="none" stroke="${c}" stroke-width="3.4"/>`;
  s += `<path d="M${f(X(-.2))} ${f(Y(.06))} Q${f(X(0))} ${f(Y(.3))} ${f(X(.2))} ${f(Y(.06))}" fill="none" stroke="${c}" stroke-width="1.2"/>`;
  // first platform
  s += rect(X(-.215), Y(.29), .43 * h, .024 * h, c) + L([[-.215, .314], [.215, .314]], 1.2) + Array.from({ length: 22 }, (_, i) => L([[-.21 + i * .02, .314], [-.21 + i * .02, .29]], .8)).join("");
  // middle section
  s += L(edge(.314, .54, ow, -1), 3.4) + L(edge(.314, .54, ow, 1), 3.4);
  for (let i = 0; i < 8; i++) { const y0 = .314 + i * .028, y1 = y0 + .028; s += L([[-ow(y0), y0], [ow(y1), y1]], 1.2) + L([[ow(y0), y0], [-ow(y1), y1]], 1.2) + L([[-ow(y1), y1], [ow(y1), y1]], .9); }
  s += L([[0, .314], [0, .54]], .9);
  // second platform
  s += rect(X(-.1), Y(.54), .2 * h, .018 * h, c) + L([[-.1, .558], [.1, .558]], 1);
  // spire
  s += L(edge(.558, .97, ow, -1), 2.6) + L(edge(.558, .97, ow, 1), 2.6);
  for (let i = 0; i < 14; i++) { const y0 = .558 + i * .029, y1 = y0 + .029; s += L([[-ow(y0), y0], [ow(y1), y1]], .9) + L([[ow(y0), y0], [-ow(y1), y1]], .9); }
  s += rect(X(-.016), Y(.95), .032 * h, .012 * h, c) + L([[0, .96], [0, 1.02]], 2.4);
  for (let k = 0; k < 50; k++) { const y = R() * .96, w = ow(y) * .9; s += circ(X(rr(-w, w)), Y(y), 1.6, "#fff8dc", `class="tw" style="${dl()};animation-duration:${rr(.4, 1.2).toFixed(2)}s"`); }
  return s + circ(bx, base - h * 1.02 - 4, 5, "#ffe08a", 'class="tw"') + glow(bx, base - h * 1.02, 22, "#ffe08a", .5);
}
function filmCam(x, y, s, c, reelCol) {
  const u = s; let b = strk(`M${f(x)} ${f(y - 40 * u)} L${f(x - 22 * u)} ${f(y)} M${f(x)} ${f(y - 40 * u)} L${f(x + 22 * u)} ${f(y)} M${f(x)} ${f(y - 40 * u)} L${f(x)} ${f(y)}`, c, 3 * u);
  b += rect(x - 24 * u, y - 64 * u, 46 * u, 26 * u, c) + rect(x + 22 * u, y - 58 * u, 18 * u, 14 * u, c) + path(`M${f(x + 40 * u)} ${f(y - 62 * u)} L${f(x + 50 * u)} ${f(y - 66 * u)} L${f(x + 50 * u)} ${f(y - 36 * u)} L${f(x + 40 * u)} ${f(y - 40 * u)} Z`, c);
  for (const rx of [-12, 10]) b += `<g transform="translate(${f(x + rx * u)} ${f(y - 76 * u)})">` + circ(0, 0, 13 * u, c) + g("spin", circ(0, 0, 9 * u, reelCol || "#ffffff18") + [0, 1, 2].map(k => strk(`M0 0 L${f(9 * u * Math.cos(k * 2.094))} ${f(9 * u * Math.sin(k * 2.094))}`, c, 2.6 * u)).join(""), "animation-duration:3s") + `</g>`;
  return b;
}
function crane(x, y, s, c) {
  const u = s, px = x, py = y - 70 * u;
  let b = rect(x - 60 * u, y - 30 * u, 120 * u, 26 * u, c) + circ(x - 40 * u, y - 2 * u, 12 * u, c) + circ(x + 40 * u, y - 2 * u, 12 * u, c) + rect(x - 8 * u, py, 16 * u, 42 * u, c);
  let arm = strk(`M${f(px - 90 * u)} ${f(py + 10 * u)} L${f(px + 300 * u)} ${f(py - 40 * u)}`, c, 9 * u) + strk(`M${f(px - 90 * u)} ${f(py + 4 * u)} L${f(px + 10 * u)} ${f(py - 30 * u)} L${f(px + 300 * u)} ${f(py - 46 * u)}`, c, 2 * u) + rect(px - 120 * u, py - 6 * u, 40 * u, 34 * u, c);
  const ex = px + 300 * u, ey = py - 40 * u;
  arm += path(`M${f(ex - 10 * u)} ${f(ey)} L${f(ex + 30 * u)} ${f(ey)} L${f(ex + 24 * u)} ${f(ey + 16 * u)} L${f(ex - 4 * u)} ${f(ey + 16 * u)} Z`, c) + path(`M${f(ex - 6 * u)} ${f(ey + 2 * u)} L${f(ex - 7 * u)} ${f(ey - 26 * u)} Q${f(ex)} ${f(ey - 32 * u)} ${f(ex + 7 * u)} ${f(ey - 26 * u)} L${f(ex + 6 * u)} ${f(ey + 2 * u)} Z`, c) + circ(ex, ey - 36 * u, 7 * u, c) + path(`M${f(ex - 7 * u)} ${f(ey - 38 * u)} Q${f(ex)} ${f(ey - 48 * u)} ${f(ex + 7 * u)} ${f(ey - 38 * u)} L${f(ex + 14 * u)} ${f(ey - 37 * u)} L${f(ex + 7 * u)} ${f(ey - 35 * u)} Z`, c) ;
  arm += rect(ex + 26 * u, ey - 26 * u, 34 * u, 20 * u, c) + rect(ex + 60 * u, ey - 22 * u, 12 * u, 12 * u, c) + circ(ex + 34 * u, ey - 36 * u, 9 * u, c) + circ(ex + 52 * u, ey - 36 * u, 9 * u, c);
  b += `<g>${arm}<animateTransform attributeName="transform" type="rotate" values="-6 ${f(px)} ${f(py)};9 ${f(px)} ${f(py)};-6 ${f(px)} ${f(py)}" dur="11s" repeatCount="indefinite"/></g>`;
  return b;
}
function bigWheel(cx, cy, r, c, lightsCol) {
  let wh = circ(cx, cy, r, "none", `stroke="${c}" stroke-width="7"`) + circ(cx, cy, r * .93, "none", `stroke="${c}" stroke-width="2.4"`);
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; wh += strk(`M${cx} ${cy} L${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`, c, 2.4); }
  for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16, col = pick(lightsCol); wh += circ(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.5, col, `class="tw" style="${dl()}"`); }
  let gond = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; gond += path(`M${f(cx + r * Math.cos(a) - 16)} ${f(cy + r * Math.sin(a) + 4)} h32 v18 q-16 10 -32 0 Z`, c); }
  return strk(`M${cx - r * .7} ${cy + r + 90} L${cx} ${cy} L${cx + r * .7} ${cy + r + 90}`, c, 12) + g("spin", wh, "animation-duration:70s") + gond + circ(cx, cy, 16, c);
}
const tentP = (x, y, w, h, c, stripe) => { let s = path(`M${x} ${y} Q${x + w * .5} ${y - h * 1.1} ${x + w} ${y} Z`, c); for (let k = 1; k < 6; k++) s += strk(`M${f(x + w * .5)} ${f(y - h * .55)} L${f(x + w * k / 6)} ${y}`, stripe, 3); s += path(`M${x} ${y} ` + Array.from({ length: 8 }, (_, k) => `Q${f(x + w * (k + .5) / 8)} ${y + 14} ${f(x + w * (k + 1) / 8)} ${y}`).join(" ") + " Z", c) + rect(x + 6, y, w - 12, h * .7, c) + rect(x + w * .38, y + h * .15, w * .24, h * .55, "#ffd27a", 'opacity=".55"') + strk(`M${x + w * .5} ${y - h * .55} L${x + w * .5} ${y - h * .8}`, c, 3) + path(`M${x + w * .5} ${y - h * .8} l22 6 l-22 6 Z`, stripe, 'class="sway"'); return s; };
// ================= venues =================
// each: sky stops, tones far→near, layers: [depth, toneIndex, fn(tone)]
const V = [];
V.push({ name:"Paris", sky:["#140c38", "#3d2264", "#a6457a", "#f29a6b"],
 tones:["#a3638a", "#6f3f74", "#432753", "#26163a", "#140b22"],
 blurb:"Dusk over mansard roofs. The cobblestones are wired, the café has a DJ booth, and the iron tower fires lasers into the clouds.",
 sky2: () => { let s = ""; for (let i = 0; i < 70; i++) s += circ(rr(0, W), rr(0, 330), rr(.8, 2.2), "#fff", `class="tw" style="${dl()}" opacity=".8"`); s += glow(1980, 140, 70, "#ffe9c4", .35) + circ(1980, 140, 40, "#ffe9c4") + circ(1998, 128, 36, "#3d2264"); for (let i = 0; i < 5; i++) s += cloudS(rr(0, W), rr(150, 330), rr(1, 1.8), "#c0679a", .55); return s; },
 layers:[
 [.2, 0, t => { let s = rolling(600, 20, 10, t); for (let x = -40; x < W; x += rr(40, 120)) s += rect(x, 640 - rr(60, 180), rr(50, 120), 300, t); s += ell(520, 470, 60, 50, t) + rect(460, 470, 120, 200, t) + rect(514, 400, 12, 30, t);
   const bx = 1240, base = 760; let tw = eiffel(bx, base, 720, "#1f0d2a");
   tw += beam(bx, base - 734, 760, 50, "#39ff14", .22, "sweep", "transform-origin:50% 0;animation-duration:9s") + beam(bx, base - 734, 760, 40, "#00e5ff", .22, "sweep", "transform-origin:50% 0;animation-duration:7s;animation-direction:alternate-reverse");
   return s + tw; }],
 [.5, 1, t => { let s = mist(380, "#f29a6b", .35), x = -30;
   while (x < W) { if (x >= 900 && x < 1540) { x = 1540; continue; } let w = rr(170, 260); if (x < 900 && x + w > 900) w = 900 - x; const h = rr(200, 290), y = 730 - h; s += rect(x, y, w, h, t) + path(`M${x - 6} ${y} L${x + 16} ${y - 70} L${x + w - 16} ${y - 70} L${x + w + 6} ${y} Z`, t);
     for (let i = 0; i < 3; i++) s += rect(x + 26 + i * (w - 52) / 3, y - 58, 22, 30, t) + lit(x + 29 + i * (w - 52) / 3, y - 52, 16, 22, "#ffcf7a", .5);
     s += grid(x + 10, y + 18, w - 20, h - 110, ri(3, 4), 4, "#ffcf7a", .5, .45, .55, .2); for (let r = 0; r < 4; r++) s += rect(x + 10, y + 18 + (r + .8) * (h - 110) / 4, w - 20, 3, "#26163a");
     x += w; }
   s += neon(415, 594, 30, "LE BEAT", "#ff4fd8") + neon(1405, 584, 26, "DISCO NOIR", "#39ff14") + easter(905, 452, 11);
   return s; }],
 [.85, 3, t => { let s = rect(-20, 718, W + 40, 200, t); for (let y = 726; y < H; y += 16) for (let x = (y / 16 % 2) * 16; x < W; x += 32) s += ell(x, y, 13, 5, "#ffffff08");
   s += glow(1190, 640, 200, "#ff4fd8", .25) + rect(1040, 610, 300, 110, t) + rect(1050, 620, 280, 4, "#00e5ff", 'class="tw"') + neon(1190, 676, 28, "DJ ★ LUMIÈRE", "#00e5ff", "tw");
   s += fig(1190, 612, 1.5, t, { phones: true, phc: "#ff4fd8", pose: "up", cls: "bob", hat: "cap" });
   for (const sx of [985, 1395]) s += rect(sx - 32, 540, 64, 180, t) + g("pulse", circ(sx, 590, 22, "#ffffff14"), "") + g("pulse", circ(sx, 660, 26, "#ffffff14"), "animation-delay:-.3s");
   s += fig(870, 720, 1.2, t, { pose: "up", hat: "none" }) + rect(842, 630, 2, 90, "#ffffff40") + rect(898, 630, 2, 90, "#ffffff40") + rect(842, 630, 58, 2, "#ffffff40");
   for (const cx of [180, 480, 1700, 2040]) s += strk(`M${cx} 790 L${cx} 690`, t, 4) + path(`M${cx - 80} 694 Q${cx} 630 ${cx + 80} 694 Z`, t) + glow(cx, 700, 40, "#ffcf7a", .3) + rect(cx - 30, 740, 60, 6, t) + fig(cx - 52, 800, 1, t, { pose: "hip" }) + fig(cx + 54, 800, 1, t, { pose: "down", dress: R() < .5 });
   s += fig(640, 800, 1.2, t, { ins: "accordion", cls: "bob" }) + rect(632, 722, 18, 5, "#39ff14") + glow(641, 724, 14, "#39ff14", .6);
   s += crowd(1450, 1660, 810, 10, 1.05, t, { bob: .9, poses: ["up", "one", "up"] }) + crowd(740, 990, 820, 6, 1.05, t, { bob: .9, poses: ["up", "one"] });
   for (const lx of [300, 2200]) s += strk(`M${lx} 880 L${lx} 640 Q${lx} 610 ${lx + 30} 600`, t, 7) + glow(lx + 34, 606, 46, "#ffe08a", .5, "tw") + circ(lx + 34, 606, 9, "#ffe08a");
   return s; }],
 [1, 4, t => crowd(-20, 700, 900, 9, 1.35, t, { bob: .6, ins: ["none", "none", "phone"] }) + crowd(1500, 2420, 900, 10, 1.35, t, { bob: .6, ins: ["none", "phone"] }) + fig(560, 900, 1.4, t, { hat: "top", ins: "baton", pose: "one" }) + g("fly", rect(0, 130, 60, 10, t) + strk("M8 124 L52 124", t, 2) + ell(30, 120, 24, 3, t) + rect(10, 140, 40, 8, "#e0a95a") , "animation-duration:44s") + g("drive", fig(0, 892, 1.5, t, { pose: "hip", hat: "cap" }) + ell(0, 896, 40, 6, "#00e5ff", 'opacity=".8"') + glow(0, 896, 40, "#00e5ff", .5), "animation-duration:30s;animation-delay:-8s")] ]});

V.push({ name:"Jamaica", sky:["#ff6f4f", "#ff9a5a", "#ffc46b", "#ffe3a3"],
 tones:["#d78a76", "#b35e6c", "#7d3a5e", "#4b2147", "#2a1230"],
 blurb:"Late sun on the Blue Mountains, a sound system the size of a house, and a beach that never runs out of bass.",
 sky2: () => glow(1500, 470, 260, "#fff1a8", .55) + circ(1500, 470, 120, "#fff4c2") + cloudS(400, 180, 1.4, "#ffc09a", .7) + cloudS(1950, 140, 1.2, "#ffc09a", .7),
 layers:[
 [.15, 0, t => ridge([[-40, 470], [300, 380], [620, 450], [900, 350], [1250, 440], [1600, 340], [2000, 430], [2440, 370]], t)],
 [.3, 1, t => ridge([[-40, 520], [400, 450], [800, 500], [1200, 455], [1700, 510], [2440, 470]], t) + rect(-20, 540, W + 40, 200, "#f08a6a") + rect(-20, 540, W + 40, 200, "#ffd08a", 'opacity=".35"') + g("bobs", (() => { let b = path("M1640 512 L1690 560 L2262 560 L2292 506 Z", "#f6efe8") + rect(1676, 540, 600, 8, "#1f3a6a");
     for (const [x0, x1, y, h] of [[1700, 2250, 466, 46], [1740, 2210, 436, 30], [1790, 2160, 410, 26], [1850, 2090, 390, 20]]) { b += rect(x0, y, x1 - x0, h, "#f6efe8"); for (let x = x0 + 10; x < x1 - 10; x += 14) b += rect(x, y + h * .35, 8, h * .3, "#3a5a8a", 'opacity=".8"'); }
     for (let x = 1720; x < 2240; x += 22) b += circ(x, 526, 3, "#3a5a8a");
     for (let x = 1760; x < 2200; x += 60) b += ell(x, 506, 18, 6, "#ff8a1a");
     b += poly([[2070, 390], [2130, 390], [2120, 330], [2084, 330]], "#c8102e") + rect(2084, 326, 36, 10, "#1a1a22") + strk("M1780 410 L1780 360", "#e8e0d8", 3) + smoke(2102, 316, 3, "#ffffff", .25, 14);
     return b; })(), "animation-duration:6s") + Array.from({ length: 7 }, (_, k) => g("wave", strk(`M0 ${560 + k * 24} ` + Array.from({ length: 30 }, (_, i) => `Q${i * 80 + 40} ${560 + k * 24 + (i % 2 ? 4 : -4)} ${i * 80 + 80} ${560 + k * 24}`).join(" "), "#fff4d6", 1.6, 'opacity=".55"'), dl())).join("") + rect(1440, 540, 120, 200, "#fff1a8", 'opacity=".35"')
   + [[500, "OFF-BEAT"], [1150, "IRIE"], [1900, "SKANK"]].map(([bx, nm]) => g("bobs", path(`M${bx - 70} 610 L${bx + 70} 610 L${bx + 50} 636 L${bx - 50} 636 Z`, t) + strk(`M${bx} 610 L${bx} 540`, t, 3) + path(`M${bx} 545 L${bx + 40} 596 L${bx} 596 Z`, t) + tx(bx, 630, 12, nm, "#ffd08a"), dl())).join("")],
 [.6, 2, t => { let s = mist(400, "#ffe3a3", .25) + rect(-20, 700, W + 40, 260, t);
   for (let x = 40; x < W; x += rr(260, 380)) s += rect(x, 570, 170, 140, t) + path(`M${x - 16} 572 L${x + 85} 512 L${x + 186} 572 Z`, t) + lit(x + 16, 598, 36, 30, "#ffd27a", .9) + lit(x + 120, 598, 36, 30, "#ffd27a", .9) + glow(x + 85, 620, 50, "#ffd27a", .2);
   for (const px of [200, 760, 1300, 1820, 2300]) s += palm(px, 760, rr(300, 380), t, rr(-40, 40));
   s += lights(0, 1200, 520, 60, ["#ff4d4d", "#ffd23f", "#2ee59d"], 28) + lights(1200, 2400, 520, 60, ["#ff4d4d", "#ffd23f", "#2ee59d"], 28);
   return s; }],
 [.9, 3, t => { let s = "";
   s += glow(1190, 590, 280, "#ffd23f", .2) + rect(980, 420, 420, 330, t);
   for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const cx = 1054 + c * 136, cy = 479 + r * 106; s += rect(cx - 62, cy - 47, 124, 96, pick(["#3a1c3c", "#43203f"])) + rect(cx - 62, cy + 45, 124, 4, pick(["#ff4d4d", "#ffd23f", "#2ee59d"])) + g("pulse", circ(cx, cy, 34, "#2a1230") + circ(cx, cy, 12, "#4b2147"), `animation-delay:-${(r + c) * .12}s`); }
   s += easter(1135, 466, 12) + neon(1190, 412, 28, "BASS QUAKE HI-FI", "#ffd23f", "tw");
   s += path("M990 480 Q1040 540 1094 480 L1094 486 Q1040 548 990 486 Z", "#2ee59d");
   s += rect(1430, 690, 150, 60, t) + g("bob", ell(1505, 652, 34, 20, t) + ell(1536, 626, 12, 14, t) + strk("M1528 614 L1520 594 M1542 614 L1552 594", t, 3) + strk("M1520 624 Q1535 604 1550 624", "#ff4d4d", 4) + strk("M1480 668 L1476 690 M1528 668 L1532 690", t, 4));
   s += fig(1200, 860, 1.5, t, { hat: "dread", phones: true, phc: "#ffd23f", pose: "up", cls: "bob" });
   s += crowd(420, 960, 850, 12, 1.2, t, { bob: .9, ins: ["none", "none", "bass", "drum"], hats: ["dread", "none", "afro", "cap", "bun"], poses: ["up", "one", "down", "hip"] }) + crowd(1620, 2200, 850, 12, 1.2, t, { bob: .9, ins: ["none", "none", "guitar"], hats: ["dread", "none", "afro", "cap"], poses: ["up", "one", "hip"] });
   return s; }],
 [1, 4, t => crowd(-20, 400, 905, 7, 1.4, t, { bob: .8, hats: ["dread", "afro", "cap", "none"] }) + crowd(1700, 2420, 905, 9, 1.4, t, { bob: .8, ins: ["none", "drum"], hats: ["dread", "afro", "cap"] }) + rect(560, 836, 140, 40, t) + [0, 1, 2, 3].map(k => rect(570 + k * 32, 828, 20, 10, "#f5e6c8")).join("") + fig(540, 905, 1.2, t, { pose: "hip", hat: "cap" }) + fig(720, 905, 1.2, t, { pose: "one", hat: "dread" }) + path("M120 650 Q220 730 320 650 L320 656 Q220 740 120 656 Z", "#ff4d4d") + strk("M120 650 L120 905 M320 650 L320 905", t, 8) + Array.from({ length: 3 }, (_, i) => g("fly", g("bob", ell(0, 170 + i * 40, 16, 7, t) + path(`M-4 ${170 + i * 40} L-20 ${154 + i * 40} L-8 ${172 + i * 40} Z`, t) + rect(10, 166 + i * 40, 8, 3, "#ff4d4d")), `animation-duration:${30 + i * 7}s;animation-delay:-${i * 9}s`)).join("")] ]});

V.push({ name:"New York", sky:["#3a8bd6", "#78b8ea", "#cde7f6"],
 tones:["#9cb2c9", "#6f84a0", "#4a3a34", "#2a2226", "#141012"],
 blurb:"Down the stairs, past the turnstiles, onto a platform that smells like brakes and pretzels. A band has claimed the middle of the platform, the trains keep roaring through, and up on the street the cabs are honking along.",
 sky2: () => glow(300, 70, 100, "#fffbe6", .6) + circ(300, 70, 34, "#fffbe6") + cloudS(1100, 70, 1, "#ffffff", .85) + cloudS(1900, 50, .9, "#ffffff", .8),
 layers:[
 [.12, 0, t => { let s = ""; for (let x = -20; x < W; x += rr(40, 90)) { const h = rr(70, 170); s += rect(x, 230 - h, rr(40, 80), h, t); }
   s += rect(1440, 30, 100, 200, t) + rect(1460, 0, 60, 40, t) + rect(1486, -40, 8, 50, t) + rect(1780, 40, 90, 190, t) + [0, 1, 2].map(k => path(`M${1790 + k * 10} ${40 - k * 24} Q1825 ${4 - k * 24} ${1860 - k * 10} ${40 - k * 24} Z`, t)).join("");
   return s; }],
 [.35, 1, t => { let s = rect(-20, 200, W + 40, 40, "#8a4a3b");
   for (let x = -20; x < W; x += rr(180, 240)) s += rect(x, 160, rr(170, 230), 40, "#8a4a3b") + grid(x + 10, 166, 160, 30, 4, 1, "#cfe8f6", .6, .5, .6, 0);
   s += rect(-20, 228, W + 40, 10, "#9a9498") + rect(-20, 238, W + 40, 22, "#5a5458");
   for (let k = 0; k < 3; k++) s += g(k % 2 ? "driveL" : "drive", `<g transform="translate(0 -560) scale(.6)">` + path("M0 1300 L30 1300 L52 1270 L118 1270 L140 1300 L170 1300 L170 1346 L0 1346 Z", "#ffc400") + circ(34, 1348, 16, "#1b1418") + circ(136, 1348, 16, "#1b1418") + rect(58, 1276, 28, 20, "#33424d") + rect(92, 1276, 22, 20, "#33424d") + `</g>`, `animation-delay:-${k * 7}s;animation-duration:${16 + k * 4}s`);
   for (const mx of [700, 1900]) s += rect(mx - 8, 190, 16, 40, "#ff7a1a") + rect(mx - 8, 198, 16, 5, "#fff") + smoke(mx, 186, 3, "#fff", .55, 16);
   // earth & pipes between street and station
   s += rect(-20, 260, W + 40, 46, "#3a2a24") + strk("M-20 276 L2440 276", "#6a4a3a", 6) + strk("M-20 292 L2440 292", "#2a6a5a", 4);
   return s; }],
 [.6, 2, t => { let s = rect(-20, 306, W + 40, 420, "#e8e2d2");
   for (let y = 306; y < 726; y += 14) s += rect(-20, y, W + 40, 1.4, "#c9c2b0");
   for (let x = -20; x < W; x += 28) s += rect(x, 306, 1.4, 420, "#d6cfbc");
   s += rect(-20, 400, W + 40, 34, "#2a6a5a") + Array.from({ length: 90 }, (_, k) => rect(k * 28, 404 + (k % 2) * 14, 14, 12, pick(["#d9a441", "#b23a3a", "#e8e2d2"]))).join("");
   for (const [x, c] of [[300, "#ff4d6d"], [520, "#3ab0ff"], [1500, "#ffd23f"], [1720, "#2ee59d"], [2100, "#a86bff"]]) s += rect(x, 460, 140, 90, "#1b1418") + rect(x + 6, 466, 128, 78, c, 'opacity=".85"');
   for (const [x, cols] of [[900, ["#ee352e", "#00933c"]], [1300, ["#fccc0a", "#0039a6"]]]) s += strk(`M${x} 306 L${x} 340`, "#1b1418", 2) + rect(x - 40, 340, 80 + cols.length * 0, 34, "#1b1418") + cols.map((c, k) => circ(x - 14 + k * 28, 357, 11, c)).join("");
   // far track train rushing through
   s += rect(-20, 600, W + 40, 126, "#2a2226");
   s += g("train", [0, 1, 2, 3, 4].map(i => rect(i * 250, 580, 240, 120, "#b8c0c6") + Array.from({ length: 5 }, (_, k) => rect(i * 250 + 18 + k * 44, 600, 30, 40, "#fff5c8")).join("") + rect(i * 250, 660, 240, 8, "#7a2a6a") + (i === 2 ? easter(i * 250 + 200, 680, 10, 42) : "")).join("") + glow(1250, 640, 50, "#fff5c8", .6), "animation-duration:11s");
   return s; }],
 [.85, 3, t => { let s = rect(-20, 726, W + 40, 120, "#6e6862") + rect(-20, 830, W + 40, 16, "#ffd23f");
   for (let x = -20; x < W; x += 60) s += rect(x, 830, 30, 16, "#e8b800");
   // ceiling with fluorescent tubes
   s += rect(-20, 306, W + 40, 26, "#1b1418");
   for (let x = 40; x < W; x += 260) s += rect(x, 332, 120, 8, "#f2fff4", `class="${R() < .3 ? "flick" : ""}" style="${dl()}"`) + glow(x + 60, 340, 60, "#e8fff0", .3);
   // I-beam columns
   for (let x = 120; x < W; x += 340) s += rect(x, 332, 30, 500, "#2f5f74") + rect(x - 8, 332, 46, 8, "#2f5f74") + rect(x - 8, 820, 46, 10, "#2f5f74") + Array.from({ length: 10 }, (_, k) => circ(x + 15, 360 + k * 48, 2.4, "#5a8aa0")).join("");
   // upside-down dancer on a column
   s += g("swing", `<g transform="translate(1480 470) rotate(180)">${fig(0, 0, 1.15, t, { pose: "up", hat: "cap" })}</g>`, "transform-origin:50% 0;animation-duration:1.8s");
   // stairs up to street
   s += path("M2160 306 L2400 306 L2400 726 L2240 726 Z", "#3a3236"); for (let k = 0; k < 14; k++) s += rect(2170 + k * 6, 320 + k * 29, 230 - k * 6, 6, "#55494f");
   s += glow(2320, 300, 80, "#fffbe6", .4);
   // turnstiles
   for (let k = 0; k < 3; k++) s += rect(1960 + k * 60, 760, 26, 70, "#9aa0a8") + strk(`M${1973 + k * 60} 780 L${2003 + k * 60} 770 M${1973 + k * 60} 790 L${2003 + k * 60} 800`, "#9aa0a8", 3);
   // the band, mid-platform
   s += glow(1000, 760, 260, "#ffd27a", .25);
   s += fig(900, 830, 1.5, t, { ins: "guitar", hat: "short", pose: "play", cls: "bob", st: dl() }) + fig(1100, 830, 1.5, t, { ins: "sax", acc: "#ffd23f", pose: "horn", hat: "cap", cls: "bob", st: dl() }) + fig(1260, 830, 1.5, t, { ins: "bass", hat: "afro", pose: "play", cls: "bob", st: dl() });
   s += fig(1000, 830, 1.3, t, { hat: "cap", pose: "play", cls: "bob" }) + rect(970, 790, 22, 32, "#ff7a1a") + rect(1004, 790, 22, 32, "#ff7a1a") + rect(1030, 804, 20, 26, "#5a8aa0") + ell(1048, 790, 16, 4, "#c0c4c8");
   s += path("M820 830 L900 830 L896 812 L824 812 Z", "#1b1418") + [0, 1, 2, 3, 4].map(k => circ(836 + k * 12, 822, 3.4, "#d9b44a")).join("");
   s += crowd(-20, 760, 830, 10, 1.15, t, { bob: .2, ins: ["none", "phone", "none"], poses: ["down", "hip"] }) + crowd(1380, 1900, 830, 8, 1.15, t, { bob: .3, ins: ["none", "phone"], poses: ["down", "hip", "one"] });
   s += fig(620, 830, 1.15, t, { pose: "down", hat: "short", lean: -3 }) + rect(632, 760, 4, 4, "#fff");
   s += rect(1660, 790, 120, 12, "#5a4a3a") + strk("M1670 802 L1670 830 M1770 802 L1770 830", "#5a4a3a", 4);
   return s; }],
 [1, 4, t => { let s = rect(-20, 846, W + 40, 70, "#1b1414");
   for (const y of [868, 892]) s += rect(-20, y, W + 40, 5, "#8a8488");
   for (let x = 0; x < W; x += 40) s += rect(x, 858, 26, 6, "#3a2e2a");
   s += g("driveL", ell(0, 862, 14, 6, "#3a3236") + strk("M-14 862 Q-30 856 -38 868", "#3a3236", 2) + path("M12 860 L46 848 L46 872 Z", "#ffc46b") + circ(34, 860, 3, "#D9452B"), "animation-duration:30s");
   s += crowd(-20, 260, 905, 4, 1.4, t, { bob: .2, poses: ["down", "hip"] }) + crowd(2160, 2420, 905, 4, 1.4, t, { bob: .2, poses: ["down"] });
   return s; }] ]});

V.push({ name:"Ireland", sky:["#8fb9cf", "#c4dcdc", "#ece6cc"],
 tones:["#a9bfa6", "#6f9a6c", "#5a3a24", "#2a170c", "#140b06"],
 blurb:"A low-beamed pub with round windows onto fields of wildflowers, a session going in the corner, and regulars up on the tables belting Danny Boy at the top of their lungs.",
 sky2: () => `<g opacity=".35">${["#e63946", "#f4a261", "#ffd166", "#06d6a0", "#3a86ff", "#8338ec"].map((c, i) => `<path d="M300 760 A900 700 0 0 1 2100 760" fill="none" stroke="${c}" stroke-width="20" transform="translate(0 ${i * 20})"/>`).join("")}</g>` + Array.from({ length: 6 }, () => cloudS(rr(0, W), rr(90, 260), rr(1, 1.8), "#fbfbf6", .9)).join(""),
 layers:[
 [.15, 0, t => ridge([[-40, 400], [400, 340], [800, 390], [1200, 330], [1650, 385], [2050, 340], [2440, 380]], t) + path("M1700 372 L1700 300 L1714 300 L1714 314 L1730 314 L1730 296 L1746 296 L1746 318 L1780 318 L1780 380 Z", t)],
 [.4, 1, t => { let s = ridge([[-40, 450], [500, 410], [1000, 445], [1500, 400], [2000, 440], [2440, 415]], t);
   const FL = ["#c77dff", "#ffd23f", "#e63946", "#7aa7ff", "#fff6e0", "#ff8fab"];
   for (let i = 0; i < 18; i++) { const x = rr(-40, W), y = rr(430, 560); s += strk(`M${f(x)} ${f(y)} Q${f(x + 110)} ${f(y - 10)} ${f(x + rr(160, 280))} ${f(y + rr(-15, 15))}`, "#4f7d4f", 5); }
   for (let d = 0; d < 60; d++) { const cx = rr(-40, W + 40), cy = rr(445, 580), c = pick(FL), n = ri(40, 70), sp = rr(70, 170);
     for (let k = 0; k < n; k++) s += circ(cx + rr(-sp, sp), cy + rr(-sp * .2, sp * .2), rr(3.5, 8), c); }
   for (const [cx, cy] of [[300, 440], [1150, 430], [2150, 440]]) s += rect(cx, cy, 80, 40, "#f3efe6") + path(`M${cx - 8} ${cy + 2} Q${cx + 40} ${cy - 32} ${cx + 88} ${cy + 2} Z`, "#b7924a");
   for (let i = 0; i < 7; i++) { const x = rr(0, W), y = rr(470, 560); s += g("bobs", ell(x, y, 11, 7, "#f4f1e6") + circ(x + 10, y - 2, 4, "#2b2d33"), dl()); }
   return s + rect(-40, 600, W + 80, 320, "#4f7d4f"); }],
 [.8, 2, t => { let s = "";
   const holes = [[430, 370, 190], [1970, 370, 190]];
   s += path(`M-80 -80 H2480 V980 H-80 Z ` + holes.map(([x, y, r]) => `M${x - r} ${y} A${r} ${r} 0 1 0 ${x + r} ${y} A${r} ${r} 0 1 0 ${x - r} ${y} Z`).join(" "), t, 'fill-rule="evenodd"');
   for (const [x, y] of [[640, 260], [950, 230], [1450, 230], [1760, 260], [2250, 250]]) s += glow(x, y + 60, 170, "#ffb347", .28);
   s += glow(1200, 700, 260, "#ff8a3d", .35);
   for (const [x, y, r] of holes) s += circ(x, y, r, "none", 'stroke="#2a170c" stroke-width="26"') + strk(`M${x} ${y - r} L${x} ${y + r} M${x - r} ${y} L${x + r} ${y}`, "#2a170c", 10) + rect(x - r - 20, y + r - 6, 2 * r + 40, 22, "#3d2414") + [0, 1, 2].map(k => g("", path(`M${x - 90 + k * 70} ${y + r - 6} q-6 -30 6 -44 q12 14 6 44 Z`, "#2f5a35") + circ(x - 84 + k * 70, y + r - 54, 9, pick(["#e63946", "#ffd23f", "#c77dff"])))).join("");
   s += path(`M-80 -80 H2480 V60 Q1800 120 1200 96 Q600 120 -80 60 Z`, "#2a170c") + strk("M-80 70 Q600 130 1200 106 Q1800 130 2480 70", "#3d2414", 12);
   for (const px of [770, 1640]) s += path(`M${px - 22} 100 Q${px - 30} 460 ${px - 24} 820 L${px + 24} 820 Q${px + 30} 460 ${px + 22} 100 Z`, "#2a170c");
   for (const [x, y] of [[640, 260], [950, 230], [1450, 230], [1760, 260], [2250, 250]]) s += strk(`M${x} 100 L${x} ${y - 20}`, "#2a170c", 3) + path(`M${x - 16} ${y - 20} L${x + 16} ${y - 20} L${x + 12} ${y + 22} L${x - 12} ${y + 22} Z`, "#2a170c") + rect(x - 9, y - 14, 18, 30, "#ffd27a", `class="flick" style="${dl()};animation-duration:${rr(3, 7).toFixed(1)}s"`) + glow(x, y, 40, "#ffd27a", .6);
   // fireplace
   s += path("M1110 100 L1110 560 L1040 600 L1040 820 L1360 820 L1360 600 L1290 560 L1290 100 Z", "#6b5a4a");
   for (let i = 0; i < 26; i++) { const y = rr(130, 800), w = y < 580 ? 80 : 140; s += ell(1200 + rr(-w, w), y, rr(14, 24), rr(8, 12), "#7d6b58"); }
   s += path("M1100 820 L1100 690 Q1200 610 1300 690 L1300 820 Z", "#120a05") + glow(1200, 780, 90, "#ff8a3d", .7);
   for (const [x, h, c] of [[1160, 70, "#ff6b2b"], [1200, 100, "#ffb347"], [1240, 76, "#ff6b2b"], [1185, 50, "#ffe08a"], [1220, 56, "#ffe08a"]]) s += g("flame", path(`M${x - 18} 812 Q${x - 14} ${812 - h * .6} ${x} ${812 - h} Q${x + 14} ${812 - h * .6} ${x + 18} 812 Z`, c), `${dl()};animation-duration:${rr(.4, .9).toFixed(2)}s`);
   s += rect(1140, 806, 120, 14, "#2a170c") + rect(1010, 590, 380, 24, "#3d2414");
   s += ell(1300, 584, 22, 10, "#1b1b1b") + [0, 1, 2, 3].map(k => circ(1286 + k * 9, 574, 5, "#ffd166")).join("") + [0, 1, 2].map(k => rect(1060 + k * 34, 540 + (k % 2) * 10, 16, 50 - (k % 2) * 10, pick(["#2f5a35", "#5a3a22", "#3d2414"]))).join("") + circ(1200, 470, 54, "#c9b38a") + circ(1200, 470, 46, "#a8875a") + strk("M1180 460 L1222 488", "#3d2414", 4);
   // shelves of bottles
   for (const y of [300, 430]) { s += rect(810, y, 200, 12, "#3d2414"); for (let k = 0; k < 7; k++) s += rect(820 + k * 27, y - rr(34, 52), 14, 52, pick(["#2f5a35", "#5a3a22", "#7a4a20", "#3a5a6a"])).replace(/y="[^"]*"/, `y="${y - 44}"`); }
   // round green door
   s += path("M1420 820 L1420 660 A80 80 0 0 1 1580 660 L1580 820 Z", "#2f5a35") + circ(1500, 660, 80, "none", 'stroke="#3d2414" stroke-width="12"') + strk("M1420 660 L1420 820 M1580 660 L1580 820", "#3d2414", 12) + circ(1500, 720, 9, "#d4a840") + easter(1500, 640, 10);
   // floor
   s += rect(-80, 820, W + 160, 160, "#3a2414") + [0, 1, 2].map(k => strk(`M-80 ${846 + k * 30} L2480 ${846 + k * 30}`, "#2a170c", 2)).join("");
   s += ell(1340, 838, 40, 13, "#1e1109") + circ(1372, 828, 10, "#1e1109");
   // session band in the corner
   const B = "#1e1109";
   s += rect(120, 800, 620, 22, "#2a170c") + fig(230, 800, 1.7, B, { ins: "guitar", pose: "play", cls: "bob", st: dl(), hat: "cap" });
   ["fiddle", "drum", "whistle", "accordion"].forEach((it, i) => s += fig(360 + i * 105, 800, 1.7, B, { ins: it, pose: "play", cls: "bob", st: dl(), hat: pick(["cap", "short", "none"]) }));
   // bar
   s += fig(2060, 700, 1.3, B, { pose: "down", hat: "short" }) + fig(2300, 700, 1.25, B, { pose: "hip", hat: "bun" });
   s += [0, 1].map(k => ell(1690, 760 - k * 64, 34, 30, "#4a2e1c") + strk(`M1658 ${750 - k * 64} L1722 ${750 - k * 64} M1658 ${772 - k * 64} L1722 ${772 - k * 64}`, "#2a170c", 4)).join("");
   s += rect(1740, 640, 720, 180, "#2a170c") + rect(1730, 630, 740, 18, "#4a2e1c");
   for (let k = 0; k < 5; k++) s += rect(1810 + k * 34, 584, 8, 46, "#c9a55a") + rect(1806 + k * 34, 574, 16, 12, "#1e1109");
   s += fig(1880, 860, 1.35, B, { pose: "hip", hat: "cap" }) + fig(2220, 860, 1.35, B, { pose: "one", hat: "none", cls: "bob", st: dl() });
   return s; }],
 [1, 4, t => { let s = "";
   const pint = (x, y, u) => rect(x - 5 * u, y - 14 * u, 10 * u, 14 * u, "#c8781e") + rect(x - 5 * u, y - 16 * u, 10 * u, 4 * u, "#fff6e0");
   const note = (x, y) => g("rise", ell(x, y, 9, 7, "#ffd27a", `transform="rotate(-20 ${x} ${y})"`) + strk(`M${x + 8} ${y - 2} L${x + 8} ${y - 34} Q${x + 18} ${y - 26} ${x + 22} ${y - 16}`, "#ffd27a", 3), `animation-duration:${rr(3, 5).toFixed(1)}s;${dl()}`);
   const TY = 740, table = (x, w) => rect(x - w / 2, TY, w, 22, t) + strk(`M${x - w / 2 + 24} ${TY + 20} L${x - w / 2 + 16} 940 M${x + w / 2 - 24} ${TY + 20} L${x + w / 2 - 16} 940`, t, 16);
   s += table(640, 340) + table(1200, 360) + table(1760, 340);
   const u = 2.3;
   s += g("bob", fig(630, TY, u, t, { pose: "one", lean: -5, hat: "cap" }), dl());
   s += fig(1200, TY, 2.4, t, { pose: "up", lean: -4, hat: "short", cls: "bob", st: dl() });
   s += g("bob", fig(1720, TY, u, t, { pose: "one", lean: 5, hat: "none" }), dl()) + fig(1810, TY, 2.15, t, { pose: "up", hat: "pony", cls: "bob", st: dl() });
   for (const [x, y] of [[600, 520], [680, 470], [1180, 490], [1250, 440], [1740, 500], [1820, 460]]) s += note(x, y);
   const cs = crowd(-40, 2440, 985, 16, 2.3, t, { bob: .7, poses: ["one", "up", "down", "one", "hip"], hats: ["cap", "short", "none", "bun", "top"] });
   s += cs;
   return s; }] ]});
V.push({ name:"Hollywood film sets", sky:["#0b1030", "#1a2052", "#352f6e"],
 tones:["#6a5a9a", "#463c7c", "#2c2558", "#191539", "#0b0920"],
 blurb:"Everything here is fake and proud of it: a plywood saloon, a moon on a rope, klieg lights, and a diva who brought her own spotlight.",
 sky2: () => { let s = ""; for (let x = 0; x < W; x += 400) s += rect(x, 0, 2, H, "#ffffff14"); s += g("swing", strk("M1400 0 L1400 150", "#c9b99a", 2) + glow(1400, 200, 120, "#f6e8b1", .3) + circ(1400, 200, 70, "#f6e8b1") + circ(1380, 188, 12, "#e2d28d") + circ(1424, 222, 9, "#e2d28d")); return s; },
 layers:[
 [.2, 0, t => path("M0 640 L300 400 L520 560 L800 380 L1100 560 L1400 420 L1700 580 L2000 400 L2400 620 L2400 720 L0 720 Z", "#8a4a5a") + Array.from({ length: 8 }, (_, k) => rect(k * 300, 380, 2, 340, "#0003")).join("") + rect(0, 640, W, 90, "#6a3a4a")],
 [.55, 1, t => { let s = mist(300, "#352f6e", .25);
   s += rect(300, 360, 520, 340, t) + rect(300, 330, 520, 50, t) + tx(560, 368, 34, "SALOON", "#ffd27a") + rect(470, 520, 170, 180, "#191539") + rect(340, 420, 100, 80, "#ffd27a") + rect(680, 420, 100, 80, "#ffd27a") + glow(390, 460, 60, "#ffd27a", .3) + glow(730, 460, 60, "#ffd27a", .3);
   s += strk("M820 360 L900 700 M820 520 L900 700", t, 7);
   s += ell(1250, 520, 190, 48, t) + ell(1250, 492, 90, 46, "#9fd3ff55") + Array.from({ length: 5 }, (_, i) => circ(1110 + i * 70, 534, 8, "#ffd23f", `class="tw" style="animation-delay:-${i * .3}s"`)).join("") + rect(1180, 566, 140, 134, t) + tx(1250, 650, 18, "PROP #42", "#ffd27a");
   s += rect(1580, 640, 70, 60, t) + palm(1615, 640, 200, t, 0);
   
   s += rect(-20, 90, W + 40, 24, "#0b0920");
   for (const lx of [400, 1000, 1600, 2100]) s += beam(lx, 120, 760, 140, "#fff1c2", .3) + rect(lx - 26, 106, 52, 40, "#0b0920");
   return s; }],
 [.9, 3, t => { let s = rect(-20, 720, W + 40, 220, t) + rect(-20, 800, W + 40, 8, "#463c7c") + rect(-20, 830, W + 40, 8, "#463c7c");
   s += crane(560, 820, 1.25, t);
   s += g("drive", rect(-80, 776, 160, 28, t) + circ(-56, 806, 12, t) + circ(56, 806, 12, t) + filmCam(0, 776, 1.05, t) + fig(-50, 776, 1.05, t, { hat: "cap", pose: "play" }), "animation-duration:48s");
   s += filmCam(1060, 820, 1.2, t) + fig(1010, 820, 1.15, t, { hat: "cap", pose: "play" }) + filmCam(2050, 830, 1.15, t) + fig(2100, 830, 1.1, t, { hat: "short", pose: "play" });
   s += strk("M300 820 L350 740 M350 820 L300 740", t, 5) + rect(290, 700, 70, 40, "#D9452B") + fig(325, 820, 1.25, t, { hat: "cap", shades: true, pose: "one" }) + poly([[350, 760], [386, 744], [386, 776]], t);
   s += strk("M860 820 L900 620 L1120 580", t, 5) + ell(1130, 580, 24, 9, t);
   s += rect(760, 772, 60, 40, t) + rect(760, 760, 60, 10, "#f3efe6");
   s += fig(1300, 820, 1.3, t, { hat: "none", pose: "one" }) + circ(1262, 800, 18, t) + rect(1322, 762, 26, 10, "#ffc46b");
   s += rect(1450, 830, 400, 36, "#a3122a") + glow(1650, 760, 110, "#fff1c2", .3) + fig(1650, 830, 1.45, t, { shades: true, hat: "bun", dress: true, pose: "hip" });
   for (let k = 0; k < 5; k++) { const px = 1480 + k * 80 + (k > 2 ? 100 : 0); s += fig(px, 866, 1.05, t, { pose: "play", hat: pick(["cap", "none"]) }) + rect(px + 2, 790, 18, 12, t) + `<circle cx="${px + 11}" cy="796" r="34" fill="#fff" class="flash" style="animation-delay:-${k * .55}s" filter="url(#blurS)"/>`; }
   s += rect(2150, 600, 260, 200, t) + rect(2300, 660, 60, 140, "#2c2558") + easter(2330, 690, 14) + circ(2190, 810, 26, "#0b0920") + lit(2170, 630, 60, 40, "#ffd27a", 1);
   return s; }],
 [1, 4, t => { let s = crowd(-20, 380, 905, 6, 1.35, t, { hats: ["cap"], bob: .2 }); s += g("bobs", ell(820, 868, 34, 40, t) + circ(778, 830, 18, t) + rect(860, 806, 40, 28, "#fff4dc") + tx(880, 826, 9, "LUNCH", "#191539"), "animation-duration:2.6s") + fig(960, 905, 1.35, t, { hat: "cowboy", pose: "hip" });
   s += rect(1760, 830, 220, 56, "#fff4dc") + tx(1870, 866, 18, "CRAFT SERVICES", "#D9452B");
   for (const lx of [120, 2350]) s += strk(`M${lx} 900 L${lx} 600 M${lx - 40} 900 L${lx} 820 L${lx + 40} 900`, t, 5) + rect(lx - 24, 580, 48, 34, t) + beam(lx, 610, 300, 70, "#fff1c2", .2, "", "");
   s += fig(2300, 905, 1.3, t, { hat: "cap", pose: "play" }) + strk("M0 898 Q600 880 1300 898 T2400 886", "#000", 4); return s; }] ]});

V.push({ name:"American county fair", sky:["#3d86c0", "#86bcd8", "#f4d08a", "#f49f5a"],
 tones:["#c9a27c", "#a3745a", "#7a503f", "#4a2f27", "#241614"],
 blurb:"Golden hour at the county fair: a Ferris wheel and a rickety coaster on the skyline, a carousel going round, fiddles in the bandstand, and a pumpkin big enough to need its own zip code.",
 sky2: () => glow(2050, 560, 280, "#ffd27a", .5) + cloudS(400, 170, 1.4, "#fff4e0") + cloudS(1300, 120, 1.1, "#fff4e0") + g("bobs", path("M1700 150 C1640 150 1640 250 1700 270 C1760 250 1760 150 1700 150 Z", "#ff4d6d") + strk("M1676 260 L1688 300 M1724 260 L1712 300", "#432b25", 2) + rect(1686, 298, 28, 20, "#432b25"), "animation-duration:6s"),
 layers:[
 [.12, 0, t => { let s = rolling(560, 18, 8, t); for (let k = 0; k < 50; k++) s += strk(`M${k * 50} 580 L${k * 50 + 20} 540`, "#0002", 2);
   s += path("M180 560 L180 470 L220 430 L300 430 L340 470 L340 560 Z", "#8c2b20") + path("M170 472 L220 424 L300 424 L350 472 L340 476 L300 436 L220 436 L180 476 Z", "#5a1d16") + rect(236, 490, 48, 70, "#5a1d16") + strk("M236 490 L284 560 M284 490 L236 560", "#c9a27c", 2);
   s += rect(360, 410, 54, 150, "#bdb7ad") + path("M360 410 Q387 376 414 410 Z", "#9c968d");
   s += strk("M2260 560 L2290 380 L2320 560 M2268 500 L2312 500 M2276 440 L2304 440", t, 3) + g("spin", [0, 1, 2, 3, 4, 5, 6, 7].map(k => strk(`M2290 380 L${f(2290 + 34 * Math.cos(k * .785))} ${f(380 + 34 * Math.sin(k * .785))}`, t, 3)).join(""), "animation-duration:4s");
   for (const tx0 of [520, 620, 1980, 2100]) s += tree(tx0, 560, rr(90, 130), t);
   return s; }],
 [.4, 1, t => { let s = mist(380, "#f49f5a", .25);
   s += bigWheel(1500, 300, 220, t, ["#ffd23f", "#ff4d6d", "#fff4e0", "#2ee59d"]) + easter(1500, 58, 14);
   let d = "M300 600"; for (let k = 0; k <= 16; k++) { const x = 300 + k * 50, y = 470 - Math.abs(Math.sin(k * .7)) * 140 - (k < 4 ? k * 20 : 0); d += ` L${x} ${f(y)}`; } s += strk(d, t, 6);
   for (let k = 1; k <= 16; k += 1) { const x = 300 + k * 50, y = 470 - Math.abs(Math.sin(k * .7)) * 140 - (k < 4 ? k * 20 : 0); s += strk(`M${x} ${f(y)} L${x} 620`, t, 2); }
   s += [0, 1, 2].map(k => rect(640 + k * 30, 322 + k * 8, 26, 14, "#ff4d6d", `transform="rotate(${14 + k * 4} ${652 + k * 30} 330)"`)).join("");
   for (const [x, w, c, st] of [[1880, 220, t, "#ff4d6d"], [2120, 200, t, "#ffd23f"], [80, 200, t, "#2ee59d"]]) s += tentP(x, 600, w, 130, c, st);
   s += lights(0, 1200, 450, 60, ["#ffd23f", "#ff4d6d", "#2ee59d", "#fff4e0"], 34) + lights(1200, 2400, 450, 60, ["#ffd23f", "#ff4d6d", "#2ee59d", "#fff4e0"], 34);
   return s; }],
 [.65, 2, t => { let s = "";
   // carousel
   const cx = 520; s += path(`M${cx - 190} 560 Q${cx} 440 ${cx + 190} 560 Z`, t) + path(`M${cx - 190} 560 ` + Array.from({ length: 10 }, (_, k) => `Q${f(cx - 190 + 38 * (k + .5))} 586 ${f(cx - 190 + 38 * (k + 1))} 560`).join(" ") + " Z", "#ff4d6d");
   for (let k = 1; k < 10; k += 2) s += strk(`M${cx} 470 L${cx - 190 + 38 * k} 560`, "#fff4e0", 4, 'opacity=".5"');
   s += strk(`M${cx} 470 L${cx} 430`, t, 4) + path(`M${cx} 430 l22 6 l-22 6 Z`, "#ffd23f", 'class="sway"') + rect(cx - 180, 690, 360, 18, t);
   for (let k = 0; k < 7; k++) { const hx = cx - 150 + k * 50; s += strk(`M${hx} 586 L${hx} 690`, "#e9c46a", 3) + g("bob", path(`M${hx - 16} ${640} q8 -14 26 -10 l8 -8 l4 10 q-4 10 -16 14 l-2 16 l-6 0 l0 -12 l-10 0 l-2 12 l-6 0 Z`, t), `animation-duration:${.8 + k * .07}s;${dl()}`); }
   s += glow(cx, 620, 160, "#ffd27a", .25);
   // game stalls with scalloped awnings
   for (const [x, c] of [[880, "#3ab0ff"], [1060, "#ff4d6d"], [1240, "#2ee59d"]]) s += rect(x, 600, 150, 110, t) + rect(x + 10, 620, 130, 50, "#ffd27a", 'opacity=".5"') + path(`M${x - 8} 600 ` + Array.from({ length: 6 }, (_, k) => `Q${f(x - 8 + 27.7 * (k + .5))} 622 ${f(x - 8 + 27.7 * (k + 1))} 600`).join(" ") + ` L${x + 158} 586 L${x - 8} 586 Z`, c) + [0, 1, 2].map(k => circ(x + 40 + k * 35, 640, 9, pick(["#ffd23f", "#ff4d6d", "#fff4e0"]))).join("");
   return s; }],
 [.9, 3, t => { let s = rect(-20, 720, W + 40, 220, t);
   // bandstand gazebo
   const bx = 1500; s += path(`M${bx - 170} 600 Q${bx} 470 ${bx + 170} 600 Z`, t) + path(`M${bx - 176} 600 ` + Array.from({ length: 8 }, (_, k) => `Q${f(bx - 176 + 44 * (k + .5))} 616 ${f(bx - 176 + 44 * (k + 1))} 600`).join(" ") + " Z", "#fff4e0") + strk(`M${bx} 500 L${bx} 470`, t, 4) + circ(bx, 466, 6, "#ffd23f");
   for (const px of [-150, -75, 0, 75, 150]) s += strk(`M${bx + px} 606 L${bx + px} 724`, t, 5);
   s += rect(bx - 180, 720, 360, 20, t) + strk(`M${bx - 175} 690 L${bx + 175} 690`, t, 3);
   s += glow(bx, 660, 150, "#ffd27a", .3) + lights(bx - 170, bx + 170, 604, 18, ["#ffd23f", "#fff4e0"], 10);
   ["banjo", "fiddle", "bass"].forEach((it, i) => s += fig(bx - 90 + i * 90, 720, 1.25, t, { ins: it, hat: "cowboy", pose: "play", cls: "bob", st: dl() }));
   // pumpkin & chicken judge
   s += ell(1000, 776, 140, 84, "#ff8c1a") + strk("M935 706 Q925 776 945 850 M1000 694 L1000 858 M1065 706 Q1075 776 1055 850", "#d96a0a", 3) + strk("M1000 694 L1000 664", "#2d6a1e", 8) + path("M1080 720 l14 0 l-7 22 Z", "#c0c4c8") + circ(1087, 718, 8, "#c0c4c8");
   s += ell(1170, 820, 22, 17, "#f4f1e6") + circ(1186, 800, 9, "#f4f1e6") + poly([[1192, 798], [1204, 803], [1192, 808]], "#ffd23f") + ell(1186, 791, 16, 3, "#b5763a") + path("M1178 791 Q1178 780 1186 780 Q1194 780 1194 791 Z", "#b5763a");
   // vintage corn dog trailer
   s += path("M1840 800 L1840 660 Q1840 610 1900 610 L2120 610 Q2180 610 2180 660 L2180 800 Z", "#e8dcc8") + rect(1880, 650, 260, 60, "#ffd27a") + glow(2010, 680, 120, "#ffd27a", .3) + path("M1870 650 " + Array.from({ length: 7 }, (_, k) => `Q${f(1870 + 40 * (k + .5))} 670 ${f(1870 + 40 * (k + 1))} 650`).join(" ") + " L2150 630 L1870 630 Z", "#e63946") + circ(1900, 806, 20, t) + circ(2120, 806, 20, t) + fig(2010, 712, .9, "#7a503f", { hat: "cap" });
   // round hay bales
   for (const [hx, hr] of [[700, 46], [790, 40], [745, 34]]) s += circ(hx, 770 - (hr === 34 ? 60 : 0), hr, "#d9b44a") + circ(hx, 770 - (hr === 34 ? 60 : 0), hr * .55, "none", 'stroke="#b8932a" stroke-width="3"');
   // strongman bell
   s += rect(320, 540, 24, 230, "#e63946") + circ(332, 530, 18, "#ffd23f") + glow(332, 530, 30, "#ffd23f", .5, "tw") + g("bob", rect(322, 740, 20, 14, "#c0c4c8"), "animation-duration:.6s") + fig(380, 790, 1.2, t, { hat: "cowboy", pose: "up" });
   s += crowd(-10, 280, 830, 5, 1.15, t, { bob: .7, hats: ["cowboy", "cap", "pony"] }) + crowd(2200, 2420, 830, 4, 1.15, t, { bob: .7, hats: ["cowboy", "cap"] });
   return s; }],
 [1, 4, t => { let s = crowd(-20, 1300, 905, 18, 1.4, t, { bob: .7, ins: ["none", "none", "phone"], hats: ["cowboy", "cap", "none", "pony", "bun"] });
   s += rect(1700, 790, 300, 6, t) + [0, 1, 2, 3, 4].map(k => rect(1700 + k * 75, 790, 6, 110, t)).join("") + ell(1840, 858, 50, 28, "#ff9fb2") + circ(1886, 844, 16, "#ff9fb2") + path("M1820 812 l20 0 l-4 26 l-6 -8 l-6 8 Z", "#3a86ff") + circ(1830, 812, 10, "#3a86ff");
   s += fig(1450, 905, 1.45, t, { pose: "one", hat: "cap" }) + [["#ff4d6d", -30], ["#ffd23f", -10], ["#2ee59d", 12], ["#3ab0ff", 30], ["#ff9fd6", 2]].map(([c, dx]) => strk(`M1474 818 L${1474 + dx} 740`, t, 1) + ell(1474 + dx, 728, 15, 18, c)).join("");
   s += fig(2200, 905, 1.5, t, { hat: "cowboy", pose: "down" }) + fig(2200, 830, .75, t, { hat: "short", pose: "up" });
   return s; }] ]});

V.push({ name:"Wembley Stadium", sky:["#03031a", "#0c0a30", "#211850"],
 tones:["#3a2e6c", "#261e50", "#171239", "#0c0a22", "#050412"],
 blurb:"Ninety thousand phone screens, a stage the size of a cathedral, a giant inflatable star, and merch priced like rent.",
 sky2: () => Array.from({ length: 6 }, (_, i) => `<g transform="translate(${f(rr(200, 2200))} ${f(rr(60, 260))})">` + g("burst", Array.from({ length: 16 }, (_, k) => strk(`M0 0 L${f(80 * Math.cos(k * Math.PI / 8))} ${f(80 * Math.sin(k * Math.PI / 8))}`, pick(["#ff4fd8", "#ffd23f", "#2ee59d", "#fff"]), 3)).join("") + glow(0, 0, 60, "#ffd23f", .3), `animation-delay:-${i * .6}s`) + `</g>`).join(""),
 layers:[
 [.2, 0, t => { let s = path("M100 530 A1100 420 0 0 1 2300 530", "none", 'stroke="#e8e4f4" stroke-width="16"') + glow(1200, 120, 200, "#c9c0ff", .15); for (let k = 1; k < 12; k++) { const x = 100 + k * 183; s += strk(`M${x} ${f(530 - Math.sin(k / 12 * Math.PI) * 400)} L${x} 570`, "#e8e4f440", 2); } s += rect(-20, 530, W + 40, 120, t); for (let k = 0; k < 260; k++) s += circ(rr(0, W), rr(540, 640), 1.8, pick(["#fff", "#ffd23f", "#9fd3ff"]), `class="tw" style="${dl()}"`); return s; }],
 [.5, 1, t => { let s = "";
   for (let k = 0; k < 6; k++) s += beam(800 + k * 160, 300, 640, 110, pick(["#ff4fd8", "#2ee59d", "#3ab0ff", "#fff"]), .3);
   s += rect(700, 300, 1000, 380, t) + rect(640, 240, 1120, 60, t);
   for (let k = 0; k < 14; k++) { const c = pick(["#ff4fd8", "#2ee59d", "#ffd23f", "#3ab0ff"]); s += circ(680 + k * 76, 270, 12, c, `class="tw" style="${dl()}"`) + glow(680 + k * 76, 270, 22, c, .5); }
   for (const sx of [460, 1720]) s += rect(sx, 300, 220, 160, t) + g("pulse", rect(sx + 14, 314, 192, 132, pick(["#8338ec", "#ff4fd8"])), dl());
   s += rect(900, 330, 600, 220, "#0d0d2a") + g("pulse", glow(1200, 440, 120, "#ff4fd8", .6), "animation-duration:1.2s") + tx(1200, 460, 54, "★ LIVE ★", "#fff");
   for (const px of [760, 1640]) for (let k = 0; k < 3; k++) s += g("flame", path(`M${px - 22 + k * 22} 680 Q${px - 10 + k * 22} 600 ${px + k * 22} 560 Q${px + 10 + k * 22} 600 ${px + 22 + k * 22 - 22} 680 Z`, pick(["#ffd23f", "#ff7a1a"])), dl()) + glow(px + 22, 620, 60, "#ff7a1a", .5);
   s += fig(1200, 680, 2.3, t, { shades: true, hat: "afro", ins: "guitar", pose: "play", cls: "bob" });
   s += g("bobs", `<g class="rstar">${star5(380, 220, 120, "#D9452B")}</g>` + glow(380, 220, 120, "#D9452B", .25), "animation-duration:4s");
   return s; }],
 [.9, 3, t => { let s = rect(-20, 700, W + 40, 260, t);
   for (let row = 0; row < 2; row++) s += crowd(-40, W + 40, 770 + row * 56, 48 - row * 6, 1 + row * .25, t, { bob: .85, ins: ["none", "phone", "phone"], poses: ["up", "one", "up", "down"] });
   s += fig(1500, 770, 1.4, t, { ins: "sign", say: "PLAY THE ♭9!", cls: "bob" });
   s += rect(140, 640, 300, 130, "#171239") + rect(146, 646, 288, 118, "#271f5a") + tx(290, 690, 24, "TOUR TEE £95", "#ffd23f") + tx(290, 730, 20, "PROGRAM £60", "#fff");
   return s; }],
 [1, 4, t => crowd(-40, W + 40, 905, 34, 1.75, t, { bob: .9, ins: ["none", "phone", "phone"], poses: ["up", "one", "down"] }) + fig(2150, 905, 1.6, t, { hat: "cap", pose: "up", cls: "bob" }) + rect(2120, 820, 60, 14, "#ffd23f") + tx(2150, 832, 11, "SECURITY", "#050412")] ]});

V.push({ name:"Historical Europe", sky:["#2e3048", "#5a5670", "#9a8f94"],
 tones:["#3a3a52", "#5a1a24", "#2a1418", "#1c0f12", "#0e0709"],
 blurb:"A gaslit Victorian salon on the night of a piano duel. The challenger has played his showpiece and tossed his music aside. The house favorite has put it on the stand upside down, picked out a theme with one finger, and is improvising his rival straight out the door.",
 sky2: () => Array.from({ length: 5 }, () => cloudS(rr(0, W), rr(120, 360), rr(1.4, 2.4), "#b8aeb0", .5)).join(""),
 layers:[
 // fog and chimney pots through the windows
 [.15, 0, t => { let s = mist(250, "#9a8f94", .45);
   for (let x = -40; x < W + 40; x += rr(120, 220)) { const h = rr(80, 200); s += rect(x, 600 - h, rr(110, 200), 400, t); for (let k = 0; k < ri(1, 3); k++) s += rect(x + 20 + k * 30, 600 - h - 26, 14, 28, t); }
   for (const lx of [300, 1250, 2100]) s += glow(lx, 520, 50, "#ffd99a", .6) + circ(lx, 520, 6, "#ffd99a");
   return s + mist(380, "#9a8f94", .55); }],
 // the salon walls
 [.45, 1, t => { let s = "";
   const wins = [[480, 170, 260, 430], [1200, 150, 280, 460], [1920, 170, 260, 430]];
   s += path(`M-80 -80 H2480 V980 H-80 Z ` + wins.map(([cx, y, w, h]) => `M${cx - w / 2} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${y + w / 2} V${y + h} Z`).join(" "), t, 'fill-rule="evenodd"');
   for (let y = 30; y < 640; y += 70) for (let x = (y / 70 % 2) * 60; x < W; x += 120) if (!wins.some(([cx, wy, w]) => Math.abs(x - cx) < w / 2 + 60 && y > wy - 90)) s += path(`M${x} ${y - 14} Q${x + 10} ${y} ${x} ${y + 14} Q${x - 10} ${y} ${x} ${y - 14} Z`, "#7a2a32", 'opacity=".6"');
   for (const [cx, y, w, h] of wins) { s += strk(`M${cx - w / 2} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${y + w / 2} V${y + h}`, "#c9a24a", 10) + strk(`M${cx} ${y} V${y + h} M${cx - w / 2} ${y + h * .55} H${cx + w / 2}`, "#2a1418", 8) + rect(cx - w / 2 - 20, y + h, w + 40, 16, "#3a2418");
     for (const sg of [-1, 1]) s += path(`M${cx + sg * (w / 2 + 40)} ${y - 40} L${cx + sg * (w / 2 + 40)} ${y + h + 120} Q${cx + sg * (w / 2 - 10)} ${y + h + 60} ${cx + sg * (w / 2 - 30)} ${y + h * .55} Q${cx + sg * (w / 2 - 50)} ${y + h * .25} ${cx + sg * 10} ${y - 30} Z`, "#1f4a32") + circ(cx + sg * (w / 2 - 28), y + h * .55, 9, "#c9a24a") + strk(`M${cx + sg * (w / 2 - 28)} ${y + h * .55} l0 34`, "#c9a24a", 4);
     s += path(`M${cx - w / 2 - 50} ${y - 50} Q${cx} ${y + 30} ${cx + w / 2 + 50} ${y - 50} L${cx + w / 2 + 50} ${y - 70} L${cx - w / 2 - 50} ${y - 70} Z`, "#24573a") + rect(cx - w / 2 - 60, y - 84, w + 120, 18, "#c9a24a"); }
   for (const cx of [840, 1560]) s += ell(cx, 320, 70, 90, "#c9a24a") + ell(cx, 320, 58, 78, "#3a2a28") + circ(cx, 300, 22, "#6a5048") + path(`M${cx - 40} 396 Q${cx} 330 ${cx + 40} 396 Z`, "#6a5048");
   s += rect(-80, 640, W + 160, 200, "#2a1410") + rect(-80, 636, W + 160, 10, "#c9a24a");
   for (let x = -40; x < W; x += 150) s += rect(x + 12, 660, 126, 150, "none", 'stroke="#3a2018" stroke-width="5"');
   // the door the rival is leaving through
   s += rect(2150, 380, 200, 460, "#120a08") + rect(2140, 370, 220, 16, "#c9a24a") + path("M2350 380 L2420 360 L2420 860 L2350 840 Z", "#4a2a1c") + glow(2250, 600, 120, "#ffd99a", .2);
   s += g("drive", fig(0, 840, 1.5, "#0b0607", { pose: "hip", hat: "none", lean: 8 }) + strk("M-16 760 L-40 790 L-20 800", "#0b0607", 6), "animation:none;transform:translate(2260px,0)");
   s += rect(-80, 840, W + 160, 140, "#3a2418");
   // gas chandeliers
   for (const cx of [700, 1700]) { s += strk(`M${cx} -10 L${cx} 120`, "#c9a24a", 4) + strk(`M${cx - 110} 150 Q${cx} 200 ${cx + 110} 150 M${cx - 70} 130 Q${cx} 165 ${cx + 70} 130`, "#c9a24a", 5) + circ(cx, 130, 14, "#c9a24a");
     for (const dx of [-110, -70, 0, 70, 110]) { const y = Math.abs(dx) > 90 ? 150 : 138; s += ell(cx + dx, y - 14, 11, 15, "#fff1c4", 'opacity=".9"') + glow(cx + dx, y - 14, 46, "#ffd99a", .55); } }
   return s; }],
 // the duel: two grand pianos
 [.75, 2, t => { let s = `<g transform="translate(1200 905) scale(1.45) translate(-1200 -905)">` + glow(1150, 700, 260, "#ffd99a", .2);
   const piano = (x, base, dir, c) => { const X = d => f(x + d * dir); let b = path(`M${X(0)} ${base - 130} L${X(470)} ${base - 130} Q${X(560)} ${base - 128} ${X(560)} ${base - 100} L${X(560)} ${base - 84} L${X(0)} ${base - 84} Z`, c);
     b += path(`M${X(60)} ${base - 132} L${X(540)} ${base - 132} L${X(500)} ${base - 300} Z`, c) + strk(`M${X(380)} ${base - 132} L${X(400)} ${base - 250}`, c, 4);
     for (const lx of [40, 300, 520]) b += path(`M${X(lx - 12)} ${base - 86} L${X(lx + 12)} ${base - 86} L${X(lx + 6)} ${base - 8} L${X(lx - 6)} ${base - 8} Z`, c) + ell(x + lx * dir, base - 4, 10, 5, c);
     b += rect(Math.min(x, x - 46 * dir), base - 124, 46, 26, c) + rect(Math.min(x, x - 46 * dir), base - 122, 46, 6, "#efe6d2");
     b += strk(`M${X(-4)} ${base - 86} L${X(-4)} ${base - 50} M${X(30)} ${base - 86} L${X(30)} ${base - 50}`, c, 8);
     return b; };
   const B = "#120a0c";
   // the audience gathered behind and around the pianos
   s += crowd(700, 1700, 796, 8, 1.5, B, { bob: .3, poses: ["hip", "down", "one", "down"], hats: ["top", "top", "bun", "short", "bun"] });
   // left: the house favourite, upside-down music
   s += `<g transform="translate(800 832) scale(.56) translate(-560 -820)">` + piano(560, 820, 1, B);
   s += rect(486, 588, 66, 48, "#efe6d2", 'transform="rotate(-8 519 612)"');
   s += `<g transform="rotate(172 519 612)">${[0, 1, 2, 3, 4].map(k => strk(`M492 ${598 + k * 6} L546 ${598 + k * 6}`, "#2a1f1c", 1)).join("")}${[[502, 604], [512, 616], [524, 598], [536, 610]].map(([x, y]) => ell(x, y, 3.2, 2.4, "#2a1f1c") + strk(`M${x + 3} ${y} L${x + 3} ${y - 14}`, "#2a1f1c", 1)).join("")}${strk("M496 616 Q492 596 500 600 Q506 606 498 612", "#2a1f1c", 1.5)}</g>` + easter(540, 628, 6);
   s += rect(420, 724, 70, 14, B) + strk("M430 738 L430 820 M480 738 L480 820", B, 6);
   s += path("M432 726 L448 636 Q470 620 492 640 L516 700 L498 708 L486 682 L470 726 Z", B) + strk("M488 650 Q530 640 556 690", B, 9) + strk("M470 660 Q520 676 548 700", B, 9) + path("M440 726 L520 730 L548 820 L532 822 L504 744 L440 744 Z", B);
   s += circ(480, 612, 21, B) + path("M456 606 Q452 580 474 584 Q484 570 500 582 Q514 584 508 604 Q504 594 494 596 Q484 590 470 598 Q462 600 456 606 Z", B) + path("M458 604 Q450 616 456 628 L462 620 Z", B);
   s += g("rise", ell(600, 560, 9, 7, "#ffd99a") + strk("M608 558 L608 528", "#ffd99a", 3), `${dl()};animation-duration:2.6s`) + g("rise", ell(660, 540, 9, 7, "#ffd99a") + strk("M668 538 L668 508", "#ffd99a", 3), `${dl()};animation-duration:3.2s`) + `</g>`;
   // right: the rival's abandoned piano, bench knocked over, hat left behind
   s += `<g transform="translate(1620 832) scale(.56) translate(-1860 -820)">` + piano(1860, 820, -1, B);
   s += `<g transform="rotate(84 1920 800)">${rect(1890, 790, 70, 14, B)}${strk("M1900 804 L1900 860 M1950 804 L1950 860", B, 6)}</g>`;
   for (let k = 0; k < 4; k++) s += rect(1960 + k * 30 + rr(-10, 10), 812 - rr(0, 6), 26, 18, "#efe6d2", `transform="rotate(${rr(-30, 30).toFixed(0)} ${1973 + k * 30} 820)"`);
   s += `</g>` + rect(1560, 740, 22, 15, B) + rect(1554, 754, 34, 3, B);
   // the swooning lady and the man with opera glasses
   s += `<g transform="translate(1800 0)">` + path("M80 850 L90 800 Q100 780 150 790 L260 800 Q290 802 300 820 L300 850 Z", "#5a1a24") + rect(84, 848, 220, 8, B) + strk("M100 856 L100 870 M290 856 L290 870", B, 6) + path("M120 802 Q170 770 230 790 L270 802 Q260 816 220 814 L140 814 Z", B) + circ(270, 790, 14, B) + circ(282, 778, 8, B) + strk("M180 792 Q170 750 160 730", B, 6) + path("M150 730 Q160 710 176 730 Z", B) + `</g>`;
   s += fig(560, 850, 1.75, B, { pose: "one", hat: "top" }) + circ(576, 736, 5, "#ffd99a");
   return s + `</g>`; }],
 // foreground: backs of the standing room, a potted palm, a footman
 [1, 4, t => { let s = "";
   s += rect(160, 860, 90, 80, "#3a2418") + [-60, -30, 0, 30, 60].map(a => strk(`M205 862 Q${205 + a * 2} ${760 - Math.abs(a)} ${205 + a * 4} ${700 + Math.abs(a) * 1.5}`, "#1f3a24", 10)).join("");
   s += crowd(-40, 2440, 955, 14, 1.9, t, { bob: .2, poses: ["down", "hip", "down"], hats: ["top", "bun", "top", "short", "bun"] });
   s += fig(2180, 960, 1.7, t, { pose: "one", hat: "short" }) + rect(2180, 800, 60, 6, t) + rect(2192, 786, 8, 14, t) + rect(2216, 786, 8, 14, t);
   return s; }] ]});

V.push({ name:"Berlin", sky:["#010806", "#041d16", "#0a3427"],
 tones:["#1e4a3b", "#15382d", "#0e2820", "#081a15", "#030c0a"],
 blurb:"A Berlin techno warehouse that runs on steam and code. Robot maestros in powdered wigs, busts with monitor faces, gears the size of houses, and a dance floor that has not stopped since Thursday.",
 sky2: () => { let s = ""; for (let x = 0; x < W; x += 80) s += rect(x, 0, 1, H, "#0f5c4530"); for (let y = 0; y < H; y += 80) s += rect(0, y, W, 1, "#0f5c4530"); for (let k = 0; k < 50; k++) s += rect(rr(0, W), rr(0, 520), 2, rr(20, 70), "#39ff14", `opacity=".45" class="tw" style="${dl()}"`); return s; },
 layers:[
 [.2, 0, t => { let s = ""; for (let x = -20; x < W; x += rr(140, 220)) { const h = rr(300, 540); s += rect(x, 660 - h, rr(80, 140), h + 100, t); for (let y = 680 - h; y < 640; y += 40) s += circ(x + 30, y, 4, "#ff3b3b", `class="flick" style="${dl()}"`) + glow(x + 30, y, 10, "#ff3b3b", .5); }
   const gear = (cx, cy, r, cls, col) => { const p = []; for (let i = 0; i < 40; i++) { const a = i * Math.PI / 20, q = (i % 4 < 2) ? r : r * .86; p.push([cx + q * Math.cos(a), cy + q * Math.sin(a)]); } return g(cls, poly(p, col) + circ(cx, cy, r * .62, "#041d16") + circ(cx, cy, r * .5, col) + circ(cx, cy, r * .18, "#041d16")); };
   s += gear(1500, 330, 220, "spin", "#28584a") + gear(1180, 210, 120, "spinr", "#2f6656"); return s; }],
 [.55, 1, t => { let s = mist(300, "#0a3427", .4);
   s += rect(-20, 560, W + 40, 30, t); for (let k = 0; k < 60; k++) s += circ(k * 42, 575, 11, "#081a15");
   for (let k = 0; k < 9; k++) s += g("drive", ell(0, 550, 24, 7, "#ffd23f") + rect(18, 546, 12, 8, "#ffd23f"), `animation-duration:24s;animation-delay:-${k * 2.6}s`);
   s += neon(300, 530, 22, "KAZOO LINE 3", "#39ff14");
   s += strk("M0 430 L500 430 L500 300 L900 300 M1700 300 L2100 300 L2100 480 L2440 480", t, 20) + smoke(500, 280, 3, "#cfe8e0", .4, 22) + smoke(2100, 280, 3, "#cfe8e0", .4, 22);
   s += ell(2000, 680, 140, 120, t) + glow(2000, 690, 40, "#D9452B", .6, "tw") + easter(2000, 690, 16);
   for (const [bx, face] of [[300, "smile"], [700, "x"], [1700, "flat"]]) s += path(`M${bx - 50} 760 L${bx - 40} 650 Q${bx} 630 ${bx + 40} 650 L${bx + 50} 760 Z`, "#d8d2c5") + rect(bx - 40, 562, 80, 68, t) + rect(bx - 34, 568, 68, 56, "#06170f") + g("flick", (face === "x" ? strk(`M${bx - 20} 582 L${bx - 8} 594 M${bx - 8} 582 L${bx - 20} 594 M${bx + 8} 582 L${bx + 20} 594 M${bx + 20} 582 L${bx + 8} 594`, "#39ff14", 3) : rect(bx - 18, 582, 7, 10, "#39ff14") + rect(bx + 11, 582, 7, 10, "#39ff14")) + (face === "smile" ? strk(`M${bx - 16} 604 Q${bx} 616 ${bx + 16} 604`, "#39ff14", 3) : strk(`M${bx - 14} 608 L${bx + 14} 608`, "#39ff14", 3)) + glow(bx, 596, 30, "#39ff14", .3), dl());
   return s; }],
 [.9, 3, t => { let s = rect(-20, 760, W + 40, 200, t); for (let x = 0; x < W; x += 60) s += strk(`M${x} 760 L${x + 30} 900`, "#0f5c4560", 1.4);
   const rb = (x, y, k, wig) => rect(x - 30 * k, y - 120 * k, 60 * k, 80 * k, t) + rect(x - 24 * k, y - 170 * k, 48 * k, 44 * k, t) + circ(x - 10 * k, y - 150 * k, 5 * k, "#ff3b3b", 'class="flick"') + circ(x + 10 * k, y - 150 * k, 5 * k, "#ff3b3b", 'class="flick" style="animation-delay:-.4s"') + glow(x, y - 150 * k, 14 * k, "#ff3b3b", .5) + strk(`M${x - 14 * k} ${y - 40 * k} L${x - 18 * k} ${y} M${x + 14 * k} ${y - 40 * k} L${x + 18 * k} ${y}`, t, 8 * k) + (wig ? circ(x - 30 * k, y - 150 * k, 13 * k, "#e8e4da") + circ(x + 30 * k, y - 150 * k, 13 * k, "#e8e4da") + ell(x, y - 176 * k, 30 * k, 12 * k, "#e8e4da") + circ(x, y - 168 * k, 4 * k, "#4a5555") : "");
   s += g("bobs", rb(1200, 840, 1.6, true) + g("sweepT", strk("M1250 700 L1330 560", "#39ff14", 4) + glow(1330, 560, 16, "#39ff14", .8), "transform-origin:0 100%"), "animation-duration:1.4s");
   for (const [x, k] of [[600, 1], [850, 1.1], [1550, 1.1], [1800, 1]]) s += g("bob", rb(x, 850, k, R() < .5), dl()) + rect(x - 50, 760, 100, 28, t) + rect(x - 46, 762, 92, 8, "#d8f5e8");
   s += strk("M0 880 Q400 820 900 900 T2400 880", "#ff3b3b", 5) + strk("M0 860 Q500 900 1100 840 T2400 850", "#3ab0ff", 4);
   for (let k = 0; k < 10; k++) s += circ(rr(0, W), rr(600, 760), 4, "#ffd23f", `class="flash" style="animation-delay:-${rr(0, 3).toFixed(2)}s;animation-duration:1.3s"`);
   return s; }],
 [1, 4, t => { let s = "";
   // haze over the dance floor
   s += glow(600, 860, 260, "#39ff14", .12) + glow(1500, 860, 300, "#00e5ff", .12) + glow(2100, 860, 220, "#ff3bd8", .1);
   // ceiling: warehouse steel trusses with moving-head lights and lasers
   s += rect(-20, 0, W + 40, 176, "#020706") + rect(-20, 176, W + 40, 10, "#0b1714") + rect(-20, 120, W + 40, 6, "#0b1714");
   for (let x = -20; x < W; x += 40) s += strk(`M${x} 176 L${x + 20} 126 L${x + 40} 176`, "#13302a", 3);
   for (let k = 0; k < 11; k++) { const lx = 120 + k * 216, c = pick(["#39ff14", "#00e5ff", "#ff3bd8", "#fff8dc"]); s += rect(lx - 14, 186, 28, 22, "#081210") + circ(lx, 212, 9, c, `class="tw" style="${dl()}"`) + beam(lx, 214, 680, 46, c, .2, "sweepT", `${dl()};animation-duration:${rr(4, 8).toFixed(1)}s`); }
   for (const [lx, c] of [[700, "#39ff14"], [1700, "#ff3bd8"]]) for (let k = 0; k < 7; k++) s += g("sweepT", strk(`M${lx} 200 L${lx - 600 + k * 200} 900`, c, 1.6, 'opacity=".55"'), `transform-origin:50% 0;animation-duration:${3 + k * .3}s;${dl()}`);
   // side walls: concrete, rivets, speaker stacks, exit sign, bar
   for (const [wx, dir] of [[-20, 1], [2290, -1]]) { s += rect(wx, 0, 150, H, "#040d0b") + rect(dir > 0 ? wx + 130 : wx, 0, 20, H, "#0d1f1a"); for (let y = 100; y < H; y += 60) s += circ(wx + 75, y, 3, "#1d3a32"); }
   for (const sx of [150, 2190]) s += rect(sx, 520, 90, 380, "#030807") + [0, 1, 2, 3].map(k => g("pulse", circ(sx + 45, 570 + k * 86, 30, "#0d1f1a") + circ(sx + 45, 570 + k * 86, 12, "#1d3a32"), `animation-delay:-${k * .15}s;animation-duration:.45s`)).join("");
   s += rect(40, 300, 64, 34, "#0b3d1a") + glow(72, 317, 40, "#39ff14", .4) + `<g transform="translate(62 330) scale(.5)">${fig(0, 0, .9, "#39ff14", { pose: "up", hat: "none" })}</g>` + path("M84 310 l10 7 l-10 7 Z", "#39ff14");
   s += rect(2300, 600, 100, 300, "#071411") + rect(2300, 596, 100, 8, "#00e5ff", 'opacity=".7"') + glow(2350, 560, 70, "#00e5ff", .25) + [0, 1, 2, 3, 4].map(k => rect(2308 + k * 18, 530 + (k % 2) * 8, 10, 34 + (k % 2) * 8, pick(["#39ff14", "#ffd23f", "#ff3bd8", "#00e5ff"]), 'opacity=".75"')).join("");
   // packed dance floor
   s += crowd(160, 2260, 912, 40, 1.45, t, { bob: .95, poses: ["up", "one", "up", "down"], hats: ["helmet", "none", "short", "afro", "pony", "bun"], ins: ["none", "none", "phone"] });
   for (let k = 0; k < 10; k++) s += strk(`M${f(rr(200, 2200))} ${f(rr(780, 830))} l${f(rr(-12, 12))} -26`, pick(["#39ff14", "#ff3bd8", "#00e5ff"]), 4, `class="tw" style="${dl()}" opacity=".9"`);
   return s; }] ]});

V.push({ name:"Anachronistic landscape", sky:["#24416f", "#5f86ad", "#efbd8c", "#f2955f"],
 tones:["#b88a7c", "#896673", "#5c4661", "#392a43", "#1d1527"],
 blurb:"Every century at once: a pyramid with a satellite dish, a longship with an outboard motor, and a rocket launch next to a windmill.",
 sky2: () => glow(400, 200, 120, "#ffe08a", .5) + circ(400, 200, 60, "#ffe9a8") + circ(2000, 150, 44, "#f1f1f1") + circ(2016, 140, 40, "#5f86ad") + g("fly", rect(0, 100, 50, 18, "#c0c4c8") + rect(-30, 104, 26, 10, "#3ab0ff") + rect(54, 104, 26, 10, "#3ab0ff"), "animation-duration:60s") + cloudS(900, 220, 1.4, "#f6d6c0", .8) + cloudS(1600, 280, 1.2, "#f6d6c0", .8),
 layers:[
 [.2, 0, t => { let s = rolling(560, 25, 8, t); s += poly([[300, 560], [480, 330], [660, 560]], t) + ell(480, 324, 30, 10, t) + strk("M480 324 L480 300", t, 2) + poly([[1700, 540], [1860, 250], [2020, 540]], t) + smoke(1860, 240, 3, "#8a7a8a", .4, 34) + rect(900, 380, 120, 180, t) + g("spin", [0, 1, 2].map(i => strk(`M960 360 L${f(960 + 90 * Math.cos(i * 2.094))} ${f(360 + 90 * Math.sin(i * 2.094))}`, t, 7)).join(""), "animation-duration:6s"); return s; }],
 [.5, 1, t => { let s = mist(380, "#f2955f", .3) + rect(-20, 600, W + 40, 90, "#6aa3c9") + rect(-20, 600, W + 40, 90, "#f2955f", 'opacity=".25"');
   for (let y = 614; y < 690; y += 20) s += g("wave", strk(`M0 ${y} L${W} ${y}`, "#e8fbff", 1.4, 'stroke-dasharray="30 34" opacity=".6"'), dl());
   s += g("bobs", path("M290 590 Q300 560 330 566 L340 600 L700 600 L660 650 L340 650 Z", t) + strk("M500 600 L500 440", t, 6) + rect(440, 450, 120, 110, "#a3122a") + rect(690, 606, 36, 50, t) + crowd(380, 640, 614, 5, .75, t, { hats: ["helmet"] }));
   s += rect(1500, 420, 80, 180, t) + g("spin", [0, 1, 2, 3].map(i => poly([[1540, 410], [1540 + 120 * Math.cos(i * 1.571), 410 + 120 * Math.sin(i * 1.571)], [1540 + 120 * Math.cos(i * 1.571 + .25), 410 + 120 * Math.sin(i * 1.571 + .25)]], t)).join(""), "animation-duration:10s");
   s += g("bobs", path("M1760 600 L1760 380 Q1790 300 1820 380 L1820 600 Z", "#e8e4f0") + poly([[1760, 600], [1730, 630], [1760, 556]], "#a3122a") + poly([[1820, 600], [1850, 630], [1820, 556]], "#a3122a") + easter(1790, 540, 10) + g("flameD", path("M1772 600 Q1790 690 1808 600 Z", "#ffd23f")) + glow(1790, 640, 50, "#ffb03a", .6), "animation-duration:2s");
   return s; }],
 [.9, 3, t => { let s = rect(-20, 690, W + 40, 260, t);
   s += rect(1200, 560, 70, 160, "#a3122a") + rect(1210, 580, 50, 60, "#ffe9a8") + glow(1235, 610, 40, "#ffe9a8", .4) + tx(1235, 576, 10, "PHONE", "#fff");
   s += g("bobs", path("M1620 600 Q1530 586 1486 612 Q1444 562 1392 560 L1340 552 Q1296 548 1286 568 L1288 592 L1338 596 L1342 608 L1378 608 Q1402 640 1420 662 L1418 700 L1442 700 L1448 668 L1468 670 L1470 700 L1494 700 L1496 652 Q1546 630 1620 600 Z", t) + strk("M1392 624 L1378 642", t, 6) + circ(1318, 566, 4, "#ffe9a8"), "animation-duration:3s");
   s += g("bob", fig(700, 760, 1.35, t, { hat: "helmet", pose: "up" }) + ell(700, 772, 60, 9, "#00e5ff") + glow(700, 776, 50, "#00e5ff", .5) + circ(650, 790, 8, t) + circ(750, 790, 8, t));
   s += fig(300, 830, 1.45, t, { hat: "afro", pose: "hip", cls: "bob" }) + rect(340, 776, 90, 50, t) + g("pulse", circ(362, 801, 13, "#392a43")) + g("pulse", circ(408, 801, 13, "#392a43")) + tx(385, 768, 16, "♪ LUTE ♪", "#ffd23f");
   s += g("driveL", ell(0, 780, 62, 30, t) + ell(-62, 750, 18, 26, t) + strk("M-30 800 L-30 840 M30 800 L30 840", t, 8) + fig(0, 770, 1.1, t, { hat: "helmet" }) + circ(0, 709, 6, "#9fd3ff"), "animation-duration:44s");
   s += fig(1800, 840, 1.35, t, { ins: "guitar", hat: "top", pose: "play", cls: "bob" }) + fig(1950, 840, 1.25, t, { ins: "trumpet", hat: "wig", pose: "horn", cls: "bob" });
   return s; }],
 [1, 4, t => g("drive", ell(0, 862, 50, 26, t) + ell(-50, 836, 16, 20, t) + path("M30 830 L140 830 L150 870 L30 870 Z", "#c9a14a") + poly([[140, 830], [172, 804], [178, 830]], "#D9452B") + circ(80, 882, 22, t) + fig(90, 846, 1, t, { hat: "helmet" }), "animation-duration:30s;animation-delay:-12s") + fig(1000, 905, 1.4, t, { phones: true, phc: "#ffd23f", hat: "helmet", pose: "up" }) + fig(1560, 905, 1.4, t, { ins: "phone", hat: "tallwig", pose: "one" }) + rect(2180, 770, 90, 130, "#a3122a") + glow(2225, 800, 40, "#ffd23f", .5) + tx(2225, 860, 14, "JUKEBOX", "#fff") + crowd(2280, 2420, 905, 3, 1.3, t, { hats: ["wig"] }) + crowd(-20, 200, 905, 4, 1.3, t, { hats: ["top", "helmet"] })] ]});

V.push({ name:"Surreal historical", sky:["#a3e3c8", "#d8ecbf", "#ffd0b0", "#ffa7a0"],
 tones:["#c7a2b6", "#9f7f9c", "#755e80", "#4a3b58", "#282033"],
 blurb:"Temples on floating islands, a bridge made of piano keys, a fish-shaped zeppelin, and characters who are mostly hats.",
 sky2: () => circ(1800, 220, 110, "#ffd6e0") + circ(1800, 220, 64, "#d8ecbf") + g("bobs", ell(700, 300, 40, 15, "#3ab0ff") + poly([[736, 300], [760, 286], [760, 314]], "#3ab0ff"), "animation-duration:5s") + g("bobs", ell(1650, 420, 30, 11, "#ff4fd8") + poly([[1678, 420], [1696, 410], [1696, 430]], "#ff4fd8"), "animation-duration:4s"),
 layers:[
 [.2, 0, t => [[350, 270, 1], [1150, 190, .8], [2050, 310, 1.1]].map(([x, y, k]) => g("bobs", path(`M${x - 160 * k} ${y} L${x + 160 * k} ${y} Q${x + 80 * k} ${y + 70 * k} ${x} ${y + 170 * k} Q${x - 80 * k} ${y + 60 * k} ${x - 160 * k} ${y} Z`, t) + rect(x - 80 * k, y - 90 * k, 160 * k, 90 * k, t) + poly([[x - 100 * k, y - 90 * k], [x, y - 150 * k], [x + 100 * k, y - 90 * k]], t) + [0, 1, 2, 3].map(j => rect(x - 66 * k + j * 40 * k, y - 84 * k, 12 * k, 84 * k, "#ffffff22")).join(""), `animation-duration:${4 + k * 2}s`)).join("") + strk("M600 560 L640 500 L700 500 L740 440 L800 440 L840 380", t, 7) + strk("M1500 380 L1540 440 L1600 440 L1640 500 L1700 500 L1740 560", t, 7)],
 [.5, 1, t => { let s = mist(380, "#ffa7a0", .25) + rect(-20, 600, W + 40, 300, t);
   for (const gx of [120, 2280]) s += rect(gx - 30, 360, 60, 260, t) + path(`M${gx} 360 L${gx - 160} 160 Q${gx} 120 ${gx + 160} 160 Z`, t) + ell(gx, 160, 160, 28, "#c9a14a");
   s += rect(700, 560, 1000, 40, "#282033"); for (let k = 0; k < 25; k++) s += rect(702 + k * 40, 560, 36, 24, "#f3efe6") + (k % 7 !== 2 && k % 7 !== 6 ? rect(724 + k * 40, 560, 22, 13, "#282033") : "");
   s += circ(1200, 360, 120, "#f3ead8") + circ(1200, 360, 112, "none", `stroke="${t}" stroke-width="4"`) + strk("M1200 360 L1200 270 M1200 360 L1270 360", t, 5) + g("swing", strk("M1200 480 L1200 560", t, 4) + circ(1200, 572, 22, "#c9a14a"));
   for (let k = 0; k < 12; k++) s += circ(1200 + 98 * Math.cos(k * .5236), 360 + 98 * Math.sin(k * .5236), 4, t);
   for (let r = 0; r < 4; r++) for (let c = 0; c < 18; c++) s += poly([[300 + c * 100 - r * 30, 640 + r * 40], [400 + c * 100 - r * 30, 640 + r * 40], [400 + c * 100 - (r + 1) * 30, 680 + r * 40], [300 + c * 100 - (r + 1) * 30, 680 + r * 40]], (r + c) % 2 ? "#efe6d8" : "#3f324d");
   return s; }],
 [.9, 3, t => { let s = "";
   s += g("drive", ell(0, 150, 160, 58, "#f4a261") + poly([[150, 150], [230, 100], [230, 200]], "#f4a261") + easter(-110, 140, 14) + rect(-40, 210, 80, 26, t) + strk("M-60 120 q20 30 0 60 M-30 116 q20 34 0 68", "#e07a3a", 3), "animation-duration:70s");
   s += fig(500, 870, 1.55, t, { hat: "none", pose: "hip" }) + path("M480 778 L480 738 Q500 708 520 738 L520 778 Z", "#ffffff30", `stroke="#c9a14a" stroke-width="3"`) + strk("M490 778 L490 732 M510 778 L510 732", "#c9a14a", 1.6) + g("bob", ell(500, 760, 7, 6, "#ffd23f"));
   s += fig(900, 870, 1.45, t, { hat: "bun", dress: true, pose: "one" }) + path("M840 706 Q900 646 960 706 Z", "#2ee59d") + strk("M900 706 L900 760", t, 3);
   for (let k = 0; k < 6; k++) s += g("rise", strk(`M${870 + k * 12} 712 L${866 + k * 12} 730`, "#3ab0ff", 2), `animation-direction:reverse;animation-duration:.8s;animation-delay:-${k * .13}s`);
   s += g("driveL", ell(0, 800, 70, 50, "#e76f51") + path("M60 790 Q100 770 112 760 L72 814 Z", "#e76f51") + ell(0, 752, 16, 7, "#e76f51") + [1, 2, 3].map(i => rect(80 + i * 140 - 40, 770, 120, 60, pick(["#2a9d8f", "#e9c46a", "#264653"])) + circ(80 + i * 140 - 10, 836, 14, t) + circ(80 + i * 140 + 60, 836, 14, t)).join("") + smoke(110, 756, 3, "#fff", .6, 14), "animation-duration:36s");
   s += strk("M1900 880 L1900 650", t, 24) + circ(1900, 600, 100, t) + circ(1840, 630, 60, t) + circ(1960, 620, 70, t) + path("M1960 640 L2060 560 Q2080 590 2080 620 Z", "#c9a14a") + g("bob", tx(2120, 560, 30, "♪ ♫", t));
   s += crowd(1100, 1700, 880, 8, 1.25, t, { hats: ["top", "tallwig"], bob: .6 });
   return s; }],
 [1, 4, t => g("driveL", ell(0, 862, 60, 38, "#e9c46a") + path("M-22 862 a26 26 0 1 1 30 -6", "none", `stroke="${t}" stroke-width="3"`) + ell(60, 872, 50, 14, t) + strk("M90 858 L104 832 M96 860 L116 838", t, 2), "animation-duration:90s") + fig(1400, 905, 1.45, t, { hat: "top", pose: "hip" }) + rect(1386, 790, 28, 10, "#fff") + fig(1500, 905, 1.45, t, { hat: "wig", ins: "accordion", pose: "play" }) + fig(300, 905, 1.45, t, { hat: "bun", ins: "trumpet", pose: "horn" }) + `<g transform="translate(2200 900) scale(1 -1)">${strk("M0 0 L0 220", t, 18) + circ(0, 240, 70, t) + circ(-50, 260, 46, t) + circ(50, 256, 50, t)}</g>` + crowd(-20, 250, 905, 4, 1.35, t, { hats: ["top", "tallwig"], bob: .5 })] ]});


V.push({ name:"Tokyo live house", sky:["#191c48", "#3b3878", "#94588a", "#f2a27a"],
 tones:["#a7809c", "#6d5684", "#433a65", "#262446", "#121128"],
 blurb:"A back street at dusk: tangled power lines, glowing vending machines, a level crossing that never stops dinging, and a basement live house with four bands on the bill. Over in the little park, someone is practicing alone on a swing.",
 sky2: () => { let s = ""; for (let i = 0; i < 40; i++) s += circ(rr(0, W), rr(0, 260), rr(.8, 1.8), "#fff", `class="tw" style="${dl()}" opacity=".7"`); s += circ(420, 150, 34, "#ffe9c4") + glow(420, 150, 60, "#ffe9c4", .3) + cloudS(1300, 200, 1.6, "#b06b90", .55) + cloudS(2000, 260, 1.3, "#b06b90", .55); return s; },
 layers:[
 [.15, 0, t => { let s = ""; for (let x = -20; x < W; x += rr(50, 120)) { const h = rr(120, 300), w = rr(50, 110); s += rect(x, 600 - h, w, h + 100, t) + grid(x + 4, 620 - h, w - 8, h - 30, Math.floor(w / 16), Math.floor(h / 26), "#ffd9a0", .2, .4, .4, .04); } s += rect(-20, 560, W + 40, 10, t); for (let k = 0; k < W; k += 160) s += rect(k, 566, 10, 60, t); s += g("train", [0, 1, 2, 3, 4].map(i => rect(i * 150, 528, 144, 32, t) + Array.from({ length: 5 }, (_, k) => rect(i * 150 + 10 + k * 27, 536, 16, 12, "#ffe7a8")).join("")).join(""), "animation-duration:18s"); return s + rolling(620, 8, 6, t); }],
 [.45, 1, t => { let s = mist(360, "#f2a27a", .3), x = 760;
   while (x < 2440) { const w = rr(140, 220), h = rr(240, 340), y = 662 - h; s += rect(x, y, w, h, t) + grid(x + 8, y + 16, w - 16, h - 90, 3, Math.floor((h - 90) / 52), "#ffd27a", .55, .5, .5, .12);
     for (let k = 0; k < 2; k++) s += rect(x + 10, y + 70 + k * 70, w - 20, 4, "#262446") + rect(x + w - 40, y + 50 + k * 70, 26, 18, "#262446");
     x += w + rr(0, 20); }
   const sign = (x2, y2, txt, col) => rect(x2, y2, 40, 130, "#262446") + `<text x="${x2 + 20}" y="${y2 + 30}" font-family="sans-serif" font-weight="700" font-size="26" fill="${col}" text-anchor="middle" writing-mode="tb" glyph-orientation-vertical="0" letter-spacing="4">${txt}</text>` + glow(x2 + 20, y2 + 65, 40, col, .35);
   s += sign(900, 420, "古着", "#ff7ab8") + sign(1600, 400, "ラーメン", "#ffd23f") + sign(2000, 430, "カフェ", "#6fe3ff");
   // crossing
   s += strk("M2260 662 L2260 470", t, 6) + rect(2226, 470, 68, 18, t) + circ(2240, 496, 9, "#ff3b3b", 'class="flash" style="animation-duration:1s"') + circ(2280, 496, 9, "#ff3b3b", 'class="flash" style="animation-duration:1s;animation-delay:-.5s"') + glow(2260, 496, 30, "#ff3b3b", .35, "tw") + g("", strk("M2180 640 L2400 640", "#f3efe6", 6, 'stroke-dasharray="18 18"'));
   return s; }],
 [.7, 2, t => { let s = "";
   for (const px of [740, 1220, 1700, 2180]) s += rect(px - 6, 300, 12, 370, t) + rect(px - 40, 320, 80, 6, t) + rect(px - 30, 350, 60, 5, t) + rect(px - 16, 380, 32, 22, t);
   for (let w2 = 0; w2 < 5; w2++) { let d = ""; const y0 = 322 + w2 * 9; for (const [a, b] of [[-40, 740], [740, 1220], [1220, 1700], [1700, 2180], [2180, 2440]]) d += `M${a} ${y0} Q${(a + b) / 2} ${y0 + 34 + w2 * 3} ${b} ${y0} `; s += strk(d, t, 1.6); }
   s += g("bobs", ell(980, 368, 12, 7, t) + circ(970, 362, 5, t) + poly([[964, 362], [954, 364], [964, 366]], t), "animation-duration:2.2s");
   return s; }],
 [.85, 3, t => { let s = rect(-20, 662, W + 40, 260, t); const O = -360;
   // street: vending machines, bikes, passers-by
   for (const [vx, c] of [[560, "#e8f6ff"], [650, "#ffe2e2"]]) s += rect(vx, 540, 80, 122, t) + rect(vx + 8, 548, 64, 64, c) + glow(vx + 40, 580, 70, c, .35) + Array.from({ length: 12 }, (_, k) => rect(vx + 12 + (k % 4) * 15, 554 + Math.floor(k / 4) * 18, 9, 14, pick(["#ff4d6d", "#3ab0ff", "#ffd23f", "#2ee59d"]))).join("") + rect(vx + 20, 622, 40, 12, "#121128");
   s += path("M590 540 Q600 520 620 528 Q636 520 642 540 Z", t) + poly([[600, 528], [604, 518], [610, 528]], t);
   for (const bx of [760, 830]) s += circ(bx, 646, 16, "none", `stroke="${t}" stroke-width="3"`) + circ(bx + 46, 646, 16, "none", `stroke="${t}" stroke-width="3"`) + strk(`M${bx} 646 L${bx + 18} 622 L${bx + 40} 622 L${bx + 46} 646 M${bx + 18} 622 L${bx + 14} 612`, t, 3);
   s += crowd(890, 1060, 664, 4, .95, t, { bob: .2, hats: ["none", "short", "bun", "cap"], poses: ["down", "hip", "one"], ins: ["none", "phone", "none"] });
   s += crowd(2080, 2380, 664, 5, .95, t, { bob: .2, hats: ["none", "short", "pony"], poses: ["down", "hip"], ins: ["none", "phone"] });
   // live house: building above, cutaway below
   const X = v => v + O;
   s += rect(X(1460), 360, 420, 302, t) + grid(X(1476), 380, 388, 180, 4, 3, "#ffd27a", .6, .5, .5, .1);
   s += rect(X(1500), 586, 150, 76, "#0b0a18") + rect(X(1490), 556, 170, 32, "#121128") + neon(X(1575), 581, 22, "ライブハウス", "#ff7ab8", "tw") + easter(X(1645), 571, 7);
   
   s += rect(X(1800), 568, 66, 84, "#5a4a3a") + [[1806, 576, "#fff4b0"], [1830, 590, "#bfe6ff"], [1808, 614, "#ffc6d9"]].map(([x2, y2, c]) => rect(X(x2), y2, 26, 30, c, `transform="rotate(${rr(-6, 6).toFixed(1)} ${X(x2)} ${y2})"`)).join("") + tx(X(1845), 606, 6, "MEMBER", "#D9452B") + tx(X(1845), 614, 6, "WANTED:", "#D9452B") + tx(X(1845), 622, 6, "GUITAR", "#D9452B");
   s += rect(X(1440), 662, 960, 16, "#121128") + rect(X(1440), 678, 960, 230, "#2c1a2e") + rect(X(2396), 662, 8, 260, "#121128");
   for (let k = 0; k < 7; k++) s += rect(X(1600 + k * 60), 696 + (k % 2) * 8, 40, 56, pick(["#ff7ab8", "#6fe3ff", "#ffd23f", "#f3efe6", "#a86bff"]), `opacity=".55" transform="rotate(${rr(-5, 5).toFixed(1)} ${X(1620 + k * 60)} 720)"`);
   for (let k = 0; k < 9; k++) s += rect(X(1500 + k * 16), 678 + k * 22, 60, 22, "#1b1020");
   s += rect(X(1450), 820, 130, 90, "#1b1020") + rect(X(1450), 812, 140, 10, "#3d2a40") + rect(X(1448), 728, 144, 32, "#0b0a18") + tx(X(1520), 752, 18, "DRINK ¥600", "#ffd23f") + fig(X(1500), 812, .9, "#1b1020", { hat: "short", pose: "hip" });
   s += rect(X(2040), 846, 356, 70, "#1b1020") + rect(X(2040), 842, 356, 6, "#ff7ab8", 'opacity=".7"');
   for (const [lx, c] of [[2090, "#ff7ab8"], [2200, "#ffd23f"], [2320, "#6fe3ff"]]) s += rect(X(lx) - 10, 680, 20, 14, "#0b0a18") + beam(X(lx), 694, 160, 50, c, .35, "sweepT", dl());
   s += rect(X(2190), 790, 70, 40, "#0b0a18") + ell(X(2225), 790, 34, 8, "#0b0a18") + circ(X(2186), 800, 14, "#0b0a18") + circ(X(2268), 800, 14, "#0b0a18") + fig(X(2225), 836, .95, "#0b0a18", { hat: "short", pose: "up", cls: "bob" });
   s += fig(X(2100), 846, 1.05, "#0b0a18", { ins: "guitar", hat: "short", pose: "play", cls: "bob", st: dl() }) + fig(X(2330), 846, 1.05, "#0b0a18", { ins: "bass", hat: "pony", pose: "play", cls: "bob", st: dl() }) + fig(X(2160), 846, 1.05, "#0b0a18", { ins: "guitar", hat: "bun", pose: "play", cls: "bob", st: dl() }) + strk(`M${X(2150)} 846 L${X(2150)} 776`, "#0b0a18", 3) + circ(X(2150), 774, 4, "#0b0a18");
   s += rect(X(2060), 806, 30, 40, "#0b0a18") + rect(X(2366), 806, 30, 40, "#0b0a18");
   s += crowd(X(1600), X(2030), 908, 12, .95, "#140c18", { bob: .9, poses: ["up", "one", "up", "down"] });
   return s; }],
 [1, 4, t => { let s = "";
   // the little park, up close
   s += rect(-20, 870, 560, 40, t);
   s += strk("M70 905 L210 560 L350 905 M520 905 L380 560 L240 905", t, 12) + strk("M206 566 L384 566", t, 14);
   s += glow(290, 760, 110, "#fff0b8", .18) + g("swing", strk("M248 572 L248 790 M324 572 L324 790", t, 2.4) + rect(244, 788, 84, 9, t) + seated(268, 789, 1.7, t), "transform-origin:50% 0;animation-duration:3.8s;transform-box:fill-box");
   s += g("swing", strk("M352 572 L352 770 M376 572 L376 770", t, 2.4) + rect(344, 768, 40, 7, t), "transform-origin:50% 0;animation-duration:4.4s;animation-direction:alternate-reverse;transform-box:fill-box");
   s += rect(120, 820, 32, 86, t, 'transform="rotate(-14 136 862)"');
   s += strk("M10 905 L10 640 Q10 610 42 604", t, 8) + glow(48, 610, 70, "#fff0b8", .45, "tw") + circ(48, 610, 11, "#fff0b8");
   s += path("M-20 905 Q40 860 110 885 Q150 850 200 905 Z", t) + path("M420 905 Q470 870 540 890 Q580 860 620 905 Z", t);
   for (let k = 0; k < 8; k++) s += rect(540 + k * 20, 850, 4, 55, t);
   s += strk("M540 852 L700 852", t, 4);
   return s; }] ]});

V.unshift({ name:"The parking lot", sky:["#3a7cc0", "#8cc0e2", "#f4d89c", "#f2a65c"],
 tones:["#c8a283", "#9c7666", "#6c5052", "#44333b", "#221a21"],
 blurb:"Outside the gates of a summer festival that never booked you. The line is a mile long, the sun is merciless, and a band that didn't make the cut is playing between parked cars off a gas generator. Down the line, someone with a Walkman is letting strangers sample his album, five dollars a CD. Hostage audience. It works.",
 sky2: () => glow(2050, 520, 280, "#ffe0a0", .55) + circ(2050, 520, 80, "#fff1c4") + cloudS(500, 160, 1.5, "#fff6e6", .8) + cloudS(1400, 110, 1.2, "#fff6e6", .7) + g("fly", path("M0 140 L-30 132 L-30 148 Z", "#fff") + rect(-140, 134, 110, 12, "#ff7a1a"), "animation-duration:70s"),
 layers:[
 [.15, 0, t => { let s = rolling(575, 10, 8, t);
   const scaf = (x, y, w, h, c) => { let o = rect(x, y, 6, h, c) + rect(x + w - 6, y, 6, h, c); for (let yy = y; yy < y + h; yy += 40) o += rect(x, yy, w, 4, c) + strk(`M${x} ${yy} L${x + w} ${yy + 40}`, c, 2); return o; };
   // backstage: 18-wheeler trailers and tour buses
   for (const [x, c] of [[620, "#d8d2c8"], [880, "#bfb8ae"], [1560, "#d8d2c8"], [1820, "#bfb8ae"]]) s += rect(x, 470, 230, 80, c) + circ(x + 30, 556, 12, "#2b2226") + circ(x + 200, 556, 12, "#2b2226");
   // main stage: scaffold wings, flat truss roof, PA hangs, video walls
   s += scaf(820, 230, 80, 340, "#2b2226") + scaf(1500, 230, 80, 340, "#2b2226");
   s += rect(800, 200, 800, 34, "#2b2226"); for (let k = 0; k < 26; k++) s += strk(`M${806 + k * 30} 204 L${821 + k * 30} 230`, "#6a5a5e", 2);
   for (const px of [920, 1440]) s += [0, 1, 2, 3, 4, 5, 6].map(k => rect(px, 240 + k * 24, 44, 22, "#1b1418", `transform="rotate(${(px < 1200 ? -1 : 1) * k * 1.5} ${px + 22} 240)"`)).join("");
   s += rect(980, 250, 440, 320, "#1b1418") + g("pulse", rect(1030, 280, 340, 150, "#ff4d9d"), "animation-duration:1.4s") + glow(1200, 360, 200, "#ff4d9d", .35);
   for (const [vx, c] of [[830, "#3ab0ff"], [1510, "#ffd23f"]]) s += rect(vx, 250, 60, 90, c, 'class="tw"');
   for (let k = 0; k < 6; k++) s += beam(1000 + k * 80, 236, 380, 60, pick(["#fff8dc", "#ff4d9d", "#3ab0ff"]), .22);
   for (const [bx, c] of [[830, "#c1121f"], [1510, "#1d3557"]]) s += g("sway", rect(bx, 360, 60, 180, c), "transform-origin:50% 0;animation-duration:5s");
   // side stages: peaked canopy tents on scaffolding
   for (const [cx, c] of [[300, "#f3efe6"], [2100, "#2b2226"]]) s += scaf(cx - 150, 380, 300, 190, "#2b2226") + path(`M${cx - 170} 384 L${cx - 90} 300 L${cx} 270 L${cx + 90} 300 L${cx + 170} 384 Z`, c) + strk(`M${cx} 270 L${cx} 240`, "#2b2226", 4) + rect(cx - 120, 400, 240, 60, "#1b1418") + glow(cx, 430, 90, "#ffd23f", .3);
   // light / delay towers in the field
   for (const lx of [560, 1700, 1960]) s += scaf(lx - 20, 330, 40, 240, "#2b2226") + rect(lx - 30, 318, 60, 16, "#1b1418") + circ(lx, 326, 7, "#fff8dc", 'class="tw"');
   s += smoke(1200, 230, 3, "#fff", .2, 50);
   return s; }],
 [.45, 1, t => { let s = mist(380, "#f4d89c", .35);
   // chain-link fence with green mesh and banners
   s += `<defs><pattern id="chain" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 L0 18 M0 0 L18 0" stroke="#d8d4c8" stroke-width="1.6" fill="none"/></pattern></defs>`;
   s += rect(-20, 440, W + 40, 170, "url(#chain)", 'opacity=".75"') + rect(-20, 472, W + 40, 128, "#5f7a5a", 'opacity=".82"') + rect(-20, 472, W + 40, 128, t, 'opacity=".2"');
   s += rect(-20, 436, W + 40, 6, t) + rect(-20, 604, W + 40, 5, t);
   for (let x = 0; x < W; x += 120) s += rect(x, 432, 8, 178, t);
   for (const [bx, c, w] of [[100, "#c1121f", 260], [520, "#1d3557", 220], [1500, "#ffbe0b", 240], [1980, "#2a9d8f", 260]]) s += g("sway", rect(bx, 480, w, 70, c) + tx(bx + w / 2, 526, 30, "SUNSTROKE '99", "#fff8ec"), "transform-origin:50% 0;animation-duration:5s;" + dl());
   // the gate
   s += rect(980, 330, 20, 280, t) + rect(1380, 330, 20, 280, t) + path("M960 340 Q1190 250 1420 340 L1420 380 Q1190 300 960 380 Z", t);
   for (let k = 0; k < 4; k++) s += rect(1030 + k * 90, 540, 40, 70, t);
   s += fig(1020, 612, 1, t, { hat: "cap", pose: "hip", shades: true }) + rect(1006, 556, 28, 10, "#ffd23f");
   // the line: a long snake toward the gate
   for (let k = 0; k < 2; k++) s += strk(`M-20 ${640 + k * 40} L${940 - k * 60} ${640 + k * 40}`, "#d6b48a", 2) + strk(`M1440 ${640 + k * 40} L2440 ${640 + k * 40}`, "#d6b48a", 2);
   s += crowd(-20, 960, 662, 34, .82, t, { bob: .25, hats: ["cap", "none", "short", "afro", "bun", "pony", "cowboy"], poses: ["down", "hip", "down", "one"], ins: ["none", "none", "phone"] });
   s += crowd(1420, 2440, 662, 36, .82, t, { bob: .25, hats: ["cap", "none", "short", "afro", "bun", "pony"], poses: ["down", "hip", "down"], ins: ["none", "none", "phone"] });
   return s; }],
 [.85, 3, t => { let s = rect(-20, 690, W + 40, 260, "#a8968a") + rect(-20, 690, W + 40, 260, t, 'opacity=".18"');
   for (let x = -40; x < W; x += 180) s += path(`M${x} 700 L${x + 20} 700 L${x - 40} 905 L${x - 60} 905 Z`, "#f4ead2", 'opacity=".5"');
   const car = (x, c, kind) => kind === "van" ? path(`M${x} 820 L${x} 730 Q${x} 712 ${x + 20} 712 L${x + 210} 712 L${x + 240} 760 L${x + 250} 820 Z`, c) + rect(x + 150, 724, 56, 30, "#cfe6ff", 'opacity=".7"') + circ(x + 50, 822, 20, "#1c1418") + circ(x + 200, 822, 20, "#1c1418") : path(`M${x} 822 L${x} 780 L${x + 40} 778 L${x + 70} 744 L${x + 170} 744 L${x + 200} 778 L${x + 240} 782 L${x + 240} 822 Z`, c) + path(`M${x + 78} 774 L${x + 96} 752 L${x + 166} 752 L${x + 186} 774 Z`, "#cfe6ff", 'opacity=".6"') + circ(x + 50, 824, 19, "#1c1418") + circ(x + 194, 824, 19, "#1c1418");
   s += g("drive", `<g transform="translate(0 -62) scale(1 1)">${car(0, "#5a4a7a", "sedan")}</g>`, "animation-duration:40s;animation-delay:-28s");
   s += car(60, "#8c3a3a", "sedan") + car(340, "#3a5a8c", "sedan") + car(1880, "#6a8c3a", "sedan") + car(2150, "#c9a14a", "sedan");
   // the band's van, back doors open, amps on the asphalt, generator
   s += car(700, "#e8e0d0", "van") + rect(690, 716, 16, 100, "#d8d0c0", 'transform="rotate(-20 698 716)"');
   s += g("sway", path("M760 600 Q970 612 1180 600 L1176 668 Q970 680 764 668 Z", "#f6f1e7") + star5(970, 634, 26, "#c1121f", 'opacity=".85"'), "transform-origin:50% 0;animation-duration:6s");
   s += strk("M760 600 L760 720 M1180 600 L1180 720", t, 4);
   s += rect(1260, 770, 70, 56, "#d9452b") + circ(1280, 798, 12, t) + smoke(1300, 766, 3, "#888", .35, 14) + strk("M1260 810 Q1180 860 1100 822 Q1020 800 960 826", "#111", 3);
   for (const [ax, h] of [[820, 90], [1230, 110]]) s += rect(ax, 846 - h, 70, h, "#1c1418") + rect(ax + 6, 852 - h, 58, 8, "#8a7a6a");
   s += rect(975, 772, 100, 56, "#1c1418") + ell(1025, 772, 50, 12, "#1c1418") + circ(966, 786, 18, "#1c1418") + circ(1084, 786, 18, "#1c1418") + circ(1025, 804, 22, "#f6f1e7") + easter(1025, 804, 13);
   s += fig(1025, 776, 1.3, "#1c1418", { hat: "cap", pose: "up", cls: "bob" });
   s += fig(900, 850, 1.55, "#1c1418", { ins: "guitar", hat: "short", pose: "play", cls: "bob", st: dl() }) + fig(1190, 850, 1.55, "#1c1418", { ins: "bass", hat: "pony", pose: "play", cls: "bob", st: dl() });
   s += fig(1060, 862, 1.6, "#1c1418", { hat: "afro", pose: "one", cls: "bob" }) + strk("M1092 862 L1100 752", "#111", 3) + circ(1100, 748, 5, "#111");
   s += rect(1360, 790, 160, 8, "#c9c0b0") + strk("M1376 798 L1370 836 M1504 798 L1510 836", "#888", 3) + rect(1374, 760, 60, 30, "#2a9d8f") + tx(1404, 780, 11, "CD $5", "#fff") + rect(1450, 766, 28, 24, "#cfe6ff", 'opacity=".8"') + tx(1464, 783, 8, "TIPS", "#1d3557");
   // parking sign + attendant
   s += strk("M1680 836 L1680 700", t, 5) + rect(1630, 660, 100, 46, "#ffd23f") + tx(1680, 692, 22, "$20", "#1c1418") + tx(1680, 655, 11, "PARKING", "#1c1418");
   s += fig(1760, 836, 1.15, t, { hat: "cap", pose: "one" }) + g("swing", path("M1778 746 L1806 732 L1806 754 Z", "#ff7a1a"), "transform-origin:0 100%;animation-duration:.8s");
   // walkman guy working the line
   s += fig(470, 700, 1.25, "#2a2028", { hat: "cap", pose: "down" }) + rect(486, 636, 20, 26, "#ffd23f") + rect(446, 654, 24, 34, "#1d3557");
   s += fig(420, 700, 1.2, "#2a2028", { hat: "bun", pose: "up", phones: true, phc: "#ffd23f", cls: "bob" });
   return s; }],
 [1, 4, t => { let s = crowd(-20, 620, 905, 9, 1.4, t, { bob: .3, hats: ["cap", "none", "short", "bun", "afro"], poses: ["down", "hip", "one"], ins: ["none", "none", "phone"] }) + crowd(1600, 2420, 905, 11, 1.4, t, { bob: .3, hats: ["cap", "none", "short", "cowboy", "pony"], poses: ["down", "hip", "up"] });
   s += ell(1560, 900, 34, 18, t) + circ(1588, 880, 12, t) + rect(1580, 876, 18, 4, "#9fd3ff") + strk("M1536 892 L1526 880", t, 4);
   s += fig(700, 905, 1.5, t, { hat: "cap", pose: "down" }) + fig(700, 830, .75, t, { hat: "short", pose: "up" });
   s += rect(220, 850, 70, 46, "#2a9d8f") + rect(220, 844, 70, 8, "#fff");
   return s; }] ]});

V.push({ name:"Desert caravan", sky:["#05061f", "#140f45", "#2c1a5a", "#5a2c62"],
 tones:["#5a3f6e", "#6e4a5e", "#4a3346", "#2b1f2e", "#140e18"],
 blurb:"Middle of nowhere, Nevada, middle of the night, with Vegas a smudge of light on the horizon. A ring of RVs, trash-can bonfires, three different barbecues, and an 18-wheeler whose side folds down into a stage. Overhead, the desert sky is doing something it definitely isn't supposed to do.",
 sky2: () => { let s = ""; for (let i = 0; i < 140; i++) s += circ(rr(0, W), rr(0, 520), rr(.6, 2), "#fff", `class="tw" style="${dl()}" opacity=".85"`);
   s += strk("M-100 520 Q600 300 1200 360 T2500 200", "#c9b8ff", 120, 'opacity=".08" filter="url(#blur)"');
   const ribbon = (y0, amp, col, op, dur) => g("wave", `<path d="M-200 ${y0} C300 ${y0 - amp} 700 ${y0 + amp} 1200 ${y0 - amp * .4} S2100 ${y0 + amp} 2600 ${y0 - amp * .6}" fill="none" stroke="${col}" stroke-width="70" stroke-linecap="round" opacity="${op}" filter="url(#blur)"/>` + `<path d="M-200 ${y0} C300 ${y0 - amp} 700 ${y0 + amp} 1200 ${y0 - amp * .4} S2100 ${y0 + amp} 2600 ${y0 - amp * .6}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" opacity="${op * .9}" filter="url(#blurS)"/>`, `animation-duration:${dur}s;${dl()}`);
   s += ribbon(150, 90, "#ff4fd8", .55, 9) + ribbon(230, 70, "#2ee5c4", .5, 12) + ribbon(310, 60, "#ffb347", .45, 14) + ribbon(110, 50, "#8f6bff", .4, 16);
   for (let k = 0; k < 24; k++) s += g("tw", rect(rr(0, W), rr(80, 300), 3, rr(60, 160), pick(["#ff9ff0", "#9ffff0", "#ffe0a0"]), 'opacity=".35" filter="url(#blurS)"'), dl());
   return s; },
 layers:[
 [.12, 0, t => { let s = "";
   // Las Vegas, way off on the horizon
   s += glow(1230, 612, 220, "#ffb070", .3) + glow(1230, 600, 110, "#ffd8a0", .3) + rect(1286, 0, 6, 590, "#fff6d8", 'opacity=".22" filter="url(#blurS)"') + rect(1288, 0, 2, 590, "#fffbe8", 'opacity=".5"') + poly([[1272, 612], [1306, 612], [1289, 590]], "#2a1f40");
   for (const [x, h] of [[1100, 16], [1120, 26], [1146, 20], [1166, 34], [1190, 24], [1214, 30], [1236, 18], [1312, 22], [1334, 28], [1356, 14]]) s += rect(x, 612 - h, 16, h, "#2a1f40") + grid(x, 612 - h, 16, h, 2, Math.max(1, Math.floor(h / 6)), pick(["#ffd27a", "#ff7ad9", "#7ae0ff"]), .5, .5, .5, .3);
   s += rect(1257, 552, 4, 60, "#2a1f40") + ell(1259, 556, 9, 5, "#2a1f40") + strk("M1259 551 L1259 530", "#2a1f40", 1.5) + circ(1259, 529, 2, "#ff4a4a", 'class="tw"');
   for (const [x, w, h] of [[80, 380, 180], [700, 260, 120], [1500, 460, 210], [2100, 300, 150]]) s += path(`M${x} 620 L${x + 40} ${620 - h} L${x + w - 40} ${620 - h} L${x + w} 620 Z`, t); return s + rolling(610, 14, 8, t); }],
 [.4, 1, t => { let s = mist(420, "#5a2c62", .3) + rolling(660, 20, 8, t);
   const jt2 = (x, y, h) => strk(`M${x} ${y} L${x} ${y - h * .5} L${x - h * .3} ${y - h * .8} M${x} ${y - h * .5} L${x + h * .25} ${y - h * .75} L${x + h * .35} ${y - h}`, t, 9) + [[x - h * .3, y - h * .8], [x + h * .25, y - h * .75], [x + h * .35, y - h]].map(([a, b]) => circ(a, b, h * .09, t)).join("");
   for (const [x, h] of [[200, 160], [980, 120], [1900, 180], [2300, 130]]) s += jt2(x, 680, h);
   // RV caravan ring
   for (let k = 0; k < 6; k++) { const x = 360 + k * 300 + (k > 2 ? 160 : 0), y = 650; s += path(`M${x} ${y} L${x} ${y - 70} Q${x} ${y - 90} ${x + 20} ${y - 90} L${x + 190} ${y - 90} Q${x + 220} ${y - 90} ${x + 220} ${y - 60} L${x + 220} ${y} Z`, "#3e2e44") + rect(x + 20, y - 74, 30, 22, "#ffd27a") + rect(x + 70, y - 74, 60, 22, "#ffd27a", 'opacity=".85"') + glow(x + 100, y - 64, 60, "#ffd27a", .2) + circ(x + 40, y + 6, 14, "#140e18") + circ(x + 180, y + 6, 14, "#140e18") + path(`M${x + 60} ${y - 90} L${x + 60} ${y - 100} L${x + 160} ${y - 100} L${x + 190} ${y - 60} L${x + 160} ${y - 60} Z`, pick(["#e76f51", "#2a9d8f", "#e9c46a"]), 'opacity=".7"'); if (k === 4) s += strk(`M${x + 150} ${y - 90} L${x + 150} ${y - 120}`, "#3e2e44", 3) + path(`M${x + 130} ${y - 126} Q${x + 150} ${y - 160} ${x + 176} ${y - 130} Z`, "#bfb8c8"); }
   s += lights(360, 1260, 560, 40, ["#ffd23f", "#ff4fd8", "#2ee5c4"], 22) + lights(1420, 2260, 560, 40, ["#ffd23f", "#ff4fd8", "#2ee5c4"], 20);
   return s; }],
 [.8, 3, t => { let s = rolling(720, 10, 6, t);
   // the 18-wheeler: cab + trailer whose side folds down into a stage
   const tx0 = 900, ty = 760;
   s += path(`M${tx0 - 230} ${ty} L${tx0 - 230} ${ty - 120} Q${tx0 - 230} ${ty - 160} ${tx0 - 180} ${ty - 160} L${tx0 - 120} ${ty - 160} L${tx0 - 100} ${ty - 110} L${tx0 - 20} ${ty - 100} L${tx0 - 20} ${ty} Z`, "#7a1f2a") + rect(tx0 - 210, ty - 150, 60, 44, "#ffd27a", 'opacity=".6"') + rect(tx0 - 120, ty - 200, 10, 80, "#9aa0a8") + smoke(tx0 - 115, ty - 210, 3, "#888", .35, 12) + circ(tx0 - 190, ty + 4, 26, "#140e18") + circ(tx0 - 70, ty + 4, 26, "#140e18");
   s += rect(tx0, ty - 220, 700, 200, "#2a2030") + rect(tx0 + 10, ty - 210, 680, 180, "#3a2440") + glow(tx0 + 350, ty - 120, 260, "#ff4fd8", .35);
   s += path(`M${tx0} ${ty - 20} L${tx0 + 700} ${ty - 20} L${tx0 + 760} ${ty + 40} L${tx0 - 60} ${ty + 40} Z`, "#4a3a50") + rect(tx0 - 60, ty + 40, 820, 8, "#2b1f2e") + strk(`M${tx0 + 20} ${ty - 220} L${tx0 + 20} ${ty - 260} L${tx0 + 680} ${ty - 260} L${tx0 + 680} ${ty - 220}`, "#2b1f2e", 6);
   for (let k = 0; k < 7; k++) { const lx = tx0 + 60 + k * 95, c = pick(["#ff4fd8", "#2ee5c4", "#ffb347", "#fff8dc"]); s += rect(lx - 10, ty - 262, 20, 16, "#140e18") + beam(lx, ty - 246, 260, 60, c, .3, "sweepT", dl()); }
   s += circ(tx0 + 40, ty + 50, 22, "#140e18") + circ(tx0 + 640, ty + 50, 22, "#140e18") + rect(tx0 + 660, ty + 10, 30, 40, "#140e18") + easter(tx0 + 675, ty + 30, 9);
   s += fig(tx0 + 200, ty - 20, 1.35, "#140e18", { ins: "guitar", hat: "short", pose: "play", cls: "bob", st: dl() }) + fig(tx0 + 500, ty - 20, 1.35, "#140e18", { ins: "bass", hat: "pony", pose: "play", cls: "bob", st: dl() }) + fig(tx0 + 350, ty - 20, 1.4, "#140e18", { hat: "afro", pose: "one", cls: "bob" }) + strk(`M${tx0 + 372} ${ty - 20} L${tx0 + 380} ${ty - 120}`, "#140e18", 3);
   s += rect(tx0 + 320, ty - 90, 70, 40, "#140e18") + ell(tx0 + 355, ty - 90, 36, 8, "#140e18") + fig(tx0 + 355, ty - 92, .9, "#140e18", { hat: "cap", pose: "up", cls: "bob" });
   for (const sx of [tx0 - 120, tx0 + 800]) s += rect(sx, ty - 80, 70, 130, "#140e18") + g("pulse", circ(sx + 35, ty - 40, 22, "#2b1f2e"), "") + g("pulse", circ(sx + 35, ty + 14, 26, "#2b1f2e"), "animation-delay:-.3s");
   // trash-can bonfires
   for (const bx of [360, 1900, 2240]) s += glow(bx, 720, 120, "#ff8a2a", .5, "tw") + rect(bx - 26, 720, 52, 64, "#3a3036") + strk(`M${bx - 26} 736 L${bx + 26} 736 M${bx - 26} 762 L${bx + 26} 762`, "#2a2026", 3) + [0, 1, 2].map(k => g("flame", path(`M${bx - 22 + k * 16} 722 Q${bx - 14 + k * 16} 680 ${bx - 8 + k * 16} ${650 + k * 10} Q${bx + k * 16} 690 ${bx + 6 + k * 16} 722 Z`, pick(["#ffb347", "#ff6a1a", "#ffd23f"])), dl())).join("") + Array.from({ length: 5 }, (_, k) => g("rise", circ(bx + rr(-20, 20), 650, 2.5, "#ffd23f"), `animation-delay:-${k * .8}s;animation-duration:3s`)).join("");
   // barbecues
   for (const [gx, kind] of [[560, "kettle"], [1780, "barrel"], [2080, "hubcap"]]) { if (kind === "kettle") s += path(`M${gx - 34} 730 Q${gx} 776 ${gx + 34} 730 Z`, "#140e18") + strk(`M${gx - 20} 760 L${gx - 30} 800 M${gx + 20} 760 L${gx + 30} 800 M${gx} 770 L${gx} 800`, "#140e18", 3); if (kind === "barrel") s += path(`M${gx - 50} 730 L${gx + 50} 730 Q${gx + 50} 770 ${gx} 772 Q${gx - 50} 770 ${gx - 50} 730 Z`, "#140e18") + strk(`M${gx - 40} 766 L${gx - 46} 800 M${gx + 40} 766 L${gx + 46} 800`, "#140e18", 4); if (kind === "hubcap") s += ell(gx, 770, 30, 8, "#9aa0a8") + rect(gx - 4, 770, 8, 30, "#140e18"); s += glow(gx, 728, 40, "#ff6a1a", .5, "tw") + smoke(gx, 716, 4, "#cfc8d8", .35, 20) + fig(gx + 54, 800, 1.15, t, { hat: "cap", pose: "hip" }); }
   s += ell(470, 804, 22, 11, t) + circ(492, 790, 9, t) + poly([[488, 782], [494, 770], [498, 784]], t) + strk("M448 800 Q438 790 444 778", t, 4);
   s += crowd(1700, 2380, 820, 10, 1.1, t, { bob: .8, poses: ["up", "one", "hip"], hats: ["cowboy", "none", "cap", "afro", "pony"] }) + crowd(600, 880, 820, 5, 1.1, t, { bob: .8, poses: ["up", "one"] });
   return s; }],
 [1, 4, t => { let s = crowd(-20, 700, 905, 9, 1.45, t, { bob: .7, poses: ["up", "one", "down"], hats: ["cowboy", "none", "cap", "bun", "afro"] }) + crowd(1600, 2420, 905, 10, 1.45, t, { bob: .7, poses: ["up", "one", "down"], hats: ["cowboy", "none", "cap", "pony"] });
   s += glow(1200, 880, 90, "#ff8a2a", .45, "tw") + [0, 1, 2].map(k => g("flame", path(`M${1180 + k * 18} 900 Q${1188 + k * 18} 850 ${1196 + k * 18} 830 Q${1204 + k * 18} 860 ${1210 + k * 18} 900 Z`, pick(["#ffb347", "#ff6a1a"])), dl())).join("") + fig(1100, 905, 1.3, t, { hat: "none", pose: "one" }) + strk("M1124 822 L1176 850", t, 2) + circ(1178, 851, 4, "#fff4e0");
   s += path("M1320 905 L1360 860 L1400 905 Z", t) + rect(1340, 860, 40, 6, t);
   s += ell(1480, 870, 14, 18, "#ff6fa8") + strk("M1488 856 Q1500 830 1490 820", "#ff6fa8", 5) + circ(1488, 818, 6, "#ff6fa8") + strk("M1480 888 L1480 905", "#ff6fa8", 2);
   s += strk("M2360 905 L2360 760 L2320 720 M2360 790 L2400 740 L2410 700", t, 12) + circ(2320, 716, 16, t) + circ(2410, 696, 16, t);
   return s; }] ]});

V.push({ name:"London rooftop", sky:["#7f8a99", "#a7b0bb", "#d3d7da"],
 tones:["#a3abb4", "#848c97", "#5e636d", "#3b3d45", "#1c1d22"],
 blurb:"A cold, gray lunchtime in the West End. A band has hauled its amps onto an office roof and started playing unannounced. Down on the street, traffic has stopped, office workers are hanging out of every window, and two police officers are heading for the front door.",
 sky2: () => Array.from({ length: 6 }, () => cloudS(rr(0, W), rr(40, 200), rr(1.4, 2.4), "#c4cad1", .85)).join("") + g("fly", [0, 1, 2].map(k => path(`M${k * 30} ${110 + k * 12} q8 -8 16 0 q8 -8 16 0`, "none", 'stroke="#3a3c44" stroke-width="2.4"')).join(""), "animation-duration:34s"),
 layers:[
 // distant skyline peeking over the roofs
 [.12, 0, t => { let s = ""; for (let x = -20; x < W; x += rr(50, 110)) s += rect(x, 330 - rr(20, 80), rr(50, 110), 200, t);
   s += rect(300, 200, 200, 130, t) + path("M320 200 Q400 100 480 200 Z", t) + rect(394, 70, 12, 40, t) + circ(400, 66, 6, t);
   s += rect(1640, 110, 50, 220, t) + path("M1636 110 L1665 50 L1694 110 Z", t) + circ(1665, 146, 15, "#d3d7da");
   s += rect(2050, 90, 30, 240, t) + rect(2040, 130, 50, 24, t) + rect(2040, 176, 50, 14, t) + rect(2061, 40, 8, 50, t);
   return s; }],
 // back row of rooftops and chimney pots
 [.35, 1, t => { let s = mist(240, "#d3d7da", .3);
   for (let x = -20; x < W; x += rr(200, 280)) { const w = rr(200, 270), y = rr(300, 340); s += rect(x, y, w, 600, t) + path(`M${x - 6} ${y} L${x + 18} ${y - 36} L${x + w - 18} ${y - 36} L${x + w + 6} ${y} Z`, "#6a707b");
     for (let k = 0; k < 2; k++) { const cx = x + 30 + k * (w - 60); s += rect(cx - 16, y - 76, 32, 42, "#727883") + [0, 1, 2].map(j => rect(cx - 13 + j * 10, y - 88, 7, 14, "#a86a52")).join(""); }
     if (R() < .6) s += strk(`M${x + w / 2} ${y - 36} L${x + w / 2} ${y - 92} M${x + w / 2 - 20} ${y - 84} L${x + w / 2 + 20} ${y - 84}`, "#3a3c44", 2); }
   s += fig(240, 330, .7, t, { pose: "up" }) + fig(1980, 316, .7, t, { pose: "hip", hat: "top" });
   return s; }],
 // the band's building and its neighbours, seen from across the street
 [.7, 2, t => { let s = `<g transform="translate(0 100)">`;
   const facade = (x, w, top, col, rows) => { let o = rect(x, top, w, 900 - top, col) + rect(x - 8, top - 10, w + 16, 14, "#4a4d56"); const cols = Math.floor(w / 90); for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const wx = x + 22 + c * (w - 30) / cols, wy = top + 40 + r * 110; o += rect(wx, wy, 40, 70, "#2c2e35") + rect(wx + 3, wy + 3, 34, 64, R() < .45 ? "#e9e4c8" : "#4a4f5a") + rect(wx - 4, wy + 70, 48, 6, "#c7c9cc"); } return o; };
   s += facade(-20, 560, 300, t, 3) + facade(1820, 620, 320, t, 3);
   s += facade(560, 1240, 240, "#6a6e78", 4);
   // the roof: parapet, amps, drum kit, the band (small and high)
   s += rect(560, 220, 1240, 22, "#4a4d56");
   s += rect(860, 168, 34, 52, "#2a2b31") + rect(1420, 164, 40, 56, "#2a2b31") + rect(1100, 188, 60, 32, "#2a2b31") + ell(1130, 188, 30, 7, "#2a2b31") + circ(1130, 204, 13, "#e9e4c8") + easter(1130, 204, 8);
   s += fig(960, 222, .95, "#26272d", { ins: "guitar", hat: "short", pose: "play", cls: "bob", st: dl() }) + fig(1050, 222, 1, "#26272d", { ins: "guitar", hat: "pony", pose: "play", cls: "bob", st: dl() }) + fig(1130, 190, .8, "#26272d", { hat: "short", pose: "up", cls: "bob" }) + fig(1260, 222, .95, "#26272d", { ins: "bass", hat: "short", pose: "play", cls: "bob", st: dl() }) + strk("M1066 222 L1070 160", "#26272d", 2) + circ(1070, 158, 3, "#26272d");
   s += fig(700, 222, .9, "#26272d", { pose: "hip" }) + fig(1600, 222, .9, "#26272d", { pose: "one", hat: "cap" }) + `<g transform="translate(3060 0) scale(-1 1)">${filmCam(1530, 222, .7, "#26272d")}</g>`;
   s += fig(300, 302, .85, "#7a3a4a", { dress: true, hat: "short", pose: "one" });
   for (let k = 0; k < 9; k++) s += g("bobs", ell(600 + k * 26, 214, 7, 5, "#6f7480") + circ(606 + k * 26, 209, 3.4, "#6f7480"), dl());
   // office workers leaning out of windows
   for (const [wx, wy] of [[640, 280], [860, 390], [1180, 280], [1400, 500], [1560, 390], [1020, 500]]) s += fig(wx + 20, wy + 70, .85, "#2c2e35", { pose: "one", hat: pick(["short", "bun", "none"]) });
   // ground floor: shopfronts and the front door, police heading in
   return s + `</g>`; }],
 // the street
 [.9, 3, t => { let s = rect(560, 700, 1240, 112, "#3b3d45") + rect(1120, 690, 120, 122, "#1c1d22") + glow(1180, 740, 80, "#e9e4c8", .25) + rect(-20, 830, W + 40, 100, "#4a4c52") + rect(-20, 812, W + 40, 20, "#8a8c90");
   for (const px of [1150, 1205]) s += g("bob", fig(px, 812, 1.25, "#1d2a4a", { pose: "down" }) + path(`M${px - 8} ${812 - 76} Q${px} ${812 - 108} ${px + 8} ${812 - 76} Z`, "#1d2a4a") + circ(px, 812 - 102, 3, "#c0c4c8"), "animation-duration:.7s");
   s += rect(1560, 700, 40, 112, "#c8102e") + rect(1564, 706, 32, 60, "#e9e4c8", 'opacity=".5"') + path("M1556 700 Q1580 684 1604 700 Z", "#c8102e");
   s += strk("M420 812 L420 600 Q420 580 444 576", t, 7) + glow(448, 580, 40, "#fff3cc", .45) + circ(448, 580, 8, "#fff3cc") + fig(420, 690, 1.1, t, { pose: "up", hat: "cap" });
   s += g("driveL", rect(0, 640, 260, 90, "#c8102e") + rect(0, 730, 260, 90, "#c8102e") + Array.from({ length: 6 }, (_, k) => rect(12 + k * 40, 652, 30, 30, "#e9e4c8") + rect(12 + k * 40, 744, 30, 30, "#e9e4c8")).join("") + circ(50, 822, 20, "#1c1d22") + circ(210, 822, 20, "#1c1d22"), "animation-duration:36s;animation-delay:-20s");
   s += g("drive", path("M0 840 L0 800 Q0 780 30 778 L60 760 L140 760 L170 778 Q200 780 200 800 L200 840 Z", "#1c1d22") + circ(40, 842, 16, "#0c0c10") + circ(160, 842, 16, "#0c0c10") + rect(70, 768, 30, 16, "#6a7280") + rect(110, 768, 30, 16, "#6a7280"), "animation-duration:26s");
   s += crowd(-20, 1100, 840, 22, 1.15, t, { bob: .4, poses: ["one", "down", "one", "hip"], hats: ["short", "top", "bun", "none", "cap"] }) + crowd(1260, 2420, 840, 22, 1.15, t, { bob: .4, poses: ["one", "down", "one", "hip"], hats: ["short", "top", "bun", "none"] });
   return s; }],
 [1, 4, t => { let s = crowd(-20, 2420, 920, 22, 1.55, t, { bob: .3, poses: ["one", "down", "hip"], hats: ["short", "top", "bun", "none", "cap"] });
   for (const ux of [520, 1640, 2100]) s += path(`M${ux - 60} 760 Q${ux} 712 ${ux + 60} 760 Z`, t) + strk(`M${ux} 760 L${ux} 820`, t, 3);
   return s; }] ]});
// ---- Boogie Holler critters ----
const deer = (x, y, s, c, ant = true, dir = 1) => { const u = s, X = d => f(x + d * u * dir), Y = d => f(y - d * u); let b = ell(x, y - 34 * u, 26 * u, 11 * u, c) + path(`M${X(18)} ${Y(38)} L${X(30)} ${Y(66)} L${X(38)} ${Y(64)} L${X(28)} ${Y(32)} Z`, c) + ell(x + 38 * dir * u, y - 68 * u, 9 * u, 5 * u, c) + path(`M${X(31)} ${Y(72)} L${X(28)} ${Y(82)} L${X(35)} ${Y(74)} Z`, c);
  for (const lx of [-20, -13, 14, 20]) b += strk(`M${X(lx)} ${Y(30)} L${X(lx + (lx > 0 ? 2 : -1))} ${y}`, c, 3 * u);
  b += strk(`M${X(-25)} ${Y(38)} L${X(-30)} ${Y(44)}`, c, 3 * u);
  if (ant) b += strk(`M${X(33)} ${Y(76)} Q${X(26)} ${Y(96)} ${X(40)} ${Y(106)} M${X(29)} ${Y(90)} L${X(20)} ${Y(96)} M${X(36)} ${Y(76)} Q${X(46)} ${Y(94)} ${X(54)} ${Y(100)} M${X(45)} ${Y(90)} L${X(54)} ${Y(88)}`, c, 2 * u);
  return b; };
const bearSit = (x, y, s, c) => { const u = s; return ell(x, y - 36 * u, 30 * u, 38 * u, c) + circ(x, y - 82 * u, 19 * u, c) + circ(x - 14 * u, y - 98 * u, 6.5 * u, c) + circ(x + 14 * u, y - 98 * u, 6.5 * u, c) + ell(x, y - 74 * u, 9 * u, 7 * u, c) + ell(x - 22 * u, y - 4 * u, 14 * u, 7 * u, c) + ell(x + 22 * u, y - 4 * u, 14 * u, 7 * u, c) + strk(`M${f(x - 24 * u)} ${f(y - 56 * u)} Q${f(x - 30 * u)} ${f(y - 36 * u)} ${f(x - 12 * u)} ${f(y - 30 * u)} M${f(x + 24 * u)} ${f(y - 56 * u)} Q${f(x + 30 * u)} ${f(y - 36 * u)} ${f(x + 12 * u)} ${f(y - 30 * u)}`, c, 10 * u); };
const bearWalk = (x, y, s, c) => { const u = s; return path(`M${f(x - 50 * u)} ${f(y - 22 * u)} Q${f(x - 52 * u)} ${f(y - 52 * u)} ${f(x - 20 * u)} ${f(y - 56 * u)} Q${f(x + 10 * u)} ${f(y - 66 * u)} ${f(x + 34 * u)} ${f(y - 50 * u)} L${f(x + 46 * u)} ${f(y - 44 * u)} L${f(x + 62 * u)} ${f(y - 40 * u)} L${f(x + 58 * u)} ${f(y - 30 * u)} L${f(x + 40 * u)} ${f(y - 28 * u)} L${f(x + 36 * u)} ${f(y - 18 * u)} Z`, c) + circ(x + 40 * u, y - 52 * u, 5 * u, c) + [-42, -26, 18, 32].map(lx => rect(x + lx * u, y - 26 * u, 11 * u, 26 * u, c)).join(""); };
const raccoon = (x, y, s, c, ring = "#3a3a3a") => { const u = s; let b = ell(x, y - 12 * u, 20 * u, 12 * u, c) + circ(x + 20 * u, y - 18 * u, 9 * u, c) + poly([[x + 14 * u, y - 24 * u], [x + 16 * u, y - 34 * u], [x + 21 * u, y - 26 * u]], c) + poly([[x + 22 * u, y - 26 * u], [x + 27 * u, y - 34 * u], [x + 28 * u, y - 24 * u]], c) + poly([[x + 26 * u, y - 20 * u], [x + 36 * u, y - 15 * u], [x + 26 * u, y - 13 * u]], c);
  b += rect(x + 14 * u, y - 21 * u, 14 * u, 4 * u, ring) + [-12, -4, 8, 14].map(lx => rect(x + lx * u, y - 6 * u, 4.5 * u, 6 * u, c)).join("");
  for (let k = 0; k < 5; k++) b += ell(x - (20 + k * 7) * u, y - (14 + k * 3) * u, 5 * u, 6 * u, k % 2 ? ring : c);
  return b; };
const butterfly = (y, c, dur) => g("fly", `<g transform="translate(0 ${f(y)})">` + g("flap", ell(-7, -5, 8, 10, c) + ell(7, -5, 8, 10, c) + ell(-5, 7, 5, 6, c) + ell(5, 7, 5, 6, c) + rect(-1, -10, 2, 20, "#1a1010"), `animation-duration:${rr(.16, .26).toFixed(2)}s`) + `</g>`, `animation-duration:${dur}s;${dl()}`);
const birds = (y, n, c, dur) => g("fly", Array.from({ length: n }, (_, k) => g("flap", strk(`M${k * 34 - (k % 2) * 10} ${y + Math.abs(k - n / 2) * 14} q10 -10 20 0 q10 -10 20 0`, c, 3), `animation-duration:${rr(.4, .7).toFixed(2)}s`)).join(""), `animation-duration:${dur}s;${dl()}`);
const dome = (x, y, w, h, c, door, lit) => path(`M${x - w / 2} ${y} Q${x - w / 2} ${y - h} ${x} ${y - h} Q${x + w / 2} ${y - h} ${x + w / 2} ${y} Z`, c) + strk(`M${x - w / 2} ${y} Q${x} ${y - h * 1.5} ${x + w / 2} ${y}`, door, 2.5) + poly([[x - w * .14, y], [x, y - h * .62], [x + w * .14, y]], lit ? "#ffd27a" : door) + (lit ? glow(x, y - h * .3, w * .4, "#ffd27a", .35) : "");

V.push({ name:"Boogie Holler", sky:["#2b1f5c", "#7b3b8c", "#e2537a", "#f7863a", "#ffc65c"],
 tones:["#4a3d7a", "#1f2c24", "#1a241d", "#141c16", "#0b110d"],
 blurb:"A private clearing in the Carolina Piedmont, ringed by hardwoods. A giant stump burns in the middle of a drum circle, the band plays under rainbow streamers, and the wildlife came for the music too.",
 sky2: () => { let s = glow(1000, 470, 380, "#ffb347", .6) + circ(1000, 470, 95, "#ffe08a") + glow(1000, 470, 170, "#fff1c4", .5);
   for (let i = 0; i < 7; i++) { const x = rr(0, W), y = rr(110, 340); s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rr(160, 340))}" ry="${f(rr(10, 20))}" fill="${pick(["#ff8f6b", "#ffb36b", "#d9548a"])}" opacity=".7"/>`; }
   s += birds(180, 5, "#2b1f3a", 46) + birds(240, 3, "#2b1f3a", 38) + birds(130, 4, "#2b1f3a", 58);
   return s; },
 layers:[
 [.1, 0, t => ridge([[-40, 540], [300, 470], [650, 520], [1000, 455], [1400, 510], [1800, 450], [2150, 500], [2440, 470]], "#7d5a9e") + ridge([[-40, 580], [400, 520], [900, 565], [1300, 515], [1750, 560], [2200, 520], [2440, 550]], t)],
 [.3, 1, t => { let s = ridge([[-40, 640], [800, 620], [1600, 630], [2440, 615]], t);
   for (let x = -60; x < W + 60; x += rr(60, 110)) { const side = Math.abs(x - 1200) / 1200; s += tree(x, 650, rr(110, 160) + Math.pow(side, 2) * 380, t); }
   return s; }],
 [.55, 2, t => { let s = ridge([[-40, 700], [700, 680], [1400, 690], [2440, 675]], "#26341f");
   // stage
   s += `<g transform="translate(1560 674) scale(.7) translate(-1200 -674)">` + rect(880, 360, 640, 300, "#2b1d2e") + glow(1200, 520, 260, "#ffcf7a", .35) + glow(1000, 450, 90, "#ff6fa0", .3) + glow(1400, 450, 90, "#6fc8ff", .3);
   s += rect(860, 640, 680, 34, t);
   const RB = ["#e63946", "#f4a261", "#ffd23f", "#2ec27e", "#3a86ff", "#7b5cff", "#d65db1"];
   RB.forEach((c, k) => { s += strk(`M880 ${352 + k * 7} Q1200 ${430 + k * 7} 1520 ${352 + k * 7}`, c, 7);
     s += g("wave", strk(`M${884 + k * 8} 350 q-14 60 0 120 t0 120 t0 110`, c, 6), `animation-duration:${rr(2.5, 4).toFixed(1)}s;${dl()}`) + g("wave", strk(`M${1516 - k * 8} 350 q14 60 0 120 t0 120 t0 110`, c, 6), `animation-duration:${rr(2.5, 4).toFixed(1)}s;${dl()}`); });
   for (let k = 0; k < 12; k++) { const x = 920 + k * 52; s += g("wave", strk(`M${x} 356 q8 30 0 60 t0 50`, RB[k % 7], 5), `animation-duration:${rr(2, 3.5).toFixed(1)}s;${dl()}`); }
   s += rect(846, 270, 708, 80, "#3d2a1c") + strk("M850 310 L1550 310", "#2a1c12", 3) + tx(1200, 330, 58, "BOOGIE HOLLER", "#ffd23f") + rect(840, 270, 34, 404, "#3d2a1c") + rect(1526, 270, 34, 404, "#3d2a1c");
   s += rect(890, 560, 60, 80, t) + rect(1450, 560, 60, 80, t);
   [["banjo", "cap"], ["guitar", "short"], ["fiddle", "pony"], ["bass", "afro"]].forEach(([it, h], i) => s += fig(1000 + i * 120, 640, 1.25, t, { ins: it, pose: "play", hat: h, cls: "bob", st: dl() }));
   s += rect(1300, 590, 60, 40, t) + ell(1330, 590, 30, 8, t) + `</g>`;
   // tents
   const TC = ["#c0573e", "#3e7cb1", "#d9a441", "#5a8a4a", "#8a4fa0"];
   for (const [x, w] of [[90, 160], [300, 130], [520, 170], [720, 120], [920, 110], [2020, 130], [2200, 170], [2380, 140]]) { const c = pick(TC); s += dome(x, 700, w, w * .55, c, "#00000055", R() < .5); }
   s += easter(300, 660, 9);
   s += crowd(40, 820, 712, 7, 1.0, t, { bob: .4 }) + crowd(1980, 2400, 712, 5, 1.0, t, { bob: .4 });
   s += deer(160, 640, 1.1, t, true, 1) + deer(2280, 645, 1.0, t, false, -1) + deer(2360, 648, .9, t, false, -1);
   return s; }],
 [.8, 3, t => { let s = ridge([[-40, 760], [800, 740], [1600, 752], [2440, 738]], "#1d2a1b") + glow(1200, 760, 240, "#ff8a3d", .3);
   const ring = (a, rx, ry) => [1200 + rx * Math.cos(a), 812 + ry * Math.sin(a)];
   for (let k = 0; k < 11; k++) { const a = Math.PI + (k + .5) * Math.PI / 11, [x, y] = ring(a, 400, 46); s += fig(x, y, 1.3, t, { ins: "drum", pose: "play", hat: pick(["dread", "none", "cap", "bun", "afro"]), cls: "bob", st: `${dl()};animation-duration:.4s` }); }
   // giant stump bonfire
   s += `<g transform="translate(1200 830) scale(.62) translate(-1200 -830)">` + path("M1010 830 Q1060 812 1070 760 L1080 640 L1320 640 L1330 760 Q1340 812 1390 830 Z", "#2a1a10") + ell(1200, 640, 120, 22, "#4a2e18") + ell(1200, 640, 80, 14, "#5e3a1c") + strk("M1100 700 L1104 800 M1160 680 L1158 810 M1250 690 L1254 812 M1300 700 L1296 790", "#1a100a", 4);
   s += glow(1200, 560, 170, "#ff8a3d", .45);
   for (const [dx, h, w, c] of [[-80, 150, 34, "#e8431f"], [-40, 230, 40, "#ff6b2b"], [0, 290, 46, "#ff6b2b"], [45, 220, 40, "#ff6b2b"], [85, 140, 30, "#e8431f"], [-30, 160, 28, "#ffb347"], [20, 200, 30, "#ffb347"], [0, 120, 22, "#ffe08a"]]) s += g("flame", path(`M${1200 + dx - w} 646 Q${1200 + dx - w * .8} ${646 - h * .55} ${1200 + dx} ${646 - h} Q${1200 + dx + w * .8} ${646 - h * .55} ${1200 + dx + w} 646 Z`, c), `${dl()};animation-duration:${rr(.3, .6).toFixed(2)}s`);
   for (let k = 0; k < 14; k++) s += g("rise", circ(1200 + rr(-70, 70), 460 + rr(-40, 40), rr(2, 4), "#ffd27a"), `${dl()};animation-duration:${rr(2, 4).toFixed(1)}s`);
   s += smoke(1200, 330, 4, "#c9b0c9", .25, 30) + `</g>`;
   // dancers on the inner perimeter
   s += fig(1350, 818, 1.4, t, { pose: "up", hat: "pony", dress: true, cls: "bob", st: `${dl()};animation-duration:.45s` }) + fig(1050, 818, 1.35, t, { pose: "one", hat: "afro", cls: "bob", st: `${dl()};animation-duration:.55s` });
   return s; }],
 [1, 4, t => { let s = "";
   for (const [x, y, sc] of [[560, 872, 1.45], [780, 892, 1.5], [1620, 892, 1.5], [1840, 872, 1.45]]) s += fig(x, y, sc, t, { ins: "drum", pose: "play", hat: pick(["dread", "cap", "none", "bun"]), cls: "bob", st: `${dl()};animation-duration:.4s` });
   s += bearSit(1000, 890, 1.2, t);
   s += rect(2080, 840, 100, 54, "#3e7cb1") + rect(2080, 832, 100, 12, "#e8eef4", 'transform="rotate(-14 2080 832)"') + raccoon(2160, 842, 1.5, t, "#3b3f3a");
   s += raccoon(330, 880, 1.4, t, "#3b3f3a") + bearWalk(110, 880, 1.4, t);
   for (let k = 0; k < 9; k++) s += butterfly(rr(380, 820), pick(["#ffb3d9", "#ffd23f", "#8fd3ff", "#ff8f4b", "#c9a0ff"]), rr(36, 70).toFixed(0));
   return s; }] ]});
// ---- cabin kit ----
const logs = (x, y, w, h, c, ln) => { let b = rect(x, y, w, h, c); for (let yy = y + 11; yy < y + h - 2; yy += 13) b += strk(`M${f(x + 3)} ${f(yy)} L${f(x + w - 3)} ${f(yy)}`, ln, 2.2); for (let yy = y + 5; yy < y + h - 4; yy += 13) b += circ(x - 2, yy + 1, 5, ln) + circ(x + w + 2, yy + 1, 5, ln); return b; };
const win = (x, y, w, h, fr, on = true) => (on ? glow(x + w / 2, y + h / 2, Math.max(w, h) * .9, "#ffb85c", .35) + rect(x, y, w, h, "#ffcf7a", R() < .4 ? `class="flick" style="${dl()}"` : "") : rect(x, y, w, h, "#2a2f3a")) + strk(`M${f(x + w / 2)} ${y} L${f(x + w / 2)} ${y + h} M${x} ${f(y + h / 2)} L${x + w} ${f(y + h / 2)}`, fr, 2.4) + strk(`M${x} ${y} H${x + w} V${y + h} H${x} Z`, fr, 3);
const bus = (x, y, w, body, trim, o = {}) => { const h = w * .27; let b = `<g transform="rotate(${o.rot || 0} ${x + w / 2} ${y})">`;
  b += path(`M${x} ${y - 10} L${x} ${y - h + 8} Q${x} ${y - h} ${x + 10} ${y - h} L${x + w - 26} ${y - h} Q${x + w - 6} ${y - h} ${x + w - 4} ${y - h + 22} L${x + w} ${y - h * .45} L${x + w} ${y - 10} Z`, body);
  for (let k = 0; k < 7; k++) { const wx = x + 14 + k * (w - 60) / 7; b += o.lit && k === o.lit ? rect(wx, y - h + 10, (w - 60) / 7 - 8, h * .3, "#ffcf7a", `class="flick" style="${dl()}"`) + glow(wx + 10, y - h + 20, 30, "#ffb85c", .3) : rect(wx, y - h + 10, (w - 60) / 7 - 8, h * .3, trim); }
  b += rect(x + w - 40, y - h + 10, 30, h * .32, trim) + strk(`M${x} ${f(y - h * .45)} H${x + w}`, trim, 2.2) + strk(`M${x} ${f(y - h * .38)} H${x + w}`, trim, 2.2);
  for (let k = 0; k < 6; k++) b += ell(x + rr(10, w - 20), y - rr(14, h - 14), rr(6, 16), rr(4, 9), "#3b2414", 'opacity=".55"');
  b += circ(x + w * .2, y - 6, 15, "#0b0e0c") + (o.flat ? ell(x + w * .78, y - 2, 18, 9, "#0b0e0c") : circ(x + w * .78, y - 6, 15, "#0b0e0c"));
  for (let k = 0; k < 6; k++) { const vx = x + rr(0, w); b += strk(`M${f(vx)} ${y} q${rr(-8, 8).toFixed(0)} -${rr(14, 34).toFixed(0)} ${rr(-4, 4).toFixed(0)} -${rr(30, 60).toFixed(0)}`, "#1f3a22", 3); }
  return b + `</g>`; };
const owlFig = (x, y, k, c, e) => { const X = d => f(x + d * k), Y = d => f(y + d * k);
  return path(`M${X(-18)} ${Y(-14)} L${X(-14)} ${Y(-30)} L${X(-6)} ${Y(-20)} Q${X(0)} ${Y(-22)} ${X(6)} ${Y(-20)} L${X(14)} ${Y(-30)} L${X(18)} ${Y(-14)} Q${X(22)} ${Y(6)} ${X(14)} ${Y(22)} Q${X(0)} ${Y(30)} ${X(-14)} ${Y(22)} Q${X(-22)} ${Y(6)} ${X(-18)} ${Y(-14)} Z`, c)
   + g("tw", circ(x - 7 * k, y - 9 * k, 5.4 * k, e) + circ(x + 7 * k, y - 9 * k, 5.4 * k, e) + glow(x, y - 9 * k, 18 * k, e, .35), dl()) + circ(x - 7 * k, y - 9 * k, 2 * k, c) + circ(x + 7 * k, y - 9 * k, 2 * k, c) + poly([[x - 2 * k, y - 4 * k], [x + 2 * k, y - 4 * k], [x, y]], e); };
const cart = (x, y, k, c, top) => { const X = d => x + d * k, Y = d => y - d * k;
  return rect(X(-46), Y(108), 92 * k, 7 * k, top) + strk(`M${f(X(-40))} ${f(Y(102))} L${f(X(-38))} ${f(Y(30))} M${f(X(40))} ${f(Y(102))} L${f(X(42))} ${f(Y(24))}`, c, 3.2 * k)
   + path(`M${f(X(-50))} ${f(Y(10))} L${f(X(-48))} ${f(Y(32))} L${f(X(8))} ${f(Y(34))} L${f(X(30))} ${f(Y(26))} L${f(X(52))} ${f(Y(24))} L${f(X(54))} ${f(Y(10))} Z`, c)
   + circ(X(-32), Y(8), 9 * k, c) + circ(X(36), Y(8), 9 * k, c) + strk(`M${f(X(26))} ${f(Y(34))} L${f(X(20))} ${f(Y(52))}`, c, 2.4 * k) + ell(X(18), Y(54), 7 * k, 2.4 * k, c); };
const tarp = (pts, ex = "") => { const c = "#2f64a0"; let b = poly(pts, c, ex); const [a, z] = [pts[0], pts[pts.length - 1]]; for (let k = 1; k < 4; k++) { const t2 = k / 4, x = a[0] + (pts[1][0] - a[0]) * t2, y = a[1] + (pts[1][1] - a[1]) * t2; b += strk(`M${f(x)} ${f(y)} q${rr(-6, 6).toFixed(0)} ${rr(14, 26).toFixed(0)} ${rr(-4, 4).toFixed(0)} ${rr(34, 52).toFixed(0)}`, "#1e4677", 2.4, 'opacity=".8"'); } return b + pts.map(([x, y]) => circ(x, y, 3, "#c9c2a8")).join(""); };
const van = (x, y, k, top, low) => { const X = d => f(x + d * k), Y = d => f(y - d * k);
  let b = path(`M${X(0)} ${Y(14)} L${X(0)} ${Y(70)} Q${X(0)} ${Y(92)} ${X(22)} ${Y(92)} L${X(200)} ${Y(92)} Q${X(222)} ${Y(92)} ${X(222)} ${Y(70)} L${X(222)} ${Y(14)} Z`, low);
  b += path(`M${X(0)} ${Y(50)} L${X(0)} ${Y(70)} Q${X(0)} ${Y(92)} ${X(22)} ${Y(92)} L${X(200)} ${Y(92)} Q${X(222)} ${Y(92)} ${X(222)} ${Y(70)} L${X(222)} ${Y(50)} L${X(60)} ${Y(50)} L${X(30)} ${Y(30)} Z`, top);
  b += path(`M${X(4)} ${Y(56)} L${X(4)} ${Y(80)} Q${X(6)} ${Y(86)} ${X(14)} ${Y(86)} L${X(14)} ${Y(56)} Z M${X(16)} ${Y(56)} L${X(16)} ${Y(86)} L${X(28)} ${Y(86)} Q${X(30)} ${Y(86)} ${X(30)} ${Y(80)} L${X(30)} ${Y(56)} Z`, "#1b2228");
  for (let i = 0; i < 4; i++) b += rect(x + (48 + i * 40) * k, y - 84 * k, 30 * k, 22 * k, i === 2 ? "#ffcf7a" : "#1b2228", i === 2 ? `class="flick" style="${dl()}"` : "");
  b += circ(x + 6 * k, y - 34 * k, 5 * k, "#e8e0c0") + rect(x - 3 * k, y - 18 * k, 228 * k, 5 * k, "#9a9a92") + circ(x + 48 * k, y - 10 * k, 15 * k, "#0b0e0c") + circ(x + 176 * k, y - 10 * k, 15 * k, "#0b0e0c") + circ(x + 48 * k, y - 10 * k, 6 * k, "#cfcfc4") + circ(x + 176 * k, y - 10 * k, 6 * k, "#cfcfc4");
  b += [["#ff6b9a", 90, 60], ["#ffd23f", 120, 66], ["#5ad1a0", 150, 58]].map(([c, cx, cy]) => circ(x + cx * k, y - cy * k + 22 * k, 6 * k, c, 'opacity=".75"')).join("");
  return b; };
const pickup = (x, y, k, c) => { const X = d => f(x + d * k), Y = d => f(y - d * k);
  let b = path(`M${X(0)} ${Y(14)} L${X(0)} ${Y(42)} L${X(14)} ${Y(46)} L${X(34)} ${Y(78)} L${X(84)} ${Y(80)} L${X(90)} ${Y(46)} L${X(220)} ${Y(46)} L${X(220)} ${Y(14)} Z`, c);
  b += path(`M${X(40)} ${Y(72)} L${X(80)} ${Y(73)} L${X(82)} ${Y(50)} L${X(30)} ${Y(50)} Z`, "#2a3238") + circ(x + 4 * k, y - 34 * k, 4 * k, "#e8e0c0") + rect(x - 4 * k, y - 18 * k, 10 * k, 6 * k, "#8a8a84");
  b += ell(x + 60 * k, y - 40 * k, 9 * k, 4 * k, "#5a3a22", 'opacity=".6"') + ell(x + 150 * k, y - 30 * k, 14 * k, 6 * k, "#5a3a22", 'opacity=".6"') + strk(`M${X(120)} ${Y(38)} l${f(10 * k)} ${f(-6 * k)} l${f(-4 * k)} ${f(10 * k)}`, "#0b0e0c", 1.6 * k);
  b += circ(x + 48 * k, y - 10 * k, 16 * k, "#0b0e0c") + circ(x + 180 * k, y - 10 * k, 16 * k, "#0b0e0c") + circ(x + 48 * k, y - 10 * k, 6 * k, "#7a7a74") + circ(x + 180 * k, y - 10 * k, 6 * k, "#7a7a74");
  // the gear: flight cases, an amp, a drum case, a mic stand poking out
  for (const [cx, cw, ch, col] of [[96, 48, 34, "#1c1c1e"], [146, 40, 46, "#242428"], [188, 30, 28, "#3a2a1a"], [110, 36, 20, "#2c2c30"]]) { const yb = cx === 110 ? 80 : 46; b += rect(x + cx * k, y - (yb + ch) * k, cw * k, ch * k, col) + strk(`M${X(cx)} ${Y(yb + ch)} H${X(cx + cw)} V${Y(yb)} H${X(cx)} Z`, "#6a6e72", 1.6 * k) + rect(x + (cx + cw / 2 - 4) * k, y - (yb + ch / 2 + 2) * k, 8 * k, 4 * k, "#8a8e92"); }
  b += circ(x + 212 * k, y - 60 * k, 13 * k, "#2a2a2e") + strk(`M${X(170)} ${Y(92)} L${X(232)} ${Y(126)}`, "#9a9a94", 2 * k);
  // the highway tarp, balled up by the back wheel
  b += path(`M${X(150)} ${Y(4)} Q${X(160)} ${Y(26)} ${X(182)} ${Y(20)} Q${X(196)} ${Y(32)} ${X(214)} ${Y(18)} Q${X(236)} ${Y(14)} ${X(232)} ${Y(-2)} Z`, "#2f64a0") + strk(`M${X(162)} ${Y(8)} Q${X(176)} ${Y(18)} ${X(190)} ${Y(10)} M${X(200)} ${Y(6)} Q${X(212)} ${Y(14)} ${X(222)} ${Y(4)}`, "#1e4677", 2 * k);
  return b; };
// the deadheads' dogs: the best-behaved crowd there is
const dog = (x, y, k, c, o = {}) => { const X = d => f(x + d * k * (o.flip ? -1 : 1)), Y = d => f(y - d * k); let b = "";
  if (o.lie) b += path(`M${X(-26)} ${Y(0)} Q${X(-30)} ${Y(12)} ${X(-16)} ${Y(14)} L${X(14)} ${Y(14)} Q${X(22)} ${Y(14)} ${X(24)} ${Y(8)} L${X(34)} ${Y(12)} Q${X(42)} ${Y(12)} ${X(42)} ${Y(4)} L${X(40)} ${Y(0)} Z`, c) + path(`M${X(30)} ${Y(12)} L${X(28)} ${Y(20)} L${X(34)} ${Y(14)} Z`, c) + strk(`M${X(-26)} ${Y(4)} q${f(-10 * k * (o.flip ? -1 : 1))} ${f(2 * k)} ${f(-14 * k * (o.flip ? -1 : 1))} ${f(-2 * k)}`, c, 3 * k);
  else b += path(`M${X(-12)} ${Y(0)} Q${X(-16)} ${Y(16)} ${X(-6)} ${Y(26)} L${X(2)} ${Y(34)} L${X(4)} ${Y(42)} Q${X(6)} ${Y(50)} ${X(14)} ${Y(50)} L${X(20)} ${Y(46)} L${X(16)} ${Y(40)} L${X(12)} ${Y(30)} L${X(10)} ${Y(0)} Z`, c) + path(`M${X(6)} ${Y(48)} L${X(4)} ${Y(58)} L${X(10)} ${Y(50)} Z`, c) + strk(`M${X(-12)} ${Y(2)} q${f(-8 * k * (o.flip ? -1 : 1))} ${f(-2 * k)} ${f(-12 * k * (o.flip ? -1 : 1))} ${f(6 * k)}`, c, 3 * k);
  if (o.band) b += o.lie ? path(`M${X(26)} ${Y(9)} L${X(32)} ${Y(4)} L${X(36)} ${Y(10)} Z`, o.band) : path(`M${X(4)} ${Y(36)} L${X(14)} ${Y(38)} L${X(8)} ${Y(30)} Z`, o.band);
  return b; };
const skyStar = (x, y, r, c = "#fffbe8") => circ(x, y, r, c);
V.push({ name:"Cozy Log Cabin", sky:["#03061a", "#090e2c", "#141a40", "#22214a"],
 tones:["#1c1e3a", "#121a17", "#141c17", "#0f1611", "#080d09"],
 blurb:"A log cabin deep in the North Carolina woods, built onto and built onto until it should break a few laws of geometry and gravity, with the gaps tarped over. The band plays right out front, their gear still piled in the pickup, two dead buses and an old VW van sleep it off in the trees, half the crowd watches from the pool, and the man on the golf cart hollers \"Whootie Whooo!\" until the woods holler it back.",
 sky2: () => { let s = "";
   // the Milky Way, faint
   for (let k = 0; k < 14; k++) s += ell(200 + k * 150 + rr(-30, 30), 420 - k * 26 + rr(-20, 20), rr(140, 220), rr(26, 44), "#c8c8ff", `opacity="${rr(.03, .06).toFixed(3)}" filter="url(#blur)" transform="rotate(-10 ${200 + k * 150} ${420 - k * 26})"`);
   for (let i = 0; i < 420; i++) s += circ(rr(0, W), rr(4, 470), rr(.5, 1.35), "#fffbe8", R() < .22 ? `class="tw" style="${dl()}"` : `opacity="${rr(.35, .9).toFixed(2)}"`);
   // a thumbnail crescent
   s += glow(560, 170, 60, "#fff3c8", .16) + circ(560, 170, 30, "#fff6dc") + circ(567, 166, 29.6, "#060a22") + circ(560, 170, 30, "#fff6dc", 'opacity=".05"');
   // Orion, Taurus and the Seven Sisters, placed from their real sky positions and sized by brightness (an easter egg: tap one to light it)
   const CON = [
    ["orion", [["Betelgeuse", 5.920, 7.41, .5, "#ffc896"], ["Bellatrix", 5.419, 6.35, 1.6], ["Alnitak", 5.679, -1.94, 1.8], ["Alnilam", 5.604, -1.20, 1.7], ["Mintaka", 5.533, -.30, 2.2], ["Saiph", 5.796, -9.67, 2.1], ["Rigel", 5.242, -8.20, .1, "#d6e4ff"], ["Meissa", 5.585, 9.93, 3.4], ["sword1", 5.590, -4.84, 4.6], ["M42", 5.588, -5.39, 4.0, "#ffe8f2"], ["iota", 5.590, -5.91, 2.8]]],
    ["taurus", [["Aldebaran", 4.599, 16.51, .9, "#ffbf8a"], ["gamma", 4.330, 15.63, 3.6], ["delta", 4.382, 17.54, 3.8], ["epsilon", 4.477, 19.18, 3.5], ["theta", 4.478, 15.87, 3.4], ["Elnath", 5.438, 28.61, 1.65], ["zeta", 5.627, 21.14, 3.0]]],
    ["pleiades", [["Alcyone", 3.791, 24.10, 2.9], ["Atlas", 3.819, 24.05, 3.6], ["Electra", 3.748, 24.11, 3.7], ["Maia", 3.763, 24.37, 3.9], ["Merope", 3.772, 23.95, 4.2], ["Taygeta", 3.754, 24.47, 4.3]]]];
   const cosd = Math.cos(15 * Math.PI / 180), proj = ([, ra, dec]) => [-(ra * 15) * cosd, -dec];
   const pts = CON.flatMap(c => c[1].map(proj)); let best = null;
   for (let a = 0; a < 180; a += 2) { const r = a * Math.PI / 180, q = pts.map(([x, y]) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]), w = Math.max(...q.map(v => v[0])) - Math.min(...q.map(v => v[0])), h = Math.max(...q.map(v => v[1])) - Math.min(...q.map(v => v[1])), k = Math.min(820 / w, 230 / h);
     if (q.find((v, n) => n === 6)[1] > q[0][1] && (!best || k > best.k)) best = {a: r, k, q}; }
   const mnx = Math.min(...best.q.map(v => v[0])), mny = Math.min(...best.q.map(v => v[1])), place = ([x, y]) => [720 + (x * Math.cos(best.a) - y * Math.sin(best.a) - mnx) * best.k, 56 + (x * Math.sin(best.a) + y * Math.cos(best.a) - mny) * best.k];
   for (const [id, stars] of CON) { let inner = "", gl = "", cx = 0, cy = 0;
     const P0 = stars.map(st => place(proj(st))), mx = P0.reduce((a, v) => a + v[0], 0) / P0.length, my = P0.reduce((a, v) => a + v[1], 0) / P0.length, sp = id === "pleiades" ? 2.2 : 1;
     for (const [n, st] of stars.entries()) { const X = mx + (P0[n][0] - mx) * sp, Y = my + (P0[n][1] - my) * sp, r = Math.max(1.25, 2.1 - .22 * st[3]); cx += X / stars.length; cy += Y / stars.length; inner += circ(X, Y, r, st[4] || "#fff6e4"); gl += [[5.5, .07], [3.6, .14], [2.2, .3]].map(([m, o]) => circ(X, Y, r * m, st[4] || "#fff6e4", `opacity="${o}"`)).join(""); }
     s += `<g class="cstars">${`<g class="cg">${gl}</g>`}${inner}<circle cx="${f(cx)}" cy="${f(cy)}" r="${id === "pleiades" ? 40 : 95}" fill="#000" fill-opacity="0"/></g>`; }
   return s; },
 layers:[
 [.1, 0, t => ridge([[-40, 560], [380, 500], [760, 540], [1150, 480], [1600, 530], [2000, 470], [2440, 520]], t) ],
 [.3, 1, t => { let s = ridge([[-40, 630], [900, 610], [1700, 622], [2440, 606]], t);
   for (let x = -60; x < W + 60; x += rr(40, 80)) s += R() < .6 ? pine(x, 650, rr(200, 330), t) : tree(x, 650, rr(170, 260), t);
   for (const [x, y, k] of [[388, 430, .7], [1720, 400, .6], [2230, 446, .65]]) s += owlFig(x, y, k, t, "#ffd23f");
   for (let k = 0; k < 26; k++) s += circ(rr(0, W), rr(470, 640), rr(1.6, 2.8), "#e8ff7a", `class="tw" style="${dl()}"`);
   return s; }],
 [.55, 2, t => { const LG = "#3a2716", LN = "#1e130a", RF = "#251a12", FR = "#1e130a";
   let s = ridge([[-40, 700], [800, 690], [1600, 696], [2440, 684]], "#1c2a1d");
   // the residencies Marko was building: a finished A-frame and a bare frame going up
   s += poly([[1900, 694], [1970, 586], [2040, 694]], "#2a1d14") + rect(1952, 650, 36, 44, "#ffcf7a", `class="flick" style="${dl()}"`) + glow(1970, 670, 50, "#ffb85c", .3);
   s += strk("M2080 694 L2140 590 L2200 694 M2096 666 H2184 M2112 640 H2168 M2140 590 V694 M2070 694 H2210", "#5a4630", 4) + rect(2190, 600, 6, 94, "#5a4630") + rect(2214, 640, 40, 6, "#5a4630");
   // a dead bus and a '70s VW van in the trees on the left
   s += bus(70, 700, 330, "#5f5326", "#1b1f1d", { rot: 2.5, flat: true }) + `<g transform="rotate(-2 560 700)">` + van(450, 702, 1.15, "#e9e0c8", "#c2652a") + `</g>`;
   s += fig(520, 596, .9, "#0d120e", { pose: "down", hat: "pony", cls: "bob", st: dl() });
   // the outhouse, with a line
   s += rect(790, 612, 58, 84, "#3a2716") + poly([[782, 614], [819, 596], [856, 614]], RF) + strk("M800 620 V692 M838 620 V692", LN, 2) + path("M826 634 a8 8 0 1 0 0 14 a6 6 0 1 1 0 -14z", "#ffe7a0");
   s += fig(880, 698, .95, "#121a14", { pose: "hip" }) + fig(910, 698, .9, "#121a14", { pose: "down", hat: "bun" });
   // the band's pickup, gear piled in the bed
   s += pickup(940, 700, 1.05, "#4a4f4a");
   // the cabin, built onto and built onto
   s += logs(1250, 520, 310, 176, LG, LN) + poly([[1226, 524], [1405, 438], [1584, 524]], RF) + win(1300, 560, 54, 48, FR) + win(1470, 560, 54, 48, FR);
   s += tarp([[1330, 470], [1380, 452], [1362, 492]]) + tarp([[1440, 446], [1508, 440], [1518, 480]]);
   s += `<g transform="rotate(-6 1420 440)">` + logs(1330, 358, 180, 104, LG, LN) + poly([[1316, 362], [1524, 330], [1524, 346], [1316, 378]], RF) + win(1380, 384, 44, 40, FR) + `</g>`;
   s += tarp([[1404, 352], [1480, 336], [1470, 366]]);
   s += `<g transform="rotate(9 1440 300)">` + logs(1395, 262, 94, 84, LG, LN) + poly([[1385, 266], [1442, 214], [1499, 266]], RF) + win(1426, 282, 30, 30, FR, R() < .5) + `</g>`;
   s += rect(1352, 270, 14, 70, "#2b2b2b", 'transform="rotate(-12 1359 340)"') + rect(1336, 260, 30, 10, "#2b2b2b", 'transform="rotate(-12 1359 340)"') + smoke(1340, 236, 3, "#b9b0c8", .22, 22);
   s += tarp([[1606, 512], [1760, 528], [1744, 592], [1580, 594]]) + strk("M1612 520 L1600 592 M1690 524 L1680 592", "#c9c2a8", 1.4, 'opacity=".6"');
   s += logs(1572, 590, 170, 106, LG, LN) + poly([[1560, 590], [1752, 612], [1752, 600], [1560, 574]], RF) + win(1620, 616, 46, 40, FR);
   s += `<g transform="rotate(5 1690 470)">` + logs(1612, 430, 150, 88, LG, LN) + poly([[1600, 432], [1774, 440], [1774, 426], [1600, 412]], RF) + win(1660, 452, 40, 36, FR) + `</g>` + strk("M1745 526 L1700 690 M1640 520 L1660 588", FR, 7);
   s += rect(1556, 500, 22, 196, LN);
   // the stage, right out front, a tarp strung over it
   s += glow(1330, 600, 70, "#ff4fb8", .22, "flick") + glow(1500, 596, 70, "#3fe0c8", .2, "flick") + glow(1415, 566, 64, "#ffb347", .2);
   s += `<g opacity=".5">` + [["#ff4fb8", 0], ["#ffb347", 14], ["#ffe14d", 28], ["#4fd18b", 42], ["#3fa0ff", 56], ["#9a6bff", 70]].map(([c, r]) => `<circle cx="1415" cy="540" r="${40 - r * .52}" fill="none" stroke="${c}" stroke-width="6.5"/>`).join("") + `</g>`;
   s += rect(1184, 500, 8, 158, FR) + rect(1636, 500, 8, 158, FR) + path("M1176 498 Q1412 532 1652 498 L1652 510 Q1412 546 1176 510 Z", "#2f64a0") + strk("M1250 512 q6 14 0 24 M1340 520 q-6 16 2 26 M1480 522 q6 14 -2 24 M1570 514 q-4 14 2 22", "#1e4677", 2.4);
   s += lights(1190, 1640, 518, 16, ["#ffd27a", "#ff8fb8", "#8fe0ff"], 14);
   s += rect(1170, 646, 490, 50, "#3a2716") + strk("M1170 660 H1660 M1170 674 H1660", LN, 2);
   [["guitar", "pony", 1260], ["bass", "short", 1350], ["drum", "afro", 1450], ["guitar", "dread", 1550]].forEach(([it, h, x]) => s += fig(x, 646, 1.05, "#0f1410", { ins: it, pose: "play", hat: h, cls: "bob", st: dl() }));
   s += easter(232, 600, 9);
   return s; }],
 [.8, 3, t => { let s = ridge([[-40, 768], [800, 752], [1600, 760], [2440, 748]], "#141e16");
   s += lights(300, 1250, 600, 70, ["#ffd27a", "#ff8fb8", "#8fe0ff", "#c5ff8a"], 18) + lights(1250, 2150, 600, 80, ["#ffd27a", "#ff8fb8", "#8fe0ff", "#c5ff8a"], 18);
   // the other dead bus, out on the right, someone asleep on the roof
   s += bus(1880, 772, 380, "#6b6a5c", "#151917", { rot: -2, lit: 5 }) + fig(2000, 668, .9, t, { pose: "down", st: "", cls: "" }).replace('<g class="" style=""', '<g transform="rotate(-88 2000 668)"');
   // the above-ground pool in the middle of the audience
   s += glow(1330, 712, 120, "#3fd0ff", .12) + rect(1050, 726, 560, 70, "#2f3c4c") + ell(1330, 726, 280, 26, "#2a8fb8") + ell(1330, 726, 280, 26, "none", 'stroke="#9fe6ff" stroke-width="3" opacity=".6"');
   for (let x = 1070; x < 1600; x += 56) s += rect(x, 726, 8, 70, "#3d4b5c");
   for (let k = 0; k < 9; k++) { const x = 1100 + k * 56 + rr(-14, 14); s += g("bob", circ(x, 716, 7.5, t) + rect(x - 7, 716, 14, 12, t) + (R() < .5 ? strk(`M${f(x + 6)} 712 L${f(x + 13)} 694`, t, 3.4) : ""), dl()); }
   s += strk("M1610 796 L1610 726 M1632 796 L1632 726 M1610 750 H1632 M1610 772 H1632", t, 3);
   s += crowd(260, 520, 800, 5, 1.15, t, { bob: .6, poses: ["up", "one", "down", "hip"] }) + crowd(760, 1030, 800, 4, 1.15, t, { bob: .6, poses: ["up", "one", "hip"] }) + crowd(1660, 1720, 800, 2, 1.15, t, { bob: .6, poses: ["up", "one"] }) + crowd(1900, 2300, 806, 5, 1.15, t, { bob: .6, poses: ["up", "one", "down", "hip"] });
   s += dog(905, 804, 1.1, t, { band: "#ff6b9a" }) + dog(1000, 806, 1.05, t, { lie: true }) + dog(1690, 806, 1.0, t, { flip: true, band: "#ffd23f" }) + dog(1880, 816, 1.1, t, { lie: true, flip: true, band: "#5ad1a0" }) + dog(730, 818, .95, t, { flip: true });
   // a smaller bonfire than the Holler's, with log seats
   const BX = 1800; s += glow(BX, 790, 90, "#ff8a3d", .26);
   for (const [dx, h, w, c] of [[-26, 60, 16, "#e8431f"], [-10, 92, 18, "#ff6b2b"], [8, 78, 16, "#ff6b2b"], [24, 52, 13, "#e8431f"], [0, 48, 10, "#ffe08a"]]) s += g("flame", path(`M${BX + dx - w} 800 Q${BX + dx - w * .8} ${800 - h * .55} ${BX + dx} ${800 - h} Q${BX + dx + w * .8} ${800 - h * .55} ${BX + dx + w} 800 Z`, c), `${dl()};animation-duration:${rr(.3, .6).toFixed(2)}s`);
   s += strk(`M${BX - 40} 806 L${BX + 40} 796 M${BX - 35} 796 L${BX + 38} 808`, "#2a170c", 9) + rect(BX - 90, 806, 44, 14, "#2a170c") + rect(BX + 50, 806, 44, 14, "#2a170c");
   for (let k = 0; k < 8; k++) s += g("rise", circ(BX + rr(-24, 24), 720, rr(1.6, 3), "#ffd27a"), `${dl()};animation-duration:${rr(2, 4).toFixed(1)}s`);
   // Marko on his golf cart: the hat, the beard, the Hawaiian shirt, the rock'n'roll hand
   const MX = 640, MY = 812, mk = 1.35;
   s += cart(MX, MY, mk, t, "#2c3a30");
   s += fig(MX - 8, MY - 12, 1.45, t, { pose: "one", hat: "cowboy", hatc: "#c9b98e", st: "" });
   s += path(`M${f(MX - 15)} ${f(MY - 12 - 59 * 1.45)} Q${f(MX - 8)} ${f(MY - 12 - 44 * 1.45)} ${f(MX - 1)} ${f(MY - 12 - 59 * 1.45)} Q${f(MX - 8)} ${f(MY - 12 - 55 * 1.45)} ${f(MX - 15)} ${f(MY - 12 - 59 * 1.45)} Z`, "#d8d2c4", 'opacity=".9"');
   const hx = MX - 8 + 16 * 1.45, hy = MY - 12 - 76 * 1.45;
   s += strk(`M${f(hx - 2)} ${f(hy)} L${f(hx - 5)} ${f(hy - 14)} M${f(hx + 3)} ${f(hy)} L${f(hx + 6)} ${f(hy - 13)}`, t, 3.2);
   for (const [dx, dy, c] of [[-4, 46, "#d9a441"], [3, 49, "#3aa0a0"], [-1, 40, "#c0573e"], [5, 42, "#5a8a4a"], [-5, 36, "#3aa0a0"], [2, 34, "#d9a441"]]) s += circ(MX - 8 + dx * 1.45, MY - 12 - dy * 1.45, 1.9, c, 'opacity=".8"');
   s += path(`M${f(MX - 68)} ${f(MY - 10)} L${f(MX - 66)} ${f(MY - 46)} L${f(MX + 12)} ${f(MY - 46)} L${f(MX + 40)} ${f(MY - 34)} L${f(MX + 70)} ${f(MY - 32)} L${f(MX + 72)} ${f(MY - 10)} Z`, t) + circ(MX - 44, MY - 8, 12, t) + circ(MX + 48, MY - 8, 12, t);
   return s; }],
 [1, 4, t => { let s = "";
   for (const [x, y, sc, p] of [[160, 900, 1.6, "up"], [400, 905, 1.7, "one"], [1500, 905, 1.7, "up"], [1760, 900, 1.6, "hip"], [2200, 902, 1.65, "one"]]) s += fig(x, y, sc, t, { pose: p, hat: pick(["pony", "dread", "none", "bun", "cap"]), cls: "bob", st: dl() });
   s += fig(980, 892, 1.5, t, { pose: "down" }).replace('<g class="" style=""', '<g transform="rotate(84 980 892) translate(40 30)"');
   s += strk("M-30 190 Q260 170 560 214 Q640 226 700 214", t, 16) + strk("M470 200 Q520 150 560 130", t, 9) + owlFig(430, 168, 1.6, t, "#ffd23f");
   s += strk("M2440 80 Q2260 110 2110 90", t, 14) + pine(2380, 260, 260, t) + owlFig(2190, 88, 1.3, t, "#ffd23f");
   s += dog(620, 900, 1.7, t, { lie: true, band: "#c0573e" }) + dog(1960, 900, 1.6, t, { flip: true });
   for (let k = 0; k < 10; k++) s += circ(rr(80, 2320), rr(700, 860), rr(2, 3.4), "#e8ff7a", `class="tw" style="${dl()}"`);
   return s; }] ]});
// ---- ballpark kit ----
const firework = (x, y, r, c) => { let b = ""; const n = 18; for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n, ex = x + r * Math.cos(a), ey = y + r * Math.sin(a); b += strk(`M${f(x + r * .3 * Math.cos(a))} ${f(y + r * .3 * Math.sin(a))} L${f(ex)} ${f(ey + 6)}`, c, 2.4) + circ(ex, ey + 8, 3.6, c); } return g("burst", glow(x, y, r * .6, c, .35) + b, `animation-duration:${rr(2.2, 3.6).toFixed(2)}s;${dl()}`); };
const stands = (x0, x1, yTop, yBot, cols) => { let b = ""; for (let y = yTop; y < yBot; y += 15) for (let x = x0 + rr(0, 10); x < x1; x += rr(10, 14)) { const c = pick(cols); b += circ(x, y, 4.4, c) + rect(x - 5, y + 4, 10, 6, c); if (R() < .012) b += circ(x + 3, y - 6, 2.4, "#fffbe0", `class="tw" style="${dl()}"`); } return b; };
const lightTower = (x, top, base, c) => { let b = strk(`M${x} ${base} L${x} ${top + 40}`, c, 10) + rect(x - 60, top - 10, 120, 54, c); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) b += rect(x - 54 + i * 18, top - 4 + j * 16, 14, 11, "#fffdf0"); return b + glow(x, top + 16, 110, "#fffdf0", .45); };

V.push({ name:"Big Green Monster", sky:["#050817", "#0c1430", "#1b2a52"],
 tones:["#1c2740", "#24304c", "#1a1f2e", "#0f1420", "#070a12"],
 blurb:"A packed ballpark after the final out. The band plays on a low stage in the middle of the diamond while red, white and blue fireworks go off nonstop overhead. The postgame show is why nobody left during the seventh-inning slump.",
 sky2: () => { let s = ""; for (let i = 0; i < 40; i++) s += circ(rr(0, W), rr(0, 300), rr(.8, 1.8), "#fff", `class="tw" style="${dl()}" opacity=".6"`);
   const C = ["#ff3b3b", "#ffffff", "#4d8bff"];
   for (let i = 0; i < 16; i++) s += firework(rr(80, W - 80), rr(70, 320), rr(60, 130), C[i % 3]);
   for (let i = 0; i < 8; i++) s += g("rise", strk(`M${f(rr(100, W - 100))} 420 l0 -40`, C[i % 3], 2, 'opacity=".7"'), `${dl()};animation-duration:${rr(1.5, 2.5).toFixed(1)}s`);
   return s + glow(1200, 520, 600, "#9fb6ff", .12); },
 layers:[
 [.25, 0, t => { let s = "";
   // bleachers out past center and right field
   s += path("M880 700 L880 470 L1500 440 L2460 380 L2460 700 Z", "#1c2436") + stands(890, 2460, 470, 680, ["#c8102e", "#0c2340", "#f4f1e6", "#3a4a6a", "#c8102e"]);
   s += path("M880 470 L1500 440 L2460 380 L2460 360 L1500 420 L880 450 Z", "#2c3550");
   // the Green Monster
   s += rect(-60, 330, 940, 370, "#1f6b3a") + rect(-60, 296, 940, 34, "#174f2c") + stands(-50, 870, 276, 300, ["#c8102e", "#0c2340", "#f4f1e6"]);
   s += rect(260, 400, 400, 190, "#174f2c");
   for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) s += rect(276 + c * 37, 418 + r * 40, 28, 26, R() < .7 ? "#f4f1e6" : "#ffd23f", 'opacity=".9"');
   s += easter(640, 412, 9) + rect(140, 330, 8, 370, "#174f2c") + rect(720, 330, 8, 370, "#174f2c");
   s += rect(880, 200, 10, 500, "#f2d23a");
   s += lightTower(120, 120, 300, t) + lightTower(1300, 150, 440, t) + lightTower(2050, 110, 400, t);
   s += rect(880, 640, 1600, 60, "#0e2340");
   return s; }],
 [.5, 1, t => { let s = rect(-60, 700, W + 120, 26, "#a5714a") + rect(-60, 726, W + 120, 300, "#2e7d3a");
   for (let k = -6; k < 14; k += 2) s += poly([[1200 + k * 200, 726], [1200 + (k + 1) * 200, 726], [1200 + (k + 1) * 340, 980], [1200 + k * 340, 980]], "#37904a");
   s += circ(460, 712, 6, "#ffffff");
   s += glow(700, 780, 300, "#fffdf0", .08) + glow(1800, 780, 300, "#fffdf0", .08);
   return s; }],
 [.8, 2, t => { let s = `<g transform="translate(0 -95)">`;
   s += ell(1200, 960, 700, 200, "#b07a4f") + poly([[1200, 800], [1560, 920], [1200, 985], [840, 920]], "#2f8a3f");
   s += strk("M1200 990 L2460 780 M1200 990 L-60 780", "#f4f1e6", 4);
   for (const [x, y] of [[1584, 926], [816, 926]]) s += poly([[x, y - 9], [x + 14, y], [x, y + 9], [x - 14, y]], "#ffffff");
   // low stage in the middle of the diamond
   s += strk("M1010 860 L1010 660 M1390 860 L1390 660 M1000 664 L1400 664", "#3a3f52", 8);
   for (let k = 0; k < 6; k++) { const x = 1040 + k * 64, c = pick(["#ff3b3b", "#ffffff", "#4d8bff"]); s += rect(x - 9, 666, 18, 14, "#3a3f52") + beam(x, 680, 190, 40, c, .25, "sweepT", `${dl()};animation-duration:${rr(3, 6).toFixed(1)}s`); }
   s += glow(1200, 800, 190, "#ffe7b0", .35) + rect(1000, 845, 400, 26, t) + rect(1000, 845, 400, 5, "#3a3f52");
   s += rect(950, 770, 52, 100, t) + rect(1398, 770, 52, 100, t);
   [["guitar", "short"], ["sax", "cap"], ["none", "pony"], ["bass", "afro"]].forEach(([it, h], i) => s += fig(1070 + i * 86, 846, 1.15, t, { ins: it, pose: it === "none" ? "one" : it === "sax" ? "horn" : "play", hat: h, cls: "bob", st: dl() }));
   s += rect(1310, 812, 40, 30, t) + ell(1330, 812, 22, 6, t);
   // groundskeeper and the hot dog vendor
   s += fig(700, 900, 1.25, t, { pose: "down", hat: "cap" }) + strk("M690 880 L650 905 M640 898 L660 912", t, 3);
   s += fig(1700, 905, 1.25, t, { pose: "up", hat: "cap" }) + rect(1682, 802, 36, 14, "#d9d2c0");
   return s + `</g>`; }],
 [1, 4, t => crowd(-40, 2440, 958, 24, 1.4, t, { bob: .7, poses: ["one", "up", "down", "one"], hats: ["cap", "cap", "none", "short", "pony"], ins: ["none", "none", "phone"] }) + rect(-60, 975, W + 120, 10, "#2a3048")] ]});
// ---- Moscow kit ----
const stalinTower = (x, base, h, c, litc) => { const u = h / 500; let b = "";
  const tiers = [[380, 150], [250, 120], [160, 95], [96, 70]]; let y = base;
  b += rect(x - 330 * u, base - 90 * u, 660 * u, 90 * u, c);
  for (const [w, th] of tiers) { b += rect(x - w / 2 * u, y - th * u, w * u, th * u, c); for (const sx of [-1, 1]) b += poly([[x + sx * w / 2 * u, y - th * u], [x + sx * (w / 2 - 14) * u, y - th * u], [x + sx * (w / 2 - 7) * u, y - (th + 34) * u]], c);
    for (let r = 0; r < Math.floor(th / 22); r++) for (let k = 0; k < Math.floor(w / 24); k++) b += lit(x - w / 2 * u + (8 + k * 24) * u, y - th * u + (8 + r * 22) * u, 9 * u, 11 * u, litc, .35, .05);
    y -= th * u; }
  b += poly([[x - 26 * u, y], [x + 26 * u, y], [x + 4 * u, y - 140 * u], [x - 4 * u, y - 140 * u]], c) + strk(`M${f(x)} ${f(y - 140 * u)} L${f(x)} ${f(y - 175 * u)}`, c, 4 * u);
  return b + star5(x, y - 185 * u, 13 * u, "#c8102e") + glow(x, y - 185 * u, 26 * u, "#ff4a4a", .5); };
const onion = (x, y, r, c, drum) => rect(x - r * .7, y, r * 1.4, r * 2.2, drum) + path(`M${f(x - r)} ${f(y)} Q${f(x - r * 1.25)} ${f(y - r * 1.1)} ${f(x)} ${f(y - r * 2.1)} Q${f(x + r * 1.25)} ${f(y - r * 1.1)} ${f(x + r)} ${f(y)} Z`, c) + strk(`M${f(x)} ${f(y - r * 2.1)} L${f(x)} ${f(y - r * 2.7)}`, drum, 3);
const kremlinTower = (x, base, c) => rect(x - 60, base - 240, 120, 240, c) + rect(x - 46, base - 330, 92, 90, c) + rect(x - 34, base - 380, 68, 50, c) + poly([[x - 36, base - 380], [x + 36, base - 380], [x, base - 520]], c) + circ(x, base - 290, 26, "#e8d9a8") + strk(`M${x} ${base - 290} L${x} ${base - 306} M${x} ${base - 290} L${x + 12} ${base - 286}`, c, 3) + glow(x, base - 290, 40, "#ffe9b0", .4) + star5(x, base - 536, 18, "#c8102e") + glow(x, base - 536, 40, "#ff4a4a", .55);
const snow = n => Array.from({ length: n }, () => g("snow", circ(rr(0, W), rr(-60, 900), rr(1.6, 4), "#f4f6ff", 'opacity=".85"'), `animation-duration:${rr(8, 16).toFixed(1)}s;${dl()}`)).join("");

V.push({ name:"Москва", sky:["#151a36", "#2e3358", "#5a5a7a", "#8a7f8f"],
 tones:["#3f4566", "#2c3150", "#1d2138", "#141729", "#0a0c16"],
 blurb:"Moscow in the deep freeze of the Cold War. Washington sent its jazz greats on State Department tours as cultural ambassadors (Benny Goodman played here in 1962), and the hall is packed. Outside, under the spires, men in trench coats are very interested in the weather.",
 sky2: () => glow(1900, 160, 120, "#e6e2f0", .35) + circ(1900, 160, 46, "#e6e2f0", 'opacity=".85"') + Array.from({ length: 5 }, () => cloudS(rr(0, W), rr(60, 260), rr(1.2, 2.2), "#6b6a86", .55)).join(""),
 layers:[
 [.15, 0, t => stalinTower(380, 640, 470, t, "#f0d9a0") + stalinTower(1250, 620, 560, t, "#f0d9a0") + stalinTower(2120, 640, 420, t, "#f0d9a0") + rect(-40, 600, W + 80, 300, t)],
 [.4, 1, t => { let s = "";
   s += rect(-40, 600, W + 80, 300, "#4a1f24");
   for (let x = -40; x < W + 40; x += 46) s += path(`M${x} 600 L${x} 566 L${x + 8} 578 L${x + 16} 566 L${x + 16} 600 Z`, "#4a1f24");
   s += kremlinTower(380, 640, "#5a2a2e") + kremlinTower(1900, 640, "#5a2a2e");
   const DC = [["#c8102e", "#f2efe6"], ["#2e8b57", "#e8c34a"], ["#3a6fc4", "#f2efe6"], ["#e8c34a", "#c8102e"], ["#2e8b57", "#f2efe6"]];
   for (const [dx, y, r, i] of [[0, 380, 54, 0], [-120, 450, 40, 1], [120, 450, 40, 2], [-200, 500, 34, 3], [200, 500, 34, 4]]) { const [c] = DC[i]; s += onion(860 + dx, y, r, c, "#6a3a30"); for (let k = -2; k <= 2; k++) s += strk(`M${f(860 + dx + k * r * .35)} ${y} Q${f(860 + dx + k * r * .5)} ${f(y - r * 1.1)} ${860 + dx} ${f(y - r * 2.1)}`, DC[i][1], 3, 'opacity=".7"'); }
   s += rect(640, 500, 440, 110, "#6a3a30") + rect(810, 380, 100, 130, "#6a3a30");
   return s + rect(-40, 640, W + 80, 30, "#e9edf7", 'opacity=".5"'); }],
 [.75, 2, t => { let s = `<g transform="translate(1210 770) scale(.66) translate(-1210 -770)">`;
   // flanking blocks
   for (const [x0, x1] of [[-760, 760], [1660, 3160]]) { s += rect(x0, 590, x1 - x0, 170, t) + rect(x0, 582, x1 - x0, 10, "#e9edf7"); s += grid(x0 + 20, 610, x1 - x0 - 40, 130, Math.floor((x1 - x0) / 70), 2, "#f0d9a0", .4, .45, .55, .05); }
   // the concert hall, cut away
   s += rect(760, 230, 900, 530, "#2a2f4a") + poly([[730, 236], [1690, 236], [1210, 140]], "#2a2f4a") + strk("M760 236 L1210 150 L1660 236", "#e9edf7", 6) + rect(730, 228, 960, 12, "#e9edf7");
   s += star5(1210, 196, 18, "#c8102e");
   s += rect(860, 330, 700, 400, "#6a1420");
   for (let k = 0; k < 7; k++) s += rect(870 + k * 100, 330, 50, 400, "#7d1a28");
   s += glow(1210, 520, 300, "#ffcf7a", .45) + strk("M860 330 Q900 520 880 730 M1560 330 Q1520 520 1540 730", "#a01c2c", 30) + strk("M860 330 Q1210 400 1560 330", "#a01c2c", 26);
   s += strk("M1210 330 L1210 372", "#d4a840", 2) + ell(1210, 388, 46, 14, "#d4a840") + [-36, -18, 0, 18, 36].map(dx => circ(1210 + dx, 400, 5, "#fff3c4")).join("") + glow(1210, 392, 60, "#fff3c4", .6);
   s += rect(900, 620, 620, 20, "#3a1a10") + rect(900, 640, 620, 90, "#24100a");
   const B = "#120a08";
   s += path("M960 618 L960 560 L1080 556 Q1120 560 1110 590 L1060 600 L1060 618 Z", B) + rect(966, 600, 6, 18, B) + rect(1050, 600, 6, 18, B) + easter(1015, 548, 9) + fig(1000, 618, 1.15, B, { pose: "play", hat: "short", lean: 2 });
   s += fig(1170, 618, 1.25, B, { ins: "sax", pose: "horn", hat: "short", cls: "bob", st: dl() }) + fig(1260, 618, 1.25, B, { ins: "trumpet", pose: "horn", hat: "none", cls: "bob", st: dl() }) + fig(1360, 618, 1.25, B, { ins: "bass", pose: "play", hat: "short", cls: "bob", st: dl() }) + rect(1430, 584, 50, 34, B) + ell(1455, 584, 26, 7, B) + fig(1470, 618, 1.05, B, { pose: "play", hat: "none" });
   s += crowd(880, 1540, 760, 22, 1.25, B, { bob: .5, poses: ["down", "down", "one", "hip"], hats: ["short", "bun", "none", "short"] });
   // frame of the cut
   s += path("M760 230 H1660 V760 H760 Z M860 330 V730 H1560 V330 Z", "#2a2f4a", 'fill-rule="evenodd"') + strk("M860 330 L860 760 M1560 330 L1560 760", "#e9edf7", 3);
   for (const cx of [790, 830, 1590, 1630]) s += rect(cx - 10, 300, 20, 460, "#3a4060");
   s += rect(-760, 756, W + 1520, 14, "#e9edf7");
   for (const lx of [600, 1820, -300, 2700]) s += strk(`M${lx} 770 L${lx} 560`, t, 6) + strk(`M${lx} 560 Q${lx + 20} 540 ${lx + 40} 556`, t, 4) + circ(lx + 40, 562, 8, "#ffe9b0") + glow(lx + 40, 580, 70, "#ffe9b0", .4);
   return s + `</g>`; }],
 [1, 4, t => { let s = rect(-60, 770, W + 120, 200, "#c9cfe0") + rect(-60, 770, W + 120, 30, "#e9edf7");
   // the agents
   s += g("", fig(820, 880, 1.6, t, { dress: true, hat: "fedora", pose: "play" }) + rect(796, 760, 64, 50, "#e8e4d6") + circ(818, 772, 4, t) + circ(836, 772, 4, t));
   s += g("drive", fig(0, 900, 1.6, t, { dress: true, hat: "fedora", pose: "down" }) + fig(-240, 900, 1.6, t, { dress: true, hat: "fedora", pose: "down" }), "animation-duration:70s");
   s += fig(1480, 890, 1.55, t, { pose: "down", hat: "ushanka", cls: "bob", st: "animation-duration:.5s" });
   s += path(`M1800 905 L1810 860 Q1840 826 1900 822 L2020 820 Q2070 826 2090 860 L2100 905 Z`, t) + circ(1850, 908, 22, t) + circ(2050, 908, 22, t) + rect(1850, 834, 60, 22, "#ffe9b080");
   s += rect(180, 730, 150, 180, "#2a2f4a") + rect(196, 750, 118, 60, "#f0d9a0", 'opacity=".8"') + poly([[164, 734], [346, 734], [255, 690]], "#3a4060") + rect(170, 728, 170, 8, "#e9edf7") + fig(336, 900, 1.6, t, { dress: true, hat: "fedora", pose: "down", lean: 4 });
   return s + snow(90); }] ]});
// ---- Agra kit ----
function taj(x, base, s, c = "#f3e6d6", sh = "#d9c3b0", dk = "#a8877a") {
  const X = d => f(x + d * s), Y = d => f(base - d * s), R2 = (dx, dy, w, h, col) => rect(x + dx * s, base - dy * s, w * s, h * s, col);
  const arch = (cx, by, w, h, col) => path(`M${X(cx - w / 2)} ${Y(by)} L${X(cx - w / 2)} ${Y(by + h * .62)} Q${X(cx - w / 2)} ${Y(by + h * .92)} ${X(cx)} ${Y(by + h)} Q${X(cx + w / 2)} ${Y(by + h * .92)} ${X(cx + w / 2)} ${Y(by + h * .62)} L${X(cx + w / 2)} ${Y(by)} Z`, col);
  let b = R2(-470, 44, 940, 44, sh) + R2(-470, 48, 940, 6, c);
  for (const sg of [-1, 1]) { const mx = sg * 420; b += path(`M${X(mx - 16)} ${Y(48)} L${X(mx - 11)} ${Y(370)} L${X(mx + 11)} ${Y(370)} L${X(mx + 16)} ${Y(48)} Z`, c) + [140, 250, 360].map(h => R2(mx - 20, h + 6, 40, 8, sh)).join("") + R2(mx - 14, 400, 28, 30, c) + path(`M${X(mx - 17)} ${Y(400)} Q${X(mx)} ${Y(432)} ${X(mx + 17)} ${Y(400)} Z`, c) + strk(`M${X(mx)} ${Y(430)} L${X(mx)} ${Y(446)}`, c, 2 * s); }
  b += R2(-210, 270, 420, 222, c) + R2(-210, 270, 26, 222, sh) + R2(184, 270, 26, 222, sh);
  b += R2(-78, 290, 156, 242, c) + arch(0, 48, 104, 196, dk) + arch(0, 48, 76, 150, "#6e5550");
  for (const sg of [-1, 1]) for (const by of [52, 160]) b += arch(sg * 140, by, 64, 96, sh) + arch(sg * 140, by, 44, 74, dk);
  for (const sg of [-1, 1]) { const cx = sg * 160; b += R2(cx - 34, 330, 68, 60, c) + path(`M${X(cx - 40)} ${Y(330)} Q${X(cx - 46)} ${Y(372)} ${X(cx)} ${Y(394)} Q${X(cx + 46)} ${Y(372)} ${X(cx + 40)} ${Y(330)} Z`, c) + strk(`M${X(cx)} ${Y(394)} L${X(cx)} ${Y(410)}`, c, 2 * s); }
  b += R2(-96, 336, 192, 66, c) + path(`M${X(-112)} ${Y(336)} Q${X(-160)} ${Y(440)} ${X(0)} ${Y(540)} Q${X(160)} ${Y(440)} ${X(112)} ${Y(336)} Z`, c) + path(`M${X(-112)} ${Y(336)} Q${X(-160)} ${Y(440)} ${X(0)} ${Y(540)} Q${X(-60)} ${Y(440)} ${X(-40)} ${Y(336)} Z`, sh, 'opacity=".5"') + strk(`M${X(0)} ${Y(540)} L${X(0)} ${Y(590)}`, "#e8c46a", 3 * s) + circ(x, base - 560 * s, 5 * s, "#e8c46a");
  return b;
}
const monkey = (x, y, s, c) => { const u = s; return ell(x, y - 14 * u, 12 * u, 9 * u, c) + circ(x + 12 * u, y - 22 * u, 7 * u, c) + strk(`M${f(x - 10 * u)} ${f(y - 12 * u)} Q${f(x - 28 * u)} ${f(y - 6 * u)} ${f(x - 24 * u)} ${f(y + 14 * u)}`, c, 2.4 * u) + strk(`M${f(x + 6 * u)} ${f(y - 8 * u)} L${f(x + 8 * u)} ${y} M${f(x - 6 * u)} ${f(y - 8 * u)} L${f(x - 8 * u)} ${y}`, c, 3 * u); };

V.push({ name:"Taj Mahal", sky:["#0f0d2a", "#2a2050", "#5e3a6a", "#b0646a"],
 tones:["#2a2350", "#1f1a3a", "#171329", "#110e1f", "#08070f"],
 blurb:"Agra, March 1997: a stage built on the sandy bank of the Yamuna for India's 50th-anniversary celebrations, with the Taj Mahal lit up at night behind it for the first time. Orchestra, choir and band are stacked on tiers, and the army built bridges to get everyone in.",
 sky2: () => { let s = ""; for (let i = 0; i < 60; i++) s += circ(rr(0, W), rr(0, 340), rr(.8, 2), "#fff", `class="tw" style="${dl()}" opacity=".7"`); return s + circ(2050, 150, 36, "#fff1d6") + glow(2050, 150, 80, "#fff1d6", .35); },
 layers:[
 [.15, 0, t => { let s = "";
   s += rect(-40, 470, W + 80, 60, "#1b1630");
   for (const sg of [-1, 1]) s += rect(1200 + sg * 760 - 150, 420, 300, 100, "#6a2f2a") + path(`M${1200 + sg * 760 - 60} 420 Q${1200 + sg * 760} 350 ${1200 + sg * 760 + 60} 420 Z`, "#6a2f2a") + [0, 1, 2].map(k => rect(1200 + sg * 760 - 120 + k * 90, 450, 40, 50, "#3a1a18")).join("");
   for (let k = 0; k < 18; k++) { const x = rr(-40, W + 40); if (Math.abs(x - 1200) < 560) continue; s += poly([[x, 520], [x - 18, 520], [x, 400 + rr(-20, 20)], [x + 18, 520]], "#14101f"); }
   s += glow(1200, 330, 520, "#ffd6a8", .3);
   const T = taj(1200, 530, .78);
   s += T;
   s += rect(-40, 530, W + 80, 400, "#1d2444") + `<g transform="matrix(1 0 0 -1 0 1066)" opacity=".28">${T}</g>`;
   for (let k = 0; k < 26; k++) { const y = rr(540, 760), x = rr(700, 1700); s += g("wave", strk(`M${f(x)} ${f(y)} l${f(rr(40, 120))} 0`, "#ffe3c0", 2, 'opacity=".4"'), `animation-duration:${rr(3, 6).toFixed(1)}s;${dl()}`); }
   return s; }],
 [.4, 1, t => { let s = "";
   for (let k = 0; k < 16; k++) s += ell(200 + k * 70, 664, 28, 9, "#2a2d40");
   s += rect(170, 650, 1130, 8, "#3a3e56") + strk("M170 646 L1300 646", "#5a5f7a", 2);
   for (let k = 0; k < 8; k++) s += fig(260 + k * 120, 650, .6, "#0e0d18", { pose: "down", cls: "drive", st: `animation-duration:${rr(80, 120).toFixed(0)}s;${dl()}` });
   return s + rect(-40, 690, W + 80, 260, "#3a2e2a"); }],
 [.7, 2, t => { let s = rect(-40, 705, W + 80, 300, "#6b5543");
   // tiered stage
   const tiers = [[1200, 790, 980, "#2a2238"], [1200, 730, 820, "#241d30"], [1200, 676, 660, "#1e1828"]];
   s += glow(1200, 700, 360, "#ff8ac0", .14) + glow(1200, 700, 320, "#ffd08a", .3);
   for (const [cx, y, w, c] of tiers.slice().reverse()) s += path(`M${cx - w / 2} ${y} Q${cx} ${y + 26} ${cx + w / 2} ${y} L${cx + w / 2} ${y + 34} Q${cx} ${y + 60} ${cx - w / 2} ${y + 34} Z`, c) + strk(`M${cx - w / 2} ${y} Q${cx} ${y + 26} ${cx + w / 2} ${y}`, "#ffd6a8", 2.5, 'opacity=".7"');
   const B = "#0c0a14";
   for (let k = 0; k < 14; k++) s += fig(900 + k * 46, 680, .85, B, { pose: "down", dress: k % 2 === 0, hat: pick(["bun", "short", "none", "pony"]) });
   for (let k = 0; k < 12; k++) if (k !== 5 && k !== 6) s += fig(860 + k * 62, 738, .95, B, { ins: "fiddle", pose: "play", hat: pick(["short", "bun", "none"]), cls: "bob", st: dl() });
   s += rect(1140, 768, 120, 14, B) + rect(1150, 752, 100, 12, B) + rect(1160, 738, 80, 10, B) + strk("M1150 782 L1150 800 M1250 782 L1250 800", B, 4) + fig(1200, 800, 1.1, B, { pose: "play", hat: "afro" }) + easter(1226, 732, 7);
   s += fig(1000, 800, 1.05, B, { ins: "bass", pose: "play", hat: "short", cls: "bob", st: dl() }) + fig(1380, 800, 1.05, B, { ins: "fiddle", pose: "play", hat: "pony", cls: "bob", st: dl() }) + rect(1440, 772, 60, 28, B) + ell(1470, 772, 30, 8, B) + fig(1485, 800, .95, B, { pose: "play", hat: "none" });
   // light truss and hanging line arrays
   s += strk("M640 840 L640 520 M1760 840 L1760 520 M630 524 L1770 524", "#2c2640", 7);
   for (const lx of [690, 1710]) for (let k = 0; k < 6; k++) s += rect(lx - 22, 540 + k * 22, 44, 18, B);
   for (let k = 0; k < 7; k++) { const x = 800 + k * 135; s += rect(x - 8, 526, 16, 12, "#2c2640") + beam(x, 540, 240, 30, pick(["#ff8ac0", "#ffd08a", "#a98cff"]), .12, "sweepT", `${dl()};animation-duration:${rr(4, 7).toFixed(1)}s`); }
   s += monkey(1560, 520, 1.6, B);
   return s; }],
 [1, 4, t => { let s = "";
   for (let r = 0; r < 4; r++) for (let x = -40 + (r % 2) * 22; x < W + 40; x += 44) { const y = 880 + r * 26; s += circ(x, y - 20, 11, t) + rect(x - 16, y - 10, 32, 30, t); }
   s += fig(1640, 900, 1.45, t, { pose: "up", hat: "short" }) + rect(1640, 792, 26, 10, t);
   return s; }] ]});
V.push({ name:"Red Rocks", sky:["#0f1836", "#2a3466", "#7a5a7e", "#e0875a"],
 tones:["#1a2040", "#2a2440", "#8a3a22", "#1a1418", "#0c0a0e"],
 blurb:"An open-air amphitheater carved between two 300-foot red sandstone monoliths, a mile above sea level. The rows climb straight up from the stage, and past the band the plains stretch out to the lights of Denver.",
 sky2: () => { let s = ""; for (let i = 0; i < 70; i++) s += circ(rr(0, W), rr(0, 320), rr(.8, 2), "#fff", `class="tw" style="${dl()}" opacity=".75"`); return s + glow(1200, 470, 340, "#ff9a5a", .22) + cloudS(700, 300, 1.8, "#c46a6a", .5) + cloudS(1800, 260, 1.4, "#c46a6a", .45); },
 layers:[
 [.08, 0, t => { let s = rect(-40, 450, W + 80, 450, "#141a33") + rect(-40, 446, W + 80, 6, "#3a3060");
   for (let i = 0; i < 110; i++) { const x = rr(420, 1500), y = 452 + Math.pow(R(), 2) * 22; s += circ(x, y, rr(.7, 1.5), pick(["#ffd27a", "#fff1c4", "#ffb070"]), R() < .2 ? `class="tw" style="${dl()}"` : ""); }
   for (const [x, h] of [[742, 9], [752, 15], [761, 11], [769, 19], [778, 12], [786, 8]]) s += rect(x, 450 - h, 7, h, "#1c2240") + grid(x, 450 - h, 7, h, 1, Math.max(1, Math.floor(h / 6)), "#ffd27a", .35);
   return s; }],
 [.18, 1, t => { let s = path("M-40 620 L-40 492 Q260 470 560 474 Q900 480 1180 462 Q1500 446 1840 470 Q2160 490 2440 478 L2440 620 Z", "#3c3044") + path("M-40 620 L-40 516 Q300 500 620 506 Q960 512 1220 500 Q1560 488 1880 506 Q2200 522 2440 512 L2440 620 Z", "#463648");
   s += strk("M-40 492 Q260 470 560 474 Q900 480 1180 462 Q1500 446 1840 470 Q2160 490 2440 478", "#6a5470", 2);
   for (let i = 0; i < 320; i++) { const x = rr(-40, 2440), y = 478 + R() * 110; s += ell(x, y, rr(4, 9), rr(3, 6), pick(["#1e2a26", "#24302a", "#1a2420"])); }
   return s; }],
 [.3, 1, t => { let s = path("M-40 760 L-40 600 Q1200 588 2440 600 L2440 760 Z", "#24181c");
   // red sandstone formations right behind the stage
   s += path("M760 610 L790 560 L840 548 L880 520 L950 512 L1010 530 L1060 516 L1130 520 L1190 500 L1260 508 L1320 526 L1380 512 L1450 530 L1520 520 L1580 548 L1640 560 L1680 610 Z", "#5e2a20") + path("M790 560 L840 548 L880 520 L950 512 L1010 530 L1060 516 L1130 520 L1190 500 L1260 508 L1320 526 L1380 512 L1450 530 L1520 520 L1580 548 L1600 556 L1560 562 L1500 540 L1440 548 L1380 532 L1320 544 L1260 528 L1190 522 L1130 540 L1060 534 L1010 548 L950 530 L880 540 L840 566 Z", "#8a3e28") + [0, 1, 2].map(k => strk(`M800 ${574 + k * 12} Q1200 ${552 + k * 12} 1650 ${574 + k * 12}`, "#5a2418", 2, 'opacity=".5"')).join("");
   s += glow(1200, 600, 280, "#ffd08a", .35);
   s += rect(960, 610, 480, 60, "#1a1418") + path("M940 560 Q1200 470 1460 560 L1440 576 Q1200 500 960 576 Z", "#d9d4cc") + strk("M960 576 L960 640 M1440 576 L1440 640", "#d9d4cc", 8) + easter(1200, 520, 10);
   for (let k = 0; k < 7; k++) { const x = 1010 + k * 63; s += beam(x, 560, 140, 26, pick(["#ffd08a", "#ff6fa0", "#6fc8ff", "#b08cff"]), .25, "sweepT", `${dl()};animation-duration:${rr(3, 6).toFixed(1)}s`); }
   const B = "#120c10";
   [["guitar", "short"], ["none", "pony"], ["sax", "cap"], ["bass", "afro"]].forEach(([it, h], i) => s += fig(1060 + i * 90, 640, .8, B, { ins: it, pose: it === "none" ? "one" : it === "sax" ? "horn" : "play", hat: h, cls: "bob", st: dl() }));
   s += rect(1370, 618, 40, 22, B);
   // far rows: ground level, running up to the lip of the stage; the crest of the bowl hides where they continue
   for (let r = 0; r < 6; r++) { const y = 676 + r * 10, hw = 250 + r * 22, hr = 2.3 + r * .25;
     s += strk(`M${1200 - hw} ${y + hr} L${1200 + hw} ${y + hr}`, "#4a3026", 1.6);
     for (let x = 1200 - hw + rr(0, 6); x < 1200 + hw; x += hr * 2.5 + rr(0, 3)) s += circ(x, y + rr(-1, 1), hr, "#0e0a0c"); }
   return s; }],
 [.55, 2, t => { let s = "";
   // seating bowl: same depth as the rocks so nothing slides over them
   for (let r = 0; r < 16; r++) { const y = 716 + Math.pow(r / 15, 1.3) * 200, hw = 300 + r * 30, sag = 8 + r * 2, hr = 3.4 + r * .5;
     s += strk(`M${1200 - hw} ${f(y)} Q1200 ${f(y + sag)} ${1200 + hw} ${f(y)}`, "#5a3a2e", 3 + r * .2);
     for (let x = 1200 - hw + rr(0, 10); x < 1200 + hw; x += hr * 2.6 + rr(0, 4)) { const tt = (x - 1200) / hw, yy = y + sag * (1 - tt * tt) - hr * 1.2; s += circ(x, yy, hr, "#1a1418"); if (R() < .03) s += circ(x + hr, yy - hr * 2, hr * .5, "#fffbe0", `class="tw" style="${dl()}"`); else if (R() < .1) s += strk(`M${f(x)} ${f(yy)} l${f(hr * .4)} ${f(-hr * 3)}`, t, hr * .55); } }
   s += strk("M1200 712 L1200 940", "#7a5a48", 5);
   s += g("bob", fig(1214, 820, 1.1, "#e8d0b0", { pose: "one", hat: "cap" }), "animation-duration:.35s");
   // Creation Rock (left)
   s += path("M-80 920 L-80 150 L40 90 L180 70 L300 110 L420 200 L520 330 L610 470 L700 600 L760 700 L800 920 Z", t);
   s += path("M420 200 L520 330 L610 470 L700 600 L760 700 L800 920 L640 920 L600 700 L520 520 L430 360 L360 240 Z", "#c0623a");
   for (let k = 0; k < 7; k++) s += strk(`M${-80} ${200 + k * 90} Q${200 + k * 40} ${170 + k * 95} ${430 + k * 50} ${300 + k * 90}`, "#6e2c18", 3, 'opacity=".55"');
   // Ship Rock (right), tilting up and away
   s += `<g transform="translate(-220 0)">` + path("M1640 920 L1680 760 L1740 600 L1820 430 L1920 260 L2040 120 L2160 40 L2300 20 L2480 60 L2700 60 L2700 920 Z", t);
   s += path("M1640 920 L1680 760 L1740 600 L1820 430 L1920 260 L2040 120 L2160 40 L2120 170 L2010 330 L1920 500 L1850 680 L1810 920 Z", "#c0623a");
   for (let k = 0; k < 8; k++) s += strk(`M${1700 + k * 70} ${900 - k * 30} Q${1950 + k * 40} ${500 - k * 50} ${2200 + k * 40} ${120 + k * 20}`, "#6e2c18", 3, 'opacity=".5"');
   s += `</g>` + glow(700, 600, 160, "#ffb070", .25) + glow(1500, 600, 160, "#ffb070", .25);
   for (const [x, y, h] of [[120, 90, 40], [260, 96, 34], [2020, 40, 36], [2160, 44, 30], [560, 420, 28]]) s += pine(x, y, h, "#1d2a1e");
   s += fig(1670, 330, .5, "#2a1410", { pose: "up", hat: "helmet" }) + strk("M1670 300 L1740 180", "#e8e0d0", 1.2);
   s += ell(2090, 22, 12, 7, "#e8e0d0") + circ(2104, 14, 5, "#e8e0d0") + strk("M2080 28 L2080 38 M2098 28 L2098 38", "#e8e0d0", 2) + strk("M2102 10 l-3 -6 M2107 10 l2 -6", "#3a3a3a", 1.5);
   return s; }],
 [1, 4, t => crowd(-40, 2440, 990, 22, 1.7, t, { bob: .7, poses: ["up", "one", "one", "down"], hats: ["cap", "short", "none", "pony", "bun"], ins: ["none", "none", "phone"] }) + path("M-60 960 L-60 700 L60 760 L180 900 L200 960 Z", "#5a2a18") + path("M2460 960 L2460 720 L2340 780 L2230 900 L2210 960 Z", "#5a2a18")] ]});
// ---- cathedral kit ----
let clipN = 0;
const GLASS = ["#1f4fb4", "#b3122e", "#e8b52a", "#2a8a4a", "#6a2fa0", "#1f4fb4", "#b3122e", "#3a7ad8"];
const lancetP = (x, yb, w, h) => `M${f(x - w / 2)} ${f(yb)} L${f(x - w / 2)} ${f(yb - h * .72)} Q${f(x - w / 2)} ${f(yb - h * .96)} ${f(x)} ${f(yb - h)} Q${f(x + w / 2)} ${f(yb - h * .96)} ${f(x + w / 2)} ${f(yb - h * .72)} L${f(x + w / 2)} ${f(yb)} Z`;
function glass(x, yb, w, h, frame = "#1c1820", extra = "") { const id = "gl" + (clipN++), P = lancetP(x, yb, w, h), cw = w / 3; let b = `<clipPath id="${id}"><path d="${P}"/></clipPath>` + glow(x, yb - h / 2, w * .9, "#ffe7b0", .25) + `<g clip-path="url(#${id})">`;
  for (let r = 0; r * cw < h; r++) for (let c = 0; c < 3; c++) b += rect(x - w / 2 + c * cw, yb - (r + 1) * cw, cw + .5, cw + .5, pick(GLASS));
  b += extra; for (let r = 1; r * cw < h; r++) b += strk(`M${f(x - w / 2)} ${f(yb - r * cw)} L${f(x + w / 2)} ${f(yb - r * cw)}`, frame, Math.max(1, w * .03));
  return b + strk(`M${f(x - cw / 2)} ${f(yb)} L${f(x - cw / 2)} ${f(yb - h)} M${f(x + cw / 2)} ${f(yb)} L${f(x + cw / 2)} ${f(yb - h)}`, frame, Math.max(1, w * .03)) + `</g>` + `<path d="${P}" fill="none" stroke="${frame}" stroke-width="${f(Math.max(3, w * .1))}"/>`; }
function rose(x, y, r) { let b = glow(x, y, r * 1.4, "#ffe7b0", .3) + circ(x, y, r * 1.08, "#1c1820"); const n = 16;
  for (let k = 0; k < n; k++) { const a0 = k * 2 * Math.PI / n, a1 = (k + 1) * 2 * Math.PI / n, P = (rad, a) => `${f(x + rad * Math.cos(a))} ${f(y + rad * Math.sin(a))}`; b += path(`M${P(r * .5, a0)} L${P(r, a0)} A${r} ${r} 0 0 1 ${P(r, a1)} L${P(r * .5, a1)} A${f(r * .5)} ${f(r * .5)} 0 0 0 ${P(r * .5, a0)} Z`, GLASS[k % 4 === 0 ? 2 : k % 2 ? 0 : 1]); b += circ(x + r * .82 * Math.cos((a0 + a1) / 2), y + r * .82 * Math.sin((a0 + a1) / 2), r * .1, k % 2 ? "#e8b52a" : "#2a8a4a"); }
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; b += ell(x + r * .32 * Math.cos(a), y + r * .32 * Math.sin(a), r * .16, r * .09, k % 2 ? "#6a2fa0" : "#3a7ad8", `transform="rotate(${f(a * 180 / Math.PI)} ${f(x + r * .32 * Math.cos(a))} ${f(y + r * .32 * Math.sin(a))})"`); }
  b += circ(x, y, r * .16, "#e8b52a") + easter(x, y, r * .1);
  for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n; b += strk(`M${f(x + r * .5 * Math.cos(a))} ${f(y + r * .5 * Math.sin(a))} L${f(x + r * Math.cos(a))} ${f(y + r * Math.sin(a))}`, "#1c1820", r * .03); }
  return b + [.5, .16, 1].map(k => circ(x, y, r * k, "none", `stroke="#1c1820" stroke-width="${f(r * .04)}"`)).join(""); }

V.push({ name:"Cathedral", sky:["#241f2a", "#2e2834", "#3a3340"],
 tones:["#3a3340", "#463e4a", "#2e2834", "#1c171f", "#0e0b10"],
 blurb:"Seven hundred years of stone, a rose window like a kaleidoscope, colored light pouring through the clerestory, and a pipe organ big enough to rattle your ribs. Candles, choir, strings, and the best natural reverb on the tour.",
 layers:[
 // apse: rose window, lancets, organ
 [.12, 0, t => { let s = rect(-40, -40, W + 80, 980, "#2c2630") + rect(-40, 560, W + 80, 400, "#3a2e28");
   s += rose(1200, 270, 150);
   for (const dx of [-250, -170, 170, 250]) s += glass(1200 + dx, 560, 56, 200);
   s += rect(980, 440, 440, 130, "#3a2418");
   for (let i = -9; i <= 9; i++) { const a = Math.abs(i), h = 100 - a * 5 + (a % 3 === 0 ? 34 : 0), x = 1200 + i * 21; s += rect(x - 7, 560 - h - 20, 14, h, "#c9a24a") + rect(x - 7, 560 - h - 20, 4, h, "#e8cf7a", 'opacity=".6"') + poly([[x - 6, 560 - 40], [x + 6, 560 - 40], [x, 560 - 32]], "#3a2418"); }
   s += rect(1160, 540, 80, 22, "#1c1418") + fig(1200, 562, .55, "#120d10", { pose: "play", hat: "short" });
   return s; }],
 // nave: arcade, clerestory, vault
 [.4, 1, t => { const w = [320, 440, 600, 820, 1120], fy = w.map(v => 430 + v * .45), cy = w.map(v => 430 - v * .35);
   const ax = (k, sg) => 1200 + sg * w[k];
   let s = path(`M-80 -80 H2480 V980 H-80 Z M${ax(0, -1)} ${f(fy[0])} L${ax(0, -1)} ${f(cy[0])} Q${ax(0, -1)} ${f(cy[0] - w[0] * .5)} 1200 ${f(cy[0] - w[0] * .55)} Q${ax(0, 1)} ${f(cy[0] - w[0] * .5)} ${ax(0, 1)} ${f(cy[0])} L${ax(0, 1)} ${f(fy[0])} Z`, t, 'fill-rule="evenodd"');
   s += poly([[ax(0, -1), fy[0]], [ax(0, 1), fy[0]], [2480, 980], [-80, 980]], "#4a3a32");
   for (let k = -6; k <= 6; k++) s += strk(`M${1200 + k * 50} ${f(fy[0])} L${1200 + k * 420} 980`, "#3a2e28", 2);
   for (let k = 0; k < 4; k++) for (const sg of [-1, 1]) {
     const x0 = ax(k, sg), x1 = ax(k + 1, sg), mx = (x0 + x1) / 2, my = (cy[k] + cy[k + 1]) / 2, mw = (w[k] + w[k + 1]) / 2;
     s += path(`M${f(x0)} ${f(fy[k])} L${f(x0)} ${f(cy[k] + 20)} Q${f(mx)} ${f(my - (w[k + 1] - w[k]) * .5)} ${f(x1)} ${f(cy[k + 1] + 20)} L${f(x1)} ${f(fy[k + 1])} Z`, "#1a151c");
     s += glass(mx, my - mw * .08, (w[k + 1] - w[k]) * .42, mw * .42, "#1c1820", k === 1 && sg > 0 ? (() => { const cx = mx, cyy = my - mw * .08 - mw * .2, rr2 = (w[k + 1] - w[k]) * .17; let p = []; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; p.push([cx + rr2 * Math.cos(a), cyy + rr2 * Math.sin(a)]); } return poly(p, "#f4f1e6") + circ(cx, cyy, rr2 * .25, "#1c1820"); })() : "");
     s += g("", `<path d="M${f(mx - mw * .05)} ${f(my - mw * .3)} L${f(mx + mw * .05)} ${f(my - mw * .3)} L${f(1200 + sg * w[k] * .2)} ${f(fy[k] + 40)} L${f(1200 + sg * w[k] * .5)} ${f(fy[k] + 60)} Z" fill="${pick(["#5a8aff", "#ff5a7a", "#ffd25a", "#9a6aff"])}" opacity=".1" filter="url(#blurS)"/>`);
   }
   for (let k = 0; k < 5; k++) { s += strk(`M${ax(k, -1)} ${f(cy[k])} Q${ax(k, -1)} ${f(cy[k] - w[k] * .5)} 1200 ${f(cy[k] - w[k] * .55)} Q${ax(k, 1)} ${f(cy[k] - w[k] * .5)} ${ax(k, 1)} ${f(cy[k])}`, "#5a5060", 4 + k * 2);
     if (k < 4) s += strk(`M${ax(k, -1)} ${f(cy[k])} Q1200 ${f(cy[k + 1] - w[k + 1] * .4)} ${ax(k + 1, 1)} ${f(cy[k + 1])} M${ax(k, 1)} ${f(cy[k])} Q1200 ${f(cy[k + 1] - w[k + 1] * .4)} ${ax(k + 1, -1)} ${f(cy[k + 1])}`, "#4e4554", 3 + k * 1.5);
     for (const sg of [-1, 1]) { const x = ax(k, sg), pw = w[k] * .07; s += rect(x - pw / 2, cy[k], pw, fy[k] - cy[k], "#4e4554") + rect(x - pw / 2, cy[k], pw * .3, fy[k] - cy[k], "#5e5464") + rect(x - pw * .7, cy[k] - pw * .3, pw * 1.4, pw * .35, "#5e5464") + rect(x - pw * .7, fy[k] - pw * .3, pw * 1.4, pw * .3, "#5e5464"); } }
   const k = 2, gx = ax(k, 1), gw = w[k] * .07; s += ell(gx, cy[k] - gw * .7, gw * .6, gw * .45, "#2a2430") + poly([[gx - gw * .4, cy[k] - gw * 1.1], [gx - gw * .2, cy[k] - gw * 1.6], [gx, cy[k] - gw * 1.1]], "#2a2430") + poly([[gx + gw * .1, cy[k] - gw * 1.1], [gx + gw * .3, cy[k] - gw * 1.6], [gx + gw * .5, cy[k] - gw * 1.1]], "#2a2430") + circ(gx + gw * .1, cy[k] - gw * .9, gw * .32, "#2a2430") + strk(`M${f(gx - gw * .6)} ${f(cy[k] - gw * .7)} L${f(gx - gw * 1.3)} ${f(cy[k] - gw * 1.2)} L${f(gx - gw * .7)} ${f(cy[k] - gw * .9)}`, "#2a2430", gw * .12);
   return s; }],
 // chancel: choir, strings, candles
 [.7, 2, t => { let s = rect(780, 610, 840, 30, "#5a4a42") + rect(740, 636, 920, 26, "#4e403a");
   const B = "#16111a";
   for (let k = 0; k < 12; k++) s += fig(850 + k * 64, 612, 1.0, B, { dress: true, pose: "down", hat: pick(["short", "bun", "none"]) });
   [["fiddle", "short"], ["fiddle", "bun"], ["fiddle", "pony"], ["bass", "short"]].forEach(([it, h], i) => s += fig(930 + i * 180, 664, 1.15, B, { ins: it, pose: "play", hat: h, cls: "bob", st: dl() }));
   for (const cx of [760, 1640]) { s += strk(`M${cx} 664 L${cx} 540 M${cx - 40} 560 Q${cx} 590 ${cx + 40} 560 M${cx - 40} 560 L${cx - 40} 540 M${cx + 40} 560 L${cx + 40} 540`, "#c9a24a", 4); for (const dx of [-40, 0, 40]) s += rect(cx + dx - 4, 522, 8, 18, "#f4ecd6") + g("flame", path(`M${cx + dx - 4} 520 Q${cx + dx} 500 ${cx + dx + 4} 520 Z`, "#ffcf6a"), `${dl()};animation-duration:${rr(.3, .6).toFixed(2)}s`) + glow(cx + dx, 512, 26, "#ffcf6a", .6); }
   return s; }],
 // pews and audience
 [1, 4, t => { let s = "";
   for (let r = 0; r < 4; r++) { const y = 800 + r * 46, sc = 1.25 + r * .22;
     for (const [x0, x1] of [[-60, 1080 - r * 30], [1320 + r * 30, 2460]]) { s += rect(x0, y - 10, x1 - x0, 60, "#2a1c16") + rect(x0, y - 14, x1 - x0, 8, "#3a2a20");
       for (let x = x0 + rr(20, 50); x < x1 - 20; x += rr(46, 70) * sc / 1.3) s += circ(x, y - 30 * sc, 10 * sc, t) + path(`M${f(x - 16 * sc)} ${f(y - 8)} Q${f(x)} ${f(y - 34 * sc)} ${f(x + 16 * sc)} ${f(y - 8)} Z`, t) + (R() < .2 ? rect(x - 14 * sc, y - 60 * sc, 6 * sc, 9 * sc, "#e8e0c8", 'opacity=".8"') : "");
       s += rect(x0 === -60 ? x1 - 14 : x0, y - 34, 14, 84, "#2a1c16"); } }
   return s; }] ]});
// ---- New Orleans kit ----
const MG = ["#7b2fbe", "#1f9a4a", "#e8b52a"];
const beadLoop = (x, y, w, d, c) => strk(`M${f(x)} ${f(y)} Q${f(x + w / 2)} ${f(y + d)} ${f(x + w)} ${f(y)}`, c, 3, 'stroke-dasharray="1 5"') + strk(`M${f(x)} ${f(y)} Q${f(x + w / 2)} ${f(y + d)} ${f(x + w)} ${f(y)}`, c, 1.5, 'opacity=".6"');
function quarterBlock(x0, w, base, h, wall, shut) { let b = rect(x0, base - h, w, h, wall) + rect(x0 - 6, base - h - 14, w + 12, 16, "#3a2a3a");
  const floors = 3, fh = h / floors, bays = Math.max(2, Math.floor(w / 110));
  for (let fl = 0; fl < floors; fl++) { const y = base - h + fl * fh;
    for (let k = 0; k < bays; k++) { const cx = x0 + (k + .5) * w / bays, ww = 40, wh = fh * .62; b += rect(cx - ww / 2, y + fh * .18, ww, wh, fl === 2 ? "#ffd99a" : R() < .5 ? "#ffd99a" : "#2a1f30") + rect(cx - ww / 2 - 16, y + fh * .18, 14, wh, shut) + rect(cx + ww / 2 + 2, y + fh * .18, 14, wh, shut) + path(`M${cx - ww / 2} ${f(y + fh * .18)} Q${cx} ${f(y + fh * .02)} ${cx + ww / 2} ${f(y + fh * .18)} Z`, "#2a1f30"); }
    if (fl > 0) { const by = y + fh * .82; b += rect(x0 - 10, by, w + 20, 6, "#141018");
      for (let px = x0 - 6; px < x0 + w + 10; px += 10) b += strk(`M${px} ${by} L${px} ${by - 34}`, "#141018", 1.6) + circ(px + 5, by - 18, 3.4, "none", 'stroke="#141018" stroke-width="1.2"');
      b += rect(x0 - 10, by - 36, w + 20, 4, "#141018");
      for (let px = x0; px < x0 + w; px += w / 3) b += rect(px, by, 5, fh * .2 + (fl === 1 ? fh * .2 : 0), "#141018");
      for (let k = 0; k < 3; k++) b += beadLoop(x0 + rr(0, w - 60), by - 34, rr(30, 70), rr(20, 50), pick(MG));
      for (let k = 0; k < bays; k++) if (R() < .45) { const px = x0 + (k + .5) * w / bays; b += strk(`M${f(px)} ${f(by - 36)} L${f(px)} ${f(by - 30)}`, "#141018", 1) + ell(px, by - 20, 18, 12, "#2a5a2a") + strk(`M${f(px - 16)} ${f(by - 18)} Q${f(px - 20)} ${f(by + 4)} ${f(px - 12)} ${f(by + 10)} M${f(px + 16)} ${f(by - 18)} Q${f(px + 20)} ${f(by + 4)} ${f(px + 12)} ${f(by + 10)}`, "#2a5a2a", 4); }
      for (let k = 0; k < 3; k++) if (R() < .8) { const px = x0 + rr(30, w - 30); b += fig(px, by, .8, "#141018", { pose: pick(["up", "one"]), hat: pick(["short", "bun", "pony", "cap"]), cls: "bob", st: dl() }); } } }
  return b; }

V.push({ name:"New Orleans", sky:["#0f0826", "#24124a", "#45286a"],
 tones:["#2a1c42", "#3a2a3a", "#1a1424", "#120e1a", "#09070e"],
 blurb:"Mardi Gras night in the French Quarter. Iron-lace balconies dripping with ferns and beads, flambeaux torches lighting the way, and the band riding by on a float, throwing beads at everyone with their hands up.",
 sky2: () => { let s = ""; for (let i = 0; i < 40; i++) s += circ(rr(0, W), rr(0, 300), rr(.8, 1.8), "#fff", `class="tw" style="${dl()}" opacity=".6"`); return s + circ(500, 150, 34, "#f4ecd6") + glow(500, 150, 80, "#f4ecd6", .3); },
 layers:[
 [.15, 0, t => { let s = rect(-40, 470, W + 80, 200, t);
   const cx = 1250; s += glow(cx, 380, 200, "#f4ecd6", .2) + rect(cx - 150, 330, 300, 160, "#d8d0c4") + poly([[cx - 26, 330], [cx + 26, 330], [cx, 150]], "#d8d0c4") + rect(cx - 30, 260, 60, 80, "#d8d0c4");
   for (const sg of [-1, 1]) s += rect(cx + sg * 120 - 20, 280, 40, 60, "#d8d0c4") + poly([[cx + sg * 120 - 18, 280], [cx + sg * 120 + 18, 280], [cx + sg * 120, 200]], "#d8d0c4");
   s += path(`M${cx - 40} 490 L${cx - 40} 420 Q${cx} 390 ${cx + 40} 420 L${cx + 40} 490 Z`, "#8a8070") + circ(cx, 290, 14, "#f4ecd6");
   for (let x = -40; x < W; x += rr(80, 160)) if (Math.abs(x - cx) > 220) s += rect(x, 470 - rr(40, 110), rr(70, 150), 200, t);
   return s; }],
 [.4, 1, t => { let s = "";
   const walls = ["#e7a6b8", "#f0d58a", "#a8d8c0", "#c8b0e0", "#f2b48a", "#9cc4e8"], shut = ["#2f6a4a", "#3a4a8a", "#6a2a3a", "#2f5a6a"];
   let x = -60; while (x < W + 40) { const w = rr(260, 380); s += quarterBlock(x, w, 760, rr(400, 470), pick(walls), pick(shut)); x += w + 8; }
   s += rect(380, 330, 2, 360, "#141018") + rect(372, 690, 18, 14, "#8a6a40");
   for (const lx of [200, 1080, 1900]) { s += strk(`M${lx} 780 L${lx} 560`, "#141018", 7) + rect(lx - 14, 530, 28, 36, "#141018") + rect(lx - 9, 536, 18, 24, "#ffd99a") + glow(lx, 548, 60, "#ffd99a", .5); }
   for (let k = 0; k < 9; k++) s += beadLoop(1900 - 20, 580 + k * 9, 40, 30 + k * 4, MG[k % 3]);
   return s + rect(-60, 760, W + 120, 200, "#2a2030"); }],
 [.75, 2, t => { let fl = "";
   const fx = 0, fy = 830, B = "#100c16";
   fl += path(`M${fx} ${fy} L${fx + 40} ${fy - 120} L${fx + 900} ${fy - 120} L${fx + 960} ${fy} Z`, "#7b2fbe") + rect(fx + 40, fy - 126, 860, 12, "#e8b52a");
   for (let k = 0; k < 18; k++) fl += path(`M${fx + 20 + k * 52} ${fy} Q${fx + 46 + k * 52} ${fy - 30} ${fx + 72 + k * 52} ${fy} Z`, MG[k % 3]);
   for (let k = 0; k < 24; k++) fl += circ(fx + 60 + k * 35, fy - 120, 5, "#fff6d0", `class="tw" style="${dl()};animation-duration:.6s"`);
   fl += path(`M${fx + 700} ${fy - 126} Q${fx + 680} ${fy - 330} ${fx + 800} ${fy - 360} Q${fx + 920} ${fy - 330} ${fx + 900} ${fy - 126} Z`, "#e8b52a") + path(`M${fx + 720} ${fy - 260} Q${fx + 760} ${fy - 290} ${fx + 790} ${fy - 255} Q${fx + 760} ${fy - 240} ${fx + 720} ${fy - 260} Z M${fx + 810} ${fy - 255} Q${fx + 840} ${fy - 290} ${fx + 880} ${fy - 260} Q${fx + 840} ${fy - 240} ${fx + 810} ${fy - 255} Z`, "#1f9a4a") + strk(`M${fx + 750} ${fy - 190} Q${fx + 800} ${fy - 160} ${fx + 850} ${fy - 190}`, "#7b2fbe", 8);
   for (const [dx, c] of [[-60, "#7b2fbe"], [0, "#1f9a4a"], [60, "#7b2fbe"]]) fl += path(`M${fx + 800 + dx * .5} ${fy - 350} Q${fx + 800 + dx * 1.6} ${fy - 420} ${fx + 800 + dx * 2} ${fy - 400}`, "none", `stroke="${c}" stroke-width="22" stroke-linecap="round"`) + circ(fx + 800 + dx * 2, fy - 400, 12, "#e8b52a");
   fl += easter(fx + 800, fy - 310, 14) + ell(fx + 860, fy - 362, 9, 7, "#f4d0b0") + circ(fx + 868, fy - 372, 6, "#f4d0b0");
   const band = [["trumpet", "horn", "short"], ["sax", "horn", "cap"], ["none", "one", "afro"], ["trumpet", "horn", "pony"], ["drum", "play", "short"]];
   band.forEach(([it, p, h], i) => fl += fig(fx + 110 + i * 110, fy - 126, 1.3, B, { ins: it, pose: p, hat: h, cls: "bob", st: dl() }));
   fl += circ(fx + 345, fy - 210, 36, "none", `stroke="${B}" stroke-width="10"`) + ell(fx + 330, fy - 238, 26, 16, B);
   for (let k = 0; k < 7; k++) { const sx = fx + 120 + k * 90; fl += g("rise", beadLoop(sx, fy - 240, 30, 24, MG[k % 3]), `${dl()};animation-duration:${rr(1.4, 2.4).toFixed(1)}s`); }
   fl += circ(fx + 140, fy + 10, 26, B) + circ(fx + 820, fy + 10, 26, B);
   for (const tx2 of [-120, 1060]) fl += fig(fx + tx2, 900, 1.4, B, { pose: "one", hat: "cap", cls: "bob", st: dl() }) + strk(`M${fx + tx2 + 22} 794 L${fx + tx2 + 26} 760`, "#5a3a22", 5) + g("flame", path(`M${fx + tx2 + 12} 760 Q${fx + tx2 + 26} 720 ${fx + tx2 + 40} 760 Z`, "#ffb347"), `${dl()};animation-duration:.3s`) + glow(fx + tx2 + 26, 750, 70, "#ffb347", .6);
   return g("parade", fl, "animation-duration:46s"); }],
 [1, 4, t => { let s = "";
   const xs = Array.from({ length: 22 }, () => rr(-40, W + 40)).sort((a, b) => a - b);
   for (const x of xs) { const sc = rr(1.8, 2.1), y = 935 + rr(-10, 10); s += fig(x, y, sc, t, { pose: pick(["up", "up", "one"]), hat: pick(["jester", "short", "none", "cap", "bun", "afro"]), cls: "bob", st: dl() }); if (R() < .6) s += beadLoop(x - 12 * sc, y - 52 * sc, 24 * sc, 26 * sc, pick(MG)); }
   return s; }] ]});
// ---- bonus stage: the music classroom ----
const BW = {C:"#e8342e", "C#":"#ef6a2a", D:"#f39a2a", "D#":"#f6c23a", E:"#f6e23a", F:"#9ad43a", "F#":"#3ab86a", G:"#2a9a8a", "G#":"#2a7ad8", A:"#6a4ac8", "A#":"#8a3ab8", B:"#d84aa8"};
V.push({ name:"Music classroom", sky:["#9fd0f0", "#cde8f6", "#f6eed6"],
 tones:["#8ab07a", "#e8c8a8", "#7a5232", "#5a3a22", "#3a2414"],
 blurb:"Master music long enough and you end up teaching it. After the last bell: a quiet, sunlit room of wood, wool and plants, with an old upright piano, ukuleles on the wall, hand drums, and boomwhackers left on the rug.",
 sky2: () => glow(1900, 140, 140, "#fff6c8", .6) + circ(1900, 140, 60, "#fff4c0") + Array.from({ length: 4 }, () => cloudS(rr(0, W), rr(80, 240), rr(1.2, 2), "#ffffff", .9)).join(""),
 layers:[
 [.15, 0, t => ridge([[-40, 520], [500, 470], [1000, 500], [1500, 460], [2000, 495], [2440, 470]], "#a8c890") + ridge([[-40, 600], [700, 570], [1400, 590], [2440, 565]], t) + [200, 520, 900, 1300, 1700, 2100].map(x => tree(x, 600, rr(180, 260), "#5a8a4a")).join("") + rect(-40, 600, W + 80, 400, "#7aa86a")],
 [.45, 1, t => { let s = "";
   const win = [780, 150, 840, 470];
   s += path(`M-80 -80 H2480 V980 H-80 Z M${win[0]} ${win[1]} H${win[0] + win[2]} V${win[1] + win[3]} H${win[0]} Z`, "#f2d8c0", 'fill-rule="evenodd"');
   s += glow(500, 300, 420, "#f8c8b8", .35) + glow(1900, 420, 380, "#f6e0a8", .3);
   s += rect(win[0] - 18, win[1] - 18, win[2] + 36, 18, "#a87a4a") + rect(win[0] - 18, win[1] + win[3], win[2] + 36, 26, "#a87a4a") + rect(win[0] - 18, win[1], 18, win[3], "#a87a4a") + rect(win[0] + win[2], win[1], 18, win[3], "#a87a4a");
   for (const k of [1, 2, 3]) s += rect(win[0] + k * win[2] / 4 - 5, win[1], 10, win[3], "#a87a4a");
   s += rect(win[0], win[1] + win[3] * .45, win[2], 9, "#a87a4a");
   s += `<path d="M${win[0]} ${win[1]} L${win[0] + win[2]} ${win[1]} L${win[0] + win[2] + 520} 900 L${win[0] + 360} 900 Z" fill="#fff6c8" opacity=".16"/>`;
   for (const [x, k] of [[820, 0], [960, 1], [1300, 2], [1520, 3]]) s += rect(x, win[1] + win[3] - 30, 60, 30, "#b8683a") + [-14, 0, 14].map(dx => path(`M${x + 30} ${win[1] + win[3] - 30} Q${x + 30 + dx * 2} ${win[1] + win[3] - 70 - k * 6} ${x + 30 + dx * 3} ${win[1] + win[3] - 54}`, "none", 'stroke="#3a7a3a" stroke-width="6" stroke-linecap="round"')).join("");
   // chalkboard with a coloured-chalk drawing, no words
   s += rect(120, 170, 520, 330, "#2a3a32") + rect(108, 158, 544, 12, "#a87a4a") + rect(108, 500, 544, 14, "#a87a4a");
   s += path("M150 470 L250 330 L330 420 L420 290 L520 470 Z", "#5a7aa8", 'opacity=".7"') + circ(560, 250, 34, "#f6d24a", 'opacity=".85"') + path("M140 480 Q380 440 620 480", "none", 'stroke="#8ad06a" stroke-width="6" opacity=".7"') + strk("M300 480 L300 400 M300 420 Q280 380 300 360 Q320 380 300 420", "#b8865a", 5);
   s += easter(600, 455, 11);
   // ukuleles on the wall
   for (const [x, y, c] of [[1780, 230, "#c8894a"], [1900, 250, "#a86a3a"], [2020, 230, "#d8a06a"]]) s += ell(x, y + 80, 34, 44, c) + ell(x, y + 34, 26, 30, c) + circ(x, y + 70, 9, "#3a2414") + rect(x - 6, y - 70, 12, 110, "#5a3a22") + rect(x - 10, y - 90, 20, 24, "#5a3a22") + strk(`M${x} ${y - 66} V${y + 110}`, "#efe6d2", .8);
   // shelves with plants and a lyre
   s += rect(2180, 200, 220, 12, "#8a5a32") + rect(2180, 360, 220, 12, "#8a5a32");
   s += rect(2200, 160, 40, 40, "#b8683a") + path("M2220 160 Q2190 220 2180 300 M2220 160 Q2240 240 2236 330 M2220 160 Q2260 210 2280 280", "none", 'stroke="#3a7a3a" stroke-width="5" fill="none"');
   s += path("M2300 350 Q2280 280 2310 250 L2350 250 Q2380 280 2360 350 Z", "none", 'stroke="#a87a4a" stroke-width="6"') + [2316, 2326, 2336, 2346].map(x => strk(`M${x} 262 L${x} 346`, "#efe6d2", 1.2)).join("");
   s += rect(-80, 760, W + 160, 240, "#c8965a");
   for (let x = -80; x < W; x += 120) s += strk(`M${x} 760 L${x - 60} 980`, "#a87442", 3, 'opacity=".5"');
   s += strk("M-80 760 H2480", "#8a5a32", 6);
   return s; }],
 [.75, 2, t => { let s = ell(1200, 850, 520, 70, "#c86a5a", 'opacity=".55"') + ell(1200, 850, 470, 58, "#e8a87a", 'opacity=".5"');
   // upright piano
   s += rect(260, 560, 380, 270, "#6a3a1e") + rect(250, 548, 400, 18, "#5a2e16") + rect(280, 690, 340, 30, "#f6efe0") + [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(k => [0,1,3,4,5,7,8,10,11,12].includes(k) ? rect(298 + k * 23, 690, 12, 18, "#1a1210") : "").join("") + rect(280, 720, 340, 14, "#5a2e16") + rect(300, 600, 300, 70, "#7a4a28") + rect(270, 820, 20, 30, "#4a2410") + rect(610, 820, 20, 30, "#4a2410") + rect(400, 580, 110, 70, "#efe6d2", 'transform="rotate(-6 455 615)"');
   s += rect(380, 852, 140, 16, "#8a5a32") + rect(388, 868, 10, 30, "#6a3a1e") + rect(502, 868, 10, 30, "#6a3a1e");
   // boomwhackers left lying on the rug, a ring of floor cushions
   [[1000, 838, -12, "C"], [1060, 846, 8, "E"], [1130, 834, -4, "G"], [1240, 848, 14, "A"], [1320, 836, -18, "F#"], [1400, 846, 6, "D"]].forEach(([x, y, r, n]) => s += `<rect x="${x}" y="${y}" width="70" height="13" rx="6" fill="${BW[n]}" transform="rotate(${r} ${x + 35} ${y + 6})"/>`);
   [[880, 836, "#a8b87a"], [1520, 836, "#d8a07a"], [960, 878, "#c8a0b8"], [1450, 878, "#8ab0c8"]].forEach(([x, y, c]) => s += ell(x, y, 44, 14, c));
   // drums and a wooden xylophone
   s += path("M1720 850 L1730 760 Q1760 740 1790 760 L1800 850 Z", "#8a5a32") + ell(1760, 760, 32, 9, "#efe0c0") + [1712, 1752, 1792].map(x => strk(`M${x} 770 L${x + 8} 840`, "#3a2414", 2)).join("");
   s += ell(1870, 836, 46, 14, "#d8c0a0") + ell(1870, 836, 40, 11, "#efe0c0") + ell(1960, 846, 38, 12, "#c8a07a") + ell(1960, 846, 32, 9, "#efe0c0");
   s += rect(2040, 806, 220, 16, "#6a3a1e") + Array.from({ length: 8 }, (_, k) => rect(2048 + k * 26, 790 - k * 2, 20, 34 - k * 3, "#c8894a")).join("");
   return s; }],
 [1, 4, t => { let s = "";
   s += rect(60, 840, 110, 110, "#b8683a") + [-50, -25, 0, 25, 50].map(a => path(`M115 845 Q${115 + a * 1.5} ${740 - Math.abs(a)} ${115 + a * 3} ${700 + Math.abs(a) * 2}`, "none", 'stroke="#3a6a3a" stroke-width="12" stroke-linecap="round" fill="none"')).join("");
   s += path("M2140 950 L2150 830 L2380 830 L2390 950 Z", "#a87a4a") + strk("M2150 860 H2380", "#8a5a32", 3);
   Object.values(BW).forEach((c, k) => s += `<rect x="${2170 + k * 17}" y="${720 + (k % 3) * 18}" width="13" height="${130 - (k % 3) * 18}" rx="6" fill="${c}"/>`);
   s += path("M1500 960 Q1560 900 1640 930 Q1700 900 1760 960 Z", "#c8a0d8", 'opacity=".8"') + path("M1560 960 Q1620 920 1690 945 L1700 960 Z", "#f6c8a8", 'opacity=".85"');
   return s; }] ]});
// ---- hidden couples (Peas and Carrots dice) ----
const LOOK = {m1:{hat:"short"}, m2:{hat:"none"}, m3:{hat:"afro"}, f1:{hat:"bun", dress:true}, f2:{hat:"pony"}, nb:{hat:"pony"}};
const hold = (x1, x2, y, s, c) => `<path d="M${f(x1)} ${f(y - 40 * s)} Q${f((x1 + x2) / 2)} ${f(y - 36 * s)} ${f(x2)} ${f(y - 40 * s)}" stroke="${c}" stroke-width="${f(3 * s)}" fill="none"/>`;
const couple = (x, y, s, c, who) => {
  const n = who.length, gap = 16 * s, x0 = x - gap * (n - 1) / 2;
  let g = "";
  who.forEach((k, j) => { g += fig(x0 + j * gap, y, s * (LOOK[k].dress ? .94 : 1), c, Object.assign({ pose: "down" }, LOOK[k])); });
  for (let j = 0; j < n - 1; j++) g += hold(x0 + j * gap + 5 * s, x0 + (j + 1) * gap - 5 * s, y, s, c);
  return `<g class="couple">${g}<ellipse cx="${x}" cy="${f(y - 40 * s)}" rx="${f(Math.max(gap * n / 2 + 14 * s, 30))}" ry="${f(Math.max(36 * s, 26))}" fill="#000" fill-opacity="0"/></g>`;
};
[["Paris", 1620, 905, 1.35, ["f2", "f1"]], ["Taj Mahal", 760, 870, 1.25, ["m1", "f1"]], ["Boogie Holler", 1520, 880, 1.3, ["m1", "f1", "nb"]], ["New Orleans", 1320, 905, 1.35, ["m3", "m1"]], ["Big Green Monster", 860, 900, 1.3, ["m2", "f1"]]].forEach(([nm, x, y, sc, who]) => {
  const v = V.find(v => v.name === nm); if (!v) return; const L = v.layers[v.layers.length - 1], fn = L[2];
  L[2] = t => fn(t) + couple(x, y, sc, v.tones[L[1]], who);
});

const VV = V.filter(v => !v.skip);
function render(el, i) {
  const v = VV[i]; seed = 1000 + i * 97;
  const skyL = `<div class="layer" data-d="0"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}<defs>${skyG("sk" + i, v.sky)}</defs><rect width="${W}" height="${H}" fill="url(#sk${i})"/>${v.sky2 ? v.sky2() : ""}</svg></div>`;
  el.innerHTML = `<div class="jzs-cam">` + skyL + v.layers.map(([d, ti, fn]) => `<div class="layer" data-d="${d}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${fn(v.tones[ti])}</svg></div>`).join("") + `</div>`;
  const cam = el.firstChild, built = [...cam.querySelectorAll(".layer")];
  let range = 0;
  return {
    name: v.name, blurb: v.blurb, sky: v.sky,
    range: () => range,
    place(p, zoom = 1.04) {
      const sh = el.clientHeight, sw = el.clientWidth, pw = sh * W / H; range = Math.max(0, pw * 1.12 - sw);
      cam.style.transform = `scale(${zoom.toFixed(4)})`;
      built.forEach(l => { const d = +l.dataset.d, w = pw * (1 + .12 * Math.min(d, 1)); l.style.width = w + "px"; l.firstChild.style.width = w + "px"; const off = -(w - sw) / 2 + (range / 2) * (1 - 2 * p) * Math.min(d, 1.2); l.style.transform = `translateX(${off.toFixed(1)}px)`; });
    }
  };
}
return { list: VV.map(v => ({ name: v.name, blurb: v.blurb, sky: v.sky })), render };
})();

/* =====================================================================
   LE MONDE : disposition de la carte et dessin du décor (fixe)
   ===================================================================== */
(function () {
  "use strict";

  const W = 2000, H = 1400;
  const PLAZA = { x: 1000, y: 700, r: 130 };
  const STATUE = { x: 1000, y: 700, r: 34 };
  const SPAWN = { x: 1000, y: 830 };
  const PITCH = { x: 860, y: 140, w: 280, h: 300 };
  const GOAL = { x: 950, y: 146, w: 100, h: 34 }; // filet au-dessus de la ligne de but
  const BALL_SPAWN = { x: 1000, y: 340 };

  const buildings = [
    { id: "stade", nom: "Le Stade", sous: "Parcours", x: 140, y: 120, w: 600, h: 380, door: { x: 440, y: 532 }, color: "#2ec27e" },
    { id: "octogone", nom: "L'Octogone", sous: "Compétences", x: 1260, y: 140, w: 520, h: 340, door: { x: 1520, y: 512 }, color: "#ff4d4d" },
    { id: "arcade", nom: "L'Arcade", sous: "Projets", x: 1260, y: 900, w: 520, h: 330, door: { x: 1520, y: 868 }, color: "#c77dff" },
    { id: "vestiaire", nom: "Le Vestiaire", sous: "Profil", x: 160, y: 920, w: 460, h: 300, door: { x: 390, y: 888 }, color: "#4cc9f0" },
    { id: "mercato", nom: "Le Mercato", sous: "Contact", x: 800, y: 1090, w: 400, h: 220, door: { x: 1000, y: 1058 }, color: "#ffd23f" }
  ];

  const paths = [
    [1000, 700, 390, 700], [440, 700, 440, 532], [390, 700, 390, 888],
    [1000, 700, 1520, 700], [1520, 700, 1520, 512], [1520, 700, 1520, 868],
    [1000, 700, 1000, 1058], [1000, 700, 1000, 440]
  ];
  const PATH_W = 56;

  // ---------- Aléatoire reproductible ----------
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function distToSeg(px, py, s) {
    const [x1, y1, x2, y2] = s;
    const dx = x2 - x1, dy = y2 - y1;
    const l2 = dx * dx + dy * dy || 1;
    let t = ((px - x1) * dx + (py - y1) * dy) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  function inRect(px, py, r, m) {
    m = m || 0;
    return px > r.x - m && px < r.x + r.w + m && py > r.y - m && py < r.y + r.h + m;
  }

  // ---------- Arbres, lampadaires, bancs ----------
  const rand = rng(42);
  const trees = [];
  for (let i = 0; i < 400 && trees.length < 75; i++) {
    const x = 40 + rand() * (W - 80), y = 40 + rand() * (H - 80);
    if (buildings.some(b => inRect(x, y, b, 55))) continue;
    if (inRect(x, y, PITCH, 45)) continue;
    if (Math.hypot(x - PLAZA.x, y - PLAZA.y) < PLAZA.r + 70) continue;
    if (paths.some(s => distToSeg(x, y, s) < PATH_W / 2 + 34)) continue;
    if (buildings.some(b => Math.hypot(x - b.door.x, y - b.door.y) < 90)) continue;
    if (trees.some(t => Math.hypot(t.x - x, t.y - y) < 60)) continue;
    trees.push({ x, y, r: 16, s: 0.8 + rand() * 0.5, hue: rand() });
  }

  const lamps = [
    { x: 760, y: 660 }, { x: 600, y: 740 }, { x: 1240, y: 660 }, { x: 1400, y: 740 },
    { x: 1040, y: 920 }, { x: 960, y: 520 }
  ].map(l => ({ ...l, r: 7 }));

  const benches = [
    { x: 880, y: 590, w: 48, h: 16 }, { x: 1072, y: 590, w: 48, h: 16 }
  ];

  const flowers = [];
  for (let i = 0; i < 220; i++) {
    const x = rand() * W, y = rand() * H;
    if (buildings.some(b => inRect(x, y, b, 10)) || inRect(x, y, PITCH, 10)) continue;
    if (paths.some(s => distToSeg(x, y, s) < PATH_W / 2 + 4)) continue;
    if (Math.hypot(x - PLAZA.x, y - PLAZA.y) < PLAZA.r + 10) continue;
    flowers.push({ x, y, c: ["#ffd6e0", "#fff3b0", "#cdb4db", "#ffffff", "#ff8fab"][i % 5] });
  }

  // ---------- Obstacles (collisions) ----------
  const rects = buildings.map(b => ({ x: b.x, y: b.y, w: b.w, h: b.h }))
    .concat(benches.map(b => ({ x: b.x - b.w / 2, y: b.y - b.h / 2, w: b.w, h: b.h })));
  const circles = [STATUE].concat(trees.map(t => ({ x: t.x, y: t.y + 6, r: 14 })), lamps);

  // =====================================================================
  //  DESSIN DU DÉCOR FIXE (une seule fois, dans un canvas hors écran)
  // =====================================================================
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function shadow(ctx, x, y, w, h) {
    ctx.fillStyle = "rgba(0,0,0,.22)";
    rr(ctx, x + 12, y + 16, w, h, 14); ctx.fill();
  }

  function drawGround(ctx) {
    const T = 40;
    const r = rng(7);
    for (let y = 0; y < H; y += T) {
      for (let x = 0; x < W; x += T) {
        const v = r();
        ctx.fillStyle = ((x / T + y / T) % 2 === 0) ? "#3f9b4f" : "#3a9349";
        ctx.fillRect(x, y, T, T);
        if (v > 0.6) {
          ctx.fillStyle = "#4aab5a";
          ctx.fillRect(x + (v * 30) | 0, y + (v * 17) | 0, 4, 4);
          ctx.fillRect(x + (v * 13) | 0, y + (v * 29) | 0, 3, 3);
        }
      }
    }
    flowers.forEach(f => { ctx.fillStyle = f.c; ctx.fillRect(f.x | 0, f.y | 0, 4, 4); ctx.fillStyle = "#2d7a3a"; ctx.fillRect(f.x | 0, (f.y | 0) + 4, 2, 3); });
    // bordure du monde
    ctx.fillStyle = "#2b6e37";
    ctx.fillRect(0, 0, W, 14); ctx.fillRect(0, H - 14, W, 14); ctx.fillRect(0, 0, 14, H); ctx.fillRect(W - 14, 0, 14, H);
    ctx.fillStyle = "#8b5e34";
    for (let x = 0; x < W; x += 24) { ctx.fillRect(x, 6, 16, 4); ctx.fillRect(x, H - 10, 16, 4); }
    for (let y = 0; y < H; y += 24) { ctx.fillRect(6, y, 4, 16); ctx.fillRect(W - 10, y, 4, 16); }
  }

  function drawPaths(ctx) {
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = "#b9955a"; ctx.lineWidth = PATH_W + 8;
    paths.forEach(s => { ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); ctx.stroke(); });
    ctx.strokeStyle = "#e2c48a"; ctx.lineWidth = PATH_W;
    paths.forEach(s => { ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); ctx.stroke(); });
    // petits cailloux
    const r = rng(3);
    ctx.fillStyle = "#cfae72";
    paths.forEach(s => {
      const len = Math.hypot(s[2] - s[0], s[3] - s[1]);
      for (let i = 0; i < len / 14; i++) {
        const t = r();
        const off = (r() - 0.5) * (PATH_W - 12);
        const horiz = s[1] === s[3];
        const x = s[0] + (s[2] - s[0]) * t + (horiz ? 0 : off);
        const y = s[1] + (s[3] - s[1]) * t + (horiz ? off : 0);
        ctx.fillRect(x | 0, y | 0, 3, 3);
      }
    });
  }

  function drawPlaza(ctx) {
    const { x, y, r } = PLAZA;
    ctx.fillStyle = "#9a8f84"; ctx.beginPath(); ctx.arc(x, y, r + 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#c9bfb4"; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#b3a89c"; ctx.lineWidth = 2;
    for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.arc(x, y, r * i / 4, 0, Math.PI * 2); ctx.stroke(); }
    for (let a = 0; a < 16; a++) {
      const ang = a * Math.PI / 8;
      ctx.beginPath(); ctx.moveTo(x + Math.cos(ang) * r * 0.25, y + Math.sin(ang) * r * 0.25);
      ctx.lineTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r); ctx.stroke();
    }
    // socle + trophée
    ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(x + 6, y + 10, 40, 30, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#5b5f6b"; ctx.beginPath(); ctx.arc(x, y, 36, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#757a88"; ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2); ctx.fill();
    // coupe vue de dessus
    ctx.fillStyle = "#c79a1c"; ctx.beginPath(); ctx.arc(x, y, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffd23f"; ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#a87a0c"; ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffd23f"; ctx.fillRect(x - 28, y - 4, 8, 8); ctx.fillRect(x + 20, y - 4, 8, 8);
    ctx.fillStyle = "#fff6c9"; ctx.fillRect(x - 10, y - 12, 5, 5);
  }

  function drawPitch(ctx) {
    const p = PITCH;
    ctx.fillStyle = "#2f8f3f"; ctx.fillRect(p.x - 10, p.y - 10, p.w + 20, p.h + 20);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "#47b259" : "#3fa651"; ctx.fillRect(p.x, p.y + i * p.h / 6, p.w, p.h / 6); }
    ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 3;
    ctx.strokeRect(p.x + 10, p.y + 40, p.w - 20, p.h - 50);
    ctx.strokeRect(p.x + 70, p.y + 40, p.w - 140, 60);
    ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y + 100, 34, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.fillRect(p.x + p.w / 2 - 2, p.y + 78, 4, 4);
    // but (filet)
    const g = GOAL;
    ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fillRect(g.x + 4, g.y + 4, g.w, g.h);
    ctx.fillStyle = "#e9eef2"; ctx.fillRect(g.x, g.y, g.w, g.h);
    ctx.strokeStyle = "#aab6c0"; ctx.lineWidth = 1;
    for (let i = 0; i <= g.w; i += 8) { ctx.beginPath(); ctx.moveTo(g.x + i, g.y); ctx.lineTo(g.x + i, g.y + g.h); ctx.stroke(); }
    for (let j = 0; j <= g.h; j += 8) { ctx.beginPath(); ctx.moveTo(g.x, g.y + j); ctx.lineTo(g.x + g.w, g.y + j); ctx.stroke(); }
    ctx.fillStyle = "#ffffff"; ctx.fillRect(g.x - 5, g.y, 6, g.h + 6); ctx.fillRect(g.x + g.w - 1, g.y, 6, g.h + 6); ctx.fillRect(g.x - 5, g.y - 4, g.w + 10, 6);
    // panneau
    ctx.fillStyle = "#1b1f3a"; rr(ctx, p.x + p.w / 2 - 66, p.y + p.h - 4, 132, 26, 6); ctx.fill();
    ctx.fillStyle = "#ffd23f"; ctx.font = "9px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("TIRS AU BUT", p.x + p.w / 2, p.y + p.h + 9);
  }

  function drawStade(ctx, b) {
    shadow(ctx, b.x, b.y, b.w, b.h);
    // tribunes
    ctx.fillStyle = "#4b5160"; rr(ctx, b.x, b.y, b.w, b.h, 40); ctx.fill();
    ctx.fillStyle = "#5d6475"; rr(ctx, b.x + 12, b.y + 12, b.w - 24, b.h - 24, 32); ctx.fill();
    // public (pixels colorés)
    const r = rng(11);
    const cols = ["#e63946", "#f1faee", "#ffd23f", "#4cc9f0", "#2ec27e", "#ff8fab", "#ffffff"];
    for (let i = 0; i < 1400; i++) {
      const x = b.x + 18 + r() * (b.w - 36), y = b.y + 18 + r() * (b.h - 36);
      if (x > b.x + 62 && x < b.x + b.w - 62 && y > b.y + 56 && y < b.y + b.h - 56) continue;
      ctx.fillStyle = cols[(r() * cols.length) | 0]; ctx.fillRect(x | 0, y | 0, 4, 4);
    }
    // pelouse
    const px = b.x + 66, py = b.y + 60, pw = b.w - 132, ph = b.h - 120;
    for (let i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? "#3cae54" : "#35a04b"; ctx.fillRect(px + i * pw / 10, py, pw / 10 + 1, ph); }
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 3;
    ctx.strokeRect(px + 8, py + 8, pw - 16, ph - 16);
    ctx.beginPath(); ctx.moveTo(px + pw / 2, py + 8); ctx.lineTo(px + pw / 2, py + ph - 8); ctx.stroke();
    ctx.beginPath(); ctx.arc(px + pw / 2, py + ph / 2, 38, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeRect(px + 8, py + ph / 2 - 56, 60, 112); ctx.strokeRect(px + pw - 68, py + ph / 2 - 56, 60, 112);
    ctx.fillStyle = "#fff"; ctx.fillRect(px + 2, py + ph / 2 - 20, 6, 40); ctx.fillRect(px + pw - 8, py + ph / 2 - 20, 6, 40);
    // projecteurs
    [[b.x + 14, b.y + 14], [b.x + b.w - 34, b.y + 14], [b.x + 14, b.y + b.h - 34], [b.x + b.w - 34, b.y + b.h - 34]].forEach(([x, y]) => {
      ctx.fillStyle = "#22252e"; ctx.fillRect(x, y, 20, 20);
      ctx.fillStyle = "#fff8c4"; ctx.fillRect(x + 3, y + 3, 6, 6); ctx.fillRect(x + 11, y + 3, 6, 6); ctx.fillRect(x + 3, y + 11, 6, 6); ctx.fillRect(x + 11, y + 11, 6, 6);
    });
    // entrée
    ctx.fillStyle = "#1a1d26"; rr(ctx, b.door.x - 34, b.y + b.h - 30, 68, 34, 8); ctx.fill();
    ctx.fillStyle = "#2ec27e"; ctx.fillRect(b.door.x - 34, b.y + b.h - 30, 68, 6);
  }

  function drawOctogone(ctx, b) {
    shadow(ctx, b.x, b.y, b.w, b.h);
    ctx.fillStyle = "#16161f"; rr(ctx, b.x, b.y, b.w, b.h, 18); ctx.fill();
    ctx.fillStyle = "#25252f"; rr(ctx, b.x + 10, b.y + 10, b.w - 20, b.h - 20, 12); ctx.fill();
    ctx.strokeStyle = "#ff4d4d"; ctx.lineWidth = 4; rr(ctx, b.x + 4, b.y + 4, b.w - 8, b.h - 8, 15); ctx.stroke();
    // cage octogonale
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2 - 6, R = 128;
    const oct = (rad) => { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; const fx = cx + Math.cos(a) * rad, fy = cy + Math.sin(a) * rad; i ? ctx.lineTo(fx, fy) : ctx.moveTo(fx, fy); } ctx.closePath(); };
    ctx.fillStyle = "#0e0e14"; oct(R + 14); ctx.fill();
    ctx.fillStyle = "#e9e2d4"; oct(R); ctx.fill();
    ctx.strokeStyle = "#111"; ctx.lineWidth = 6; oct(R); ctx.stroke();
    ctx.strokeStyle = "rgba(0,0,0,.18)"; ctx.lineWidth = 1;
    for (let i = -R; i < R; i += 10) { ctx.beginPath(); ctx.moveTo(cx + i, cy - R); ctx.lineTo(cx + i + 40, cy + R); ctx.stroke(); }
    // logo central
    ctx.fillStyle = "#ff4d4d"; ctx.beginPath(); ctx.arc(cx, cy, 40, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e9e2d4"; ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#16161f"; ctx.font = "16px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("KO", cx + 1, cy + 2);
    // coins rouge / bleu
    ctx.fillStyle = "#e63946"; ctx.beginPath(); ctx.arc(cx - R * 0.92 * Math.cos(Math.PI / 8), cy - R * 0.92 * Math.sin(Math.PI / 8) - 30, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#3a86ff"; ctx.beginPath(); ctx.arc(cx + R * 0.92 * Math.cos(Math.PI / 8), cy + R * 0.92 * Math.sin(Math.PI / 8) + 30, 9, 0, Math.PI * 2); ctx.fill();
    // sacs de frappe
    [[b.x + 50, b.y + 60], [b.x + 50, b.y + b.h - 90], [b.x + b.w - 70, b.y + 60], [b.x + b.w - 70, b.y + b.h - 90]].forEach(([x, y]) => {
      ctx.fillStyle = "#000"; ctx.beginPath(); ctx.arc(x + 10, y + 12, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#b22c35"; ctx.beginPath(); ctx.arc(x + 10, y + 10, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e05560"; ctx.beginPath(); ctx.arc(x + 6, y + 6, 5, 0, Math.PI * 2); ctx.fill();
    });
    // entrée
    ctx.fillStyle = "#0b0b10"; rr(ctx, b.door.x - 34, b.y + b.h - 26, 68, 30, 6); ctx.fill();
    ctx.fillStyle = "#ff4d4d"; ctx.fillRect(b.door.x - 34, b.y + b.h - 26, 68, 5);
  }

  function drawArcade(ctx, b) {
    shadow(ctx, b.x, b.y, b.w, b.h);
    ctx.fillStyle = "#24113f"; rr(ctx, b.x, b.y, b.w, b.h, 18); ctx.fill();
    ctx.fillStyle = "#33185a"; rr(ctx, b.x + 10, b.y + 10, b.w - 20, b.h - 20, 12); ctx.fill();
    // grille de toit
    ctx.strokeStyle = "rgba(255,255,255,.05)"; ctx.lineWidth = 2;
    for (let x = b.x + 30; x < b.x + b.w - 20; x += 30) { ctx.beginPath(); ctx.moveTo(x, b.y + 14); ctx.lineTo(x, b.y + b.h - 14); ctx.stroke(); }
    // néons
    ctx.strokeStyle = "#3ddcff"; ctx.lineWidth = 4; rr(ctx, b.x + 4, b.y + 4, b.w - 8, b.h - 8, 15); ctx.stroke();
    ctx.strokeStyle = "#ff3df2"; ctx.lineWidth = 3; rr(ctx, b.x + 16, b.y + 16, b.w - 32, b.h - 32, 10); ctx.stroke();
    // enseigne
    ctx.font = "34px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "#ff3df2"; ctx.fillText("ARCADE", b.x + b.w / 2 + 3, b.y + b.h / 2 - 20 + 3);
    ctx.fillStyle = "#3ddcff"; ctx.fillText("ARCADE", b.x + b.w / 2, b.y + b.h / 2 - 20);
    // bornes
    for (let i = 0; i < 6; i++) {
      const x = b.x + 60 + i * ((b.w - 150) / 5), y = b.y + b.h - 96;
      ctx.fillStyle = "#111"; ctx.fillRect(x, y, 34, 50);
      ctx.fillStyle = ["#3ddcff", "#ff3df2", "#ffd23f", "#2ec27e", "#ff4d4d", "#c77dff"][i]; ctx.fillRect(x + 4, y + 4, 26, 18);
      ctx.fillStyle = "#e63946"; ctx.fillRect(x + 8, y + 30, 6, 6); ctx.fillStyle = "#ffd23f"; ctx.fillRect(x + 20, y + 30, 6, 6);
    }
    // pièces décoratives
    ctx.fillStyle = "#ffd23f";
    for (let i = 0; i < 8; i++) { ctx.fillRect(b.x + 40 + i * 58, b.y + 42, 8, 8); }
    // entrée (côté haut)
    ctx.fillStyle = "#0b0614"; rr(ctx, b.door.x - 34, b.y - 4, 68, 30, 6); ctx.fill();
    ctx.fillStyle = "#3ddcff"; ctx.fillRect(b.door.x - 34, b.y + 21, 68, 5);
  }

  function drawVestiaire(ctx, b) {
    shadow(ctx, b.x, b.y, b.w, b.h);
    ctx.fillStyle = "#1c3557"; rr(ctx, b.x, b.y, b.w, b.h, 14); ctx.fill();
    // tuiles du toit
    for (let row = 0; row < (b.h - 20) / 22; row++) {
      for (let col = 0; col < (b.w - 20) / 40; col++) {
        ctx.fillStyle = (row + col) % 2 ? "#26466f" : "#2b507d";
        ctx.fillRect(b.x + 10 + col * 40 + (row % 2) * 20, b.y + 10 + row * 22, 38, 20);
      }
    }
    ctx.fillStyle = "#1c3557"; ctx.fillRect(b.x + b.w - 10, b.y, 10, b.h); ctx.fillRect(b.x, b.y + b.h - 10, b.w, 10);
    ctx.strokeStyle = "#4cc9f0"; ctx.lineWidth = 4; rr(ctx, b.x + 4, b.y + 4, b.w - 8, b.h - 8, 11); ctx.stroke();
    // maillot géant sur le toit
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2 + 10;
    ctx.fillStyle = "rgba(0,0,0,.3)";
    jersey(ctx, cx + 6, cy + 6, 1.6);
    ctx.fillStyle = "#e63946"; jersey(ctx, cx, cy, 1.6);
    ctx.fillStyle = "#fff"; ctx.font = "34px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(String((window.PORTFOLIO && PORTFOLIO.identite.numeroMaillot) || 10), cx, cy + 10);
    // entrée
    ctx.fillStyle = "#0d1a2c"; rr(ctx, b.door.x - 30, b.y - 4, 60, 28, 6); ctx.fill();
    ctx.fillStyle = "#4cc9f0"; ctx.fillRect(b.door.x - 30, b.y + 19, 60, 5);
  }

  function jersey(ctx, cx, cy, s) {
    ctx.beginPath();
    ctx.moveTo(cx - 30 * s, cy - 40 * s); ctx.lineTo(cx - 12 * s, cy - 46 * s);
    ctx.quadraticCurveTo(cx, cy - 36 * s, cx + 12 * s, cy - 46 * s);
    ctx.lineTo(cx + 30 * s, cy - 40 * s); ctx.lineTo(cx + 52 * s, cy - 20 * s); ctx.lineTo(cx + 40 * s, cy - 6 * s);
    ctx.lineTo(cx + 30 * s, cy - 14 * s); ctx.lineTo(cx + 30 * s, cy + 46 * s); ctx.lineTo(cx - 30 * s, cy + 46 * s);
    ctx.lineTo(cx - 30 * s, cy - 14 * s); ctx.lineTo(cx - 40 * s, cy - 6 * s); ctx.lineTo(cx - 52 * s, cy - 20 * s);
    ctx.closePath(); ctx.fill();
  }

  function drawMercato(ctx, b) {
    shadow(ctx, b.x, b.y, b.w, b.h);
    ctx.fillStyle = "#1a1a1a"; rr(ctx, b.x, b.y, b.w, b.h, 14); ctx.fill();
    ctx.save(); rr(ctx, b.x + 8, b.y + 8, b.w - 16, b.h - 16, 10); ctx.clip();
    for (let i = -b.h; i < b.w; i += 40) {
      ctx.fillStyle = "#ffd23f";
      ctx.beginPath(); ctx.moveTo(b.x + i, b.y); ctx.lineTo(b.x + i + 20, b.y); ctx.lineTo(b.x + i + 20 + b.h, b.y + b.h); ctx.lineTo(b.x + i + b.h, b.y + b.h); ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = "#1a1a1a"; rr(ctx, b.x + 60, b.y + b.h / 2 - 34, b.w - 120, 68, 8); ctx.fill();
    ctx.fillStyle = "#ffd23f"; ctx.font = "26px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("MERCATO", b.x + b.w / 2, b.y + b.h / 2 + 2);
    // entrée
    ctx.fillStyle = "#0a0a0a"; rr(ctx, b.door.x - 30, b.y - 4, 60, 28, 6); ctx.fill();
    ctx.fillStyle = "#ffd23f"; ctx.fillRect(b.door.x - 30, b.y + 19, 60, 5);
  }

  function drawTree(ctx, t) {
    const s = t.s;
    ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.beginPath(); ctx.ellipse(t.x + 8, t.y + 16, 26 * s, 14 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6b4423"; ctx.fillRect(t.x - 4, t.y, 8, 16);
    const g = t.hue > 0.5 ? ["#1f6b35", "#2a8544", "#3aa257"] : ["#245f3c", "#2f7a4b", "#46985f"];
    ctx.fillStyle = g[0]; ctx.beginPath(); ctx.arc(t.x, t.y - 4, 24 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = g[1]; ctx.beginPath(); ctx.arc(t.x - 4 * s, t.y - 8 * s, 18 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = g[2]; ctx.beginPath(); ctx.arc(t.x - 8 * s, t.y - 13 * s, 8 * s, 0, Math.PI * 2); ctx.fill();
  }

  function drawDecor(ctx) {
    lamps.forEach(l => {
      ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(l.x + 4, l.y + 6, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2b2d38"; ctx.beginPath(); ctx.arc(l.x, l.y, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff3b0"; ctx.beginPath(); ctx.arc(l.x, l.y, 4, 0, Math.PI * 2); ctx.fill();
    });
    benches.forEach(bn => {
      ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fillRect(bn.x - bn.w / 2 + 4, bn.y - bn.h / 2 + 5, bn.w, bn.h);
      ctx.fillStyle = "#7a4b25"; ctx.fillRect(bn.x - bn.w / 2, bn.y - bn.h / 2, bn.w, bn.h);
      ctx.fillStyle = "#a0673a"; ctx.fillRect(bn.x - bn.w / 2, bn.y - bn.h / 2, bn.w, 5); ctx.fillRect(bn.x - bn.w / 2, bn.y - bn.h / 2 + 8, bn.w, 4);
    });
  }

  function buildStatic() {
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    drawGround(ctx);
    drawPaths(ctx);
    drawPlaza(ctx);
    drawPitch(ctx);
    const fns = { stade: drawStade, octogone: drawOctogone, arcade: drawArcade, vestiaire: drawVestiaire, mercato: drawMercato };
    buildings.forEach(b => fns[b.id](ctx, b));
    drawDecor(ctx);
    trees.slice().sort((a, b) => a.y - b.y).forEach(t => drawTree(ctx, t));
    return c;
  }

  window.World = {
    W, H, PLAZA, SPAWN, PITCH, GOAL, BALL_SPAWN, PATH_W,
    buildings, paths, trees, rects, circles,
    buildStatic, inRect, rr
  };
})();

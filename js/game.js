/* =====================================================================
   LE JEU : déplacements, collisions, caméra, ballon, rendu, mini-carte
   ===================================================================== */
(function () {
  "use strict";

  const Wd = window.World;
  const canvas = document.getElementById("world");
  const ctx = canvas.getContext("2d");
  const mini = document.getElementById("minimap");
  const mctx = mini.getContext("2d");
  const promptEl = document.getElementById("prompt");
  const dock = document.getElementById("dock");
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let staticLayer = null;
  let vw = 0, vh = 0, dpr = 1, zoom = 1;
  const cam = { x: 0, y: 0 };
  const player = { x: Wd.SPAWN.x, y: Wd.SPAWN.y, r: 13, dir: "down", anim: 0, moving: false, speed: 0, travelled: 0 };
  const ball = { x: Wd.BALL_SPAWN.x, y: Wd.BALL_SPAWN.y, vx: 0, vy: 0, r: 9, spin: 0 };
  const keys = new Set();
  let path = [];
  let stuckT = 0;
  let doorLock = null;
  let nearDoor = null;
  let particles = [];
  let goalFlash = 0, goalReset = 0;
  let golden = UI.has("konami");
  let started = false, last = 0, t = 0, welcome = 7;
  const konami = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
  let konamiPos = 0;

  // ---------- Taille de l'écran ----------
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth; vh = window.innerHeight;
    canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
    canvas.style.width = vw + "px"; canvas.style.height = vh + "px";
    zoom = Math.max(0.55, Math.min(1.05, Math.min(vw, vh) / 860));
    snapCamera();
  }

  function snapCamera() {
    const sw = vw / zoom, sh = vh / zoom;
    cam.x = clampCam(player.x - sw / 2, Wd.W, sw);
    cam.y = clampCam(player.y - sh / 2, Wd.H, sh);
  }
  function clampCam(v, world, view) { return view >= world ? (world - view) / 2 : Math.max(0, Math.min(world - view, v)); }

  // ---------- Collisions ----------
  function resolve(o) {
    for (const r of Wd.rects) {
      const cx = Math.max(r.x, Math.min(o.x, r.x + r.w)), cy = Math.max(r.y, Math.min(o.y, r.y + r.h));
      const dx = o.x - cx, dy = o.y - cy, d = Math.hypot(dx, dy);
      if (d < o.r) {
        if (d === 0) { // centre dans le rectangle : sortir par le côté le plus proche
          const opts = [[o.x - r.x, -1, 0], [r.x + r.w - o.x, 1, 0], [o.y - r.y, 0, -1], [r.y + r.h - o.y, 0, 1]].sort((a, b) => a[0] - b[0])[0];
          o.x += opts[1] * (opts[0] + o.r); o.y += opts[2] * (opts[0] + o.r);
          return { nx: opts[1], ny: opts[2] };
        }
        o.x = cx + dx / d * o.r; o.y = cy + dy / d * o.r;
        return { nx: dx / d, ny: dy / d };
      }
    }
    for (const c of Wd.circles) {
      const dx = o.x - c.x, dy = o.y - c.y, d = Math.hypot(dx, dy), m = o.r + c.r;
      if (d < m && d > 0) { o.x = c.x + dx / d * m; o.y = c.y + dy / d * m; return { nx: dx / d, ny: dy / d }; }
    }
    const pad = 16;
    if (o.x < pad + o.r) { o.x = pad + o.r; return { nx: 1, ny: 0 }; }
    if (o.x > Wd.W - pad - o.r) { o.x = Wd.W - pad - o.r; return { nx: -1, ny: 0 }; }
    if (o.y < pad + o.r) { o.y = pad + o.r; return { nx: 0, ny: 1 }; }
    if (o.y > Wd.H - pad - o.r) { o.y = Wd.H - pad - o.r; return { nx: 0, ny: -1 }; }
    return null;
  }
  function move(o, dx, dy) {
    o.x += dx; resolve(o); resolve(o);
    o.y += dy; resolve(o); resolve(o);
  }

  function segmentClear(x1, y1, x2, y2) {
    const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 10);
    for (let i = 1; i < n; i++) {
      const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n;
      if (Wd.buildings.some(b => Wd.inRect(x, y, b, 16))) return false;
      if (Math.hypot(x - Wd.PLAZA.x, y - Wd.PLAZA.y) < 52) return false;
    }
    return true;
  }
  const WAYPOINTS = [
    { x: 1000, y: 860 }, { x: 1000, y: 540 }, { x: 840, y: 700 }, { x: 1160, y: 700 },
    { x: 760, y: 700 }, { x: 1240, y: 700 }, { x: 1000, y: 1000 }
  ];
  function routeTo(x, y) {
    stuckT = 0;
    if (segmentClear(player.x, player.y, x, y)) { path = [{ x, y }]; return; }
    let best = null, bestLen = Infinity;
    for (const w of WAYPOINTS) {
      if (!segmentClear(player.x, player.y, w.x, w.y) || !segmentClear(w.x, w.y, x, y)) continue;
      const l = Math.hypot(w.x - player.x, w.y - player.y) + Math.hypot(x - w.x, y - w.y);
      if (l < bestLen) { bestLen = l; best = [w, { x, y }]; }
    }
    if (!best) { // deux étapes : passer par la place
      for (const a of WAYPOINTS) for (const b of WAYPOINTS) {
        if (a === b || !segmentClear(player.x, player.y, a.x, a.y) || !segmentClear(a.x, a.y, b.x, b.y) || !segmentClear(b.x, b.y, x, y)) continue;
        const l = Math.hypot(a.x - player.x, a.y - player.y) + Math.hypot(b.x - a.x, b.y - a.y) + Math.hypot(x - b.x, y - b.y);
        if (l < bestLen) { bestLen = l; best = [a, b, { x, y }]; }
      }
    }
    path = best || [{ x, y }];
  }

  // ---------- Bâtiments / portes ----------
  function outward(b) { return b.door.y > b.y + b.h ? 1 : -1; }

  function enter(b) {
    path = [];
    doorLock = b.id;
    UI.openPanel(b.id);
  }

  function travel(i) {
    const b = Wd.buildings[i]; if (!b) return;
    if (UI.isClassic()) UI.closeClassic();
    if (UI.isOpen()) UI.closePanel();
    player.x = b.door.x; player.y = b.door.y + outward(b) * 14;
    player.dir = outward(b) > 0 ? "up" : "down";
    burst(player.x, player.y, 24, ["#fff", b.color]);
    snapCamera();
    enter(b);
  }

  // ---------- Particules ----------
  function burst(x, y, n, colors) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = 60 + Math.random() * 220;
      particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 120, life: 1 + Math.random() * 0.6, c: colors[i % colors.length], s: 3 + Math.random() * 4 });
    }
  }
  function confetti() { burst(player.x, player.y - 20, 60, ["#ffd23f", "#e63946", "#4cc9f0", "#2ec27e", "#ff3df2", "#ffffff"]); }

  // ---------- Mise à jour ----------
  function update(dt) {
    t += dt;
    if (welcome > 0) welcome -= dt;
    const blocked = UI.isOpen() || UI.isClassic() || Game.paused;

    // déplacement du joueur
    let ix = 0, iy = 0;
    if (!blocked) {
      if (keys.has("left")) ix -= 1;
      if (keys.has("right")) ix += 1;
      if (keys.has("up")) iy -= 1;
      if (keys.has("down")) iy += 1;
      if (ix || iy) path = [];
      else if (path.length) {
        const p = path[0], dx = p.x - player.x, dy = p.y - player.y, d = Math.hypot(dx, dy);
        if (d < 8) { path.shift(); }
        else { ix = dx / d; iy = dy / d; }
      }
    }
    const len = Math.hypot(ix, iy);
    player.moving = len > 0;
    if (player.moving) {
      ix /= len; iy /= len;
      const sp = (keys.has("run") ? 330 : 220) * (golden ? 1.15 : 1);
      const ox = player.x, oy = player.y;
      move(player, ix * sp * dt, iy * sp * dt);
      const moved = Math.hypot(player.x - ox, player.y - oy);
      player.travelled += moved;
      player.speed = moved / dt;
      player.anim += moved * 0.08;
      if (Math.abs(ix) > Math.abs(iy)) player.dir = ix > 0 ? "right" : "left"; else player.dir = iy > 0 ? "down" : "up";
      if (path.length && moved < sp * dt * 0.25) { stuckT += dt; if (stuckT > 0.5) { path = []; stuckT = 0; } } else stuckT = 0;
      if (player.travelled > 120) UI.unlock("premiers_pas");
      if (welcome > 0 && player.travelled > 60) welcome = Math.min(welcome, 0.4);
      if (golden && Math.random() < 0.5 && !reduceMotion) particles.push({ x: player.x + (Math.random() - 0.5) * 10, y: player.y + 10, vx: 0, vy: -20, life: 0.5, c: ["#ffd23f", "#ff3df2", "#3ddcff"][(t * 10 | 0) % 3], s: 4 });
    } else player.speed = 0;

    // ballon
    const bdx = ball.x - player.x, bdy = ball.y - player.y, bd = Math.hypot(bdx, bdy);
    if (bd < player.r + ball.r && bd > 0) {
      const nx = bdx / bd, ny = bdy / bd;
      const power = 160 + player.speed * 1.5;
      ball.vx = nx * power; ball.vy = ny * power;
      ball.x = player.x + nx * (player.r + ball.r + 1); ball.y = player.y + ny * (player.r + ball.r + 1);
      UI.Sound.kick();
    }
    if (goalReset > 0) {
      goalReset -= dt;
      if (goalReset <= 0) { ball.x = Wd.BALL_SPAWN.x; ball.y = Wd.BALL_SPAWN.y; ball.vx = ball.vy = 0; }
    } else {
      const f = Math.pow(0.35, dt);
      ball.vx *= f; ball.vy *= f;
      const sx = ball.vx * dt, sy = ball.vy * dt;
      ball.x += sx; let h = resolve(ball); if (h) { ball.vx = -ball.vx * 0.7 * Math.abs(h.nx) + ball.vx * (1 - Math.abs(h.nx)); }
      ball.y += sy; h = resolve(ball); if (h) { ball.vy = -ball.vy * 0.7 * Math.abs(h.ny) + ball.vy * (1 - Math.abs(h.ny)); }
      ball.spin += Math.hypot(sx, sy) * 0.15;
      const g = Wd.GOAL;
      if (ball.x > g.x + 4 && ball.x < g.x + g.w - 4 && ball.y < g.y + g.h + 2 && ball.y > g.y - 10) {
        goalFlash = 2.2; goalReset = 1.4; ball.vx = ball.vy = 0;
        UI.Sound.goal(); burst(ball.x, ball.y, 50, ["#ffffff", "#ffd23f", "#2ec27e"]);
        UI.unlock("but");
      }
    }
    if (goalFlash > 0) goalFlash -= dt;

    // portes
    nearDoor = null;
    if (!blocked) {
      for (const b of Wd.buildings) {
        const d = Math.hypot(player.x - b.door.x, player.y - b.door.y);
        if (d < 95) nearDoor = b;
        if (doorLock === b.id && d > 60) doorLock = null;
        if (d < 30 && doorLock !== b.id) { enter(b); break; }
      }
    }

    // particules
    particles = particles.filter(p => (p.life -= dt) > 0);
    particles.forEach(p => { p.vy += 380 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.98; });

    // caméra
    const sw = vw / zoom, sh = vh / zoom;
    const tx = clampCam(player.x - sw / 2, Wd.W, sw), ty = clampCam(player.y - sh / 2, Wd.H, sh);
    const k = reduceMotion ? 1 : 1 - Math.pow(0.0015, dt);
    cam.x += (tx - cam.x) * k; cam.y += (ty - cam.y) * k;
  }

  // ---------- Rendu ----------
  function drawPlayer() {
    const { x, y, dir } = player;
    const step = player.moving ? Math.sin(player.anim) : 0;
    const bob = player.moving ? Math.abs(Math.sin(player.anim)) * 2 : Math.sin(t * 2) * 0.8;
    const jersey = golden ? "#ffd23f" : "#e63946";
    const skin = "#c68b5a", hair = "#1d1b1a";
    ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(x, y + 14, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
    // jambes
    ctx.fillStyle = "#1b1f3a";
    if (dir === "left" || dir === "right") {
      ctx.fillRect(x - 4 + step * 4, y + 4, 5, 10); ctx.fillRect(x - 1 - step * 4, y + 4, 5, 10);
    } else {
      ctx.fillRect(x - 6, y + 4 - step * 2, 5, 10 + step * 2); ctx.fillRect(x + 1, y + 4 + step * 2, 5, 10 - step * 2);
    }
    ctx.fillStyle = "#fff"; // chaussures
    if (dir === "left" || dir === "right") { ctx.fillRect(x - 4 + step * 4, y + 13, 6, 3); ctx.fillRect(x - 1 - step * 4, y + 13, 6, 3); }
    else { ctx.fillRect(x - 6, y + 13, 5, 3); ctx.fillRect(x + 1, y + 13, 5, 3); }
    const by = y - bob;
    // corps (maillot)
    ctx.fillStyle = jersey; World.rr(ctx, x - 9, by - 10, 18, 16, 4); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x - 9, by + 3, 18, 3);
    // bras
    ctx.fillStyle = skin;
    if (dir === "left" || dir === "right") { ctx.fillRect(x - 2 - step * 3, by - 6, 4, 10); }
    else { ctx.fillRect(x - 12, by - 8 + step * 2, 4, 10); ctx.fillRect(x + 8, by - 8 - step * 2, 4, 10); }
    if (dir === "up") { ctx.fillStyle = "#fff"; ctx.font = "8px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(PORTFOLIO.identite.numeroMaillot), x, by - 2); }
    // tête
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(x, by - 18, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = hair;
    if (dir === "up") { ctx.beginPath(); ctx.arc(x, by - 18, 9, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(x, by - 21, 9, Math.PI, Math.PI * 2); ctx.fill(); ctx.fillRect(x - 9, by - 22, 18, 3); }
    ctx.fillStyle = "#111";
    if (dir === "down") { ctx.fillRect(x - 4, by - 18, 2, 3); ctx.fillRect(x + 2, by - 18, 2, 3); }
    if (dir === "left") { ctx.fillRect(x - 6, by - 18, 2, 3); }
    if (dir === "right") { ctx.fillRect(x + 4, by - 18, 2, 3); }
    if (golden) { ctx.fillStyle = "#ffd23f"; ctx.fillRect(x - 8, by - 31, 16, 4); ctx.fillRect(x - 8, by - 35, 3, 4); ctx.fillRect(x - 1.5, by - 36, 3, 5); ctx.fillRect(x + 5, by - 35, 3, 4); }
  }

  function drawBall() {
    if (goalReset > 0 && goalReset < 0.9) return;
    ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(ball.x + 2, ball.y + 7, 9, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#222"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#222";
    for (let i = 0; i < 3; i++) {
      const a = ball.spin + i * 2.1;
      ctx.beginPath(); ctx.arc(ball.x + Math.cos(a) * 4.5, ball.y + Math.sin(a) * 4.5, 2.4, 0, Math.PI * 2); ctx.fill();
    }
  }

  function label(b, visited) {
    const x = b.x + b.w / 2, y = b.y - 22;
    ctx.font = "14px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const w1 = ctx.measureText(b.nom.toUpperCase()).width;
    ctx.font = "10px 'Rubik', sans-serif";
    const w = Math.max(w1, 80) + 44;
    const yy = y + Math.sin(t * 2 + b.x) * 2;
    ctx.fillStyle = "rgba(10,12,28,.85)"; World.rr(ctx, x - w / 2, yy - 18, w, 38, 10); ctx.fill();
    ctx.strokeStyle = b.color; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = b.color; ctx.font = "13px 'Press Start 2P', monospace"; ctx.fillText(b.nom.toUpperCase(), x, yy - 4);
    ctx.fillStyle = "#e8e9f3"; ctx.font = "600 11px 'Rubik', sans-serif"; ctx.fillText((visited ? "✓ " : "") + b.sous.toUpperCase(), x, yy + 11);
  }

  function doorRing(b) {
    const pulse = (Math.sin(t * 4) + 1) / 2;
    ctx.strokeStyle = b.color; ctx.globalAlpha = 0.5 + pulse * 0.5; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(b.door.x, b.door.y, 26 + pulse * 6, 12 + pulse * 3, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    // flèche
    const dirY = b.door.y > b.y + b.h ? -1 : 1;
    const ay = b.door.y + dirY * (2 + pulse * 5);
    ctx.fillStyle = b.color;
    ctx.beginPath(); ctx.moveTo(b.door.x - 7, ay - dirY * 4); ctx.lineTo(b.door.x + 7, ay - dirY * 4); ctx.lineTo(b.door.x, ay + dirY * 5); ctx.closePath(); ctx.fill();
  }

  function bubble(text, x, y) {
    ctx.font = "600 13px 'Rubik', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const w = ctx.measureText(text).width + 24;
    ctx.fillStyle = "#fff"; World.rr(ctx, x - w / 2, y - 16, w, 30, 10); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 6, y + 13); ctx.lineTo(x + 6, y + 13); ctx.lineTo(x, y + 21); ctx.fill();
    ctx.fillStyle = "#14162b"; ctx.fillText(text, x, y);
  }

  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#245d30"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const s = dpr * zoom;
    ctx.setTransform(s, 0, 0, s, -cam.x * s, -cam.y * s);
    ctx.imageSmoothingEnabled = false;
    if (staticLayer) {
      const sx = Math.max(0, Math.floor(cam.x)), sy = Math.max(0, Math.floor(cam.y));
      const sw = Math.min(Wd.W - sx, Math.ceil(vw / zoom) + 2), sh = Math.min(Wd.H - sy, Math.ceil(vh / zoom) + 2);
      if (sw > 0 && sh > 0) ctx.drawImage(staticLayer, sx, sy, sw, sh, sx, sy, sw, sh);
    }
    ctx.imageSmoothingEnabled = true;
    const visited = UI.visited();
    Wd.buildings.forEach(doorRing);
    // cible du clic
    if (path.length) {
      const p = path[path.length - 1];
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.x, p.y, 8 + Math.sin(t * 8) * 2, 0, Math.PI * 2); ctx.stroke();
    }
    // ordre de profondeur : ballon / joueur
    if (ball.y < player.y) { drawBall(); drawPlayer(); } else { drawPlayer(); drawBall(); }
    particles.forEach(p => { ctx.globalAlpha = Math.min(1, p.life); ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s); });
    ctx.globalAlpha = 1;
    Wd.buildings.forEach(b => label(b, visited.has(b.id)));
    if (welcome > 0) bubble("Bienvenue ! Explorez le monde 👋", player.x, player.y - 52);
    if (goalFlash > 0) {
      const g = Wd.GOAL, sc = 1 + Math.max(0, goalFlash - 1.8) * 2;
      ctx.save(); ctx.translate(g.x + g.w / 2, g.y + 90); ctx.scale(sc, sc);
      ctx.font = "28px 'Press Start 2P', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = "#14162b"; ctx.fillText("BUUUT !", 3, 3);
      ctx.fillStyle = "#ffd23f"; ctx.fillText("BUUUT !", 0, 0);
      ctx.restore();
    }
    updatePrompt();
    drawMinimap(visited);
  }

  function updatePrompt() {
    if (!nearDoor || UI.isOpen() || UI.isClassic()) { promptEl.hidden = true; return; }
    const b = nearDoor;
    const sx = (b.door.x - cam.x) * zoom, sy = (b.door.y - cam.y) * zoom;
    const above = b.door.y > b.y + b.h; // porte sous le bâtiment : invite sous la porte
    promptEl.hidden = false;
    const txt = `<kbd>E</kbd> Entrer · ${b.nom}`;
    if (promptEl.dataset.id !== b.id) { promptEl.innerHTML = txt; promptEl.dataset.id = b.id; promptEl.style.setProperty("--c", b.color); }
    promptEl.style.transform = `translate(${Math.round(sx)}px, ${Math.round(sy + (above ? 34 : -34) * zoom)}px) translate(-50%, ${above ? "0" : "-100%"})`;
  }

  function drawMinimap(visited) {
    if (mini.hidden) return;
    const k = mini.width / Wd.W;
    mctx.setTransform(1, 0, 0, 1, 0, 0);
    mctx.fillStyle = "#2f7d3d"; mctx.fillRect(0, 0, mini.width, mini.height);
    mctx.strokeStyle = "#e2c48a"; mctx.lineWidth = Wd.PATH_W * k; mctx.lineCap = "round";
    Wd.paths.forEach(s => { mctx.beginPath(); mctx.moveTo(s[0] * k, s[1] * k); mctx.lineTo(s[2] * k, s[3] * k); mctx.stroke(); });
    mctx.fillStyle = "#c9bfb4"; mctx.beginPath(); mctx.arc(Wd.PLAZA.x * k, Wd.PLAZA.y * k, Wd.PLAZA.r * k, 0, Math.PI * 2); mctx.fill();
    mctx.fillStyle = "#47b259"; mctx.fillRect(Wd.PITCH.x * k, Wd.PITCH.y * k, Wd.PITCH.w * k, Wd.PITCH.h * k);
    Wd.buildings.forEach(b => {
      mctx.fillStyle = b.color; mctx.globalAlpha = visited.has(b.id) ? 1 : 0.55;
      mctx.fillRect(b.x * k, b.y * k, b.w * k, b.h * k);
      mctx.globalAlpha = 1;
      if (visited.has(b.id)) { mctx.fillStyle = "#0d1021"; mctx.font = "bold 11px sans-serif"; mctx.textAlign = "center"; mctx.textBaseline = "middle"; mctx.fillText("✓", (b.x + b.w / 2) * k, (b.y + b.h / 2) * k); }
    });
    // champ de vision
    mctx.strokeStyle = "rgba(255,255,255,.7)"; mctx.lineWidth = 1;
    mctx.strokeRect(cam.x * k, cam.y * k, (vw / zoom) * k, (vh / zoom) * k);
    mctx.fillStyle = (t * 3 | 0) % 2 ? "#ffffff" : "#ffd23f";
    mctx.beginPath(); mctx.arc(player.x * k, player.y * k, 3.5, 0, Math.PI * 2); mctx.fill();
  }

  // ---------- Boucle ----------
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!Game.paused) { update(dt); render(); }
    requestAnimationFrame(loop);
  }

  // ---------- Entrées ----------
  const KEYMAP = { arrowup: "up", z: "up", w: "up", arrowdown: "down", s: "down", arrowleft: "left", q: "left", a: "left", arrowright: "right", d: "right", shift: "run" };

  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    // code secret
    if (k === konami[konamiPos]) { konamiPos++; if (konamiPos === konami.length) { konamiPos = 0; golden = true; confetti(); UI.unlock("konami"); } }
    else konamiPos = k === konami[0] ? 1 : 0;

    if (!started) { if (k === "enter" || k === " ") { e.preventDefault(); startGame(); } return; }
    if (k === "escape") { if (UI.isOpen()) UI.closePanel(); else if (UI.isClassic()) UI.closeClassic(); return; }
    if (UI.isClassic() || UI.isOpen()) return;
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    if (KEYMAP[k]) { keys.add(KEYMAP[k]); if (k.startsWith("arrow")) e.preventDefault(); }
    if ((k === "e" || k === "enter" || k === " ") && nearDoor) { e.preventDefault(); enter(nearDoor); }
    if (/^[1-5]$/.test(k)) travel(+k - 1);
  });
  window.addEventListener("keyup", (e) => { const m = KEYMAP[e.key.toLowerCase()]; if (m) keys.delete(m); });
  window.addEventListener("blur", () => keys.clear());

  canvas.addEventListener("pointerdown", (e) => {
    if (!started || UI.isOpen()) return;
    UI.Sound.ensure();
    const wx = cam.x + e.clientX / zoom, wy = cam.y + e.clientY / zoom;
    const b = Wd.buildings.find(bb => Wd.inRect(wx, wy, bb, 10));
    if (b) { doorLock = null; routeTo(b.door.x, b.door.y); }
    else routeTo(wx, wy);
  });
  mini.addEventListener("pointerdown", (e) => {
    const r = mini.getBoundingClientRect();
    const wx = (e.clientX - r.left) / r.width * Wd.W, wy = (e.clientY - r.top) / r.height * Wd.H;
    const b = Wd.buildings.find(bb => Wd.inRect(wx, wy, bb, 10));
    if (b) { doorLock = null; routeTo(b.door.x, b.door.y); } else routeTo(wx, wy);
  });
  promptEl.addEventListener("click", () => { if (nearDoor) enter(nearDoor); });

  // ---------- Voyage rapide ----------
  function refreshDock() {
    const v = UI.visited();
    dock.innerHTML = Wd.buildings.map((b, i) => `<button class="dock__btn ${v.has(b.id) ? "is-done" : ""}" data-i="${i}" style="--c:${b.color}" title="Voyage rapide : ${b.nom}"><span class="dock__num">${i + 1}</span><span class="dock__txt"><b>${b.nom}</b><small>${b.sous}</small></span>${v.has(b.id) ? '<span class="dock__ok">✓</span>' : ""}</button>`).join("");
    dock.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => travel(+btn.dataset.i)));
  }

  // ---------- Démarrage ----------
  function startGame() {
    if (started) return;
    started = true;
    UI.Sound.ensure(); UI.Sound.start();
    document.getElementById("title").classList.add("title--out");
    setTimeout(() => { document.getElementById("title").hidden = true; }, 500);
    ["hud", "dock", "minimap"].forEach(i => { document.getElementById(i).hidden = false; });
    refreshDock();
    welcome = 7;
  }

  document.getElementById("btnStart").addEventListener("click", startGame);
  document.getElementById("btnStartClassic").addEventListener("click", () => { startGame(); UI.openClassic(); UI.unlock("premiers_pas"); });

  function boot() {
    staticLayer = Wd.buildStatic();
    resize();
  }

  window.addEventListener("resize", resize);
  resize();
  const fontsReady = document.fonts && document.fonts.load ? Promise.all([document.fonts.load("16px 'Press Start 2P'"), document.fonts.load("600 12px 'Rubik'")]).catch(() => {}) : Promise.resolve();
  Promise.race([fontsReady, new Promise(r => setTimeout(r, 2500))]).then(boot);
  requestAnimationFrame((n) => { last = n; requestAnimationFrame(loop); });

  window.Game = {
    paused: false,
    start() { Game.paused = false; },
    confetti, refreshDock, routeTo, _state: () => ({ player, ball, path }),
    onPanelClosed() { keys.clear(); refreshDock(); }
  };
})();

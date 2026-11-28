/* =====================================================================
   INTERFACE : panneaux des bâtiments, succès, son, version classique
   ===================================================================== */
(function () {
  "use strict";

  const D = window.PORTFOLIO;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Stockage (protégé : peut être bloqué en navigation privée) ----------
  const store = {
    get(k, def) { try { const v = localStorage.getItem("ko_" + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
    set(k, v) { try { localStorage.setItem("ko_" + k, JSON.stringify(v)); } catch (e) { /* ignoré */ } }
  };

  // =====================================================================
  //  SON (petits bips 8-bit générés, aucun fichier audio)
  // =====================================================================
  const Sound = {
    on: store.get("sound", true),
    ctx: null,
    ensure() {
      if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; } }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    },
    beep(freq, dur, type, vol, when) {
      if (!this.on) return;
      this.ensure(); if (!this.ctx) return;
      const t = this.ctx.currentTime + (when || 0);
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type || "square"; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol || 0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + dur + 0.02);
    },
    open() { this.beep(523, 0.08); this.beep(784, 0.12, "square", 0.05, 0.07); },
    close() { this.beep(392, 0.08, "square", 0.04); },
    achievement() { [523, 659, 784, 1047].forEach((f, i) => this.beep(f, 0.14, "square", 0.05, i * 0.09)); },
    kick() { this.beep(140, 0.08, "triangle", 0.12); },
    goal() { [392, 523, 659, 784, 659, 784].forEach((f, i) => this.beep(f, 0.16, "square", 0.05, i * 0.11)); },
    start() { [262, 330, 392, 523].forEach((f, i) => this.beep(f, 0.1, "square", 0.05, i * 0.07)); }
  };

  // =====================================================================
  //  SUCCÈS
  // =====================================================================
  const ACH = [
    { id: "premiers_pas", icone: "👟", titre: "Premiers pas", desc: "Faire ses premiers pas dans le monde." },
    { id: "stade", icone: "🏟️", titre: "Coup d'envoi", desc: "Entrer dans le Stade et découvrir le parcours." },
    { id: "octogone", icone: "🥊", titre: "Entrée dans la cage", desc: "Entrer dans l'Octogone et voir les compétences." },
    { id: "arcade", icone: "🕹️", titre: "Insert Coin", desc: "Entrer dans l'Arcade et lancer les projets." },
    { id: "vestiaire", icone: "👕", titre: "Dans le vestiaire", desc: "Découvrir la carte du joueur." },
    { id: "mercato", icone: "📝", titre: "Fenêtre des transferts", desc: "Ouvrir le Mercato." },
    { id: "tous_projets", icone: "⚡", titre: "Speedrunner", desc: "Consulter tous les projets en détail." },
    { id: "explorateur", icone: "🗺️", titre: "100 % complété", desc: "Visiter les 5 lieux du monde." },
    { id: "contact", icone: "🤝", titre: "Offre envoyée", desc: "Contacter Kylian depuis le Mercato." },
    { id: "but", icone: "⚽", titre: "Lucarne !", desc: "Marquer un but sur le terrain d'entraînement.", secret: "Un ballon traîne quelque part au nord…" },
    { id: "konami", icone: "👾", titre: "Code secret", desc: "Entrer le code des anciens.", secret: "↑ ↑ ↓ ↓ ← → ← → B A" }
  ];
  const PLACES = ["stade", "octogone", "arcade", "vestiaire", "mercato"];
  let unlocked = new Set(store.get("ach", []));
  let projectsSeen = new Set(store.get("projSeen", []));

  function unlock(id) {
    if (unlocked.has(id)) return false;
    const a = ACH.find(x => x.id === id); if (!a) return false;
    unlocked.add(id); store.set("ach", [...unlocked]);
    toast(a); Sound.achievement(); updateHud();
    if (window.Game && Game.confetti) Game.confetti();
    if (PLACES.every(p => unlocked.has(p))) setTimeout(() => unlock("explorateur"), 900);
    return true;
  }

  function toast(a) {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="toast__icon">${a.icone}</span><span><small>SUCCÈS DÉBLOQUÉ</small><strong>${esc(a.titre)}</strong></span>`;
    $("#toasts").appendChild(el);
    setTimeout(() => el.classList.add("toast--out"), 3200);
    setTimeout(() => el.remove(), 3800);
  }

  function updateHud() {
    const n = unlocked.size, total = ACH.length;
    const pct = Math.round(n / total * 100);
    $("#hudLevel").textContent = "NIV. " + (1 + n);
    $("#hudXpText").textContent = pct + " %";
    $("#xpFill").style.width = pct + "%";
    $("#trophyCount").textContent = n;
    if (window.Game && Game.refreshDock) Game.refreshDock();
  }

  // =====================================================================
  //  CONTENU DES BÂTIMENTS
  // =====================================================================
  const id = D.identite;
  const fullName = id.prenom + " " + id.nom;
  const avg = (items) => Math.round(items.reduce((s, i) => s + i.niveau, 0) / items.length);
  const overall = () => Math.round(D.competences.reduce((s, c) => s + avg(c.items), 0) / D.competences.length);

  function avatar(cls) {
    return id.photo
      ? `<img class="${cls}" src="${esc(id.photo)}" alt="Photo de ${esc(fullName)}">`
      : `<div class="${cls} ${cls}--initials">${esc(id.initiales)}</div>`;
  }

  function head(kicker, title, sub) {
    return `<header class="ph"><p class="ph__kicker">${kicker}</p><h2 class="ph__title" id="panelTitle">${title}</h2>${sub ? `<p class="ph__sub">${sub}</p>` : ""}</header>`;
  }

  function fav(icon, label, name, why) {
    return name ? `<div class="fav"><span class="fav__icon">${icon}</span><div><small>${esc(label)}</small><b>${esc(name)}</b><span>${esc(why)}</span></div></div>` : "";
  }

  // ----- Le Stade : parcours -----
  function renderStade() {
    const matches = D.experiences.map((e, i) => `
      <li class="match">
        <div class="match__score">
          <span class="match__team">${esc(id.prenom.toUpperCase())}</span>
          <span class="match__vs">${String(D.experiences.length - i).padStart(2, "0")}</span>
          <span class="match__team match__team--away">${esc(e.entreprise.toUpperCase())}</span>
        </div>
        <div class="match__body">
          <h3>${esc(e.poste)}</h3>
          <p class="match__meta"><span class="tag">${esc(e.type)}</span> ${esc(e.lieu)} · ${esc(e.periode)}</p>
          <p class="match__label">Temps forts</p>
          <ul class="ticks">${e.missions.map(m => `<li>${esc(m)}</li>`).join("")}</ul>
        </div>
      </li>`).join("");
    const formations = D.formations.map(f => `
      <li class="season ${f.enCours ? "season--live" : ""}">
        <span class="season__dot"></span>
        <div><h3>${esc(f.diplome)}</h3><p>${esc(f.ecole)} · ${esc(f.lieu)}</p><p class="season__date">${esc(f.periode)} ${f.enCours ? '<span class="live">EN DIRECT</span>' : ""}</p></div>
      </li>`).join("");
    return `<section class="sec sec--stade">
      ${head("🏟️ LE STADE", "Mon parcours", "Les saisons (formations) et les matchs joués (expériences).")}
      <div class="scoreboard"><div><small>SAISONS</small><b>${D.formations.length}</b></div><div><small>MATCHS PRO</small><b>${D.experiences.length}</b></div><div><small>OBJECTIF</small><b>STAGE</b></div></div>
      ${fav("⚽", "Joueur préféré", D.favoris && D.favoris.joueur, "Pour son intelligence de jeu et sa régularité.")}
      <h3 class="sub">Saisons · Formations</h3>
      <ul class="seasons">${formations}</ul>
      <h3 class="sub">Matchs joués · Expériences</h3>
      <ul class="matches">${matches}</ul>
    </section>`;
  }

  // ----- L'Octogone : compétences -----
  function renderOctogone() {
    const cats = D.competences.map(c => `
      <div class="stat">
        <div class="stat__head"><span class="stat__code">${esc(c.code)}</span><div><h3>${esc(c.nom)}</h3><small>${esc(c.domaine)}</small></div><span class="stat__avg">${avg(c.items)}</span></div>
        <ul class="bars">${c.items.map(it => `
          <li><span>${esc(it.nom)}</span><div class="bar"><div class="bar__fill" style="--v:${Math.max(0, Math.min(100, it.niveau))}%"></div></div><b>${it.niveau}</b></li>`).join("")}
        </ul>
      </div>`).join("");
    return `<section class="sec sec--octogone">
      ${head("🥊 L'OCTOGONE", "Fiche du combattant", "Mes compétences, présentées comme les statistiques d'un combattant.")}
      <div class="tape">
        <div class="tape__corner tape__corner--red">${avatar("tape__img")}<b>${esc(fullName)}</b><small>${esc(id.titre)}</small></div>
        <dl class="tape__list">
          <div><dt>Catégorie</dt><dd>Développeur junior</dd></div>
          <div><dt>Club</dt><dd>${esc(D.formations[0] ? D.formations[0].ecole : "")}</dd></div>
          <div><dt>Basé à</dt><dd>${esc(id.ville)}</dd></div>
          <div><dt>Note globale</dt><dd class="big">${overall()}</dd></div>
        </dl>
      </div>
      ${fav("🥊", "Combattant préféré", D.favoris && D.favoris.combattant, "Pour son mental : ne jamais rien lâcher.")}
      <div class="stats">${cats}</div>
      <p class="hint">Niveaux sur 100, auto-évalués et mis à jour au fil de ma formation.</p>
    </section>`;
  }

  // ----- L'Arcade : projets -----
  function renderArcade() {
    const cabinets = D.projets.map((p, i) => p.verrouille ? `
      <button class="cab cab--locked" disabled aria-label="Niveau verrouillé">
        <div class="cab__screen"><span class="cab__lock">🔒</span></div>
        <div class="cab__info"><small>NIVEAU ${i + 1}</small><b>${esc(p.titre)}</b><span>${esc(p.sousTitre)}</span></div>
      </button>` : `
      <button class="cab" data-project="${i}" style="--c:${esc(p.couleur || "#3ddcff")}">
        <div class="cab__screen">
          ${p.images && p.images[0] ? `<img src="${esc(p.images[0].src)}" alt="" loading="lazy" onerror="this.remove()">` : ""}
          <span class="cab__title">${esc(p.titre)}</span>
        </div>
        <div class="cab__info"><small>NIVEAU ${i + 1} · ${esc(p.annee)}</small><b>${esc(p.titre)}</b><span>${esc(p.sousTitre)}</span>
          <span class="cab__diff">Difficulté ${"★".repeat(p.difficulte || 1)}${"☆".repeat(Math.max(0, 3 - (p.difficulte || 1)))}</span>
          <span class="cab__play">${projectsSeen.has(i) ? "✓ TERMINÉ" : "▶ JOUER"}</span>
        </div>
      </button>`).join("");
    return `<section class="sec sec--arcade">
      ${head("🕹️ L'ARCADE", "Sélection du niveau", "Chaque borne est un projet. Choisissez un niveau pour le lancer.")}
      ${fav("🎮", "Jeu préféré", D.favoris && D.favoris.jeu, "Le jeu qui m'a donné envie de comprendre comment on crée des mondes.")}
      <div class="cabs">${cabinets}</div>
    </section>`;
  }

  function renderProject(i, inClassic) {
    const p = D.projets[i];
    return `<div class="proj" style="--c:${esc(p.couleur || "#3ddcff")}">
      ${inClassic ? "" : `<button class="back" data-back>← Retour aux niveaux</button>`}
      <p class="ph__kicker">NIVEAU ${i + 1} · ${esc(p.annee)} · ${esc(p.contexte)}</p>
      <h${inClassic ? 3 : 2} class="proj__title" ${inClassic ? "" : 'id="panelTitle"'}>${esc(p.titre)}</h${inClassic ? 3 : 2}>
      <p class="proj__sub">${esc(p.sousTitre)}</p>
      ${p.role ? `<p class="proj__role"><b>Mon rôle :</b> ${esc(p.role)}</p>` : ""}
      <p>${esc(p.description)}</p>
      ${p.fonctionnalites.length ? `<h4>Fonctionnalités</h4><ul class="ticks">${p.fonctionnalites.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      ${p.stack.length ? `<h4>Technologies</h4><div class="chips">${p.stack.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div>` : ""}
      ${p.images.length ? `<div class="gallery">${p.images.map(im => `<figure><a href="${esc(im.src)}" target="_blank" rel="noopener"><img src="${esc(im.src)}" alt="${esc(im.legende)}" loading="lazy" onerror="this.closest('figure').remove()"></a><figcaption>${esc(im.legende)}</figcaption></figure>`).join("")}</div>` : ""}
      ${p.liens.length ? `<div class="links">${p.liens.map(l => `<a class="btn-pill" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>` : ""}
    </div>`;
  }

  // ----- Le Vestiaire : profil -----
  function renderVestiaire() {
    const stats = D.competences.map(c => `<div><b>${avg(c.items)}</b><span>${esc(c.code)}</span></div>`).join("");
    const langs = D.langues.map(l => `<li><span>${esc(l.nom)}</span><div class="bar bar--thin"><div class="bar__fill" style="--v:${l.valeur}%"></div></div><small>${esc(l.niveau)}</small></li>`).join("");
    const interets = D.interets.map(x => `<li class="hobby"><span>${x.icone}</span><div><b>${esc(x.titre)}</b><small>${esc(x.texte)}</small></div></li>`).join("");
    return `<section class="sec sec--vestiaire">
      ${head("👕 LE VESTIAIRE", "Carte du joueur", "Qui je suis, en dehors et sur le terrain.")}
      <div class="vest">
        <div class="card">
          <div class="card__top"><div class="card__ovr"><b>${overall()}</b><span>DEV</span></div>${avatar("card__img")}</div>
          <div class="card__name">${esc(id.nom.toUpperCase())}</div>
          <div class="card__stats">${stats}</div>
          <div class="card__foot">#${esc(id.numeroMaillot)} · ${esc(id.ville)}</div>
        </div>
        <div class="vest__text">
          <h3 class="sub">Profil</h3>
          <p>${esc(D.profil)}</p>
          <div class="chips">${D.qualites.map(q => `<span class="chip">${esc(q)}</span>`).join("")}<span class="chip">${esc(id.permis)}</span></div>
          <h3 class="sub">Langues</h3>
          <ul class="langs">${langs}</ul>
        </div>
      </div>
      <h3 class="sub">Hors du terrain · Centres d'intérêt</h3>
      <ul class="hobbies">${interets}</ul>
    </section>`;
  }

  // ----- Le Mercato : contact -----
  function renderMercato() {
    return `<section class="sec sec--mercato">
      ${head("📝 LE MERCATO", "Recrutez-moi", esc(id.recherche) + ".")}
      <div class="ticker"><div class="ticker__track"><span>⚡ OFFICIEL : ${esc(fullName.toUpperCase())} EST LIBRE DE TOUT CONTRAT · ${esc(id.disponibilite.toUpperCase())} · ${esc(id.titre.toUpperCase())} · </span><span aria-hidden="true">⚡ OFFICIEL : ${esc(fullName.toUpperCase())} EST LIBRE DE TOUT CONTRAT · ${esc(id.disponibilite.toUpperCase())} · ${esc(id.titre.toUpperCase())} · </span></div></div>
      <div class="merc">
        <div class="merc__status">
          <div class="status"><span class="status__dot"></span><div>Statut : <b>disponible pour un stage alterné</b><br><small>${esc(id.disponibilite)}</small></div></div>
          <a class="contact" href="mailto:${esc(id.email)}" data-contact><span>✉️</span><div><small>Email</small><b>${esc(id.email)}</b></div></a>
          <a class="contact" href="${esc(id.linkedin)}" target="_blank" rel="noopener" data-contact><span>in</span><div><small>LinkedIn</small><b>Kylian Oulmou</b></div></a>
          <a class="contact" href="${esc(id.github)}" target="_blank" rel="noopener" data-contact><span>⌥</span><div><small>GitHub</small><b>${esc(id.github.replace("https://github.com/", "@"))}</b></div></a>
        </div>
        <form class="offer" id="offerForm">
          <h3>📄 Faire une offre</h3>
          <label>Votre nom / entreprise<input name="who" required placeholder="Ex. : Entreprise X"></label>
          <label>Type d'offre<select name="type"><option>Stage</option><option>Alternance</option><option>Projet / collaboration</option><option>Autre</option></select></label>
          <label>Message<textarea name="msg" rows="4" required placeholder="Bonjour Kylian, …"></textarea></label>
          <button class="btn-pill btn-pill--gold" type="submit">Envoyer l'offre ✍️</button>
          <small>Ouvre votre logiciel de messagerie avec le message prêt à partir.</small>
        </form>
      </div>
    </section>`;
  }

  const RENDER = { stade: renderStade, octogone: renderOctogone, arcade: renderArcade, vestiaire: renderVestiaire, mercato: renderMercato };

  // =====================================================================
  //  PANNEAU
  // =====================================================================
  let current = null, lastFocus = null;
  const overlay = $("#overlay"), panel = $("#panel"), body = $("#panelBody");

  function openPanel(place) {
    if (!RENDER[place]) return;
    lastFocus = document.activeElement;
    current = place;
    panel.className = "panel panel--" + place;
    body.innerHTML = RENDER[place]();
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("overlay--in"));
    body.scrollTop = 0;
    $("#panelClose").focus({ preventScroll: true });
    Sound.open();
    store.set("visited", [...new Set(store.get("visited", []).concat(place))]);
    unlock(place);
    wire(body);
  }

  function closePanel() {
    if (!current) return;
    current = null;
    overlay.classList.remove("overlay--in");
    setTimeout(() => { if (!current) overlay.hidden = true; }, 180);
    Sound.close();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    if (window.Game && Game.onPanelClosed) Game.onPanelClosed();
  }

  function showProject(i) {
    projectsSeen.add(i); store.set("projSeen", [...projectsSeen]);
    body.innerHTML = renderProject(i, false);
    body.scrollTop = 0;
    Sound.open();
    wire(body);
    const real = D.projets.map((p, k) => p.verrouille ? -1 : k).filter(k => k >= 0);
    if (real.every(k => projectsSeen.has(k))) unlock("tous_projets");
  }

  function wire(root) {
    root.querySelectorAll("[data-project]").forEach(b => b.addEventListener("click", () => showProject(+b.dataset.project)));
    root.querySelectorAll("[data-back]").forEach(b => b.addEventListener("click", () => { body.innerHTML = renderArcade(); body.scrollTop = 0; Sound.close(); wire(body); }));
    root.querySelectorAll("[data-contact]").forEach(a => a.addEventListener("click", () => unlock("contact")));
    const form = root.querySelector("#offerForm");
    if (form) form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const subject = `${f.get("type")} — proposition de ${f.get("who")}`;
      const bodyTxt = `${f.get("msg")}\n\n— ${f.get("who")}`;
      unlock("contact");
      window.location.href = `mailto:${id.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyTxt)}`;
    });
  }

  overlay.addEventListener("click", (e) => { if (e.target === overlay) closePanel(); });
  $("#panelClose").addEventListener("click", closePanel);

  // ----- Succès (liste) -----
  function openTrophies() {
    lastFocus = document.activeElement;
    current = "trophees";
    panel.className = "panel panel--trophees";
    const n = unlocked.size;
    body.innerHTML = `<section class="sec">
      ${head("🏆 SALLE DES TROPHÉES", "Succès", `${n} / ${ACH.length} débloqués`)}
      <div class="xpbar xpbar--big"><div class="xpbar__fill" style="width:${Math.round(n / ACH.length * 100)}%"></div></div>
      <ul class="achs">${ACH.map(a => {
        const ok = unlocked.has(a.id);
        return `<li class="ach ${ok ? "ach--ok" : ""}"><span class="ach__icon">${ok ? a.icone : "🔒"}</span><div><b>${ok || !a.secret ? esc(a.titre) : "???"}</b><small>${ok ? esc(a.desc) : esc(a.secret ? "Indice : " + a.secret : a.desc)}</small></div></li>`;
      }).join("")}</ul>
      <button class="btn-pill btn-pill--ghost" id="resetProgress">Réinitialiser la progression</button>
    </section>`;
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("overlay--in"));
    Sound.open();
    $("#resetProgress").addEventListener("click", () => {
      unlocked = new Set(); projectsSeen = new Set();
      store.set("ach", []); store.set("projSeen", []); store.set("visited", []);
      updateHud(); openTrophies();
    });
  }

  function openHelp() {
    lastFocus = document.activeElement;
    current = "aide";
    panel.className = "panel panel--aide";
    body.innerHTML = `<section class="sec">
      ${head("🎮 COMMANDES", "Comment jouer", "Explorez le monde : chaque bâtiment ouvre une partie de mon portfolio.")}
      <ul class="help">
        <li><kbd>Z</kbd><kbd>Q</kbd><kbd>S</kbd><kbd>D</kbd> / <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / flèches : se déplacer</li>
        <li><kbd>Maj</kbd> : courir</li>
        <li>Clic ou toucher : aller à un endroit (cliquez un bâtiment pour y entrer)</li>
        <li><kbd>E</kbd> / <kbd>Entrée</kbd> : entrer dans un bâtiment</li>
        <li><kbd>1</kbd> à <kbd>5</kbd> ou la barre du bas : voyage rapide</li>
        <li><kbd>Échap</kbd> : fermer une fenêtre</li>
        <li>Pressé ? Le bouton <b>Version classique</b> affiche tout le portfolio sur une seule page.</li>
      </ul>
      <h3 class="sub">Les lieux</h3>
      <ul class="help">${World.buildings.map((b, i) => `<li><b>${i + 1}. ${esc(b.nom)}</b> : ${esc(b.sous)}</li>`).join("")}</ul>
    </section>`;
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("overlay--in"));
    Sound.open();
  }

  // =====================================================================
  //  VERSION CLASSIQUE (tout le contenu sur une page)
  // =====================================================================
  function openClassic() {
    closePanel();
    const projects = D.projets.map((p, i) => p.verrouille ? "" : `<article class="classic__proj">${renderProject(i, true)}</article>`).join("");
    $("#classicContent").innerHTML = `
      <section class="hero">
        ${avatar("hero__img")}
        <div><h1>${esc(fullName)}</h1><p class="hero__title">${esc(id.titre)}</p><p>${esc(id.recherche)} · ${esc(id.ville)}</p>
        <div class="links"><a class="btn-pill btn-pill--gold" href="mailto:${esc(id.email)}" data-contact>Me contacter</a><a class="btn-pill" href="${esc(id.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="btn-pill" href="${esc(id.github)}" target="_blank" rel="noopener">GitHub ↗</a></div></div>
      </section>
      ${renderVestiaire()}
      ${renderStade()}
      ${renderOctogone()}
      <section class="sec sec--arcade">${head("🕹️ L'ARCADE", "Projets", "")}${projects}</section>
      ${renderMercato()}`;
    $("#classic").hidden = false;
    document.body.classList.add("is-classic");
    $("#classic").scrollTop = 0;
    wire($("#classicContent"));
    // dans la version classique, les projets comptent comme vus
    D.projets.forEach((p, i) => { if (!p.verrouille) projectsSeen.add(i); });
    store.set("projSeen", [...projectsSeen]);
    if (window.Game) Game.paused = true;
  }

  function closeClassic() {
    $("#classic").hidden = true;
    document.body.classList.remove("is-classic");
    if (window.Game) { Game.paused = false; Game.start(); }
  }

  $("#btnTrophies").addEventListener("click", openTrophies);
  $("#btnHelp").addEventListener("click", openHelp);
  $("#btnClassic").addEventListener("click", openClassic);
  $("#btnBackToGame").addEventListener("click", closeClassic);
  $("#btnSound").addEventListener("click", () => {
    Sound.on = !Sound.on; store.set("sound", Sound.on);
    $("#btnSound").textContent = Sound.on ? "🔊" : "🔇";
    if (Sound.on) Sound.open();
  });
  $("#btnSound").textContent = Sound.on ? "🔊" : "🔇";

  // ----- Remplissage des textes de base -----
  $("#titleName").textContent = fullName.toUpperCase();
  $("#titleSub").textContent = `${id.titre} · ${id.recherche}`;
  $("#hudName").textContent = fullName;
  $("#hudAvatar").textContent = id.initiales;
  $("#year").textContent = new Date().getFullYear();
  updateHud();

  window.UI = {
    openPanel, closePanel, openTrophies, openClassic, closeClassic, unlock,
    isOpen: () => !!current, isClassic: () => !$("#classic").hidden,
    visited: () => new Set(store.get("visited", [])),
    has: (a) => unlocked.has(a),
    Sound, store
  };
})();

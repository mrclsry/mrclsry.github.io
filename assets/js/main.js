(function () {
  "use strict";

  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* ---------- Theme ---------- */
  var themeBtn = $("#themeToggle");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode */ }
    function apply() { root.setAttribute("data-theme", next); }
    if (!document.startViewTransition || reduced.matches) { apply(); return; }
    var b = themeBtn.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    var far = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.startViewTransition(apply).ready.then(function () {
      root.animate({ clipPath: ["circle(0 at " + x + "px " + y + "px)", "circle(" + far + "px at " + x + "px " + y + "px)"] },
        { duration: 650, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" });
    }).catch(function () { /* transition skipped, theme is already applied */ });
  });

  /* ---------- Menu ---------- */
  var nav = $("#siteNav"), toggle = $("#navToggle"), links = $("#navLinks");
  function setMenu(open) {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  if (toggle && links) {
    toggle.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) { setMenu(false); toggle.focus(); }
    });
  }

  /* ---------- Footer year, running durations ---------- */
  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
  $$("[data-since]").forEach(function (el) {
    var p = el.getAttribute("data-since").split("-"), now = new Date();
    var m = (now.getFullYear() - p[0]) * 12 + now.getMonth() + 1 - p[1];
    if (m < 1) return;
    var y = Math.floor(m / 12), r = m % 12;
    if (el.hasAttribute("data-short")) { el.textContent = (r >= 6 ? y + ".5" : y) + "+ yrs"; return; }
    el.textContent = [y && y + (y > 1 ? " yrs" : " yr"), r && r + (r > 1 ? " mos" : " mo")].filter(Boolean).join(" ");
  });

  $$("[data-months]").forEach(function (el) {
    var p = el.getAttribute("data-months").split("-"), now = new Date();
    el.style.flexGrow = Math.max(6, (now.getFullYear() - p[0]) * 12 + now.getMonth() + 1 - p[1]);
  });

  /* ---------- Play once when seen ---------- */
  $$(".io").forEach(function (el) {
    if (!("IntersectionObserver" in window)) { el.classList.add("in"); return; }
    new IntersectionObserver(function (es, o) {
      if (es[es.length - 1].isIntersecting) { el.classList.add("in"); o.disconnect(); }
    }, { threshold: 0.25 }).observe(el);
  });

  /* ---------- Copy email ---------- */
  var copy = $("#copyMail");
  if (copy) copy.addEventListener("click", function () {
    var mail = $(".mail"), done = function (t) { copy.textContent = t; setTimeout(function () { copy.textContent = "Copy email address"; }, 2200); };
    function pick() { var s = window.getSelection(), g = document.createRange(); g.selectNodeContents(mail); s.removeAllRanges(); s.addRange(g); done("Selected, now copy it"); }
    if (navigator.clipboard) navigator.clipboard.writeText(mail.textContent).then(function () { done("Copied"); }, pick); else pick();
  });

  /* ---------- Boot order, fans only turn while the rack is on screen ---------- */
  $$(".unit").forEach(function (u, i) { u.style.setProperty("--n", i); });
  $$(".points").forEach(function (l) { $$("li", l).forEach(function (li, i) { li.style.setProperty("--n", i); }); });
  var rack = $(".rack");
  if (rack && "IntersectionObserver" in window) new IntersectionObserver(function (es) {
    rack.classList.toggle("near", es[es.length - 1].isIntersecting);
  }).observe(rack);

  /* ---------- Rack drawers ---------- */
  $$(".face").forEach(function (face) {
    face.addEventListener("click", function () {
      var open = face.getAttribute("aria-expanded") !== "true";
      face.setAttribute("aria-expanded", String(open));
      face.closest(".unit").classList.add("booted");
      face.closest(".unit").classList.toggle("open", open);
    });
  });

  /* ---------- Label tapes print when seen ---------- */
  $$(".skillset").forEach(function (set) {
    $$(".tape", set).forEach(function (t, i) { t.style.setProperty("--i", i); t.style.setProperty("--r", [-1.1, .7, -.4, 1.2, -.8, .5][(i * 5 + set.offsetTop) % 6 | 0] + "deg"); });
    if (!("IntersectionObserver" in window)) { set.classList.add("printed"); return; }
    new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting) { set.classList.add("printed"); o.disconnect(); }
    }, { threshold: 0.2 }).observe(set);
  });

  /* ---------- Cables ---------- */
  var rig = $("#rig"), run = $("#run");
  function onScrollBasic() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 8); }
  if (!rig || !run) { window.addEventListener("scroll", onScrollBasic, { passive: true }); onScrollBasic(); return; }

  var COLORS = ["#1e62f0", "#ff6a13", "#17a651", "#ffc800", "#d1358f", "#12b8c4"];
  var canvas = $("canvas", rig), ctx = canvas.getContext("2d");
  var ports = $$(".port", rig), N = 24, linksUp = $("#links");
  var G = {};            // rig geometry, in rig pixels
  var cables = COLORS.map(function (c, i) {
    return { i: i, color: c, dark: mix(c, 0, 0.34), light: mix(c, 255, 0.5), pts: [], port: i, state: "out", t: 0, end: { x: 0, y: 0 } };
  });

  function mix(hex, to, k) {
    var n = parseInt(hex.slice(1), 16);
    return "rgb(" + [n >> 16, (n >> 8) & 255, n & 255].map(function (v) { return Math.round(v + (to - v) * k); }).join(",") + ")";
  }

  function portPoint(i) { return G.ports[i]; }
  function pinOf(c) { return { x: G.sx + G.r0 + c.i * G.pitch, y: G.sy }; }

  function lengthFor(c, port) {
    var a = pinOf(c), b = portPoint(port), k = port / 5;
    var belly = G.sy + (G.floor - G.sy) * (0.2 + 0.68 * k);
    return (belly - a.y) + (belly - b.y) + Math.abs(b.x - a.x) * 0.55;
  }

  function measure() {
    var box = rig.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var small = box.width < 520;
    G.w = box.width; G.h = box.height;
    canvas.width = Math.round(G.w * dpr); canvas.height = Math.round(G.h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    G.thick = small ? 6 : 11; G.pitch = small ? 6.5 : 13; G.r0 = small ? 8 : 16;
    G.sx = G.r0 + G.pitch * 5 + G.thick;
    G.sy = G.h * (small ? 0.56 : 0.5);
    G.floor = G.h - (small ? 58 : 26);
    G.boot = small ? 15 : 20;
    G.ports = ports.map(function (p) {
      var s = $(".socket", p).getBoundingClientRect();
      return { x: s.left - box.left + s.width / 2, y: s.bottom - box.top - 6 };
    });
    var gr = $(".grommet", rig);
    gr.style.left = (G.sx - G.r0 - G.pitch * 5 - G.thick) + "px";
    gr.style.width = (G.pitch * 5 + G.thick * 2) + "px";
  }

  function seedPoints(c) {
    var a = pinOf(c), b = c.end;
    c.pts = [];
    for (var n = 0; n < N; n++) {
      var k = n / (N - 1), x = a.x + (b.x - a.x) * k;
      var y = a.y + (b.y - a.y) * k + Math.sin(k * Math.PI) * (G.floor - G.sy) * 0.6;
      c.pts.push({ x: x, y: y, px: x, py: y });
    }
  }

  var drag = null, raf = 0, calm = 0, seen = true;

  function step() {
    var moved = 0, now = performance.now();
    cables.forEach(function (c) {
      var home = portPoint(c.port);
      if (c.state === "in") { c.end.x = home.x; c.end.y = home.y; }
      else if (c.state === "fly") {
        var k = Math.max(0, Math.min(1, (now - c.t) / c.dur)), e = 1 - Math.pow(1 - k, 3);
        var under = { x: home.x, y: home.y + 46 };
        if (k < 0.8) { var q = 1 - Math.pow(1 - k / 0.8, 3); c.end.x = c.from.x + (under.x - c.from.x) * q; c.end.y = c.from.y + (under.y - c.from.y) * q; }
        else { c.end.x = home.x; c.end.y = under.y + (home.y - under.y) * (k - 0.8) / 0.2; }
        if (e >= 1) { c.state = "in"; light(); }
      } else if (c.state === "free" && now - c.t > 900) fly(c, 700);

      var L = c.state === "drag" ? Math.max(c.len, Math.hypot(c.end.x - pinOf(c).x, c.end.y - pinOf(c).y) * 1.2) : lengthFor(c, c.port);
      c.len = L;
      var seg = L / (N - 1), a = pinOf(c), P = c.pts, last = P[N - 1], n, p;
      for (n = 0; n < N; n++) {
        p = P[n];
        var vx = (p.x - p.px) * 0.965, vy = (p.y - p.py) * 0.965;
        p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + 0.55;
      }
      for (var it = 0; it < 22; it++) {
        P[0].x = a.x; P[0].y = a.y; P[1].x = a.x; P[1].y = a.y + seg;
        if (c.state !== "free") {
          last.x = c.end.x; last.y = c.end.y + G.boot;
          P[N - 2].x = last.x; P[N - 2].y = last.y + seg;
        }
        for (n = 0; n < N - 1; n++) {
          var u = P[n], v = P[n + 1], dx = v.x - u.x, dy = v.y - u.y, d = Math.hypot(dx, dy) || 1, f = (d - seg) / d / 2;
          u.x += dx * f; u.y += dy * f; v.x -= dx * f; v.y -= dy * f;
        }
        for (n = 2; n < N; n++) if (P[n].y > G.floor) { P[n].y = G.floor; P[n].px += (P[n].x - P[n].px) * 0.3; }
        if (c.state === "free") for (n = 2; n < N; n++) if (P[n].x < a.x) P[n].x = a.x;
      }
      if (c.state === "free") { c.end.x = last.x; c.end.y = last.y - G.boot; }
      for (n = 2; n < N - 2; n++) moved = Math.max(moved, Math.abs(P[n].x - P[n].px) + Math.abs(P[n].y - P[n].py));
    });
    var busy = drag || cables.some(function (c) { return c.state !== "in"; });
    calm = !busy && moved < 0.06 ? calm + 1 : 0;
  }

  function strokeAll(trace, c) {
    var t = G.thick;
    ctx.lineJoin = "round";
    [[root.getAttribute("data-theme") === "dark" ? "rgba(0,0,0,.4)" : "rgba(20,24,26,.2)", t, 5, 7], [c.dark, t, 0, 0], [c.color, t * 0.74, 0, 0], [c.light, t * 0.18, -t * 0.17, -t * 0.17]].forEach(function (s) {
      ctx.save(); ctx.translate(s[2], s[3]); ctx.beginPath(); trace();
      ctx.strokeStyle = s[0]; ctx.lineWidth = s[1]; ctx.stroke(); ctx.restore();
    });
  }

  function draw() {
    ctx.clearRect(0, 0, G.w, G.h);
    /* saddle the cables are dressed over */
    ctx.fillStyle = "#2b3135";
    ctx.beginPath(); ctx.arc(G.sx, G.sy, G.r0 + G.pitch * 5 + G.thick, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#14181a";
    ctx.beginPath(); ctx.arc(G.sx, G.sy, G.r0 - G.thick / 2, Math.PI, 0); ctx.closePath(); ctx.fill();

    for (var i = 5; i >= 0; i--) (function (c) {
      var P = c.pts, r = G.r0 + c.i * G.pitch;
      strokeAll(function () {
        ctx.moveTo(G.sx - r, G.h);
        ctx.lineTo(G.sx - r, G.sy);
        ctx.arc(G.sx, G.sy, r, Math.PI, 0);
        for (var n = 1; n < N - 1; n++) ctx.quadraticCurveTo(P[n].x, P[n].y, (P[n].x + P[n + 1].x) / 2, (P[n].y + P[n + 1].y) / 2);
        ctx.lineTo(P[N - 1].x, P[N - 1].y);
      }, c);
    })(cables[i]);

    cables.forEach(function (c) {
      var w = G.thick * 1.9, b = G.boot, x = c.end.x, y = c.end.y, last = c.pts[N - 1], prev = c.pts[N - 3];
      ctx.save(); ctx.translate(x, y);
      if (c.state === "free") { ctx.translate(0, b); ctx.rotate(Math.atan2(prev.y - last.y, prev.x - last.x) - Math.PI / 2); ctx.translate(0, -b); }
      ctx.fillStyle = "#dfe6e6"; ctx.fillRect(-w * 0.46, -b * 0.85, w * 0.92, b);
      ctx.fillStyle = "#c9a24a"; for (var g = 0; g < 4; g++) ctx.fillRect(-w * 0.34 + g * w * 0.2, -b * 0.85, w * 0.08, b * 0.4);
      ctx.fillStyle = c.dark; round(-w / 2, 0, w, b + 5, 4);
      ctx.fillStyle = c.color; round(-w / 2 + 1.5, 0, w - 4, b + 3, 3);
      ctx.fillStyle = c.light; ctx.fillRect(-w / 2 + 4, 3, 2, b - 4);
      ctx.restore();
      c.grip.style.transform = "translate(" + x + "px," + (y + b * 0.7) + "px)";
    });
  }
  function round(x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); ctx.fill(); }

  function loop() {
    raf = 0;
    if (!seen) return;
    step(); draw();
    if (calm < 40) raf = requestAnimationFrame(loop);
  }
  function wake() { calm = 0; if (!raf && seen) raf = requestAnimationFrame(loop); }

  function light() {
    ports.forEach(function (p, i) {
      var c = cables.filter(function (k) { return k.port === i && k.state === "in"; })[0];
      p.classList.toggle("lit", !!c);
      p.style.setProperty("--c", c ? c.color : COLORS[i]);
    });
    var up = cables.filter(function (k) { return k.state === "in"; }).length;
    if (linksUp) linksUp.textContent = up + " of 6 cables connected.";
  }
  function fly(c, dur, delay) {
    c.state = "fly"; c.from = { x: c.end.x, y: c.end.y }; c.dur = reduced.matches ? 1 : dur; c.t = performance.now() + (reduced.matches ? 0 : delay || 0);
    light(); wake();
  }
  function goHome() {
    cables.forEach(function (c) { c.port = c.i; c.state = "in"; c.end = { x: portPoint(c.i).x, y: portPoint(c.i).y }; seedPoints(c); });
    light(); settle();
  }
  function settle() { for (var k = 0; k < 420; k++) step(); draw(); }

  cables.forEach(function (c) {
    var g = document.createElement("div"), start = null;
    g.className = "grip"; g.setAttribute("aria-hidden", "true"); rig.appendChild(g); c.grip = g;
    g.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      start = { x: e.clientX, y: e.clientY, moved: false, port: c.port };
      g.setPointerCapture(e.pointerId); e.preventDefault();
    });
    g.addEventListener("pointermove", function (e) {
      if (!start) return;
      if (!start.moved && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 6) return;
      var b = rig.getBoundingClientRect();
      start.moved = true; drag = c;
      if (c.state !== "drag") { c.state = "drag"; light(); }
      c.end.x = Math.max(12, Math.min(G.w - 12, e.clientX - b.left));
      c.end.y = Math.max(8, Math.min(G.floor - G.boot, e.clientY - b.top - G.boot * 0.7));
      wake();
    });
    function up(e) {
      if (!start) return;
      var s = start; start = null; drag = null;
      if (!s.moved) { if (e.type === "pointerup") ports[c.port].click(); return; }
      var best = -1, bd = 52;
      G.ports.forEach(function (p, i) { var d = Math.hypot(p.x - c.end.x, p.y - c.end.y); if (d < bd) { bd = d; best = i; } });
      if (best < 0 || e.type !== "pointerup") { c.state = "free"; c.t = performance.now(); wake(); return; }
      var other = cables.filter(function (k) { return k !== c && k.port === best; })[0];
      if (other) { other.port = s.port; fly(other, 650); }
      c.port = best; fly(c, 180);
      setTimeout(function () { ports[best].click(); }, reduced.matches ? 0 : 520);
    }
    g.addEventListener("pointerup", up);
    g.addEventListener("pointercancel", up);
  });

  /* Brushing past the cables moves them */
  var lastMouse = null;
  rig.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || drag || reduced.matches) return;
    var b = rig.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    if (lastMouse) {
      var mx = Math.max(-26, Math.min(26, x - lastMouse.x)), my = Math.max(-26, Math.min(26, y - lastMouse.y)), hit = false;
      cables.forEach(function (c) {
        for (var n = 3; n < N - 3; n++) {
          var p = c.pts[n], d = Math.hypot(p.x - x, p.y - y);
          if (d < 34) { p.px -= mx * 0.3 * (1 - d / 34); p.py -= my * 0.3 * (1 - d / 34); hit = true; }
        }
      });
      if (hit) wake();
    }
    lastMouse = { x: x, y: y };
  });
  rig.addEventListener("pointerleave", function () { lastMouse = null; });

  /* ---------- The run down the page ---------- */
  var NS = "http://www.w3.org/2000/svg";
  var sections = ports.map(function (p) { return $(p.getAttribute("href")); }), navLinks = $$("a", links);
  var lines = COLORS.map(function (c) {
    var g = document.createElementNS(NS, "g"), o = { parts: [] };
    g.style.setProperty("--c", c);
    ["sh", "edge", "core", "hi", "pulse"].forEach(function (k) {
      var p = document.createElementNS(NS, "path"); p.setAttribute("class", k); g.appendChild(p); o.parts.push(p); o[k] = p;
    });
    run.appendChild(g); return o;
  });

  function route() {
    var css = getComputedStyle(root), lane = parseFloat(css.getPropertyValue("--lane")), sy = window.scrollY;
    var rb = rig.getBoundingClientRect(), wrap = sections[0].querySelector(".wrap"), wr = wrap.getBoundingClientRect();
    var left = wr.left + parseFloat(css.getPropertyValue("--pad")) - (lane < 6 ? 8 : 0) + lane / 2;
    var top = rb.bottom + sy;
    run.setAttribute("width", document.documentElement.clientWidth);
    run.setAttribute("height", document.body.offsetHeight);
    lines.forEach(function (l, i) {
      var jb = $(".jack", sections[i]).getBoundingClientRect();
      var x0 = rb.left + G.sx - (G.r0 + i * G.pitch), x1 = left + (5 - i) * lane;
      var jx = jb.left + 2, jy = jb.top + jb.height / 2 + sy, y1, d;
      if (Math.abs(x0 - x1) > 90) {
        var h = top + 34 + (5 - i) * lane, r = 26;
        y1 = h + r;
        d = "M" + x0 + " " + top + "V" + (h - r) + "Q" + x0 + " " + h + " " + (x0 - r) + " " + h + "H" + (x1 + r) + "Q" + x1 + " " + h + " " + x1 + " " + y1;
      } else {
        y1 = top + 60;
        d = "M" + x0 + " " + top + "C" + x0 + " " + (top + 34) + " " + x1 + " " + (top + 26) + " " + x1 + " " + y1;
      }
      l.core.setAttribute("d", d);
      l.head = l.core.getTotalLength(); l.y1 = y1; l.top = top; l.jy = jy;
      var R = Math.min(34, Math.max(6, jx - x1 - 2));
      d += "V" + (jy - R) + "Q" + x1 + " " + jy + " " + (x1 + R) + " " + jy + "H" + jx;
      l.parts.forEach(function (p) { p.setAttribute("d", d); });
      l.total = l.core.getTotalLength();
      l.dash = Math.max(26, lane * 6);
      l.pulse.setAttribute("stroke-dasharray", l.dash + " " + (l.total + l.dash));
    });
    follow();
  }

  /* A light leads the reader down the cable for the next section */
  function follow() {
    onScrollBasic();
    var line = window.scrollY + window.innerHeight * 0.62, next = -1;
    var end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    lines.forEach(function (l, i) {
      var reached = line >= l.jy || end;
      $(".jack", sections[i]).classList.toggle("lit", reached);
      sections[i].classList.toggle("on", reached);
      navLinks[i].classList.toggle("up", reached);
      if (!reached && next < 0) next = i;
    });
    lines.forEach(function (l, i) {
      var on = i === next && line > l.top;
      l.pulse.classList.toggle("on", on);
      if (!on) return;
      var s = line < l.y1 ? l.head * (line - l.top) / (l.y1 - l.top) : l.head + (line - l.y1) / (l.jy - l.y1) * (l.total - l.head);
      l.pulse.setAttribute("stroke-dashoffset", l.dash - s);
    });
    var mid = window.scrollY + window.innerHeight * 0.4, cur = -1;
    sections.forEach(function (s, i) { if (s.getBoundingClientRect().top + window.scrollY <= mid) cur = i; });
    if (end) cur = sections.length - 1;
    $$("a", links).forEach(function (a) {
      var on = cur >= 0 && a.getAttribute("href") === "#" + sections[cur].id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; follow(); }); }
  }, { passive: true });

  measure();
  if (reduced.matches) goHome();
  else {
    cables.forEach(function (c) {
      c.end = { x: pinOf(c).x + 40 + c.i * 14, y: G.floor - G.boot };
      seedPoints(c); fly(c, 1000, 250 + c.i * 130);
    });
    wake();
  }
  route();

  var lastW = G.w, lastH = G.h;
  new ResizeObserver(function () {
    var b = rig.getBoundingClientRect();
    if (b.width !== lastW || b.height !== lastH) { lastW = b.width; lastH = b.height; measure(); goHome(); }
    route();
  }).observe(document.body);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); route(); wake(); });

  new IntersectionObserver(function (es) {
    seen = es[es.length - 1].isIntersecting;
    if (seen) wake();
    else if (cables.some(function (c) { return c.port !== c.i; })) { goHome(); }
  }).observe(rig);
  if (themeBtn) themeBtn.addEventListener("click", wake);
})();

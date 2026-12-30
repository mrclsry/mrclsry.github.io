(function () {
  "use strict";
  var D = window.ISI, app = document.getElementById("app");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || document).querySelectorAll(s)); }
  function e(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function gbr(src, alt, label) { return '<div class="gbr">' + (src ? '<img src="' + e(src) + '" alt="' + e(alt) + '" loading="lazy" draggable="false">' : "<span>" + e(label) + "</span>") + "</div>"; }
  var line = '<div class="jahitan" aria-hidden="true"></div>', uid = 0;

  /* a jeans patch pocket with its double seam */
  function pocket(tint) {
    var id = "k" + uid++, shape = "M6 4H294L286 222Q285 236 273 243L158 296Q150 300 142 296L27 243Q15 236 14 222Z";
    return '<svg class="depan" viewBox="0 0 300 302" aria-hidden="true"><defs><pattern id="' + id + '" width="256" height="256" patternUnits="userSpaceOnUse"><image href="denim.webp" width="256" height="256"/></pattern></defs>' +
      '<path d="' + shape + '" fill="url(#' + id + ')"/><path d="' + shape + '" fill="' + tint + '"/>' +
      '<path d="M6 4H294L293 34H7Z" fill="rgba(8,16,30,.16)"/>' +
      '<g fill="none" stroke="#e9ab5c" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="8 6"><path d="M12 27H288M12 35H288"/><path d="M13 10L21 221Q22 231 32 236L150 290L268 236Q278 231 279 221L287 10"/><path d="M21 42L28 217Q29 225 37 229L150 281L263 229Q271 225 272 217L279 42"/></g>' +
      '<g fill="#c98249" stroke="#5a3010" stroke-width="1.5"><circle cx="17" cy="17" r="7"/><circle cx="283" cy="17" r="7"/></g><g fill="#f3c08d"><circle cx="15.500" cy="15" r="2.400"/><circle cx="281.500" cy="15" r="2.400"/></g></svg>';
  }
  var parts = D.mulaiJalan.split("-"), start = new Date(+parts[0], parts[1] - 1, +parts[2]), now = new Date();
  var days = Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - start) / 864e5));
  var tanggal = start.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  app.innerHTML =
    '<section class="sampul wash"><div class="ban">' + line + line + '<span class="tali" style="left:20px"></span><span class="tali" style="right:20px"></span>' +
    '<div class="emblem kulit cap"><h1>' + e(D.dari) + " &amp; " + e(D.untuk) + "</h1><p>Cerita kita di 2026</p></div></div>" +
    '<div class="ruang"><p class="ajak">Tarik fotonya dari saku<svg viewBox="0 0 34 44" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 41C20 30 14 18 17 4M6 15L17 4L28 14"/></svg></p></div>' +
    '<div class="saku"><button class="tarik foto" type="button" aria-label="Tarik foto dari saku">' + gbr(D.fotoSampul, "Foto kita", "Foto sampul") + "<figcaption>kita, 2026</figcaption></button>" + pocket("rgba(185,210,234,.10)") + '<div class="teks" style="z-index:2"><span class="sulam">2026</span></div></div><p class="lanjut">Geser ke bawah</p></section>' + line +

    '<section><h2 class="sulam">Awal kita jalan</h2><p class="lead">' + e(tanggal) + '. Sejak hari itu, sudah</p><p class="hari"><span class="sulam">' + days.toLocaleString("id-ID") + "</span><b>hari</b></p><p class=\"lead\">" + e(D.ceritaMulai) + "</p></section>" + line +

    '<section class="jalur wash"><svg aria-hidden="true"></svg><h2 class="sulam">Terus kita makin dekat</h2><div>' + D.momen.map(function (m, i) {
      return '<article class="momen"><h3 class="sulam">' + e(m.bulan) + '</h3><figure class="foto">' + gbr(m.foto, m.judul, "Foto " + (i + 1)) + "<figcaption>" + e(m.judul) + "</figcaption></figure><p>" + e(m.cerita) + "</p></article>";
    }).join("") + "</div></section>" + line +

    '<section><h2 class="sulam">Pernah nginep di mana aja</h2><p class="lead">Ketuk gantungan kuncinya buat lihat fotonya.</p>' + D.nginep.map(function (n, i) {
      return (i % 2 ? "" : (i ? "</div>" : "") + '<div class="sabuk kulit" aria-hidden="true"></div><div class="gantung">') + '<div class="kunci"><button class="balik" type="button" aria-pressed="false"><span class="fob kulit cap"><b>' + e(n.tempat) + "</b><span>" + e(n.kapan) + '</span></span><span class="belakang">' + gbr(n.foto, n.tempat, "Foto " + n.tempat) + "<em>" + e(n.cerita) + "</em></span></button></div>";
    }).join("") + "</div></section>" + line +

    '<section class="wash"><h2 class="sulam">Senang dan sedihnya</h2><p class="lead">Dua-duanya kita simpan. Ketuk sakunya buat ambil catatan berikutnya.</p>' +
    [["Senang", D.senang, "rgba(185,210,234,.22)"], ["Sedih", D.sedih, "rgba(8,16,34,.38)"]].map(function (k) {
      return '<div class="isi-saku"><div class="catatan" aria-live="polite">' + k[1].map(function (t, i) { return '<p class="slip" style="--m:' + [-2, 1.6, -1][i % 3] + 'deg">' + e(t) + "</p>"; }).join("") +
        '</div><button class="ambil" type="button"><span class="saku" style="display:block">' + pocket(k[2]) + '<span class="teks" style="z-index:2"><span class="sulam">' + k[0] + '</span><small></small></span></span></button></div>';
    }).join("") + "</section>" + line +

    '<section><h2 class="sulam">Makasih, ya</h2><div class="surat"><button type="button" aria-expanded="false">Buat ' + e(D.untuk) + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 8 8 8 8-8"/></svg></button><div class="lipat"><div><div class="tulis">' + D.surat.map(function (p) { return "<p>" + e(p) + "</p>"; }).join("") + '<p class="ttd">' + e(D.dari) + "</p></div></div></div></div></section>" + line +

    '<section class="wash"><h2 class="sulam">Semoga di 2027</h2><ul class="harap">' + D.harapan.map(function (h) { return '<li class="kulit cap">' + e(h) + "</li>"; }).join("") + "</ul></section>" + line +

    '<section class="akhir"><canvas aria-hidden="true"></canvas><div class="sebelum"><span class="sulam angka">2026</span><p class="hitung"></p><button class="kancing" type="button" aria-label="Tahan untuk membuka 2027">' +
    '<svg viewBox="0 0 168 168" aria-hidden="true"><defs><radialGradient id="tb" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#ffdcb2"/><stop offset=".35" stop-color="#cf8950"/><stop offset="1" stop-color="#5e3112"/></radialGradient></defs>' +
    '<circle cx="84" cy="84" r="79" fill="none" stroke="rgba(185,210,234,.35)" stroke-width="4" stroke-dasharray="9 7"/><circle class="putar" cx="84" cy="84" r="79" fill="none" stroke="#fff" stroke-width="5" pathLength="1" stroke-dasharray="1" transform="rotate(-90 84 84)"/>' +
    '<g><circle cx="84" cy="88" r="62" fill="rgba(4,8,18,.5)"/><circle cx="84" cy="84" r="62" fill="url(#tb)"/><circle cx="84" cy="84" r="50" fill="none" stroke="#5e3112" stroke-width="2.500" opacity=".7"/><circle cx="84" cy="85.500" r="50" fill="none" stroke="#ffe2bf" stroke-width="1.500" opacity=".6"/><text x="84" y="98" text-anchor="middle" font-family="Oleo Script, cursive" font-weight="700" font-size="40" fill="#4a2610">2027</text></g></svg></button><small>Tahan kancingnya</small></div>' +
    '<div class="sesudah" tabindex="-1"><span class="sulam angka">2027</span><h2>Selamat tahun baru, ' + e(D.untuk) + "</h2><p>" + e(D.penutup) + '</p><p class="ttd">' + e(D.dari) + "</p></div></section>";

  /* ---------- pull the print out of the pocket ---------- */
  var cover = $(".sampul"), card = $(".tarik"), from = null, y = 0;
  function top() { var c = card.offsetHeight, room = $(".ruang").getBoundingClientRect(), s = $(".sampul .saku").getBoundingClientRect(); return Math.min(0, room.top + 10 - (s.bottom - s.height * 0.52 - c)); }
  function put(v, r) { y = v; card.style.setProperty("--y", v + "px"); card.style.setProperty("--r", r + "deg"); }
  function out() { card.classList.remove("pegang"); card.classList.add("lepas"); cover.classList.add("buka"); put(top(), 3); }
  function home() { return card.offsetHeight * 0.74 - $(".sampul .saku").offsetHeight * 0.48; }
  function rest() { put(home(), -3); }
  rest();
  card.addEventListener("pointerdown", function (ev) { from = { y: ev.clientY - y, m: 0 }; card.classList.remove("lepas"); card.classList.add("pegang"); card.setPointerCapture(ev.pointerId); });
  card.addEventListener("pointermove", function (ev) { if (!from) return; var v = ev.clientY - from.y; from.m = Math.max(from.m, Math.abs(v - y)); put(Math.max(top(), Math.min(home() + 14, v)), -3 + (home() - v) / 50); });
  function drop() { if (!from) return; from = null; card.classList.remove("pegang"); if (y < home() - 40) out(); else if (!cover.classList.contains("buka")) { card.classList.add("lepas"); rest(); } }
  card.addEventListener("pointerup", drop); card.addEventListener("pointercancel", drop);
  card.addEventListener("click", out);

  /* ---------- key fobs, pockets, letter ---------- */
  $$(".balik").forEach(function (b) { b.addEventListener("click", function () { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); }); });
  $$(".isi-saku").forEach(function (box) {
    var slips = $$(".slip", box), n = -1, label = $("small", box);
    function next() { if (n >= 0) slips[n].classList.remove("naik"); n = (n + 1) % slips.length; slips[n].classList.add("naik"); label.textContent = n + 1 + " dari " + slips.length; }
    label.textContent = slips.length + " catatan";
    function tall() { var h = 120; slips.forEach(function (s) { s.style.height = "auto"; h = Math.max(h, s.offsetHeight); s.style.height = ""; }); box.style.setProperty("--h", h + "px"); }
    tall(); addEventListener("resize", tall); if (document.fonts) document.fonts.ready.then(tall);
    $(".ambil", box).addEventListener("click", next);
    box.mulai = function () { if (n < 0) next(); };
  });
  var letter = $(".surat"), lb = $("button", letter);
  lb.addEventListener("click", function () { lb.setAttribute("aria-expanded", letter.classList.toggle("lebar")); });

  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (!x.isIntersecting) return; x.target.classList.add("lihat"); if (x.target.mulai) x.target.mulai(); io.unobserve(x.target); }); }, { threshold: 0.45 });
  $$(".kunci, .harap li, .isi-saku").forEach(function (n) { io.observe(n); });

  /* ---------- the needle sews the months together ---------- */
  var sec = $(".jalur"), svg = $(".jalur > svg"), path, mask, needle, len = 0, map = [], cur = 0, want = 0, busy = false;
  function route() {
    var b = sec.getBoundingClientRect(), W = b.width, H = b.height, L = 24, R = W - 24, head = $("h2", sec).getBoundingClientRect().bottom - b.top + 14;
    var d = "M" + W * 0.3 + " " + head, x = W * 0.3, py = head;
    $$(".momen", sec).forEach(function (m, i) {
      var r = m.getBoundingClientRect(), t = r.top - b.top, bt = r.bottom - b.top, nx = i % 2 ? L : R, dir = nx > x ? 1 : -1, my = (py + t) / 2 + 6, mx = W / 2;
      d += "C" + x + " " + (py + 34) + " " + (mx - dir * 74) + " " + (my + 6) + " " + mx + " " + my;                       /* cross over */
      d += "c" + dir * 34 + " -6 " + dir * 40 + " -44 " + dir * 6 + " -42 c" + dir * -32 + " 2 " + dir * -26 + " 42 " + dir * 12 + " 44"; /* little loop */
      d += "C" + (mx + dir * 90) + " " + (my + 6) + " " + nx + " " + (t + 8) + " " + nx + " " + (t + 80) + "L" + nx + " " + (bt - 30);
      x = nx; py = bt - 30;
    });
    d += "C" + x + " " + (py + 60) + " " + W / 2 + " " + (H - 74) + " " + W / 2 + " " + (H - 34);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = '<defs><mask id="buka" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '"><path d="' + d + '" fill="none" stroke="#fff" stroke-width="16"/></mask></defs><g mask="url(#buka)" fill="none" stroke-linecap="round" stroke-dasharray="13 10"><path d="' + d + '" stroke="rgba(8,16,30,.55)" stroke-width="5" transform="translate(1.500 3)"/><path d="' + d + '" stroke="#e9ab5c" stroke-width="4.500"/><path d="' + d + '" stroke="#ffdfb0" stroke-width="1.300" transform="translate(-.8 -1)"/></g>' +
      '<g class="jarum"><path d="M-46 0Q-46 -4.500 -38 -4.500L8 -2.600L26 0L8 2.600L-38 4.500Q-46 4.500 -46 0Z" fill="rgba(8,16,30,.4)" transform="translate(3 6)"/><path d="M-46 0Q-46 -4.500 -38 -4.500L8 -2.600L26 0L8 2.600L-38 4.500Q-46 4.500 -46 0Z" fill="#dfe8f0"/><path d="M-40 -2.800L8 -1.500L24 0L-40 0Z" fill="#fff"/><path d="M-40 0H-30" stroke="#45556a" stroke-width="2.600" stroke-linecap="round"/></g>';
    mask = $("mask path", svg); needle = $(".jarum", svg); len = mask.getTotalLength(); mask.style.strokeDasharray = len + " " + len;
    map = []; var mxy = 0; for (var i = 0; i <= 400; i++) { mxy = Math.max(mxy, mask.getPointAtLength(len * i / 400).y); map.push(mxy); }
    aim(); if (calm) { cur = 1; sew(); }
  }
  function aim() {
    var y = innerHeight * 0.66 - sec.getBoundingClientRect().top, i = 0;
    while (i < 400 && map[i] < y) i++;
    want = i / 400; if (!busy && !calm) { busy = true; requestAnimationFrame(tick); }
  }
  function sew() {
    var s = len * cur, p = mask.getPointAtLength(s), q = mask.getPointAtLength(Math.min(len, s + 3)), o = mask.getPointAtLength(Math.max(0, s - 3));
    mask.style.strokeDashoffset = len - s; needle.setAttribute("transform", "translate(" + p.x + " " + p.y + ") rotate(" + Math.atan2(q.y - o.y, q.x - o.x) * 180 / Math.PI + ") translate(40 0)");
    needle.style.opacity = calm || cur < 0.002 || cur > 0.99 ? 0 : 1;
  }
  function tick() { cur += (want - cur) * 0.14; if (Math.abs(want - cur) < 0.0006) cur = want; sew(); if (cur !== want) requestAnimationFrame(tick); else busy = false; }
  addEventListener("scroll", aim, { passive: true });
  var tm, w0 = 0; new ResizeObserver(function () { clearTimeout(tm); tm = setTimeout(route, 80); }).observe(sec); route();
  new ResizeObserver(function () { if (innerWidth !== w0) { w0 = innerWidth; cover.classList.contains("buka") ? put(top(), 3) : rest(); } }).observe(app);

  /* ---------- 2027 ---------- */
  var end = $(".akhir"), btn = $(".kancing"), cv = $("canvas", end), cx = cv.getContext("2d"), hold, bursts = [], run = false, vis = false, nextAt = 0;
  function count() {
    var ms = new Date(2027, 0, 1) - new Date(), m = Math.ceil(ms / 6e4), el = $(".hitung");
    if (ms <= 0) { el.textContent = "Tahunnya sudah ganti. Siap?"; return; }
    var d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
    el.textContent = "Tinggal " + [d && d + " hari", h && h + " jam", !d && m % 60 + " menit"].filter(Boolean).join(" ") + " lagi ke 2027.";
  }
  count(); setInterval(count, 2e4);
  function size() { var k = Math.min(devicePixelRatio || 1, 2); cv.width = end.clientWidth * k; cv.height = end.clientHeight * k; cx.setTransform(k, 0, 0, k, 0, 0); cx.lineCap = "round"; }
  var hues = ["#f2b766", "#b9d2ea", "#ffffff", "#d98f52", "#7fb0e6"];
  function burst(x, yy) { bursts.push({ x: x, y: yy, t: performance.now(), n: 12 + Math.random() * 7 | 0, r: 60 + Math.random() * 70, c: hues[Math.random() * 5 | 0], c2: hues[Math.random() * 5 | 0], a: Math.random() * 6 }); if (!run) { run = true; requestAnimationFrame(paint); } }
  /* fireworks made of straight stitches: each ray is five stitches sewn outward */
  function paint(now) {
    var W = end.clientWidth, H = end.clientHeight; cx.clearRect(0, 0, W, H);
    if (vis && !calm && now > nextAt) { nextAt = now + 750 + Math.random() * 700; burst(30 + Math.random() * (W - 60), H * (Math.random() < 0.5 ? 0.06 + Math.random() * 0.16 : 0.86 + Math.random() * 0.1)); }
    bursts = bursts.filter(function (b) { return calm || now - b.t < 3400; });
    bursts.forEach(function (b) {
      var k = calm ? 1 : Math.min(1, (now - b.t) / 620), fade = calm ? 1 : Math.min(1, (3400 - now + b.t) / 1000), reach = 1 - Math.pow(1 - k, 3);
      for (var i = 0; i < b.n; i++) {
        var a = b.a + i / b.n * Math.PI * 2, long = i % 2 ? 0.68 : 1;
        for (var s = 0; s < 5; s++) {
          var u = (s + 0.5) / 5.2; if (u > reach) break; var r1 = b.r * long * u, r2 = r1 + b.r * long * 0.115;
          cx.globalAlpha = fade; [["rgba(4,8,18,.6)", 1.5, 2.5, 4], [s > 2 ? b.c2 : b.c, 0, 0, 3.4]].forEach(function (l) { cx.strokeStyle = l[0]; cx.lineWidth = l[3]; cx.beginPath(); cx.moveTo(b.x + Math.cos(a) * r1 + l[1], b.y + Math.sin(a) * r1 + l[2]); cx.lineTo(b.x + Math.cos(a) * r2 + l[1], b.y + Math.sin(a) * r2 + l[2]); cx.stroke(); });
        }
      }
    });
    cx.globalAlpha = 1;
    if (!calm && (vis || bursts.length)) requestAnimationFrame(paint); else run = false;
  }
  function snap() {
    if (end.classList.contains("baru")) return;
    end.classList.add("baru"); if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
    size(); var W = end.clientWidth, H = end.clientHeight; vis = true;
    [[0.5, 0.12], [0.16, 0.2], [0.85, 0.21], [0.24, 0.89], [0.78, 0.92]].forEach(function (p, i) { setTimeout(function () { burst(W * p[0], H * p[1]); }, calm ? 0 : i * 160); });
    $(".sesudah").focus({ preventScroll: true });
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && !run && !calm) { run = true; requestAnimationFrame(paint); } }).observe(end);
    end.addEventListener("pointerdown", function (ev) { var b = end.getBoundingClientRect(); burst(ev.clientX - b.left, ev.clientY - b.top); });
  }
  function press() { btn.classList.add("tekan"); hold = setTimeout(snap, 1000); }
  function release() { clearTimeout(hold); btn.classList.remove("tekan"); }
  btn.addEventListener("pointerdown", press);
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (n) { btn.addEventListener(n, release); });
  btn.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
  btn.addEventListener("click", function (ev) { if (ev.detail === 0) snap(); }); /* keyboard and screen readers */
})();

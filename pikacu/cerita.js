(function () {
  "use strict";
  var app = document.getElementById("app"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var K = "#2b160b", W = 0, H = 0;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || document).querySelectorAll(s)); }
  function e(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function foto(src, label) { return '<div class="foto">' + (src ? '<img src="' + e(src) + '" alt="' + e(label) + '">' : "<span>" + e(label) + "</span>") + "</div>"; }

  /* ---------- drawing ---------- */
  function wajah(x, y, c) {
    var L = '<g transform="translate(' + x + " " + y + ')" fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">';
    var pipi = '<g fill="#e08d66" stroke="none"><ellipse cx="-23" cy="8" rx="6.500" ry="4.500"/><ellipse cx="23" cy="8" rx="6.500" ry="4.500"/></g>', mata = '<g fill="' + c + '" stroke="none"><circle cx="-14" r="4.600"/><circle cx="14" r="4.600"/></g>';
    return L + '<g class="m senang">' + pipi + mata + '<path d="M-7 8Q0 15 7 8"/></g><g class="m riang">' + pipi + '<path d="M-19 2Q-14 -6 -9 2M9 2Q14 -6 19 2"/><path d="M-8 7H8Q7 18 0 18Q-7 18 -8 7Z" fill="' + c + '"/></g>' +
      '<g class="m sedih">' + mata + '<path d="M-20 -10L-10 -13M20 -10L10 -13M-7 14Q0 7 7 14"/><path d="M-15 8Q-20 16 -15 18Q-10 16 -15 8Z" fill="#fffaf0" stroke="#2b160b" stroke-width="2"/></g>' +
      '<g class="m cinta">' + pipi + '<path d="M-19 -2Q-14 5 -9 -2M9 -2Q14 5 19 -2M-5 9Q0 14 5 9"/></g></g>';
  }
  function kaki(a, b) { return [a, b].map(function (x, i) { return '<g class="k' + i + '"><path d="M' + x + " 118V141H" + (x + 7) + '" fill="none" stroke="' + K + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>'; }).join(""); }
  function tangan(ax, bx, y) { return '<g class="t0"><path d="M' + ax + " " + y + "l-13 13" + '" fill="none" stroke="' + K + '" stroke-width="6" stroke-linecap="round"/></g><g class="t1"><path d="M' + bx + " " + y + 'l13 13" fill="none" stroke="' + K + '" stroke-width="6" stroke-linecap="round"/></g>'; }
  function kopi(cls) {
    return '<div class="ch kopi ' + (cls || "") + '" data-m="senang"><svg viewBox="0 0 120 146">' + kaki(44, 70) + '<path d="M46 24Q38 16 46 9T46 -7M66 24Q58 16 66 9T66 -7" fill="none" stroke="#c68b52" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M94 56Q117 53 115 76Q112 96 92 93" fill="none" stroke="' + K + '" stroke-width="15" stroke-linecap="round"/><path d="M94 56Q117 53 115 76Q112 96 92 93" fill="none" stroke="#7a4a2b" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M18 40H96V90Q96 122 66 122H48Q18 122 18 90Z" fill="#7a4a2b" stroke="' + K + '" stroke-width="4"/><path d="M27 56V88Q27 100 33 106" fill="none" stroke="#a36a42" stroke-width="5" stroke-linecap="round"/><ellipse cx="57" cy="40" rx="39" ry="10" fill="#fffaf0" stroke="' + K + '" stroke-width="4"/><ellipse cx="57" cy="41" rx="30" ry="6" fill="#4a2814"/>' +
      '<g class="t0"><path d="M20 84l-13 12" fill="none" stroke="' + K + '" stroke-width="6" stroke-linecap="round"/></g>' + wajah(57, 78, "#fff3df") + "</svg></div>";
  }
  function susu(cls) {
    return '<div class="ch susu ' + (cls || "") + '" data-m="senang"><svg viewBox="0 0 120 146">' + kaki(47, 71) + tangan(26, 94, 86) + '<path d="M43 14H77V34Q77 42 87 50Q96 57 96 70V102Q96 122 76 122H44Q24 122 24 102V70Q24 57 33 50Q43 42 43 34Z" fill="#fffaf0" stroke="' + K + '" stroke-width="4"/><path d="M88 66V100Q88 112 78 114" fill="none" stroke="#ecd6b6" stroke-width="6" stroke-linecap="round"/><rect x="37" y="2" width="46" height="17" rx="6" fill="#c68b52" stroke="' + K + '" stroke-width="4"/>' + wajah(60, 82, K) + "</svg></div>";
  }
  var HATI = "M37 62C10 44 3 30 6 18C10 3 29 2 37 17C45 2 64 3 68 18C71 30 64 44 37 62Z";
  function hati(cls) { return '<svg class="hati ' + (cls || "") + '" viewBox="0 0 74 66"><path d="' + HATI + '" fill="#c6663f" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><path d="M17 20Q18 13 25 12" fill="none" stroke="#fff3df" stroke-width="4" stroke-linecap="round"/></svg>'; }
  function biru(cls) { return hati(cls).replace("#c6663f", "#4b8fd6"); }
  function rumah(i) {
    var c = ["#fffaf0", "#c68b52", "#e3c19a"][i % 3], a = ["#7a4a2b", "#3b2114", "#8f5430"][i % 3];
    return '<div class="rumah"><svg viewBox="0 0 210 150"><rect x="24" y="58" width="162" height="92" fill="' + c + '" stroke="' + K + '" stroke-width="4"/><path d="M84 150V108Q84 92 105 92Q126 92 126 108V150Z" fill="' + a + '" stroke="' + K + '" stroke-width="4"/><circle cx="118" cy="124" r="3" fill="#fffaf0"/>' +
      [40, 142].map(function (x) { return '<rect x="' + x + '" y="80" width="28" height="30" rx="5" fill="#ffd98f" stroke="' + K + '" stroke-width="4"/><path d="M' + (x + 14) + ' 80V110" stroke="' + K + '" stroke-width="3"/>'; }).join("") +
      '<g class="atap"><path d="M8 60L38 14Q42 8 50 8H160Q168 8 172 14L202 60Z" fill="' + a + '" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><path d="M34 46H176M46 28H164" stroke="' + K + '" stroke-width="3" opacity=".35"/></g></svg></div>';
  }
  var mobil = '<div class="mobil"><svg viewBox="0 0 220 124"><g class="bodi"><path d="M14 98V46Q14 12 48 12H150Q172 12 184 36L204 58Q210 64 210 74V98Z" fill="#fffaf0" stroke="' + K + '" stroke-width="4"/><path d="M14 98V68H206Q210 72 210 78V98Z" fill="#7a4a2b" stroke="' + K + '" stroke-width="4"/>' +
    '<path d="M34 58V40Q34 28 46 28H92V58Z" fill="#f3d9b4" stroke="' + K + '" stroke-width="4"/><path d="M104 58V28H146Q158 28 166 40L178 58Z" fill="#f3d9b4" stroke="' + K + '" stroke-width="4"/>' +
    '<g transform="translate(64 47)"><path d="M-14 -10H14V11H-14Z" fill="#fffaf0" stroke="' + K + '" stroke-width="3"/><rect x="-10" y="-18" width="20" height="8" rx="3" fill="#c68b52" stroke="' + K + '" stroke-width="3"/><circle cx="-5" cy="-2" r="2.200"/><circle cx="5" cy="-2" r="2.200"/><path d="M-3 3Q0 6 3 3" fill="none" stroke="' + K + '" stroke-width="2"/></g><g transform="translate(130 47)"><path d="M-15 -11H15V11H-15Z" fill="#7a4a2b" stroke="' + K + '" stroke-width="3"/><g fill="#fff3df"><circle cx="-5" cy="-2" r="2.200"/><circle cx="5" cy="-2" r="2.200"/></g><path d="M-3 3Q0 6 3 3" fill="none" stroke="#fff3df" stroke-width="2"/></g>' +
    '<circle cx="202" cy="78" r="6" fill="#ffd98f" stroke="' + K + '" stroke-width="3"/></g>' + [58, 166].map(function (x) { return '<g class="roda" data-x="' + x + '"><circle cx="' + x + '" cy="100" r="20" fill="' + K + '"/><circle cx="' + x + '" cy="100" r="10" fill="#c68b52"/><path d="M' + (x - 10) + " 100h20M" + x + ' 90v20" stroke="' + K + '" stroke-width="3"/></g>'; }).join("") + "</svg></div>";
  var payung = '<svg class="payung" viewBox="0 0 240 150" style="width:240px;overflow:visible"><path d="M120 60V150" stroke="' + K + '" stroke-width="7" stroke-linecap="round"/><path d="M6 72Q14 6 120 6Q226 6 234 72Q215 58 196 72Q177 58 158 72Q139 58 120 72Q101 58 82 72Q63 58 44 72Q25 58 6 72Z" fill="#c68b52" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><path d="M82 72Q86 26 120 6Q154 26 158 72Q139 58 120 72Q101 58 82 72Z" fill="#fffaf0" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/></svg>';
  function bukit(c, h, a, n) { var d = "M0 " + H * 2 + "V" + h, w = 2400; for (var i = 0; i < n; i++) { var x = w / n; d += "q" + x / 2 + " " + (-a - (i * 37 % 5) * 9) + " " + x + " 0"; } return d + "V2000H0Z"; }
  function kata(t) { return e(t).split(/\s+/).map(function (w) { return "<w>" + w + "</w>"; }).join(" "); }

  function mulai(D) {
  var a = D.mulaiJalan.split("-"), start = new Date(+a[0], a[1] - 1, +a[2]), now = new Date();
  var hari = Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - start) / 864e5));
  var tgl = start.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  var nM = D.momen.length, nN = D.nginep.length, nS = D.senang.length, nD = D.sedih.length, nH = D.harapan.length, nF = D.favorit.foto.length;
  /* one slice of toast per photo; "ganti" keeps one slice whose picture changes while you scroll */
  function roti(m, i) {
    var f = [].concat(m.foto), buka = '" data-i="' + i + '" data-k="';
    if (m.ganti) return '<div class="roti' + buka + '0"><div class="foto tumpuk">' + f.map(function (x) { return '<img src="' + e(x) + '" alt="' + e(m.judul) + '">'; }).join("") + "</div></div>";
    return f.map(function (x, k) { return '<div class="roti' + (f.length > 1 ? " dua" : "") + buka + k + '">' + foto(x, m.judul) + "</div>"; }).join("");
  }
  function babak(id, tinggi, css, isi) { return '<section class="babak" id="' + id + '" style="height:' + tinggi + "svh;" + css + '"><div class="panggung">' + isi + "</div></section>"; }
  function balon(list, cls) { return list.map(function (t, i) { return '<div class="balon ' + cls + '" style="left:26px;right:26px;padding:1em .95em;--ekor:' + (i % 2 ? 74 : 26) + '%">' + e(t) + "</div>"; }).join(""); }

  app.innerHTML =
    babak("ketemu", 500, "--bg:#f7ead6", '<div class="tanah" style="--t:17%;--warna:#c68b52"></div><div class="teks judul"><h1 class="gede"><i>' + e(D.judul[0]) + '</i><i class="s">' + e(D.judul[1]) + '</i></h1><p>' + e(D.sampul) + '</p></div>' +
      '<div class="teks awal"><h2 class="gede">Awal kita jalan</h2><p style="font-size:1.35rem;font-weight:700;margin-top:10px">' + e(tgl) + '</p></div><div class="teks hari"><h2 class="gede">Sudah</h2><b class="gede">0</b><h2 class="gede">hari bareng</h2></div><div class="teks kisah"><p style="font-size:1.11em;font-weight:700">' + e(D.ceritaMulai) + "</p></div>" +
      '<div class="bingkai">' + foto(D.fotoSampul, "Pertama kali jalan") + '<b class="cap">' + e(tgl) + "</b></div>" + kopi() + susu() + '<div class="balon b1">' + e(D.sapaKopi) + '</div><div class="balon b2">' + e(D.sapaSusu) + "</div>" + hati() +
      '<svg class="panah" viewBox="0 0 30 40" fill="none" stroke="#2b160b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V35M4 24L15 35L26 24"/></svg>') +

    babak("dekat", (nM + 0.7) * 92 + 60, "--bg:#c68b52", '<div class="tanah" style="--t:9%;--warna:#7a4a2b"></div><div class="teks buka" style="top:9%"><h2 class="gede jd">Terus kita makin deket</h2><p>' + e(D.ceritaDekat) + "</p></div>" + D.momen.map(function (m, i) { return '<h3 class="bulan gede">' + e(m.bulan) + '</h3>' + roti(m, i) + '<div class="teks ket"><h3 class="gede">' + e(m.judul) + "</h3><p>" + e(m.cerita) + "</p></div>"; }).join("") +
      '<div class="pemanggang"><svg viewBox="0 0 300 172" style="overflow:visible"><path d="M40 164v8M260 164v8" stroke="' + K + '" stroke-width="14" stroke-linecap="round"/><g class="tuas"><path d="M286 62h18" stroke="' + K + '" stroke-width="16" stroke-linecap="round"/><path d="M288 62h15" stroke="#c68b52" stroke-width="8" stroke-linecap="round"/></g><path d="M10 164V52Q10 8 56 8H244Q290 8 290 52V164Z" fill="#fffaf0" stroke="' + K + '" stroke-width="4"/><path d="M10 164V134H290V164Z" fill="#7a4a2b" stroke="' + K + '" stroke-width="4"/><path d="M28 60Q28 26 58 25" fill="none" stroke="#ecd6b6" stroke-width="7" stroke-linecap="round"/><g class="muka" data-m="senang" transform="translate(150 78) scale(1.5)">' + wajah(0, 0, K) + "</g></svg></div>") +

    babak("nginep", (nN + 1) * 112, "--bg:#f0d6b1", '<svg class="bukit b0" style="width:2400px" preserveAspectRatio="none"></svg><svg class="bukit b1" style="width:2400px" preserveAspectRatio="none"></svg><div class="teks jdl"><h2 class="gede jd">Pernah nginep di mana aja</h2></div>' + D.nginep.map(function (n, i) {
      return '<div class="halte"><div class="di pegas">' + foto(n.foto, "Foto " + n.tempat) + '<svg viewBox="0 0 54 46" fill="none" stroke="' + K + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M27 0L46 6L8 15L46 24L8 33L46 42"/></svg></div>' + rumah(i).replace('class="rumah"', 'class="di rumah"') + '</div><div class="teks nm"><h3 class="kota gede' + (n.tempat.length > 12 ? " panjang" : "") + '">' + e(n.tempat) + '</h3><p><b>' + e([n.kota, n.kapan].filter(Boolean).join(", ")) + "</b>" + (n.cerita ? "<br>" + e(n.cerita) : "") + "</p></div>";
    }).join("") + '<div class="tanah" style="--t:112px;--warna:#3b2114"></div><svg class="garis" style="left:0;bottom:30px;width:100%;height:6px"><path d="M-80 3H700" stroke="#f0d6b1" stroke-width="5" stroke-dasharray="34 26"/></svg>' + mobil) +

    babak("dimsum", nF * 125 + 40, "--bg:#8f5430;--fg:#fffaf0", '<div class="tanah" style="--t:9%;--warna:#3b2114"></div><div class="teks" style="top:5%"><h2 class="gede jd">' + e(D.favorit.judul) + '</h2></div><div class="kukus kb"><svg viewBox="0 0 260 190"><ellipse cx="130" cy="98" rx="119" ry="21" fill="#3b2114" stroke="' + K + '" stroke-width="4"/></svg></div>' + D.favorit.foto.map(function (f) { return '<div class="saji">' + foto(f[0], f[1]) + '</div><div class="teks sebut gede">' + e(f[1]) + "</div>"; }).join("") +
      '<div class="kukus kd"><svg viewBox="0 0 260 190">' + [62, 130, 198].map(function (x, i) { return '<g class="ds" data-m="senang" data-x="' + x + '"><path d="M-34 34Q-40 -2 -17 -13Q-14 -26 -6 -18Q0 -30 6 -18Q14 -26 17 -13Q40 -2 34 34Z" fill="' + ["#fffaf0", "#f7dfb4", "#fffaf0"][i] + '" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><g transform="scale(.72)">' + wajah(0, 8, K) + "</g></g>"; }).join("") +
      '<path d="M10 98Q130 140 250 98V172Q250 187 235 187H25Q10 187 10 172Z" fill="#e3b577" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><path d="M12 116Q130 158 248 116M12 164Q130 178 248 164" fill="none" stroke="#a8652f" stroke-width="5"/><path d="M44 128V166M88 138V171M130 141V172M172 138V171M216 128V166" stroke="#c68b52" stroke-width="4" stroke-linecap="round"/></svg></div><div class="kukus kt"><svg viewBox="0 0 260 62"><path d="M118 12Q118 3 130 3T142 12V18H118Z" fill="#a8652f" stroke="' + K + '" stroke-width="4"/><path d="M8 44Q60 14 130 14T252 44V50Q252 58 244 58H16Q8 58 8 50Z" fill="#e3b577" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><path d="M30 42Q130 14 230 42M70 53L96 22M190 53L164 22M130 54V18" fill="none" stroke="#a8652f" stroke-width="3.500"/></svg></div>') +

    babak("senang", nS * 88 + 70, "--bg:#fffaf0", '<div class="tanah" style="--t:15%;--warna:#e3c19a"></div><div class="teks" style="top:7%"><h2 class="gede jd">Yang bikin seneng</h2></div>' + hati("h0") + hati("h1") + hati("h2") + balon(D.senang, "n") + kopi() + susu()) +

    babak("sedih", nD * 88 + 215, "--bg:#fffaf0", '<svg class="tumpah" viewBox="0 0 390 900" preserveAspectRatio="none"><path d="M0 -400H390V770Q376 850 356 780T318 800Q296 900 276 790T236 770Q216 830 200 780T156 800Q134 890 114 790T72 776Q54 860 36 790T0 780Z" fill="#3b2114"/></svg>' + '<div class="hujan"></div>'.repeat(26) + '<div class="tanah" style="--t:15%;--warna:#2b160b"></div><div class="teks" style="top:7%;color:#fffaf0"><h2 class="gede jd">Ada sedihnya juga</h2></div>' + balon(D.sedih, "n") + '<div class="teks baikan" style="color:#fffaf0"><p style="font-size:1.36em;font-weight:700;line-height:1.300">' + e(D.baikan) + "</p></div>" + payung + kopi() + susu() + hati()) +

    '<section class="babak surat" id="surat" style="--bg:#f7ead6"><h2 class="gede">Makasih yaa, biii</h2>' + D.surat.map(function (p) { return "<p>" + kata(p) + "</p>"; }).join("") + '<p class="ttd gede">' + e(D.dari) + '</p><div class="peluk">' + kopi() + susu() + hati() + "</div></section>" +

    babak("harapan", nH * 95 + 70, "--bg:#c68b52", '<div class="tanah" style="--t:9%;--warna:#7a4a2b"></div><div class="teks" style="top:7%;color:#2b160b"><h2 class="gede jd">Semoga di 2027</h2></div>' + D.harapan.map(function (h) { return '<div class="gula gede"><span>' + e(h) + "</span></div>"; }).join("") +
      '<div class="gelas ch" data-m="senang"><svg viewBox="0 0 200 190"><defs><clipPath id="gl"><path d="M12 8H188L170 168Q168 184 152 184H48Q32 184 30 168Z"/></clipPath></defs><path d="M12 8H188L170 168Q168 184 152 184H48Q32 184 30 168Z" fill="#fff3df" opacity=".55"/><g clip-path="url(#gl)"><path class="isi" d="M-200 0Q-150 -14 -100 0T0 0T100 0T200 0T300 0T400 0V260H-200Z" fill="#7a4a2b"/></g><path d="M12 8H188L170 168Q168 184 152 184H48Q32 184 30 168Z" fill="none" stroke="' + K + '" stroke-width="5" stroke-linejoin="round"/><path d="M30 30L42 140" stroke="#fffaf0" stroke-width="7" stroke-linecap="round" opacity=".8"/>' + wajah(100, 112, K) + "</svg></div>") +

    babak("tahun", 460, "--bg:#c68b52;--fg:#fffaf0", '<div class="lautan"></div><div class="latte"><svg viewBox="0 0 300 280"><g fill="none" stroke="#fff3df" stroke-linejoin="round" stroke-linecap="round"><path class="lh" d="M150 252C40 178 12 122 24 74C40 12 118 8 150 70C182 8 260 12 276 74C288 122 260 178 150 252Z" stroke-width="17"/><path class="lh" d="M150 214C74 160 52 120 60 86C71 46 124 46 150 94C176 46 229 46 240 86C248 120 226 160 150 214Z" stroke-width="15"/><path class="lh" d="M150 176C106 144 92 118 98 98C106 76 134 82 150 116C166 82 194 76 202 98C208 118 194 144 150 176Z" fill="#fff3df" stroke-width="6"/></g></svg></div>' +
      D.akhir.map(function (f) { return foto(f, "Foto kita").replace('class="foto"', 'class="foto kecil"'); }).join("") + ('<svg class="tabur" viewBox="0 0 74 66" width="30"><path d="' + HATI + '" fill="#4b8fd6" stroke="#2b160b" stroke-width="4" stroke-linejoin="round"/></svg><svg class="tabur" viewBox="0 0 74 66" width="24"><path d="' + HATI + '" fill="#9cc6ee" stroke="#2b160b" stroke-width="4" stroke-linejoin="round"/></svg>').repeat(9) + '<div class="teks tahun gede"></div><div class="teks ucap"><h2 class="gede">' + e(D.salam[0]) + "<br>" + e(D.salam[1]) + "</h2><p>" + e(D.penutup) + '</p><p style="font-weight:700">' + e(D.dariAkhir) + '</p><p class="gede" style="font-size:1.36em">' + e(D.cinta) + "</p></div>" +
      kopi() + susu() + biru());

  /* ---------- motion helpers ---------- */
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function sg(p, x, y) { return cl((p - x) / (y - x)); }
  function io(t) { return t * t * (3 - 2 * t); }
  function out(t) { return 1 - Math.pow(1 - t, 3); }
  function back(t) { var s = 1.9; t -= 1; return t * t * ((s + 1) * t + s) + 1; }
  function mix(x, y, t) { return x + (y - x) * t; }
  function T(el, x, y, r, sx, sy) { el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (r || 0).toFixed(2) + "deg) scale(" + (sx == null ? 1 : sx).toFixed(3) + "," + (sy == null ? sx == null ? 1 : sx : sy).toFixed(3) + ")"; }
  function O(el, o) { el.style.opacity = o; el.style.visibility = o < 0.01 ? "hidden" : "visible"; }
  function mood(c, m) { if (c.dataset.m !== m) c.dataset.m = m; }
  /* a walking step per 46px travelled; x is the left edge, y is height above the ground line */
  function chr(c, x, y, step, r, sx, sy, flip) {
    var g = c._g || (c._g = +getComputedStyle(c).width.replace("px", "")), s = Math.sin(step);
    T(c, x, -y - Math.abs(s) * 7, (r || 0) + s * 3, (flip ? -1 : 1) * (sx || 1), sy || 1);
    [[".k0", 45, 118, s * 26], [".k1", 70, 118, -s * 26], [".t0", 26, 86, c._t0 || s * -18], [".t1", 94, 86, c._t1 || s * 18]].forEach(function (j) { var n = c["_" + j[0]] || (c["_" + j[0]] = $(j[0], c)); if (n) n.setAttribute("transform", "rotate(" + j[3].toFixed(1) + " " + j[1] + " " + j[2] + ")"); });
  }
  function gnd(f) { return H * f - 5; }
  /* long stories get smaller letters instead of running into the drawing */
  function muat(sel, awal, ruang) { $$(sel).forEach(function (n) { var f = awal; n.style.fontSize = f + "px"; while (n.offsetHeight > ruang && f > 12.5) { f *= 0.96; n.style.fontSize = f + "px"; } }); }
  function layout() {
    W = app.clientWidth; H = $(".panggung").clientHeight;
    $("#ketemu .judul").style.top = H * 0.09 + "px";
    $$("#ketemu .awal").forEach(function (n) { n.style.top = H * 0.1 + "px"; }); $("#ketemu .hari").style.top = H * 0.1 + "px"; $("#ketemu .kisah").style.top = H * 0.07 + "px";
    var bk = $("#ketemu .bingkai"), sw = Math.min(W * 0.84, H * 0.43), s = sw * 0.75; bk.style.width = sw + "px"; bk.style.height = s + "px"; bk.style.marginLeft = -sw / 2 + "px"; bk.firstChild.style.height = "100%";
    var r = Math.min(W * 0.62, H * 0.355); $("#dekat").style.setProperty("--b", r + "px");
    $$("#dekat .bulan").forEach(function (n) { n.style.top = H * 0.035 + "px"; }); $$("#dekat .ket").forEach(function (n) { n.style.top = H * 0.035 + Math.min(W * 0.125, 58) + r * 1.08 + 26 + "px"; });
    $("#nginep").style.setProperty("--r", Math.min(W * 0.52, H * 0.29) + "px");
    $$("#nginep .nm, #nginep .jdl").forEach(function (n) { n.style.top = H * 0.05 + "px"; });
    $$("#nginep .rumah").forEach(function (n) { n.style.bottom = "106px"; }); $$("#nginep .pegas").forEach(function (n) { n.style.bottom = "196px"; n.style.marginLeft = -Math.min(W * 0.52, H * 0.29) / 2 + "px"; });
    [["b0", "#e3bd8c", 0.5, 90, 7], ["b1", "#c68b52", 0.68, 60, 10]].forEach(function (b) { var n = $("#nginep ." + b[0]); n.setAttribute("viewBox", "0 0 2400 " + H); n.innerHTML = '<path d="' + bukit(b[1], H * b[2], b[3], b[4]) + '" fill="' + b[1] + '"/>'; });
    $$("#senang .balon").forEach(function (n) { n.style.bottom = H * 0.15 + 186 + "px"; }); $$("#sedih .balon").forEach(function (n) { n.style.bottom = H * 0.15 + 226 + "px"; }); $("#sedih .baikan").style.top = H * 0.12 + "px";
    $$("#senang .ch, #sedih .ch, #ketemu .ch").forEach(function (n) { n._g = 0; });
    $("#harapan .gelas").style.bottom = H * 0.09 - 8 + "px"; $$("#harapan .gula").forEach(function (n) { n.style.top = H * 0.27 + "px"; });
    $("#tahun .latte").style.top = H * 0.14 + "px"; $("#tahun .tahun").style.top = H * 0.09 + "px"; $("#tahun .ucap").style.top = H * 0.09 + Math.min(W * 0.38, 176) + 14 + "px";
    var ds = $("#dimsum"), bw = Math.min(W * 0.66, H * 0.36), rs1 = Math.min(W * 0.62, H * 0.345), jd = $(".jd", ds), py = H * 0.05 + jd.offsetHeight + bw * 0.24 + 4;
    ds.style.setProperty("--k", bw + "px"); ds.style.setProperty("--r", rs1 + "px"); ds._bw = bw; ds._r = rs1; ds._py = py; ds._rim = H * 0.93 - bw * (190 - 98) / 260;
    $$(".kb, .kd", ds).forEach(function (n) { n.style.bottom = H * 0.07 + "px"; }); $$(".sebut", ds).forEach(function (n) { n.style.top = py + rs1 + 12 + "px"; });
    var rn = Math.min(W * 0.52, H * 0.29), jb = function (id) { var h = $(id + " .jd"); return h.parentNode.offsetTop + h.offsetHeight; };
    muat("#ketemu .kisah", 17.6, H * 0.93 - gnd(0.17) - 178 - s - 16);
    muat("#dekat .ket", 17.6, H - $("#dekat .pemanggang").offsetHeight - $("#dekat .ket").offsetTop - 2);
    muat("#nginep .nm", 17.6, H * 0.95 - 242 - rn - 18);
    muat("#senang .balon", 23.2, H * 0.85 - 186 - jb("#senang") - 12); muat("#sedih .balon", 23.2, H * 0.85 - 226 - jb("#sedih") - 12);
    muat("#sedih .baikan", 17.6, H * 0.88 - gnd(0.15) - 304);
    muat("#harapan .gula", 26, H * 0.64 - $("#harapan .gelas").offsetHeight + 6);
    muat("#tahun .ucap", 17.6, H - $("#tahun .ucap").offsetTop - 250);
    $$("w").forEach(function (w) { w._y = w.getBoundingClientRect().top + scrollY; });
    adegan.forEach(function (s) { s.top = s.el.getBoundingClientRect().top + scrollY; s.h = s.el.offsetHeight; });
  }

  /* ---------- scenes: each gets its own progress 0..1 ---------- */
  function S(id, fn) { var el = document.getElementById(id); return { el: el, q: function (s) { return $(s, el); }, a: function (s) { return $$(s, el); }, fn: fn }; }
  var CW = 104;
  var adegan = [
    S("ketemu", function (p, c, t) {
      var k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), g = gnd(0.17), j = io(sg(p, 0.05, 0.34)), mid = W / 2;
      var big = mix(1.32, 1, sg(p, 0.03, 0.14)), hit = Math.sin(sg(p, 0.34, 0.4) * Math.PI), xk = mix(W * 0.05, mid - CW + 6, j), xs = mix(W * 0.95 - CW, mid - 6, j), end = sg(p, 0.6, 0.68);
      k._t1 = 0; s._t0 = 60 * Math.sin(sg(p, 0.19, 0.27) * 9);
      chr(k, xk - end * 14, g, j * 22, -hit * 10, big * (1 - hit * 0.2), big * (1 + hit * 0.1)); chr(s, xs + end * 14, g, j * 22 + 1, hit * 10, big * (1 - hit * 0.2), big * (1 + hit * 0.1));
      mood(k, p > 0.37 ? "cinta" : "senang"); mood(s, p > 0.37 ? "cinta" : p > 0.2 ? "riang" : "senang");
      var o = sg(p, 0.04, 0.13); T(c.q(".judul"), 0, -o * H * 0.5, 0, 1 - o * 0.1); O(c.q(".judul"), 1 - sg(p, 0.08, 0.13)); O(c.q(".panah"), 1 - sg(p, 0, 0.03)); c.q(".panah").style.transform = "translateY(" + (calm ? 0 : Math.sin(t / 260) * 5) + "px)";
      var y = -g - 172; [[".b1", 0.13, 0.32, xk + CW / 2], [".b2", 0.2, 0.34, xs + CW / 2]].forEach(function (b, i) { var n = c.q(b[0]), v = back(sg(p, b[1], b[1] + 0.04)) * (1 - sg(p, b[2] - 0.02, b[2])), w = n.offsetWidth, x = Math.max(12, Math.min(W - w - 12, b[3] - w / 2)); n.style.bottom = 0; n.style.setProperty("--ekor", b[3] - x + "px"); T(n, x, y - i * 8, 0, Math.max(0, v)); O(n, v > 0.02 ? 1 : 0); });
      var h = c.q(".hati"), hv = back(sg(p, 0.35, 0.41)); h.style.bottom = 0; h.style.left = mid - 37 + "px"; T(h, 0, -g - 150 - sg(p, 0.36, 0.44) * 26 + end * 40, Math.sin(p * 60) * 7, Math.max(0, hv) * (1 - end)); O(h, hv > 0.02 ? 1 : 0);
      function show(sel, x, y1, z, w) { var n = c.q(sel), i = sg(p, x, y1), q = z ? sg(p, z, w) : 0; T(n, 0, (1 - out(i)) * 40 - q * 50, 0, mix(0.9, 1, out(i))); O(n, i * (1 - q)); }
      show(".awal", 0.38, 0.43, 0.49, 0.52); show(".hari", 0.52, 0.56, 0.68, 0.71); show(".kisah", 0.74, 0.8);
      var num = Math.round(hari * out(sg(p, 0.52, 0.6))).toLocaleString("id-ID"), b = c.q(".hari b"); if (b.textContent !== num) b.textContent = num;
      /* the photo jumps out of the coffee */
      var f = c.q(".bingkai"), u = sg(p, 0.7, 0.8), v = back(u), hh = f.offsetHeight; f.style.bottom = 0; T(f, mix(-CW / 2, 0, u), mix(-g - 70, -g - 178, v) - Math.sin(u * Math.PI) * 60, mix(-50, -3 + Math.sin(p * 40) * 1.5, u), mix(0.06, 1, Math.min(1.04, v))); O(f, u > 0 ? 1 : 0);
      if (u > 0) { mood(k, "riang"); mood(s, "riang"); }
    }),

    S("dekat", function (p, c) {
      var mon = c.m || (c.m = c.a(".bulan")), brd = c.b || (c.b = c.a(".roti")), txt = c.x || (c.x = c.a(".ket")), oven = c.o || (c.o = c.q(".pemanggang")), q = p * (nM + 0.7) - 0.7, R = Math.min(W * 0.62, H * 0.355), topY = H * 0.035 + Math.min(W * 0.125, 58) + 10, hide = H - oven.offsetHeight + 34, sq = 0, lever = 0, mm = "senang";
      mon.forEach(function (m, i) {
        var u = q - i, load = sg(u, 0, 0.12);
        if (u >= 0 && u < 1.001) { lever = u < 0.14 ? load : 1 - sg(u, 0.14, 0.17); sq = u < 0.14 ? load * 0.1 + Math.sin(u * 210) * 0.006 : -Math.sin(sg(u, 0.14, 0.3) * Math.PI * 2) * 0.09; mm = u > 0.14 && u < 0.8 ? "riang" : "senang"; }
        var a1 = back(sg(u, 0.24, 0.38)), z = i === nM - 1 ? 0 : sg(u, 0.84, 0.92); T(m, 0, -z * 30, 0, Math.max(0, a1)); O(m, (a1 > 0.02 ? 1 : 0) * (1 - z));
        var a2 = out(sg(u, 0.3, 0.44)); T(txt[i], 0, (1 - a2) * 30, 0); O(txt[i], a2 * (1 - z));
      });
      brd.forEach(function (r) {
        var i = +r.dataset.i, k = +r.dataset.k, two = r.classList.contains("dua"), u = q - i, pop = sg(u, 0.14 + k * 0.05, 0.36 + k * 0.05), off = i === nM - 1 ? 0 : sg(u, 0.86, 1), sd = two ? (k ? 1 : -1) : i % 2 ? 1 : -1, b = back(pop);
        T(r, (two ? sd * mix(0.13, 0.375, pop) * R : 0) + off * sd * W * 0.55, mix(hide, topY + (two ? (k ? 0.27 : 0.02) * R : 0), b) - off * H * 0.75, mix(0, sd * (two ? 4 : 3), pop) + (pop > 0 && pop < 1 ? Math.sin(pop * Math.PI) * sd * -12 : 0) + off * sd * 40); O(r, u > 0 && off < 1 ? 1 : 0);
        var g = r._g || (r._g = $$(".tumpuk img", r)); if (g.length) { var n = Math.min(g.length - 1, Math.floor(sg(u, 0.24, 0.86) * g.length)); g.forEach(function (x, y) { x.style.visibility = y === n && u > 0 && off < 1 ? "visible" : "hidden"; }); }
      });
      var bz = sg(q, -0.12, 0.04); T(c.q(".buka"), 0, -bz * 40); O(c.q(".buka"), 1 - bz);
      T(oven, 0, 0, 0, 1 + sq, 1 - sq); c.q(".tuas").setAttribute("transform", "translate(0 " + lever * 52 + ")"); mood(c.q(".pemanggang .muka"), mm);
    }),

    /* the photo rises out of the steamer wearing the lid as a hat */
    S("dimsum", function (p, c) {
      var d = c.el, q = p * nF, A = c.n || (c.n = c.a(".saji")), X = c.x || (c.x = c.a(".sebut")), up = 0, wob = 0, r = d._r, lh = d._bw * 62 / 260;
      A.forEach(function (n, i) {
        var u = q - i, v = sg(u, 0.12, 0.36), dn = i === nF - 1 ? 0 : sg(u, 0.84, 0.98), b = back(v) * (1 - io(dn)), on = v > 0 && dn < 1;
        if (on) { up = b; wob = Math.sin(u * 26) * 5 * (1 - sg(u, 0.3, 0.6)); }
        T(n, 0, mix(d._rim - r * 0.35, d._py, b), wob * 0.6, mix(0.3, 1, Math.min(1.04, b))); O(n, on ? 1 : 0);
        var o = sg(u, 0.34, 0.46) * (1 - sg(dn, 0, 0.4)); T(X[i], 0, (1 - out(o)) * 22, 0); O(X[i], o);
      });
      T(c.q(".kt"), 0, mix(d._rim - lh * 0.82, d._py - lh + 6, up), wob);
      c.a(".ds").forEach(function (g, i) { var h = Math.min(1, Math.max(0, up)); g.setAttribute("transform", "translate(" + g.dataset.x + " " + (mix(112, 74, h) - Math.abs(Math.sin(q * 12 + i * 1.1)) * 11 * h) + ")"); mood(g, h > 0.5 ? "riang" : "senang"); });
    }),

    S("nginep", function (p, c, t) {
      var q = p * (nN + 1), i = Math.floor(q), u = q - i, pos = i + (i >= nN ? 0 : io(sg(u, 0.32, 0.98))) , hs = c.h1 || (c.h1 = c.a(".halte")), nm = c.n || (c.n = c.a(".nm")), gap = Math.max(W * 1.05, 330), road = pos * gap;
      if (q < 1) pos = io(sg(q, 0.35, 0.98)); pos = Math.min(nN, pos); road = pos * gap;
      var j = 1 - sg(q, 0.45, 0.65); T(c.q(".jdl"), (1 - j) * -60, 0, 0); O(c.q(".jdl"), j);
      hs.forEach(function (h, n) {
        T(h, (n + 1 - pos) * gap, 0); O(h, Math.abs(n + 1 - pos) < 1.05 ? 1 : 0);
        var d = q - (n + 1), last = n === nN - 1;
        /* arrive just before the unit starts, hold, then fold back in before leaving */
        var up = sg(d, -0.06, 0.12), dn = last ? 0 : sg(d, 0.2, 0.34); if (last) up = sg(q, nN - 0.06, nN + 0.12);
        var v = back(up) * (1 - dn), f = h.querySelector(".pegas"); f.style.transform = "translateY(" + (1 - v) * 90 + "px) rotate(" + (Math.sin(d * 34) * 7 * (1 - sg(d, 0, 0.3)) * (up > 0 ? 1 : 0)).toFixed(2) + "deg) scale(" + Math.max(0.02, 0.1 + v * 0.9).toFixed(3) + ")"; O(f, v > 0.02 ? 1 : 0);
        h.querySelector(".atap").setAttribute("transform", "rotate(" + (116 * out(up) * (1 - dn)).toFixed(1) + " 200 60)");
        var o = sg(d, -0.04, 0.08) * (1 - dn); T(nm[n], 0, (1 - out(o)) * 24, 0); O(nm[n], o);
      });
      T(c.q(".b0"), -road * 0.16 % 1600, 0); T(c.q(".b1"), -road * 0.36 % 1600, 0); T(c.q(".garis"), -(road % 60), 0);
      T(c.q(".mobil"), mix(-W * 0.9, 0, out(sg(q, 0.05, 0.35))), Math.sin(road / 14) * 1.600 - 2, Math.sin(road / 23) * 1.100);
      c.a(".roda").forEach(function (w) { w.setAttribute("transform", "rotate(" + (road + sg(q, 0.05, 0.35) * W) * 2.6 % 360 + " " + w.dataset.x + " 100)"); });
    }),

    S("senang", function (p, c) {
      var q = p * (nS + 0.55) - 0.35, g = gnd(0.15), k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), A = c.n || (c.n = c.a(".n")), lead = Math.max(0, Math.floor(q)) % 2;
      A.forEach(function (n, i) { var u = q - i, v = back(sg(u, 0, 0.18)), z = i === nS - 1 ? 0 : sg(u, 0.88, 1); T(n, 0, -z * H * 0.5, Math.sin(u * 9) * 1.300 + z * (i % 2 ? 12 : -12), Math.max(0, v) * (1 - z * 0.3)); O(n, v > 0.02 ? 1 - z : 0); });
      var ph = p * nS * 11, j1 = Math.abs(Math.sin(ph)), j2 = Math.abs(Math.sin(ph + 1.57)); k._t0 = 70 * j1; s._t0 = 60 * j2; s._t1 = -60 * j2;
      chr(k, W * 0.13, g + j1 * 34, 0, 0, 1.12 - j1 * 0.06, 1 + j1 * 0.14); chr(s, W * 0.87 - CW, g + j2 * 34, 0, 0, 1.12 - j2 * 0.06, 1 + j2 * 0.14); mood(k, "riang"); mood(s, "riang");
      [0, 1, 2].forEach(function (i) { var h = c.q(".h" + i), v = (p * 3.4 + i / 3) % 1; h.style.bottom = 0; h.style.left = W * [0.2, 0.5, 0.74][i] - 37 + "px"; T(h, Math.sin(v * 9 + i) * 14, -g - 40 - v * H * 0.45, Math.sin(v * 12) * 14, 0.26 + 0.3 * Math.sin(v * Math.PI)); O(h, Math.min(1, Math.sin(v * Math.PI) * 3) * (i === 1 ? 0.0 : 1)); });
    }),

    S("sedih", function (p, c) {
      var tot = nD + 1.75, q = p * tot, spill = sg(q, 0, 0.42), g = gnd(0.15), k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), A = c.n || (c.n = c.a(".n")), R = c.r || (c.r = c.a(".hujan"));
      T(c.q(".tumpah"), 0, mix(-H * 1.3, 0, spill)); var w = q - 0.5, fin = q - nD - 0.5, near = io(sg(fin, 0.08, 0.5)), dry = sg(fin, 0.55, 0.9);
      R.forEach(function (r, i) { var v = (p * (7 + i % 4) + i * 0.618) % 1; T(r, (i * 0.381966 % 1) * W, v * H * 0.86, 0); O(r, sg(spill, 0.6, 1) * (1 - dry) * 0.75); });
      A.forEach(function (n, i) { var u = w - i, v = back(sg(u, 0, 0.18)), z = sg(u, 0.86, 1); T(n, 0, z * 30, Math.sin(u * 5) * 0.8, Math.max(0, v) * (1 - z)); O(n, v > 0.02 && z < 1 ? 1 : 0); });
      var xk = mix(W * 0.05, W / 2 - CW + 8, near), xs = mix(W * 0.95 - CW, W / 2 - 8, near); s._t0 = near > 0.5 ? 50 : 0;
      chr(k, xk, g, near * 9, mix(-5, 0, near)); chr(s, xs, g, near * 9, mix(5, 0, near)); var m = near > 0.95 ? "cinta" : "sedih"; mood(k, m); mood(s, m);
      var y = c.q(".payung"); y.style.bottom = 0; T(y, Math.min(xs + CW / 2 - 120, W - 226) * (1 - near) + (W / 2 - 120) * near, -g - 64 - near * 14, mix(6, -3, near)); O(y, sg(spill, 0.8, 1));
      var b = c.q(".baikan"), o = sg(fin, 0.42, 0.62); T(b, 0, (1 - out(o)) * 26); O(b, o); O(c.q("h2").parentNode, sg(spill, 0.5, 0.9) * (1 - sg(fin, -0.05, 0.1)));
      var h = c.q(".hati"), hv = back(sg(fin, 0.62, 0.8)); h.style.bottom = 0; h.style.left = W / 2 - 37 + "px"; T(h, 0, -g - 236, Math.sin(p * 80) * 6, Math.max(0, hv) * 0.8); O(h, hv > 0.02 ? 1 : 0);
    }),

    S("surat", function (p, c, t, y) {
      (c.w || (c.w = c.a("w"))).forEach(function (w) { w.classList.toggle("y", w._y < y + H * 0.74); });
      var box = c.q(".peluk"), r = sg(y + H, c.top + c.h - 250, c.top + c.h + H * 0.1), k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), j = io(sg(r, 0, 0.7)), hug = sg(r, 0.6, 0.85);
      chr(k, mix(-CW, W / 2 - CW + 14, j), -6, j * 16, hug * 7); chr(s, mix(W, W / 2 - 14, j), -6, j * 16, -hug * 7); k.dataset.m = s.dataset.m = hug > 0 ? "cinta" : "riang";
      var h = $(".hati", box), v = back(sg(r, 0.75, 0.95)); h.style.position = "absolute"; h.style.bottom = "150px"; h.style.left = W / 2 - 37 + "px"; T(h, 0, 0, Math.sin(p * 90) * 6, Math.max(0, v)); O(h, v > 0.02 ? 1 : 0);
    }),

    S("harapan", function (p, c) {
      var q = p * (nH + 0.3) - 0.15, A = c.n || (c.n = c.a(".gula")), g = c.g || (c.g = c.q(".gelas")), gh = g.offsetHeight, gy = H * 0.91 + 8 - gh, lvl = 0, sq = 0;
      A.forEach(function (n, i) {
        var u = q - i, a = back(sg(u, 0, 0.2)), f = sg(u, 0.66, 0.9), h = n.offsetHeight, y0 = H * 0.27, target = gy + gh * 0.45 - (y0 + h / 2);
        T(n, 0, mix(-H * 0.6, 0, Math.min(1.05, a)) + f * f * target - Math.sin(Math.min(1, f * 2.500) * Math.PI) * 26, mix(i % 2 ? 9 : -9, 0, cl(a)) + f * 300, mix(1, 0.13, out(f)));
        O(n, u > 0 && f < 0.97 ? 1 : 0); n.firstChild.style.opacity = 1 - sg(f, 0.15, 0.45);
        lvl += io(sg(u, 0.86, 1)); var b = sg(u, 0.86, 1.08); if (b > 0 && b < 1) sq = Math.sin(b * Math.PI * 3) * 0.07 * (1 - b);
      });
      T(g, 0, 0, 0, 1 + sq, 1 - sq); mood(g, sq || lvl >= nH ? "riang" : "senang"); var k = lvl / nH, is = c.i || (c.i = c.q(".isi"));
      is.setAttribute("transform", "translate(" + (p * 900 % 200) + " " + mix(150, 26, k) + ")"); is.setAttribute("fill", "rgb(" + [mix(172, 226, k), mix(116, 186, k), mix(70, 138, k)].map(Math.round) + ")");
    }),

    S("tahun", function (p, c, t) {
      var g = -6, cup = c.q(".lautan"), k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), cy = H * 0.14 + c.q(".latte").offsetHeight / 2;
      cup.style.top = cy + "px"; T(cup, 0, mix(H * 0.4, 0, out(sg(p, 0, 0.14))), 0, mix(0, 1, out(sg(p, 0, 0.1))) * mix(3, Math.hypot(W, H) / 38, io(sg(p, 0.06, 0.24))));
      c.a(".lh").forEach(function (l, i) { var L = l._l || (l._l = l.getTotalLength()), v = io(sg(p, 0.16 + i * 0.05, 0.3 + i * 0.05)); l.style.strokeDasharray = L; l.style.strokeDashoffset = L * (1 - v); l.style.strokeOpacity = v > 0 ? 1 : 0; if (i === 2) l.style.fillOpacity = sg(p, 0.36, 0.4); });
      var go = io(sg(p, 0.66, 0.76)), la = c.q(".latte"); T(la, 0, 0, 0, 1 + go * 0.5); O(la, 1 - go);
      /* every photo of the year jumps out of the cup and sits round the heart */
      var A = c.n || (c.n = c.a(".kecil")), rx = Math.min(W / 2 - 52, 178), ry = Math.min(H * 0.285, 250);
      A.forEach(function (f, i) { var v = sg(p, 0.38 + i * 0.022, 0.48 + i * 0.022), b = back(v), an = -Math.PI / 2 + (i + 0.5) / A.length * Math.PI * 2, dr = sg(p, 0.64 + i * 0.008, 0.76 + i * 0.008); f.style.position = "absolute"; T(f, Math.cos(an) * rx * b, cy + Math.sin(an) * ry * b + H * 0.05 * b + dr * dr * H * 1.2, (i % 2 ? 7 : -7) * b + (1 - v) * 200 + dr * 90, Math.max(0.01, b)); O(f, v > 0 && dr < 1 ? 1 : 0); });
      var yr = c.q(".tahun"), n = sg(p, 0.76, 0.86), tx = n > 0.45 ? "2027" : "2026", sp = Math.abs(Math.cos(n * Math.PI)); if (yr.textContent !== tx) yr.textContent = tx; var a1 = back(sg(p, 0.7, 0.77)); T(yr, 0, 0, 0, Math.max(0, a1) * (n > 0 && n < 1 ? 1.06 : 1), Math.max(0, a1) * Math.max(0.05, sp)); O(yr, a1 > 0.02 ? 1 : 0);
      var u = c.q(".ucap"), o = out(sg(p, 0.86, 0.94)); T(u, 0, (1 - o) * 30); O(u, o);
      var j = io(sg(p, 0.72, 0.9)), kiss = sg(p, 0.92, 0.98); s._t0 = s._t1 = 0; chr(k, mix(-CW * 1.4, W / 2 - CW * 1.02, j), g, j * 14, kiss * 9, 1.12, 1.12); chr(s, mix(W + 30, W / 2 + CW * 0.02, j), g, j * 14, -kiss * 9, 1.12, 1.12); mood(k, kiss > 0 ? "cinta" : "riang"); mood(s, kiss > 0 ? "cinta" : "riang");
      var h = c.q(".hati"), hv = back(sg(p, 0.94, 1)); h.style.bottom = 0; h.style.left = W / 2 - 37 + "px"; T(h, 0, -172 - (calm ? 0 : Math.sin(t / 380) * 5), 0, Math.max(0, hv)); O(h, hv > 0.02 ? 1 : 0);
      (c.t || (c.t = c.a(".tabur"))).forEach(function (m, i) { var v = (p * 5 + i * 0.618 + (calm ? 0 : t / 9000 * (0.7 + i % 3 * 0.25))) % 1, e1 = i * 0.381966 % 1, x = (e1 < 0.5 ? e1 * 0.18 : 0.9 + (e1 - 0.5) * 0.2) * W; T(m, x - 6 + Math.sin(v * 8 + i) * 10, v * (H + 60) - 40, v * 500 + i * 40, 0.7 + i % 3 * 0.18); O(m, sg(p, 0.78, 0.86) * 0.9); });
    })
  ];

  /* ---------- the only control is scrolling ---------- */
  var cur = scrollY, busy = false, was = 0;
  function draw(t) {
    var to = scrollY, dt = Math.min(200, t - was); was = t; cur += (to - cur) * (calm ? 1 : 1 - Math.exp(-dt / 75)); if (Math.abs(to - cur) < 0.4) cur = to;
    var live = false;
    adegan.forEach(function (s) {
      if (cur > s.top + s.h + 60 || cur + H < s.top - 60) { if (s.on === false) return; s.on = false; } else s.on = true;
      s.fn(s.el.id === "surat" ? cl((cur + H - s.top) / (s.h + H)) : cl((cur - s.top) / (s.h - H)), s, t, cur);
      if (s.on && (s.el.id === "ketemu" && cur < H * 0.4 || s.el.id === "tahun")) live = true;
    });
    if (cur !== to || live && !calm) requestAnimationFrame(draw); else busy = false;
  }
  function wake() { if (!busy) { busy = true; was = performance.now(); requestAnimationFrame(draw); } }
  function reset() { layout(); adegan.forEach(function (s) { s.on = true; }); wake(); }
  addEventListener("scroll", wake, { passive: true });
  var lw = 0, lh = 0; function rs() { var w = app.clientWidth, h = $(".panggung").clientHeight; if (w !== lw || h !== lh) { lw = w; lh = h; reset(); } } addEventListener("resize", rs); rs();
  addEventListener("load", reset); if (document.fonts) document.fonts.ready.then(reset);
  }

  /* ---------- the door: everything personal stays encrypted until the right words are typed ---------- */
  var berkas = fetch("isi.enc?v=10").then(function (r) { if (!r.ok) throw new Error("muat"); return r.arrayBuffer(); }); berkas.catch(function () {});
  function buka(sandi) {
    var teks = new TextEncoder().encode(sandi.trim().toLowerCase()), f;
    return berkas.then(function (b) { f = new Uint8Array(b); return crypto.subtle.importKey("raw", teks, "PBKDF2", false, ["deriveKey"]); })
      .then(function (k) { return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: f.slice(0, 16), iterations: 1000000 }, k, { name: "AES-GCM", length: 256 }, false, ["decrypt"]); })
      .then(function (k) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: f.slice(16, 28) }, k, f.slice(28)).catch(function () { throw new Error("salah"); }); })
      .then(function (p) {
        var n = new DataView(p).getUint32(0), h = JSON.parse(new TextDecoder().decode(new Uint8Array(p, 4, n))), url = {}, siap = [];
        Object.keys(h.foto).forEach(function (x) { url[x] = URL.createObjectURL(new Blob([new Uint8Array(p, 4 + n + h.foto[x][0], h.foto[x][1])], { type: "image/webp" })); var im = new Image(); im.src = url[x]; siap.push(im.decode().catch(function () {})); });
        var isi = JSON.parse(JSON.stringify(h.isi), function (_, v) { return typeof v === "string" && url[v] || v; });
        return Promise.all(siap).then(function () { return isi; });
      });
  }
  app.innerHTML = '<section class="gerbang"><div class="antre">' + kopi() + '<svg class="gembok" viewBox="0 0 74 92"><path class="sengkang" d="M20 40V22Q20 5 37 5T54 22V40" fill="none" stroke="' + K + '" stroke-width="13" stroke-linecap="round"/><path class="sengkang" d="M20 40V22Q20 5 37 5T54 22V40" fill="none" stroke="#e3c19a" stroke-width="5" stroke-linecap="round"/><g transform="translate(0 27)"><path d="' + HATI + '" fill="#c6663f" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><path d="M37 24a6 6 0 0 1 3 11l2 10H32l2-10a6 6 0 0 1 3-11Z" fill="' + K + '"/></g></svg>' + susu() +
    '</div><h1 class="gede">Hai biii</h1><form><label for="sandi">Coba tebak passnya apa, cluenya IG</label><input id="sandi" type="text" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="go" required><button type="submit" class="gede">Buka</button><p role="status"></p></form></section>';
  var gb = $(".gerbang"), inp = $("#sandi"), tb = $("button", gb), info = $("[role=status]", gb), sibuk = false;
  function muka(m) { $$(".ch", gb).forEach(function (c) { c.dataset.m = m; }); }
  function coba(sandi, diam) {
    if (sibuk) return; sibuk = true; tb.textContent = "Sebentar"; info.textContent = "";
    buka(sandi).then(function (isi) {
      try { sessionStorage.setItem("pikacu", sandi); } catch (x) {}
      inp.blur(); muka("riang"); gb.classList.add("lolos");
      setTimeout(function () { if (!diam) scrollTo(0, 0); mulai(isi); }, diam || calm ? 0 : 950);
    }, function (x) {
      sibuk = false; tb.textContent = "Buka"; if (diam) return; muka("sedih");
      info.textContent = x.message === "salah" ? "Bukan itu. Coba lagi, ya." : "Belum bisa dimuat. Cek internetnya, lalu muat ulang halamannya.";
      gb.classList.remove("geleng"); void gb.offsetWidth; gb.classList.add("geleng"); inp.select();
    });
  }
  $("form", gb).addEventListener("submit", function (ev) { ev.preventDefault(); if (inp.value.trim()) coba(inp.value); });
  inp.addEventListener("input", function () { muka("senang"); info.textContent = ""; });
  try { var ingat = sessionStorage.getItem("pikacu"); if (ingat) coba(ingat, true); } catch (x) {}
})();

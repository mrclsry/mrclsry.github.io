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
  /* every photo gets its own full-size turn: longer moments simply take more scroll (unit: screens) */
  var AW = 0.8, mul = [], tot = AW; D.momen.forEach(function (m) { m.f = [].concat(m.foto); mul.push(tot); m.l = 1.15 + 0.55 * (m.f.length - 1); tot += m.l; }); var LG = tot, GL = 1.15, nG = D.lagi.foto.length; tot += nG * GL + 0.05;
  function babak(id, suasana, tinggi, isi) { return '<section class="babak" id="' + id + '" data-suasana="' + suasana + '" style="height:' + tinggi + 'svh"><div class="panggung">' + isi + "</div></section>"; }
  function balon(list) { return list.map(function (t, i) { return '<div class="balon n" style="--ekor:' + (i % 2 ? 74 : 26) + '%">' + tx(t) + "</div>"; }).join(""); }
  /* reduplicated words (diem-diem) stay on one line */
  function tx(t) { return e(t).replace(/[^\s<>]+-[^\s<>]+/g, '<span class="utuh">$&</span>'); }
  var tanah = '<div class="tanah"></div>';

  app.innerHTML =
    babak("ketemu", "terang", 440, tanah + '<div class="teks tengah sampul"><h1 class="gede"><i>' + e(D.judul[0]) + '</i><i class="s">' + e(D.judul[1]) + '</i></h1><p class="pengantar lembut">' + e(D.sampul) + '</p></div><svg class="panah" viewBox="0 0 30 40" fill="none" stroke="#2b160b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V35M4 24L15 35L26 24"/></svg>' +
      '<div class="teks tengah awal"><h2 class="gede bab">Awal kita jalan</h2><p class="pengantar lembut">' + e(tgl) + '</p></div><div class="teks tengah hari"><h2 class="gede" style="font-size:var(--t-judul)">Sudah</h2><b class="gede">0</b><h2 class="gede" style="font-size:var(--t-judul)">hari bareng</h2></div><div class="teks kisah"><p>' + tx(D.ceritaMulai) + "</p></div>" +
      '<div class="bingkai">' + foto(D.fotoSampul, "Pertama kali jalan") + '</div><div class="label lk">' + e(tgl) + "</div>" + kopi() + susu() + '<div class="balon kc b1">' + e(D.sapaKopi) + '</div><div class="balon kc b2">' + e(D.sapaSusu) + "</div>" + hati()) +

    babak("dekat", "hangat", (tot + 1) * 100, '<div class="teks atas buka"><h2 class="gede bab">Terus kita makin deket</h2><p class="pengantar">' + tx(D.ceritaDekat) + "</p></div>" + D.momen.map(function (m, i) {
      return m.f.map(function (x, k) { return '<div class="roti" data-i="' + i + '" data-k="' + k + '" style="z-index:' + (k ? 0 : 1) + '">' + foto(x, m.judul) + "</div>"; }).reverse().join("") + '<div class="label">' + e(m.bulan) + '</div><div class="teks ket"><h3 class="gede">' + tx(m.judul) + "</h3><p>" + tx(m.cerita) + "</p></div>";
    }).join("") + '<div class="teks atas lagi"><h2 class="gede bab">' + e(D.lagi.judul) + "</h2></div>" + D.lagi.foto.map(function (g, n) { return g.map(function (x, i) { return '<div class="mini" data-n="' + n + '" data-i="' + i + '">' + foto(x, "Foto kita") + "</div>"; }).join(""); }).join("") + '<div class="pemanggang"><svg viewBox="0 0 300 172" style="overflow:visible"><path d="M40 164v8M260 164v8" stroke="' + K + '" stroke-width="14" stroke-linecap="round"/><g class="tuas"><path d="M286 62h18" stroke="' + K + '" stroke-width="16" stroke-linecap="round"/><path d="M288 62h15" stroke="#c68b52" stroke-width="8" stroke-linecap="round"/></g><path d="M10 164V52Q10 8 56 8H244Q290 8 290 52V164Z" fill="#fffaf0" stroke="' + K + '" stroke-width="4"/><path d="M10 164V134H290V164Z" fill="#7a4a2b" stroke="' + K + '" stroke-width="4"/><path d="M28 60Q28 26 58 25" fill="none" stroke="#ecd6b6" stroke-width="7" stroke-linecap="round"/><g class="muka" data-m="senang" transform="translate(150 78) scale(1.5)">' + wajah(0, 0, K) + '</g></svg></div><div class="tanah meja"></div>') +

    babak("nginep", "terang", (nN + 1) * 112, '<svg class="bukit b0" style="width:2400px" preserveAspectRatio="none"></svg><svg class="bukit b1" style="width:2400px" preserveAspectRatio="none"></svg><div class="teks atas jdl"><h2 class="gede bab">Pernah nginep di mana aja</h2></div>' + D.nginep.map(function (n, i) {
      return '<div class="halte"><div class="di pegas">' + foto(n.foto, n.tempat) + '<svg viewBox="0 0 54 46" fill="none" stroke="' + K + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M27 0L46 6L8 15L46 24L8 33L46 42"/></svg></div>' + rumah(i).replace('class="rumah"', 'class="di rumah"') + '</div><div class="teks atas nm"><h3 class="gede">' + e(n.tempat) + '</h3><p class="lembut"><b>' + e([n.kota, n.kapan].filter(Boolean).join(", ")) + "</b>" + (n.cerita ? "<br>" + e(n.cerita) : "") + "</p></div>";
    }).join("") + '<div class="tanah" style="background:var(--c-tua)"></div><svg class="garis" style="left:0;width:100%;height:6px"><path d="M-80 3H700" stroke="#ecd2ae" stroke-width="5" stroke-dasharray="34 26"/></svg>' + mobil) +

    babak("dimsum", "pekat", nF * 125 + 40, tanah + '<div class="teks atas"><h2 class="gede bab">' + e(D.favorit.judul) + '</h2></div><div class="kukus kb"><svg viewBox="0 0 260 190"><ellipse cx="130" cy="98" rx="119" ry="21" fill="#3b2114" stroke="' + K + '" stroke-width="4"/></svg></div>' + D.favorit.foto.map(function (f) { return '<div class="saji">' + foto(f[0], f[1]) + '</div><div class="label sebut" style="background:var(--kartu);color:var(--c-tua)">' + e(f[1]) + "</div>"; }).join("") + '<div class="kukus kd"><svg viewBox="0 0 260 190">' + [62, 130, 198].map(function (x, i) { return '<g class="ds" data-m="senang" data-x="' + x + '"><path d="M-34 34Q-40 -2 -17 -13Q-14 -26 -6 -18Q0 -30 6 -18Q14 -26 17 -13Q40 -2 34 34Z" fill="' + ["#fffaf0", "#f7dfb4", "#fffaf0"][i] + '" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><g transform="scale(.72)">' + wajah(0, 8, K) + "</g></g>"; }).join("") +
      '<path d="M10 98Q130 140 250 98V172Q250 187 235 187H25Q10 187 10 172Z" fill="#e3b577" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><path d="M12 116Q130 158 248 116M12 164Q130 178 248 164" fill="none" stroke="#a8652f" stroke-width="5"/><path d="M44 128V166M88 138V171M130 141V172M172 138V171M216 128V166" stroke="#c68b52" stroke-width="4" stroke-linecap="round"/></svg></div><div class="kukus kt"><svg viewBox="0 0 260 62"><path d="M118 12Q118 3 130 3T142 12V18H118Z" fill="#a8652f" stroke="' + K + '" stroke-width="4"/><path d="M8 44Q60 14 130 14T252 44V50Q252 58 244 58H16Q8 58 8 50Z" fill="#e3b577" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><path d="M30 42Q130 14 230 42M70 53L96 22M190 53L164 22M130 54V18" fill="none" stroke="#a8652f" stroke-width="3.500"/></svg></div>') +

    babak("senang", "manis", nS * 88 + 70, tanah + '<div class="teks atas"><h2 class="gede bab">Yang bikin seneng</h2></div>' + hati("h0") + hati("h1") + balon(D.senang) + kopi() + susu()) +

    babak("sedih", "sedih", nD * 88 + 215, '<svg class="tumpah" viewBox="0 0 390 900" preserveAspectRatio="none"><path d="M0 -400H390V770Q376 850 356 780T318 800Q296 900 276 790T236 770Q216 830 200 780T156 800Q134 890 114 790T72 776Q54 860 36 790T0 780Z" fill="#3b2114"/></svg>' + '<div class="hujan"></div>'.repeat(26) + tanah + '<div class="teks atas jdl"><h2 class="gede bab">Ada sedihnya juga</h2></div>' + balon(D.sedih) + '<div class="teks atas baikan"><p class="gede" style="font-size:1.95rem">' + tx(D.baikan) + "</p></div>" + payung + kopi() + susu() + hati()) +

    '<section class="babak surat" id="surat" data-suasana="terang"><h2 class="gede bab">Makasih yaa, biii</h2>' + D.surat.map(function (p) { return "<p>" + kata(p) + "</p>"; }).join("") + '<p class="ttd gede">' + e(D.dari) + '</p><div class="peluk">' + kopi() + susu() + hati() + "</div></section>" +

    babak("harapan", "hangat", nH * 95 + 70, tanah + '<div class="teks atas"><h2 class="gede bab">Semoga di 2027</h2></div>' + D.harapan.map(function (h) { return '<div class="gula gede"><span>' + tx(h) + "</span></div>"; }).join("") + '<div class="gelas ch" data-m="senang"><svg viewBox="0 0 200 190"><defs><clipPath id="gl"><path d="M12 8H188L170 168Q168 184 152 184H48Q32 184 30 168Z"/></clipPath></defs><path d="M12 8H188L170 168Q168 184 152 184H48Q32 184 30 168Z" fill="#fff3df" opacity=".55"/><g clip-path="url(#gl)"><path class="isi" d="M-200 0Q-150 -14 -100 0T0 0T100 0T200 0T300 0T400 0V260H-200Z" fill="#7a4a2b"/></g><path d="M12 8H188L170 168Q168 184 152 184H48Q32 184 30 168Z" fill="none" stroke="' + K + '" stroke-width="5" stroke-linejoin="round"/><path d="M30 30L42 140" stroke="#fffaf0" stroke-width="7" stroke-linecap="round" opacity=".8"/>' + wajah(100, 112, K) + '</svg></div>') +

    babak("tahun", "pekat", 460, '<div class="lautan"></div><div class="latte"><svg viewBox="0 0 300 280"><g fill="none" stroke="#fff3df" stroke-linejoin="round" stroke-linecap="round"><path class="lh" d="M150 252C40 178 12 122 24 74C40 12 118 8 150 70C182 8 260 12 276 74C288 122 260 178 150 252Z" stroke-width="17"/><path class="lh" d="M150 214C74 160 52 120 60 86C71 46 124 46 150 94C176 46 229 46 240 86C248 120 226 160 150 214Z" stroke-width="15"/><path class="lh" d="M150 176C106 144 92 118 98 98C106 76 134 82 150 116C166 82 194 76 202 98C208 118 194 144 150 176Z" fill="#fff3df" stroke-width="6"/></g></svg></div><div class="langit"><canvas></canvas><svg class="siluet" aria-hidden="true"></svg></div>' + D.akhir.map(function (f) { return foto(f, "Foto kita").replace('class="foto"', 'class="foto kecil"'); }).join("") + ('<svg class="tabur" viewBox="0 0 74 66" width="30"><path d="' + HATI + '" fill="#4b8fd6" stroke="#2b160b" stroke-width="4" stroke-linejoin="round"/></svg><svg class="tabur" viewBox="0 0 74 66" width="24"><path d="' + HATI + '" fill="#9cc6ee" stroke="#2b160b" stroke-width="4" stroke-linejoin="round"/></svg>').repeat(9) +
      '<div class="teks tengah tahun gede"></div><div class="teks tengah ucap"><h2 class="gede">' + e(D.salam[0]) + "<br>" + e(D.salam[1]) + "</h2><p>" + tx(D.penutup) + '</p><p><b>' + e(D.dariAkhir) + '</b></p><p class="gede" style="font-size:var(--t-judul)">' + e(D.cinta) + "</p></div>" + kopi() + susu() + biru());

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

  /* ---------- layout: text keeps its size from the scale, photos take whatever room is left ---------- */
  var DK = 40, G = 80, CW = 104, CH = 126, L = {};
  function css(el, k, v) { el.style.setProperty(k, typeof v === "number" ? v + "px" : v); }
  /* step down the type scale, never to a size outside it */
  function muat(n, langkah, ruang) { for (var i = 0; i < langkah.length; i++) { n.style.fontSize = langkah[i] + "rem"; if (n.offsetHeight <= ruang) return; } }
  function tinggi(list) { return Math.max.apply(0, list.map(function (n) { return n.offsetHeight; })); }
  /* where the closing photos sit: first evenly along a heart, later in a loose pile that is higher at both sides */
  function titik(n) {
    var sx = (W - L.kc - 20) / 32, sy = Math.min(sx * 1.32, (H - L.kc - 56) / 29), t = [], pj = [0], i, k = 0;
    for (i = 0; i <= 400; i++) { var a = i / 200 * Math.PI; t.push([16 * Math.pow(Math.sin(a), 3) * sx, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * sy]); if (i) pj.push(pj[i - 1] + Math.hypot(t[i][0] - t[i - 1][0], t[i][1] - t[i - 1][1])); }
    L.cy = 28 + L.kc / 2 + 12 * sy + Math.max(0, (H - L.kc - 56 - 29 * sy) * 0.4);
    L.hati = urut(n, function (j) { while (pj[k] < pj[400] * j / n) k++; return t[k]; });
    L.tumpuk = urut(n, function (j) { var b = j < 7 ? 0 : j < 14 ? 1 : 2, m = b < 2 ? (j % 7 - 3) / 3 : [-1.02, 1.02, -0.72, 0.72, -1, 1][j - 14]; return [m * (W / 2 - 14) + (b === 1 ? (m < 0 ? 12 : -12) : 0), H - L.kc * (0.36 + b * 0.62 + (j === 18 || j === 19 ? 0.55 : 0)) + (1 - Math.abs(m)) * L.kc * 0.3, (j * 47 % 50) - 25]; });
  }
  /* new year's eve: city outline, stars and fireworks */
  function acak(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function kota() {
    var v = $(".siluet"), h = Math.min(H * 0.4, 330), far = "", near = "", lampu = "", x, i, b, t, r, k;
    v.setAttribute("viewBox", "0 0 " + W + " " + h); v.style.height = h + "px";
    for (x = -10, i = 0; x < W; i++) { b = 26 + acak(i) * 30; t = h * (0.3 + acak(i + 40) * 0.36); far += "M" + x + " " + h + "V" + t + "h" + b + "V" + h + "Z"; if (acak(i + 9) > 0.6) far += "M" + (x + b / 2 - 1.5) + " " + t + "v-20h3v20Z"; x += b + 2; }
    for (x = -14, i = 60; x < W; i++) { b = 34 + acak(i) * 34; t = h * (0.5 + acak(i + 40) * 0.26); near += "M" + x + " " + h + "V" + t + "h" + b + "V" + h + "Z";
      for (r = 0; r < 9; r++) for (k = 0; k * 9 + 12 < b; k++) if (acak(i * 91 + r * 13 + k) > 0.52) lampu += "M" + (x + 6 + k * 9) + " " + (t + 9 + r * 12) + "h4v6h-4Z"; x += b + 3; }
    var m = W * 0.17, top = h * 0.18, M = function (d, c) { return '<path d="' + d + '" fill="' + c + '"/>'; };
    v.innerHTML = M(far, "#24416c") + M("M" + (m - 5) + " " + (top + 22) + "h10L" + (m + 9) + " " + h * 0.66 + "h-18Z M" + (m - 27) + " " + h * 0.62 + "h54q-8 16 -18 18V" + h + "h-18V" + (h * 0.62 + 18) + "q-10 -2 -18 -18Z M" + (m - 11) + " " + (top + 16) + "h22v7h-22Z", "#12223f") + M("M" + m + " " + (top - 8) + "q11 12 7 20q-2 5 -7 5t-7 -5q-3 -9 3 -12q3 -2 4 -8Z", "#ffcf7a") + M(near, "#12223f") + M(lampu, "#f6cf8e");
    var c = $(".langit canvas"), d = Math.min(1.5, devicePixelRatio || 1); c.width = W * d; c.height = H * 0.78 * d; c._d = d; c._t = -99;
  }
  var WARNA = ["#9cc6ee", "#fff3df", "#ffcf7a", "#5fa3e6"];
  function langit(c, t, nyala) {
    if (!calm && t - c._t < 30 && c._n === nyala) return; c._t = t; c._n = nyala;
    var g = c.getContext("2d"), i, j; g.setTransform(c._d, 0, 0, c._d, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = "round"; g.fillStyle = "#fff3df";
    for (i = 0; i < 70; i++) { g.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(t / 900 + i * 1.7)); var z = 1 + acak(i + 5) * 1.6; g.fillRect(acak(i) * W, acak(i + 200) * H * 0.62, z, z); }
    /* six launchers, each repeating with a new place, size and colour; they keep clear of the letter in the middle */
    if (nyala > 0) for (i = 0; i < 6; i++) {
      var s = (t / 2900 + i / 6 + 1), n = Math.floor(s), v = s - n, q = n * 6 + i, left = q % 2, low = i > 3, far = acak(q) * (low ? 0.05 : 0.34), x = W * (left ? 0.05 + far : 0.95 - far), y = H * (low ? 0.6 + acak(q + 77) * 0.06 : 0.05 + acak(q + 77) * 0.2), R = low ? 30 + acak(q + 31) * 12 : 48 + acak(q + 31) * 40;
      g.strokeStyle = WARNA[q % 4];
      if (v < 0.24) { var a = out(v / 0.24), yy = mix(H * 0.75, y, a); g.globalAlpha = 0.7 * nyala; g.lineWidth = 2; g.beginPath(); g.moveTo(x, yy + 16 * (1 - a) + 4); g.lineTo(x, yy); g.stroke(); continue; }
      var u = (v - 0.24) / 0.76, e1 = out(u), e0 = out(Math.max(0, u - 0.09)), jt = u * u * 26;
      g.globalAlpha = nyala * (1 - u) * 0.95;
      for (j = 0; j < 2; j++) { var N = j ? 12 : 20, rr = R * (j ? 0.55 : 1); g.lineWidth = j ? 2 : 2.4; g.beginPath(); for (var k = 0; k < N; k++) { var an = (k + j * 0.5) / N * Math.PI * 2 + q, cs = Math.cos(an), sn = Math.sin(an); g.moveTo(x + cs * rr * e0, y + sn * rr * e0 + jt); g.lineTo(x + cs * rr * e1, y + sn * rr * e1 + jt); } g.stroke(); }
    }
    g.globalAlpha = 1;
  }
  function layout() {
    W = app.clientWidth; H = $(".panggung").clientHeight; G = DK + Math.max(20, Math.min(56, H * 0.055)); CW = Math.max(84, Math.min(128, H * 0.155)); CH = CW * 146 / 120;
    css(app, "--g", G); css(app, "--cw", CW); $$(".ch").forEach(function (n) { n._g = 0; });
    var n, s, x;

    n = $("#ketemu .kisah"); [1, 0.89].some(function (f) { n.style.fontSize = f + "rem"; s = Math.min((W - 48) * 0.75, H - G - CH - 24 - 44 - n.offsetHeight); return s > H * 0.3; });
    L.f1 = s; x = $("#ketemu .bingkai"); x.style.height = s + "px"; x.style.width = s / 0.75 + "px"; x.style.left = (W - s / 0.75) / 2 + "px"; n.style.top = 24 + s + 32 + "px";

    var ket = $$("#dekat .ket"), top = 20; [1.25, 1, 0.89].some(function (f) { ket.forEach(function (k) { k.style.fontSize = f + "rem"; }); s = Math.min((W - 64) * 1.08, H - DK - 24 - top - 34 - tinggi(ket)); return s > (f > 1 ? (W - 64) * 1.05 : W * 0.7); });
    top = L.rt = 20 + Math.max(0, Math.min(72, (H - DK - 78 - s - tinggi(ket)) * 0.4)); L.rh = s; L.r = s / 1.08; n = $("#dekat"); css(n, "--rh", s); css(n, "--r", L.r); css(n, "--g", DK + 8); ket.forEach(function (k) { k.style.top = top + s + 34 + "px"; });
    x = $("#dekat .pemanggang"); L.oh = x.offsetWidth * 172 / 300; x.style.bottom = DK + 8 - L.oh * 0.24 + "px";
    L.mt = 32 + $(".lagi", n).offsetHeight + 16; x = H - DK - 8 - L.oh * 0.76 - 12 - L.mt; L.my = Math.min(x / 3, (W - 40) / 3 * 1.08); L.mw = Math.min((W - 40) / 3 - 8, L.my / 1.04 - 8); L.mx = Math.min(L.mw + 14, (W - 40) / 3); L.mt += Math.max(0, (x - L.my * 3) * 0.4); css(n, "--m", L.mw);

    n = $("#nginep"); var kf = Math.max(0.72, Math.min(1, H / 780)), dasar = DK + 58; css(n, "--hw", 210 * kf); css(n, "--g", dasar + 6);
    s = Math.min(W - 72, H - 32 - tinggi($$("#nginep .nm")) - 20 - (dasar + 90 * kf + 34)); css(n, "--r", s);
    $$(".rumah", n).forEach(function (r) { r.style.bottom = dasar + "px"; }); $$(".pegas", n).forEach(function (r) { r.style.bottom = dasar + 90 * kf + "px"; }); $(".mobil", n).style.bottom = DK - 6 + "px"; $(".garis", n).style.bottom = DK + 6 + "px";
    [["b0", "#edd3ac", 0.42, 90, 7], ["b1", "#d9ab77", 0.6, 60, 10]].forEach(function (b) { var m = $("." + b[0], n); m.setAttribute("viewBox", "0 0 2400 " + H); m.innerHTML = '<path d="' + bukit(b[1], H * b[2], b[3], b[4]) + '" fill="' + b[1] + '"/>'; });

    n = $("#dimsum"); var bw = Math.min(W * 0.64, H * 0.32), kb = 16, jd = 32 + $(".bab", n).offsetHeight; L.bw = bw; L.py = jd + bw * 0.22 + 8;
    L.rs = Math.min(W - 72, H - L.py - (kb + bw * 146 / 260) - 26); L.rim = H - kb - bw * 92 / 260; css(n, "--k", bw); css(n, "--r", L.rs); css(n, "--g", DK + 12); $$(".kb, .kd", n).forEach(function (m) { m.style.bottom = kb + "px"; });

    [["#senang", G + CH + 40], ["#sedih", G + 222]].forEach(function (b) { var h = 32 + $(b[0] + " .bab").offsetHeight; $$(b[0] + " .n").forEach(function (m) { m.style.bottom = b[1] + "px"; muat(m, [1.56, 1.25, 1, 0.89], H - b[1] - h - 20); }); });

    n = $("#harapan"); css(n, "--g", DK + 12); x = $(".gelas", n); s = Math.min(200, H * 0.27); x.style.width = s + "px"; x.style.marginLeft = -s / 2 + "px"; x.style.bottom = DK + 6 + "px"; L.gt = 32 + $(".bab", n).offsetHeight + 24; L.gh = s * 0.95;
    $$(".gula", n).forEach(function (m) { m.style.top = L.gt + "px"; muat(m, [1.95, 1.56, 1.25], H - DK - 6 - L.gh - L.gt - 12); });

    n = $("#tahun"); L.kc = Math.min(76, W * 0.158, H * 0.1); css(n, "--kc", L.kc); titik(D.akhir.length); kota(); x = $(".latte", n); x.style.top = L.cy - x.offsetHeight / 2 + "px";
    x = $(".tahun", n); x.style.top = H * 0.06 + "px"; s = $(".ucap", n); x.textContent = x.textContent || "2026"; s.style.top = H * 0.06 + x.offsetHeight + 20 + "px"; muat(s, [1, 0.89], H - s.offsetTop - DK - CH * 1.12 - 40);

    $$("w").forEach(function (w) { w._y = w.getBoundingClientRect().top + scrollY; });
    adegan.forEach(function (s) { s.top = s.el.getBoundingClientRect().top + scrollY; s.h = s.el.offsetHeight; });
  }

  /* ---------- scenes: own progress 0..1 ---------- */
  function S(id, fn) { var el = document.getElementById(id); return { el: el, q: function (s) { return $(s, el); }, a: function (s) { return $$(s, el); }, fn: fn }; }
  function label(n, x, y, v, r) { T(n, x, y, r, Math.max(0, v)); O(n, v > 0.02 ? 1 : 0); }
  function urut(n, f) { return Array.apply(0, Array(n)).map(function (_, i) { return f(i); }); }
  var adegan = [
    S("ketemu", function (p, c, t) {
      var k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), g = G - 5, j = io(sg(p, 0.05, 0.32)), mid = W / 2;
      var big = mix(1.3, 1, sg(p, 0.03, 0.14)), hit = Math.sin(sg(p, 0.32, 0.38) * Math.PI), xk = mix(W * 0.06, mid - CW + 6, j), xs = mix(W * 0.94 - CW, mid - 6, j), end = sg(p, 0.6, 0.68);
      k._t1 = 0; s._t0 = 60 * Math.sin(sg(p, 0.19, 0.27) * 9);
      chr(k, xk - end * 14, g, j * 22, -hit * 10, big * (1 - hit * 0.2), big * (1 + hit * 0.1)); chr(s, xs + end * 14, g, j * 22 + 1, hit * 10, big * (1 - hit * 0.2), big * (1 + hit * 0.1));
      mood(k, p > 0.35 ? "cinta" : "senang"); mood(s, p > 0.35 ? "cinta" : p > 0.2 ? "riang" : "senang");
      var o = sg(p, 0.04, 0.13); T(c.q(".sampul"), 0, -o * H * 0.5, 0, 1 - o * 0.1); O(c.q(".sampul"), 1 - sg(p, 0.08, 0.13));
      var pn = c.q(".panah"); T(pn, 0, calm ? 0 : Math.sin(t / 260) * 5); O(pn, 1 - sg(p, 0, 0.03));
      [[".b1", 0.13, 0.31, xk + CW / 2], [".b2", 0.2, 0.33, xs + CW / 2]].forEach(function (b, i) { var n = c.q(b[0]), v = back(sg(p, b[1], b[1] + 0.04)) * (1 - sg(p, b[2] - 0.02, b[2])), w = n.offsetWidth, x = Math.max(12, Math.min(W - w - 12, b[3] - w / 2)); n.style.bottom = 0; css(n, "--ekor", b[3] - x); T(n, x, -g - CH * 1.32 - 8 - i * 8, 0, Math.max(0, v)); O(n, v > 0.02 ? 1 : 0); });
      var h = c.q(".hati"), hv = back(sg(p, 0.33, 0.37)), hz = sg(p, 0.62, 0.68); h.style.bottom = 0; h.style.left = mid - 37 + "px"; T(h, 0, -g - CH - 26 - sg(p, 0.34, 0.4) * 20, Math.sin(p * 60) * 7, Math.max(0, hv) * (1 - hz)); O(h, hv > 0.02 && hz < 1 ? 1 : 0);
      function show(sel, x, y1, z, w) { var n = c.q(sel), i = sg(p, x, y1), q = z ? sg(p, z, w) : 0; T(n, 0, (1 - out(i)) * 40 - q * 50, 0, mix(0.94, 1, out(i))); O(n, i * (1 - q)); }
      show(".awal", 0.39, 0.44, 0.5, 0.53); show(".hari", 0.53, 0.58, 0.68, 0.71); show(".kisah", 0.78, 0.86);
      var num = Math.round(hari * out(sg(p, 0.53, 0.62))).toLocaleString("id-ID"), b = c.q(".hari b"); if (b.textContent !== num) b.textContent = num;
      /* the photo jumps out of the coffee and becomes the biggest thing on screen */
      var f = c.q(".bingkai"), u = sg(p, 0.7, 0.82), v = back(u), tp = H - G - CH * 0.55 - L.f1 / 2; T(f, mix(-CW / 2, 0, u), mix(tp, 24, v) - Math.sin(u * Math.PI) * 30, mix(-50, -1.5, u), mix(0.05, 1, Math.min(1.03, v))); O(f, u > 0 ? 1 : 0);
      label(c.q(".lk"), (W - L.f1 / 0.75) / 2 + 12, 24 + L.f1 - 20, back(sg(p, 0.82, 0.88)), -3);
      if (u > 0) { mood(k, "riang"); mood(s, "riang"); }
    }),

    S("dekat", function (p, c) {
      var B = c.b || (c.b = c.a(".roti")), M = c.m || (c.m = c.a(".label")), X = c.x || (c.x = c.a(".ket")), oven = c.o || (c.o = c.q(".pemanggang")), q = p * tot, up = 0, sq = 0, lever = 0, vis = L.oh * 0.76, slot = H - DK - 8 - vis + 26;
      D.momen.forEach(function (m, i) {
        var u = q - mul[i], a1 = back(sg(u, 0.3, 0.42)), a2 = out(sg(u, 0.3, 0.44)), z = sg(u, m.l - 0.24, m.l - 0.1);
        m.z = sg(u, m.l - 0.24, m.l);
        if (u > -0.12 && u < 0.5) { up = io(sg(u, -0.12, 0.02)) * (1 - io(sg(u, 0.24, 0.42))); lever = u < 0.12 ? sg(u, 0, 0.1) : 1 - sg(u, 0.12, 0.15); sq = u < 0.12 ? sg(u, 0, 0.12) * 0.1 : -Math.sin(sg(u, 0.12, 0.26) * Math.PI * 2) * 0.09; }
        m.up = up; label(M[i], (W - L.r) / 2 + 12, L.rt + L.rh - 18 - z * 40, a1 * (1 - z), -3);
        T(X[i], 0, (1 - a2) * 28 - z * 24); O(X[i], a2 * (1 - z));
      });
      B.forEach(function (r) {
        var i = +r.dataset.i, k = +r.dataset.k, m = D.momen[i], u = q - mul[i], n = m.f.length, pop = sg(u, 0.12 + k * 0.03, 0.34 + k * 0.03), b = back(pop), sd = (i + k) % 2 ? 1 : -1;
        var f = k < n - 1 ? sg(u, 0.74 + 0.55 * k, 0.98 + 0.55 * k) : 0, dep = Math.max(0, k - sg(u, 0.74, 0.98) - (n > 2 ? sg(u, 1.29, 1.53) : 0)), ff = f * f;
        if (u <= -0.12 || m.z >= 1 || f >= 1) return O(r, 0);
        T(r, dep * 7 * pop + ff * sd * W * 1.25, mix(slot + (1 - m.up) * vis * (pop > 0 ? 0 : 1), L.rt + dep * 5, b) + ff * 40 - m.z * m.z * H * 0.9, (sd * 1.6 + dep * 3.4 * -sd) * pop + Math.sin(pop * Math.PI) * sd * -9 + ff * sd * 28 + m.z * sd * 14, mix(0.5, 1 - dep * 0.03, Math.min(1.02, b))); O(r, 1);
        r.style.zIndex = pop < 0.12 ? 0 : 1;
      });
      /* last pops: the toaster throws out tray after tray of little ones, in rows of 2-3-2 or 3-2-3 */
      var w = q - LG, th = c.q(".lagi"), to = out(sg(w, 0.24, 0.4)); T(th, 0, (1 - to) * 28); O(th, to);
      if (w > -0.12) { var wg = w - Math.max(0, Math.min(nG - 1, Math.floor(w / GL))) * GL; up = io(sg(w, -0.12, 0.02)); lever = wg < 0.12 ? sg(wg, 0, 0.1) : 1 - sg(wg, 0.12, 0.15); sq = wg < 0.12 ? sg(wg, 0, 0.12) * 0.1 : -Math.sin(sg(wg, 0.12, 0.3) * Math.PI * 3) * 0.08; }
      (c.mn || (c.mn = c.a(".mini"))).forEach(function (n, i) {
        var g = +n.dataset.n, k = +n.dataset.i, u = w - g * GL, sd = k % 2 ? 1 : -1, v = sg(u, 0.12 + k * 0.03, 0.34 + k * 0.03), b = back(v), z = g === nG - 1 ? 0 : sg(u, GL - 0.24 + k * 0.01, GL - 0.02 + k * 0.01);
        if (v <= 0 || z >= 1) return O(n, 0);
        var baris = n._b || (n._b = D.lagi.foto[g].length === 7 ? [2, 3, 2] : [3, 2, 3]), r = k < baris[0] ? 0 : k < baris[0] + baris[1] ? 1 : 2, kol = k - (r > 0 ? baris[0] : 0) - (r > 1 ? baris[1] : 0), x = W / 2 + (kol - (baris[r] - 1) / 2) * L.mx - L.mw / 2, y = L.mt + r * L.my;
        T(n, mix(W / 2 - L.mw / 2, x, out(v)) + z * z * sd * 60, mix(slot, y, b) - Math.sin(v * Math.PI) * 40 - z * z * H * 0.95, sd * (3 + k % 3) + (1 - v) * sd * 60 + z * sd * 50, mix(0.7, 1, Math.min(1.04, b))); O(n, 1);
      });
      var bz = sg(q, 0.42, AW - 0.14); T(c.q(".buka"), 0, -bz * 40); O(c.q(".buka"), 1 - bz); if (q < 0.7) up = 1;
      T(oven, 0, (1 - up) * (vis + 20), 0, 1 + sq, 1 - sq); c.q(".tuas").setAttribute("transform", "translate(0 " + lever * 52 + ")"); mood(c.q(".pemanggang .muka"), sq < 0 || w > 0.12 ? "riang" : "senang");
    }),

    S("nginep", function (p, c, t) {
      var q = p * (nN + 1), i = Math.floor(q), u = q - i, pos = i + (i >= nN ? 0 : io(sg(u, 0.32, 0.98))), hs = c.h1 || (c.h1 = c.a(".halte")), nm = c.n || (c.n = c.a(".nm")), gap = Math.max(W * 1.05, 330), road;
      if (q < 1) pos = io(sg(q, 0.35, 0.98)); pos = Math.min(nN, pos); road = pos * gap;
      var j = 1 - sg(q, 0.45, 0.65); T(c.q(".jdl"), (1 - j) * -60, 0, 0); O(c.q(".jdl"), j);
      hs.forEach(function (h, n) {
        T(h, (n + 1 - pos) * gap, 0); O(h, Math.abs(n + 1 - pos) < 1.05 ? 1 : 0);
        var d = q - (n + 1), last = n === nN - 1, up = sg(d, -0.06, 0.12), dn = last ? 0 : sg(d, 0.2, 0.34);
        var v = back(up) * (1 - dn), f = h.querySelector(".pegas"); f.style.transform = "translateY(" + (1 - v) * 90 + "px) rotate(" + (Math.sin(d * 34) * 6 * (1 - sg(d, 0, 0.3)) * (up > 0 ? 1 : 0)).toFixed(2) + "deg) scale(" + Math.max(0.02, 0.1 + v * 0.9).toFixed(3) + ")"; O(f, v > 0.02 ? 1 : 0);
        h.querySelector(".atap").setAttribute("transform", "rotate(" + (116 * out(up) * (1 - dn)).toFixed(1) + " 200 60)");
        var o = sg(d, -0.04, 0.08) * (1 - dn); T(nm[n], 0, (1 - out(o)) * 24, 0); O(nm[n], o);
      });
      T(c.q(".b0"), -road * 0.16 % 1600, 0); T(c.q(".b1"), -road * 0.36 % 1600, 0); T(c.q(".garis"), -(road % 60), 0);
      T(c.q(".mobil"), mix(-W * 0.9, 0, out(sg(q, 0.05, 0.35))), Math.sin(road / 14) * 1.6 - 2, Math.sin(road / 23) * 1.1);
      c.a(".roda").forEach(function (w) { w.setAttribute("transform", "rotate(" + (road + sg(q, 0.05, 0.35) * W) * 2.6 % 360 + " " + w.dataset.x + " 100)"); });
    }),

    S("dimsum", function (p, c) {
      var q = p * nF, A = c.n || (c.n = c.a(".saji")), X = c.x || (c.x = c.a(".sebut")), up = 0, wob = 0, r = L.rs, lh = L.bw * 62 / 260;
      A.forEach(function (n, i) {
        var u = q - i, v = sg(u, 0.12, 0.36), dn = i === nF - 1 ? 0 : sg(u, 0.84, 0.98), b = back(v) * (1 - io(dn)), on = v > 0 && dn < 1;
        if (on) { up = b; wob = Math.sin(u * 26) * 4 * (1 - sg(u, 0.3, 0.6)); }
        T(n, 0, mix(L.rim - r * 0.4, L.py, b), wob * 0.6, mix(0.25, 1, Math.min(1.03, b))); O(n, on ? 1 : 0);
        label(X[i], (W - r) / 2 + 12, L.py + r - 22, back(sg(u, 0.36, 0.46)) * (1 - sg(dn, 0, 0.4)), -3);
      });
      T(c.q(".kt"), 0, mix(L.rim - lh * 0.82, L.py - lh + 7, up), wob);
      c.a(".ds").forEach(function (g, i) { var h = Math.min(1, Math.max(0, up)); g.setAttribute("transform", "translate(" + g.dataset.x + " " + (mix(112, 74, h) - Math.abs(Math.sin(q * 12 + i * 1.1)) * 9 * h) + ")"); mood(g, h > 0.5 ? "riang" : "senang"); });
    }),

    S("senang", function (p, c) {
      var q = p * (nS + 0.55) - 0.35, g = G - 5, k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), A = c.n || (c.n = c.a(".n"));
      A.forEach(function (n, i) { var u = q - i, v = back(sg(u, 0, 0.18)), z = i === nS - 1 ? 0 : sg(u, 0.88, 1); T(n, 0, -z * H * 0.5, Math.sin(u * 9) * 0.9 + z * (i % 2 ? 12 : -12), Math.max(0, v) * (1 - z * 0.3)); O(n, v > 0.02 ? 1 - z : 0); });
      var ph = p * nS * 11, j1 = Math.abs(Math.sin(ph)), j2 = Math.abs(Math.sin(ph + 1.57)); k._t0 = 70 * j1; s._t0 = 60 * j2; s._t1 = -60 * j2;
      chr(k, W * 0.13, g + j1 * 24, 0, 0, 1.1 - j1 * 0.06, 0.98 + j1 * 0.1); chr(s, W * 0.87 - CW, g + j2 * 24, 0, 0, 1.1 - j2 * 0.06, 0.98 + j2 * 0.1); mood(k, "riang"); mood(s, "riang");
      [0, 1].forEach(function (i) { var h = c.q(".h" + i), v = (p * 3.4 + i / 2) % 1; h.style.bottom = 0; h.style.left = W * [0.18, 0.76][i] - 37 + "px"; T(h, Math.sin(v * 9 + i) * 14, -g - 40 - v * H * 0.45, Math.sin(v * 12) * 14, 0.3 + 0.3 * Math.sin(v * Math.PI)); O(h, Math.min(1, Math.sin(v * Math.PI) * 3)); });
    }),

    S("sedih", function (p, c) {
      var q = p * (nD + 1.75), spill = sg(q, 0, 0.42), g = G - 5, k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), A = c.n || (c.n = c.a(".n")), R = c.r || (c.r = c.a(".hujan"));
      T(c.q(".tumpah"), 0, mix(-H * 1.3, 0, spill)); var w = q - 0.5, fin = q - nD - 0.5, near = io(sg(fin, 0.08, 0.5)), dry = sg(fin, 0.55, 0.9);
      R.forEach(function (r, i) { var v = (p * (7 + i % 4) + i * 0.618) % 1; T(r, (i * 0.381966 % 1) * W, v * H * 0.84, 0); O(r, sg(spill, 0.6, 1) * (1 - dry) * 0.6); });
      A.forEach(function (n, i) { var u = w - i, v = back(sg(u, 0, 0.18)), z = sg(u, 0.86, 1); T(n, 0, z * 30, Math.sin(u * 5) * 0.6, Math.max(0, v) * (1 - z)); O(n, v > 0.02 && z < 1 ? 1 : 0); });
      var xk = mix(W * 0.06, W / 2 - CW + 8, near), xs = mix(W * 0.94 - CW, W / 2 - 8, near); s._t0 = near > 0.5 ? 50 : 0;
      chr(k, xk, g, near * 9, mix(-5, 0, near)); chr(s, xs, g, near * 9, mix(5, 0, near)); var m = near > 0.95 ? "cinta" : "sedih"; mood(k, m); mood(s, m);
      var y = c.q(".payung"); y.style.bottom = 0; T(y, Math.min(xs + CW / 2 - 120, W - 226) * (1 - near) + (W / 2 - 120) * near, -g - CH * 0.5 - near * 14, mix(6, -3, near)); O(y, sg(spill, 0.8, 1));
      var b = c.q(".baikan"), o = sg(fin, 0.42, 0.62); T(b, 0, (1 - out(o)) * 26); O(b, o); O(c.q(".jdl"), sg(spill, 0.5, 0.9) * (1 - sg(fin, -0.05, 0.1)));
      var h = c.q(".hati"), hv = back(sg(fin, 0.62, 0.8)); h.style.bottom = 0; h.style.left = W / 2 - 37 + "px"; T(h, 0, -g - CH * 0.5 - 176, Math.sin(p * 80) * 6, Math.max(0, hv) * 0.8); O(h, hv > 0.02 ? 1 : 0);
    }),

    S("surat", function (p, c, t, y) {
      (c.w || (c.w = c.a("w"))).forEach(function (w) { w.classList.toggle("y", w._y < y + H * 0.76); });
      var box = c.q(".peluk"), r = sg(y + H, c.top + c.h - 330, c.top + c.h), k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), m = box.clientWidth, j = io(sg(r, 0, 0.6)), hug = sg(r, 0.55, 0.75);
      chr(k, mix(-CW, m / 2 - CW + 14, j), -6, j * 16, hug * 7); chr(s, mix(m, m / 2 - 14, j), -6, j * 16, -hug * 7); mood(k, hug > 0 ? "cinta" : "riang"); mood(s, hug > 0 ? "cinta" : "riang");
      var h = $(".hati", box), v = back(sg(r, 0.65, 0.85)); h.style.bottom = CH + 24 + "px"; h.style.left = m / 2 - 37 + "px"; T(h, 0, 0, Math.sin(p * 90) * 6, Math.max(0, v)); O(h, v > 0.02 ? 1 : 0);
    }),

    S("harapan", function (p, c) {
      var q = p * (nH + 0.3) - 0.15, A = c.n || (c.n = c.a(".gula")), g = c.g || (c.g = c.q(".gelas")), gh = L.gh, gy = H - DK - 6 - gh, lvl = 0, sq = 0;
      A.forEach(function (n, i) {
        var u = q - i, a = back(sg(u, 0, 0.2)), f = sg(u, 0.66, 0.9), target = gy + gh * 0.45 - (L.gt + n.offsetHeight / 2);
        T(n, 0, mix(-H * 0.7, 0, Math.min(1.05, a)) + f * f * target - Math.sin(Math.min(1, f * 2.5) * Math.PI) * 26, mix(i % 2 ? 9 : -9, 0, cl(a)) + f * 300, mix(1, 0.13, out(f)));
        O(n, u > 0 && f < 0.97 ? 1 : 0); n.firstChild.style.opacity = 1 - sg(f, 0.15, 0.45);
        lvl += io(sg(u, 0.86, 1)); var b = sg(u, 0.86, 1.08); if (b > 0 && b < 1) sq = Math.sin(b * Math.PI * 3) * 0.07 * (1 - b);
      });
      T(g, 0, 0, 0, 1 + sq, 1 - sq); mood(g, sq || lvl >= nH ? "riang" : "senang"); var k = lvl / nH, is = c.i || (c.i = c.q(".isi"));
      is.setAttribute("transform", "translate(" + (p * 900 % 200) + " " + mix(150, 26, k) + ")"); is.setAttribute("fill", "rgb(" + [mix(172, 214, k), mix(116, 164, k), mix(70, 112, k)].map(Math.round) + ")");
    }),

    S("tahun", function (p, c, t) {
      var g = DK - 2, cup = c.q(".lautan"), k = c.k || (c.k = c.q(".ch.kopi")), s = c.s || (c.s = c.q(".ch.susu")), cy = L.cy;
      cup.style.top = cy + "px"; T(cup, 0, mix(H * 0.4, 0, out(sg(p, 0, 0.14))), 0, mix(0, 1, out(sg(p, 0, 0.1))) * mix(3, Math.hypot(W, H) / 38, io(sg(p, 0.06, 0.24))));
      c.a(".lh").forEach(function (l, i) { var n = l._l || (l._l = l.getTotalLength()), v = io(sg(p, 0.16 + i * 0.05, 0.3 + i * 0.05)); l.style.strokeDasharray = n; l.style.strokeDashoffset = n * (1 - v); l.style.strokeOpacity = v > 0 ? 1 : 0; if (i === 2) l.style.fillOpacity = sg(p, 0.36, 0.4); });
      var go = io(sg(p, 0.66, 0.76)), la = c.q(".latte"); T(la, 0, 0, 0, 1 + go * 0.5); O(la, 1 - go);
      /* midnight opens out from the heart */
      var lg = c.l || (c.l = c.q(".langit")), ng = io(sg(p, 0.655, 0.77)); O(lg, ng > 0 ? 1 : 0);
      if (ng > 0) { lg.style.clipPath = ng < 1 ? "circle(" + (ng * Math.hypot(W, H + 160)).toFixed(0) + "px at 50% " + cy.toFixed(0) + "px)" : "none"; langit(lg.firstChild, calm ? 4300 : t, sg(p, 0.77, 0.83)); }
      var A = c.n || (c.n = c.a(".kecil"));
      A.forEach(function (f, i) {
        var v = sg(p, 0.36 + i * 0.009, 0.46 + i * 0.009), b = back(v), dr = sg(p, 0.63 + (i * 7 % 20) * 0.005, 0.74 + (i * 7 % 20) * 0.005), d = dr * dr, h = L.hati[i], t0 = L.tumpuk[i], sd = i % 2 ? 1 : -1;
        T(f, mix(h[0] * b, t0[0], d), mix(cy + h[1] * b, t0[1], d) - Math.sin(sg(dr, 0.86, 1) * Math.PI) * 7, sd * 5 * b + (1 - v) * 200 + d * (t0[2] - sd * 5), Math.max(0.01, b)); O(f, v > 0 ? 1 : 0);
      });
      var yr = c.q(".tahun"), n = sg(p, 0.76, 0.86), tx = n > 0.45 ? "2027" : "2026", sp = Math.abs(Math.cos(n * Math.PI)); if (yr.textContent !== tx) yr.textContent = tx; var a1 = back(sg(p, 0.7, 0.77)); T(yr, 0, 0, 0, Math.max(0, a1) * (n > 0 && n < 1 ? 1.06 : 1), Math.max(0, a1) * Math.max(0.05, sp)); O(yr, a1 > 0.02 ? 1 : 0);
      var u = c.q(".ucap"), o = out(sg(p, 0.86, 0.94)); T(u, 0, (1 - o) * 30); O(u, o);
      var j = io(sg(p, 0.72, 0.9)), kiss = sg(p, 0.92, 0.98); s._t0 = s._t1 = 0; chr(k, mix(-CW * 1.4, W / 2 - CW * 1.02, j), g, j * 14, kiss * 9, 1.08, 1.08); chr(s, mix(W + 30, W / 2 + CW * 0.02, j), g, j * 14, -kiss * 9, 1.08, 1.08); mood(k, kiss > 0 ? "cinta" : "riang"); mood(s, kiss > 0 ? "cinta" : "riang");
      var h = c.q(".hati"), hv = back(sg(p, 0.94, 1)); h.style.bottom = 0; h.style.left = W / 2 - 37 + "px"; T(h, 0, -g - CH * 1.08 + 6 - (calm ? 0 : Math.sin(t / 380) * 4), 0, Math.max(0, hv) * 0.62); O(h, hv > 0.02 ? 1 : 0);
      (c.t || (c.t = c.a(".tabur"))).forEach(function (m, i) { var v = (p * 5 + i * 0.618 + (calm ? 0 : t / 9000 * (0.7 + i % 3 * 0.25))) % 1, e1 = i * 0.381966 % 1, x = (e1 < 0.5 ? e1 * 0.14 : 0.93 + (e1 - 0.5) * 0.14) * W; T(m, x - 10 + Math.sin(v * 8 + i) * 8, v * (H + 60) - 40, v * 500 + i * 40, 0.6 + i % 3 * 0.15); O(m, sg(p, 0.78, 0.86) * 0.9); });
    })
  ];

  function getar(n) { if (navigator.vibrate) try { navigator.vibrate(n); } catch (x) {} }
  /* hearts */
  function terbang(x, y, n, tinggi, warna) {
    getar(12); if (calm) n = 1;
    for (var i = 0; i < n; i++) (function (i) {
      var h = document.createElement("div"); h.className = "terbang"; h.innerHTML = '<svg viewBox="0 0 74 66"><path d="' + HATI + '" fill="' + (warna || "#c2552f") + '" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/></svg>'; document.body.append(h);
      if (!h.animate) return setTimeout(function () { h.remove(); }, 700);
      var s = 0.6 + Math.random() * 0.9, dx = (Math.random() - 0.5) * 190, up = tinggi * (0.5 + Math.random() * 0.5), r = (Math.random() - 0.5) * 50, P = function (a, b, c, d) { return "translate(" + (x + a) + "px," + (y - b) + "px) rotate(" + d + "deg) scale(" + c + ")"; };
      if (calm) { dx = r = 0; up = 60; s = 1; }
      h.animate([{ transform: P(0, 0, 0, 0), opacity: 1 }, { transform: P(dx * 0.4, up * 0.4, s, r), opacity: 1, offset: 0.3 }, { transform: P(dx, up, s * 0.8, -r), opacity: 0 }], { duration: 900 + Math.random() * 700, delay: i * 45, easing: "cubic-bezier(.2,.7,.4,1)", fill: "both" }).onfinish = function () { h.remove(); };
    })(i);
  }
  function kenyal(el, k) { if (!calm && el.animate) el.animate(k.map(function (s) { return { transform: s }; }), { duration: 420, easing: "ease-out" }); }
  var tap = 0, tg = null;
  app.addEventListener("click", function (ev) {
    var warna = ev.target.closest("#tahun") ? "#4b8fd6" : "", c = ev.target.closest(".ch"), f = ev.target.closest(".foto"), n = Date.now();
    if (c) { getar(8); kenyal(c.firstChild, ["scale(1)", "scale(1.16,.8)", "translateY(-22px) scale(.92,1.12)", "scale(1.08,.92)", "scale(1)"]); var b = c.getBoundingClientRect(); terbang(b.left + b.width / 2, b.top, 2, 90, warna); }
    else if (f) { if (n - tap < 340 && tg === f) { terbang(ev.clientX, ev.clientY, 7, 220, warna); tap = 0; } else { tap = n; tg = f; } kenyal(f.firstChild, ["scale(1)", "scale(1.05)", "scale(1)"]); }
  });

  /* ---------- scroll drives everything ---------- */
  var cur = scrollY, busy = false, was = 0;
  function draw(t) {
    var to = scrollY, dt = Math.min(200, t - was); was = t; cur += (to - cur) * (calm ? 1 : 1 - Math.exp(-dt / 75)); if (Math.abs(to - cur) < 0.4) cur = to;
    var live = false;
    adegan.forEach(function (s) {
      if (cur > s.top + s.h + 60 || cur + H < s.top - 60) { if (s.on === false) return; s.on = false; } else s.on = true;
      s.fn(cl((cur - s.top) / (s.h - H)), s, t, cur); if (s.on && (s.el.id === "tahun" || s.el.id === "ketemu" && cur < H * 0.4)) live = true;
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
  var berkas = fetch("isi.enc", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error("muat"); return r.arrayBuffer(); }); berkas.catch(function () {});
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
  app.innerHTML = '<section class="gerbang"><div class="sapa"><div class="antre">' + kopi() + '<svg class="gembok" viewBox="0 0 74 92"><path class="sengkang" d="M20 40V22Q20 5 37 5T54 22V40" fill="none" stroke="' + K + '" stroke-width="13" stroke-linecap="round"/><path class="sengkang" d="M20 40V22Q20 5 37 5T54 22V40" fill="none" stroke="#e3c19a" stroke-width="5" stroke-linecap="round"/><g transform="translate(0 27)"><path d="' + HATI + '" fill="#c6663f" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/><path d="M37 24a6 6 0 0 1 3 11l2 10H32l2-10a6 6 0 0 1 3-11Z" fill="' + K + '"/></g></svg>' + susu() +
    '</div><h1 class="gede">Hai biii</h1></div><form><label for="sandi">Coba tebak passnya apa, cluenya IG</label><input id="sandi" type="text" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="go" aria-describedby="info" required><p role="status" id="info"></p><button type="submit" class="gede">Buka</button></form></section>';
  var gb = $(".gerbang"), fm = $("form", gb), inp = $("#sandi"), tb = $("button", gb), info = $("#info"), sibuk = false, ketik = 0;
  function muka(m) { $$(".ch", gb).forEach(function (c) { c.dataset.m = m; }); }
  function coba(sandi, diam) {
    if (sibuk) return; sibuk = true; tb.textContent = "Sebentar"; tb.setAttribute("aria-busy", "true"); info.textContent = "";
    buka(sandi).then(function (isi) {
      try { sessionStorage.setItem("pikacu", sandi); } catch (x) {}
      inp.blur(); muka("riang"); gb.classList.add("lolos"); if (!diam && navigator.vibrate) navigator.vibrate([10, 60, 20]);
      setTimeout(function () { if (!diam) scrollTo(0, 0); mulai(isi); }, diam || calm ? 0 : 950);
    }, function (x) {
      sibuk = false; tb.textContent = "Buka"; tb.removeAttribute("aria-busy"); if (diam) return; muka("sedih"); fm.classList.add("galat");
      info.textContent = x.message === "salah" ? "Bukan itu. Coba lagi, ya." : "Belum bisa dimuat. Cek internetnya, lalu muat ulang halamannya.";
      gb.classList.remove("geleng"); void gb.offsetWidth; gb.classList.add("geleng"); inp.select();
    });
  }
  fm.addEventListener("submit", function (ev) { ev.preventDefault(); if (inp.value.trim()) coba(inp.value); });
  /* the two of them hop in turn with every letter */
  inp.addEventListener("input", function () {
    muka("senang"); info.textContent = ""; fm.classList.remove("galat"); var c = $$(".ch svg", gb)[ketik++ % 2];
    if (!calm && c.animate) c.animate([{ transform: "none" }, { transform: "translateY(-12px) scale(.96,1.06)" }, { transform: "none" }], { duration: 220 });
  });
  try { var ingat = sessionStorage.getItem("pikacu"); if (ingat) coba(ingat, true); } catch (x) {}
})();

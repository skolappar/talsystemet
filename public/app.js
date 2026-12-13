/* Talsystemet – spel. Egyptiska tecken, romerska siffror och mayasiffror, matematik åk 4–6. */
(function () {
  "use strict";
  var D = window.TS;
  var S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  /* Dubbeltryck: ett andra tryck inom 450 ms efter ett godkänt tryck, eller efter att skärmen
     bytts, räknas inte. Ett fel kort som redan är markerat räknas inte igen. */
  var sparrTill = 0;
  function sparr(ms) { sparrTill = Date.now() + (ms || 450); }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("button");
    if (!b || b.id === "ljudknapp") return;
    if (Date.now() < sparrTill || b.classList.contains("fel")) {
      e.stopImmediatePropagation(); e.preventDefault(); return;
    }
    sparr();
  }, true);

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var K = "#22303a", L = "#d9e4d6", GUL = "#e8b53a", RED = "#b5493f", BLUE = "#4a7fa5",
    PAPER = "#fdf8ec", SAND = "#f1e4c8", BRUN = "#8a5a2b", TERR = "#a0522d";

  function svg(inner) { return '<svg viewBox="0 0 400 300" aria-hidden="true">' + inner + '</svg>'; }
  function txt(x, y, s, size, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 18) +
      '" font-weight="' + (weight || 400) + '" fill="' + (fill || K) + '">' + s + '</text>';
  }
  function botten(y, f) { return '<rect x="0" y="' + y + '" width="400" height="' + (300 - y) + '" fill="' + (f || L) + '"/>'; }

  /* ---------- egyptiska tecken: streck = 1, båge (hälben) = 10 ---------- */
  function egyptier(n) {
    var tiotal = Math.floor(n / 10), ental = n % 10;
    var o = '<rect x="0" y="0" width="400" height="300" fill="' + SAND + '"/>';
    var tecken = [];
    var i;
    for (i = 0; i < tiotal; i++) tecken.push("tio");
    for (i = 0; i < ental; i++) tecken.push("ett");
    if (!tecken.length) tecken.push("ett");
    /* en rad, med luft mellan tecknen: en båge tar 50 enheter, ett streck 30 */
    var bredd = { tio: 50, ett: 30 };
    var total = tecken.reduce(function (s, t) { return s + bredd[t]; }, 0);
    var x = 200 - total / 2, y = 130;
    tecken.forEach(function (t) {
      var cx = x + bredd[t] / 2;
      if (t === "tio") {
        /* båge (hälbenet): ett upp-och-nedvänt U, utan streck under */
        o += '<path d="M' + (cx - 15) + ' ' + (y + 16) + ' V' + (y - 6) + ' Q' + (cx - 15) + ' ' + (y - 24) + ' ' + cx + ' ' + (y - 24) +
          ' Q' + (cx + 15) + ' ' + (y - 24) + ' ' + (cx + 15) + ' ' + (y - 6) + ' V' + (y + 16) + '" fill="none" stroke="' + TERR +
          '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>';
      } else {
        o += '<line x1="' + cx + '" y1="' + (y - 22) + '" x2="' + cx + '" y2="' + (y + 16) +
          '" stroke="' + BRUN + '" stroke-width="7" stroke-linecap="round"/>';
      }
      x += bredd[t];
    });
    o += txt(200, 268, "egyptiska tecken", 20, K, 700);
    o += txt(200, 292, "streck = 1 · båge = 10", 16, "#6b5b45");
    return svg(o);
  }

  /* ---------- mayasiffror: prick = 1, streck = 5, snäcka = 0 ---------- */
  function mayaTecken(varden, cx, cy) {
    /* varden 0–19 ritas som en mayasiffra centrerad kring cx, cy */
    if (varden === 0) {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="26" ry="15" fill="none" stroke="' + TERR + '" stroke-width="7"/>' +
        '<path d="M' + (cx - 16) + ' ' + (cy - 4) + ' q16 10 32 0" fill="none" stroke="' + TERR + '" stroke-width="5"/>';
    }
    var streck = Math.floor(varden / 5), prickar = varden % 5, o = "";
    var i;
    for (i = 0; i < streck; i++) {
      o += '<rect x="' + (cx - 34) + '" y="' + (cy - 6 + i * 14) + '" width="68" height="9" rx="4" fill="' + TERR + '"/>';
    }
    /* prickarna ligger direkt ovanför det översta strecket (eller mitt i raden utan streck) */
    var py = streck ? cy - 18 : cy;
    for (i = 0; i < prickar; i++) {
      var px = cx - (prickar - 1) * 13 + i * 26;
      o += '<circle cx="' + px + '" cy="' + py + '" r="7.5" fill="' + TERR + '"/>';
    }
    return o;
  }

  function maya(rader) {
    /* rader: array med värden, översta raden först (värde 20 per enhet) */
    var o = '<rect x="0" y="0" width="400" height="300" fill="' + SAND + '"/>';
    var n = rader.length;
    var topp = 200 - (n - 1) * 62;
    rader.forEach(function (v, i) {
      o += mayaTecken(v, 200, topp + i * 62);
    });
    if (n > 1) {
      o += '<line x1="120" y1="' + (topp + 34) + '" x2="280" y2="' + (topp + 34) + '" stroke="#b8a17c" stroke-width="3" stroke-dasharray="8 7"/>';
    }
    o += txt(200, 268, "mayasiffror", 20, K, 700);
    o += txt(200, 292, "prick = 1 · streck = 5 · snäcka = 0", 15, "#6b5b45");
    return svg(o);
  }

  /* ---------- arabiskt tal (nivå 2: talet står, romerska siffror är svaret) ---------- */
  function tal(n) {
    var o = '<rect x="0" y="0" width="400" height="300" fill="' + SAND + '"/>';
    o += '<rect x="96" y="66" width="208" height="140" rx="14" fill="' + PAPER + '" stroke="' + TERR + '" stroke-width="5"/>';
    o += '<text x="200" y="168" text-anchor="middle" font-size="92" font-weight="700" fill="' + K + '">' + n + '</text>';
    o += txt(200, 244, "så här skrivs talet i dag", 18, K, 700);
    o += txt(200, 272, "I = 1 · V = 5 · X = 10 · L = 50", 17, "#6b5b45");
    return svg(o);
  }

  /* ---------- ritningar per uppgift ---------- */
  function egy13Svg() { return egyptier(13); }
  function egy24Svg() { return egyptier(24); }
  function egy31Svg() { return egyptier(31); }
  function egy40Svg() { return egyptier(40); }
  function egy7Svg() { return egyptier(7); }
  function tal14Svg() { return tal(14); }
  function tal9Svg() { return tal(9); }
  function tal19Svg() { return tal(19); }
  function tal24Svg() { return tal(24); }
  function tal40Svg() { return tal(40); }
  function maya7Svg() { return maya([7]); }
  function maya12Svg() { return maya([12]); }
  function maya19Svg() { return maya([19]); }
  function maya0Svg() { return maya([0]); }
  function maya23Svg() { return maya([1, 3]); }

  var RITNING = {
    egy13: egy13Svg, egy24: egy24Svg, egy31: egy31Svg, egy40: egy40Svg, egy7: egy7Svg,
    tal14: tal14Svg, tal9: tal9Svg, tal19: tal19Svg, tal24: tal24Svg, tal40: tal40Svg,
    maya7: maya7Svg, maya12: maya12Svg, maya19: maya19Svg, maya0: maya0Svg, maya23: maya23Svg
  };

  function rita(u) {
    var f = RITNING[u.ritning] || maya23Svg;
    scen.innerHTML = f();
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.setAttribute("aria-label", "Svar " + u.alt[i]);
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    $("spela").scrollTop = 0;
    sparr();
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = u.forklaring; forklaring.hidden = false;
      $("nastarad").hidden = false;
      sparr();
      $("nasta").scrollIntoView({ block: "nearest" });
      prata(D.RATT + " " + u.forklaring);
    } else {
      var kort = svar.querySelector('[data-i="' + i + '"]');
      if (kort && kort.classList.contains("fel")) return;
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) prata(D.FEL1);
      else { markera(u.r, "puls"); prata(D.FEL2); }
    }
  }

  /* Nästa: rösten får tala klart tills barnet trycker. Efter nivå 3 kommer slutskärmen direkt. */
  function nasta() {
    if (!S.svarad) return;
    $("nastarad").hidden = true;
    S.svarad = false;
    tyst();
    S.idx++;
    if (S.idx < items().length) { visa(); return; }
    if (S.niva < 3) nivaKlar(); else slut();
  }

  function nivaKlar() {
    var n = items().length;
    $("spela").hidden = true;
    $("niva-titel").textContent = "Nivån är klar!";
    $("niva-stjarnor").textContent = n + " uppgifter gjorda · " + (S.stjarnor - S.nivaStart) + " av " + n + " stjärnor";
    $("niva-vidare").textContent = "Nästa nivå";
    $("nivaklar").hidden = false;
    sparr();
    prata(D.NIVA_KLAR);
  }

  function nastaNiva() {
    $("nivaklar").hidden = true;
    S.niva++; S.idx = 0; S.nivaStart = S.stjarnor;
    $("spela").hidden = false;
    visa();
    skicka("level", S.niva);
    prata(D.NIVAER[S.niva - 1].intro);
  }

  function slut() {
    $("spela").hidden = true;
    $("nivaklar").hidden = true;
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    sparr();
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  $("nasta").addEventListener("click", nasta);
  $("niva-vidare").addEventListener("click", nastaNiva);
  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu, ritning: RITNING };
})();

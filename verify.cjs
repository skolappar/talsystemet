#!/usr/bin/env node
/* verify.cjs – statiska kontroller av Talsystemet före push. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const P = path.join(__dirname, "public");
const fail = [];
const ok = (m) => console.log("  ok   " + m);
const bad = (m) => { console.log("  FEL  " + m); fail.push(m); };

/* ---------- data ---------- */
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(P, "data.js"), "utf8"), ctx);
const D = ctx.window.TS;
if (!D) bad("data.js sätter inte window.TS");
const U = D.UPPGIFTER;

/* 1. femton uppgifter, fem per nivå, unika frågor */
U.length === 15 ? ok("15 uppgifter") : bad("antal uppgifter = " + U.length);
[1, 2, 3].forEach((n) => {
  const k = U.filter((u) => u.niva === n).length;
  k === 5 ? ok("nivå " + n + " har 5 uppgifter") : bad("nivå " + n + " har " + k);
});
new Set(U.map((u) => u.fraga)).size === 15 ? ok("alla frågor är olika") : bad("dubbla frågor");

/* 2. varje uppgift: tre unika svar, r pekar på rätt, förklaring och ritning finns */
const svar = ["13", "31", "4", "24", "42", "6", "40", "44", "7", "70",
  "XVI", "XIV", "IXV", "IX", "XI", "VIIII", "IXX", "XIX", "XXI", "XXIV", "XXVI", "IVXX",
  "XL", "LX", "XXXX", "VI", "XC", "3", "10", "12", "22", "9", "34", "19", "0", "1", "5", "23", "43"];
U.forEach((u, i) => {
  const tag = "uppgift " + (i + 1);
  if (u.alt.length !== 3) bad(tag + ": " + u.alt.length + " svar");
  if (new Set(u.alt).size !== 3) bad(tag + ": dubbla svar");
  if (typeof u.r !== "number" || u.r < 0 || u.r > 2) bad(tag + ": r ogiltigt");
  if (!u.forklaring || u.forklaring.length < 30) bad(tag + ": förklaring saknas/kort");
  if (!u.fraga.endsWith("?")) bad(tag + ": frågan slutar inte med ?");
  u.alt.forEach((a) => { if (svar.indexOf(a) < 0) bad(tag + ": okänt svarsvärde " + a); });
  /* rätt svar får inte stå som tal i frågan (avslöjar svaret) */
  if (/^\d+$/.test(u.alt[u.r]) && u.fraga.indexOf(u.alt[u.r]) >= 0 && u.niva !== 2)
    bad(tag + ": svaret " + u.alt[u.r] + " står i frågan");
});

/* 3. facit – rätt svar per uppgift, i ordning */
const FACIT = ["13", "24", "31", "40", "7", "XIV", "IX", "XIX", "XXIV", "XL", "7", "12", "19", "0", "23"];
U.forEach((u, i) => {
  if (u.alt[u.r] !== FACIT[i]) bad("uppgift " + (i + 1) + ": svar " + u.alt[u.r] + " ≠ facit " + FACIT[i]);
});
if (!fail.length) ok("facit stämmer för alla 15");

/* 4. ritningarna finns i app.js */
const app = fs.readFileSync(path.join(P, "app.js"), "utf8");
const RITNING = {};
U.forEach((u) => { RITNING[u.ritning] = true; });
const funktion = { egy13: 13, egy24: 24, egy31: 31, egy40: 40, egy7: 7, maya7: 7, maya12: 12, maya19: 19, maya0: 0 };
Object.keys(funktion).forEach((k) => {
  if (app.indexOf(k + "Svg") < 0) bad("ritning " + k + " saknar svg-funktion");
});
["tal14", "tal9", "tal19", "tal24", "tal40", "maya23"].forEach((k) => {
  if (app.indexOf(k + "Svg") < 0) bad("ritning " + k + " saknar svg-funktion");
});

/* 5. inga barnuppgifter, ingen talsyntes, inga länkar ut */
const all = fs.readdirSync(P).filter((f) => /\.(js|html|css)$/.test(f)).map((f) => fs.readFileSync(path.join(P, f), "utf8")).join("\n");
if (/speechSynthesis|SpeechSynthesisUtterance/.test(all)) bad("talsyntes i koden");
else ok("ingen talsyntes");
if (/localStorage|document\.cookie|indexedDB/.test(all)) bad("lagrar data i webbläsaren");
else ok("lagrar ingenting");
const html = fs.readFileSync(path.join(P, "index.html"), "utf8");
if (!/lang="sv"/.test(html)) bad("html lang=sv saknas");
if (!/kotten\.js/.test(html)) bad("kotten.js saknas");
if (/<a [^>]+href="https?:\/\/(?!www\.skolappar\.org)/.test(html)) bad("länk ut ur appen");
if (!/name="viewport"[^>]*viewport-fit=cover/.test(html)) bad("viewport-fit=cover saknas");
if (!/prefers-reduced-motion/.test(fs.readFileSync(path.join(P, "styles.css"), "utf8"))) bad("prefers-reduced-motion saknas");

/* 6. ljud: varje mening appen säger har en fil */
const rosten = fs.readFileSync(path.join(P, "ljud", "rosten.js"), "utf8");
const linjer = [].concat(D.NIVAER.map((n) => n.intro),
  U.map((u) => u.fraga), U.map((u) => D.RATT + " " + u.forklaring),
  [D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.ALLA_KLARA + " " + D.SLUT_RAD]);
const linesPath = path.join(P, "ljud", "lines.js");
if (!fs.existsSync(linesPath)) {
  bad("ljud/lines.js saknas – kör mp3.py");
} else {
  const lctx = { window: {} };
  vm.createContext(lctx);
  vm.runInContext(fs.readFileSync(linesPath, "utf8"), lctx);
  const ROST = lctx.window.__ROST || {};
  const saknas = linjer.filter((t) => !ROST[t]);
  saknas.length ? bad(saknas.length + " meningar saknar mp3: " + saknas[0].slice(0, 40)) : ok(linjer.length + " meningar har mp3");
  Object.keys(ROST).forEach((t) => {
    if (!fs.existsSync(path.join(P, "ljud", ROST[t] + ".mp3"))) bad("mp3-fil saknas: " + ROST[t]);
  });
}

/* 7. ikoner och bilder */
["icon-512.png", "icon-192.png", "icon-maskable-512.png", "icon-maskable-192.png", "favicon-48.png", "apple-touch-icon.png", "favicon.svg", "site.webmanifest"].forEach((f) => {
  if (!fs.existsSync(path.join(P, f))) bad("saknar " + f);
});
const kort = path.join(P, "kort.png");
if (!fs.existsSync(kort)) bad("kort.png saknas (1200×900)");
else {
  const b = fs.readFileSync(kort);
  const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  (w === 1200 && h === 900) ? ok("kort.png 1200×900") : bad("kort.png är " + w + "×" + h);
}

/* 8. app.js: nästa-knapp på egen rad, inget autoavancemang */
if (!/nastarad/.test(html) || !/id="nasta"/.test(html)) bad("Nästa-knappen saknar egen rad");
if (/setTimeout\([^)]*nasta/.test(app)) bad("autoavancemang till Nästa finns kvar");

console.log(fail.length ? "\n" + fail.length + " FEL" : "\nAllt grönt.");
process.exit(fail.length ? 1 : 0);

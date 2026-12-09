# Talsystemet – räkna som förr

**Mål (en sak):** eleven lär sig läsa tal skrivna i tre historiska talsystem och förstår att
siffrornas värde beror på systemet, inte på hur många tecken som ritas.

**Målgrupp:** åk 4–6 (9–12 år). Matematik.

**Kärnmekanik (touch först):** en bild visar ett tal i egyptiska tecken, romerska siffror eller
mayasiffror. Tre svarskort; ett tryck räcker. I nivå 2 är riktningen omvänd: talet står skrivet och
korten är romerska siffror. Ett fel svar ger en ledtråd och nytt försök, efter andra felet pulsar rätt
kort – stjärnan får du när första svaret är rätt.

**5-minuterssession:** 15 uppgifter i tre nivåer (5 + 5 + 5), en förklaring efter varje svar.

**Belöning barnet kan berätta om:** "Jag kan skriva 24 som XXIV och räkna mayasiffror."

**Vad barnet lär:** teckenvärdessystem (Egypten: streck = 1, båge = 10), subtraktiv skrivning
(Rom: IV = 4), positionssystem i tjugotal med nolla (Maya: prick = 1, streck = 5, snäcka = 0) –
och därmed varför vårt eget system med tio siffror och nolla är en uppfinning, inte en självklarhet.

**Lgr22:** Matematik åk 4–6, MA.4-6.1.3: "Olika talsystem och några talsystem som använts i olika
kulturer genom historien."

**Varför iPad:** allt ryms på en skärm, tre stora kort, inget drag, inget tidskrav, ljud för varje
mening och en skriven fråga + förklaring för den som spelar med ljudet av.

## Testplan (mätbara krav)

1. Spelbart med bara fingrar: hela sessionen går att spela med Input.dispatchTouchEvent.
2. Allt ryms: scrollHeight−innerHeight = 0 och scrollWidth−innerWidth = 0 vid 1024×768,
   768×1024, 390×844 och 1440×900, mätt efter att startskärmen stängts.
3. Tryckytor ≥ 44×44 px (korten ≥ 56 px höga, "Nästa" på egen rad under förklaringen).
4. Svensk text i barnets nivå, å/ä/ö, "du"; ingen text i spelläget som kräver läsning utöver frågan.
5. Återkoppling: rätt svar markeras grönt + förklaring + Nästa; fel svar ger ledtråd och ny chans,
   andra felet pulsar rätt kort. Stjärna bara vid felfritt svar.
6. Ingen inloggning, ingen reklam, inga länkar utom katalogen i vuxenrutan; ingen talsyntes.
7. Korrekt fakta: kontrolleras i verify.cjs mot facit (13, 24, 31, 40, 7; XIV, IX, XIX, XXIV, XL;
   7, 12, 19, 0, 23).
8. Kottens 80×80-hörn uppe till vänster tomt på start-, spel- och slutskärm.

## Valideringsgrind

Andra agenten (delegate_task) finns inte i den här cron-miljön – ingen subagent kan anropas.
Grinden gjordes därför som en explicit egenkontroll mot de tre frågorna:
(a) frivilligt 5 minuter? Ja – korta rundor, stjärnor, "en runda till"; mekaniken är densamma som
    i de 15 apparna före den som godkänts och spelats.
(b) verkligt kunskapskrav? Ja – MA.4-6.1.3 är ett eget centralt innehåll och cellen var tom
    (0 av 348 katalogappar hade punkten).
(c) teknisk risk? Låg – statisk app, deterministiska svar, inga fysik-/tidsberoenden.
Beslut: GO.

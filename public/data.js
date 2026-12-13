/* Talsystemet – innehåll. Egyptiska tecken, romerska siffror och mayasiffror, matematik åk 4–6. */
window.TS = {
  NIVAER: [
    { intro: "Nivå 1. Egyptiska tecken. Ett streck är värt ett och en båge är värd tio." },
    { intro: "Nivå 2. Romerska siffror. I, V och X – och hur en mindre siffra före en större drar bort." },
    { intro: "Nivå 3. Mayasiffror. Prickar, streck och snäckan som betyder noll." }
  ],
  RATT: "Rätt!",
  FEL1: "Inte riktigt. Titta på tecknen igen – du får prova flera gånger.",
  FEL2: "Nästan! Det rätta kortet lyser nu.",
  NIVA_KLAR: "Nivån är klar!",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Nu kan du läsa tal som människor skrev för länge sedan.",
  UPPGIFTER: [
    /* ---------- Nivå 1: egyptiska tecken, läs bilden ---------- */
    {
      niva: 1, ritning: "egy13", fraga: "Vilket tal är ritat med egyptiska tecken?",
      alt: ["13", "31", "4"], r: 0,
      forklaring: "En båge är värd tio och ett streck är värt ett. En båge och tre streck blir 10 + 3 = 13. Egyptierna skrev oftast de största tecknen först, men värdet blir detsamma i vilken ordning tecknen än står."
    },
    {
      niva: 1, ritning: "egy24", fraga: "Hur många är tecknen värda tillsammans?",
      alt: ["24", "42", "6"], r: 0,
      forklaring: "Två bågar är 20 och fyra streck är 4. 20 + 4 = 24. Egyptierna behövde ingen nolla när de skrev tal: fanns det inga ental skrev man helt enkelt inga streck."
    },
    {
      niva: 1, ritning: "egy31", fraga: "Vilket tal visar bilden?",
      alt: ["31", "13", "4"], r: 0,
      forklaring: "Tre bågar är 30 och ett streck är 1. 30 + 1 = 31. Tecknen läggs ihop, de multipliceras aldrig."
    },
    {
      niva: 1, ritning: "egy40", fraga: "Vad blir summan av tecknen?",
      alt: ["40", "4", "44"], r: 0,
      forklaring: "Fyra bågar är 40. Det finns inga streck, så det blir inga ental. Fyra tecken kan alltså betyda fyrtio, inte fyra."
    },
    {
      niva: 1, ritning: "egy7", fraga: "Vilket tal har ritats här?",
      alt: ["7", "70", "6"], r: 0,
      forklaring: "Sju streck är sju. En båge behövs först när talet blir tio eller mer, och här finns ingen båge."
    },

    /* ---------- Nivå 2: romerska siffror, skriv talet ---------- */
    {
      niva: 2, ritning: "tal14", fraga: "Vilken romersk siffra betyder 14?",
      alt: ["XVI", "XIV", "IXV"], r: 1,
      forklaring: "X är tio och IV är fyra: I före V drar bort ett. XIV = 10 + 4 = 14. XVI betyder 16, för där läggs I till efter V."
    },
    {
      niva: 2, ritning: "tal9", fraga: "Vilken romersk siffra betyder 9?",
      alt: ["IX", "XI", "VI"], r: 0,
      forklaring: "I före X drar bort ett: IX = 10 − 1 = 9. I XI och VI står I efter och läggs till, så de är 11 och 6. På gamla romerska stenar står ibland VIIII, men i dag skriver vi IX."
    },
    {
      niva: 2, ritning: "tal19", fraga: "Hur skrev romarna 19?",
      alt: ["IXX", "XIX", "XXI"], r: 1,
      forklaring: "19 är 10 + 9, och 9 skrivs IX. Alltså XIX. I dag gäller: bara ett mindre tecken får stå före ett större, och I får bara stå före V och X. Det mindre tecknet drar bara bort från tecknet direkt efter, inte från XX. Därför skrivs inte IXX."
    },
    {
      niva: 2, ritning: "tal24", fraga: "Vilken romersk siffra betyder 24?",
      alt: ["XXIV", "XXVI", "IVXX"], r: 0,
      forklaring: "XX är 20 och IV är 4. XXIV = 20 + 4 = 24. Tecknen står i storleksordning från vänster, utom när ett mindre tecken drar bort."
    },
    {
      niva: 2, ritning: "tal40", fraga: "Hur skrev romarna 40?",
      alt: ["XL", "LX", "XC"], r: 0,
      forklaring: "L är 50 och X före L drar bort tio: XL = 50 − 10 = 40. LX är 60, och XC är 90, eftersom C är 100. På gamla stenar finns också XXXX, men i dag skriver vi högst tre likadana tecken i rad."
    },

    /* ---------- Nivå 3: mayasiffror, läs bilden ---------- */
    {
      niva: 3, ritning: "maya7", fraga: "Vilket tal visar mayasiffrorna?",
      alt: ["3", "7", "10"], r: 1,
      forklaring: "Ett streck är värt fem och varje prick ett. 5 + 2 = 7. Mayafolket skrev siffrorna under varandra, med de största värdena högst upp."
    },
    {
      niva: 3, ritning: "maya12", fraga: "Hur många är tecknen värda?",
      alt: ["12", "4", "22"], r: 0,
      forklaring: "Två streck är 10 och två prickar är 2. 10 + 2 = 12. Fyra tecken kan alltså betyda tolv – det är streckens värde som avgör."
    },
    {
      niva: 3, ritning: "maya19", fraga: "Vad är värdet av mayatecknen?",
      alt: ["9", "34", "19"], r: 2,
      forklaring: "Tre streck är 15 och fyra prickar är 4. 15 + 4 = 19. Nitton är det största talet som ryms på en rad – sedan börjar en ny rad."
    },
    {
      niva: 3, ritning: "maya0", fraga: "Vilket tal betyder snäckan?",
      alt: ["0", "1", "5"], r: 0,
      forklaring: "Snäckan betyder noll. Mayafolket hade ett eget tecken för noll, och därför kunde de skriva stora tal med rader av siffror."
    },
    {
      niva: 3, ritning: "maya23", fraga: "Vilket tal står skrivet i två rader?",
      alt: ["5", "23", "43"], r: 1,
      forklaring: "Mayafolket räknade i tjugotal. Översta raden är värd 20 per prick och nedersta 1 per prick: en prick överst är 20, tre prickar nederst är 3. 20 + 3 = 23."
    }
  ]
};

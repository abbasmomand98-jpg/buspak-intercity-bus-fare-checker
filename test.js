// BusPak unit tests — node test.js
const D = require("./data.js");
const L = require("./logic.js");
let n = 0;
function eq(actual, expected, msg) {
  n++;
  if (actual !== expected) { console.error("FAIL:", msg, "got", actual, "want", expected); process.exit(1); }
}
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }

// Canonical math (brief-verified)
eq(L.total(1900, 4), 7600, "Skyways 4 seats");
eq(L.total(2000, 4), 8000, "FMBT low 4 seats");
eq(L.total(2150, 4), 8600, "FMBT high 4 seats");
eq(L.total(2250, 4), 9000, "Daewoo Luxury off-peak 4");
eq(L.total(2750, 4), 11000, "Daewoo Luxury daytime 4");
eq(L.total(3610, 4), 14440, "Daewoo Platinum 4");
eq(14440 - 7600, 6840, "family gap");
eq(3610 - 1900, 1710, "solo gap");
eq(7600 * 2, 15200, "Skyways return");
eq(14440 * 2, 28880, "Platinum return");
eq(28880 - 15200, 13680, "return gap");

// Compare across seat counts
for (let seats = 1; seats <= 6; seats++) {
  const c = L.compare(D.fares, seats);
  eq(c.cheapest.id, "skyways", "cheapest seats=" + seats);
  eq(c.priciest.id, "daewoo-platinum", "priciest seats=" + seats);
  eq(c.gap, 1710 * seats, "gap seats=" + seats);
  eq(c.returnGap, 3420 * seats, "return gap seats=" + seats);
  c.rows.forEach(r => {
    eq(r.total, r.fare * seats, r.id + " total seats=" + seats);
    eq(r.returnTotal, r.fare * seats * 2, r.id + " return seats=" + seats);
  });
}
// Fare ordering + data integrity
eq(D.fares.length, 5, "5 fare rows");
for (let i = 1; i < D.fares.length; i++) ok(D.fares[i].fare > D.fares[i - 1].fare, "fares ascending " + i);
eq(D.fares[0].fare, 1900, "Skyways fare"); eq(D.fares[4].fare, 3610, "Platinum fare");
eq(D.route.km, 375, "375 km"); eq(D.today, "2026-12-12", "today pinned");
eq(D.persona.seats, 4, "Hamza 4 seats"); eq(D.traps.length, 8, "8 traps");
eq(D.quiz.length, 8, "8 quiz"); eq(D.checklist.length, 6, "6 checks");
eq(D.departures.length, 4, "4 departures"); eq(D.otherRoutes.length, 10, "10 other routes");

// Fog verdicts for every hour
for (let h = 0; h < 24; h++) {
  const want = h < 10 ? "HIGH RISK" : h === 10 ? "SAFEST" : h <= 18 ? "SAFE" : "CAUTION";
  eq(L.verdictForHour(h), want, "verdict hour " + h);
}
D.departures.forEach(d => eq(L.verdictForHour(d.hour), d.verdict, "departure verdict " + d.time));

// Arrivals (~4h30m)
eq(L.arrival(10), "~2:30 PM", "10am arrival");
eq(L.arrival(14), "~6:30 PM", "2pm arrival");
eq(L.arrival(20), "~12:30 AM", "8pm arrival");
eq(L.arrival(6), "~10:30 AM", "6am nominal arrival");
eq(L.arrival(0), "~4:30 AM", "midnight arrival");
eq(L.arrival(12), "~4:30 PM", "noon arrival");

// Quiz scoring: all right, all wrong, mixed, unanswered
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => q.a)).score, 8, "quiz all right");
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => !q.a)).score, 0, "quiz all wrong");
eq(L.scoreQuiz(D.quiz, D.quiz.map(() => null)).score, 0, "quiz unanswered");
for (let i = 0; i < 8; i++) {
  const ans = D.quiz.map(q => q.a); ans[i] = !ans[i];
  eq(L.scoreQuiz(D.quiz, ans).score, 7, "quiz one wrong " + i);
  eq(L.scoreQuiz(D.quiz, ans).detail[i].ok, false, "quiz detail " + i);
}

// Rupee formatting (Western grouping, canonical figures)
eq(L.rs(1900), "Rs 1,900", "rs 1900"); eq(L.rs(3610), "Rs 3,610", "rs 3610");
eq(L.rs(7600), "Rs 7,600", "rs 7600"); eq(L.rs(14440), "Rs 14,440", "rs 14440");
eq(L.rs(6840), "Rs 6,840", "rs 6840"); eq(L.rs(28880), "Rs 28,880", "rs 28880");
eq(L.rs(0), "Rs 0", "rs 0");

// Progress
for (let done = 0; done <= 6; done++) {
  const p = L.progress(done, 6);
  eq(p.done, done, "progress done"); eq(p.pct, Math.round(done / 6 * 100), "progress pct");
}
eq(L.progress(0, 0).pct, 0, "progress empty");

console.log(n + " unit assertions passed");

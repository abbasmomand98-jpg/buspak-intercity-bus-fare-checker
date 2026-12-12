// BusPak pure logic — no DOM, unit-testable in Node.
const BusPakLogic = (() => {
  function rs(n) { return "Rs " + Number(n).toLocaleString("en-US"); }
  function total(fare, seats) { return fare * seats; }
  function compare(fares, seats) {
    const rows = fares.map(f => ({ ...f, seats, total: total(f.fare, seats), returnTotal: total(f.fare, seats) * 2 }));
    const cheapest = rows.reduce((a, b) => (b.total < a.total ? b : a), rows[0]);
    const priciest = rows.reduce((a, b) => (b.total > a.total ? b : a), rows[0]);
    return { rows, cheapest, priciest, gap: priciest.total - cheapest.total, returnGap: priciest.returnTotal - cheapest.returnTotal };
  }
  function verdictForHour(hour) {
    if (hour < 10) return "HIGH RISK";
    if (hour === 10) return "SAFEST";
    if (hour <= 18) return "SAFE";
    return "CAUTION";
  }
  function arrival(hour, mins) {
    const totalMins = hour * 60 + (mins || 270); // ~4h30m
    let h = Math.floor(totalMins / 60) % 24; const m = totalMins % 60;
    const ap = h >= 12 ? "PM" : "AM"; let h12 = h % 12; if (h12 === 0) h12 = 12;
    return "~" + h12 + ":" + String(m).padStart(2, "0") + " " + ap;
  }
  function scoreQuiz(quiz, answers) {
    let score = 0; const detail = quiz.map((item, i) => {
      const ok = answers[i] === item.a; if (ok) score++;
      return { ok, why: item.why };
    });
    return { score, total: quiz.length, detail };
  }
  function progress(done, totalItems) {
    return { done, total: totalItems, pct: totalItems ? Math.round(done / totalItems * 100) : 0 };
  }
  return { rs, total, compare, verdictForHour, arrival, scoreQuiz, progress };
})();
if (typeof module !== "undefined") module.exports = BusPakLogic;

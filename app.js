// BusPak demo wiring. "Today" is pinned to 2026-12-12 so the sample
// figures (Rs 1,900 vs Rs 3,610, Rs 6,840 apart for 4) stay stable.
(function () {
  var D = BusPakData, L = BusPakLogic;
  var TODAY = D.today; // "2026-12-12"
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  // Tabs
  var tabs = ["fares", "planner", "trips", "spotter"];
  tabs.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () {
      tabs.forEach(function (u) {
        el("section-" + u).style.display = u === t ? "" : "none";
        el("tab-" + u).className = "tab-btn" + (u === t ? " active" : "");
      });
    });
  });

  // Fares
  var seatsSel = el("fare-seats"), opSel = el("fare-operator");
  [1, 2, 3, 4, 5, 6].forEach(function (n) {
    var o = document.createElement("option"); o.value = n; o.textContent = n + (n === 1 ? " seat" : " seats");
    if (n === 4) o.selected = true; seatsSel.appendChild(o);
  });
  D.fares.forEach(function (f) {
    var o = document.createElement("option"); o.value = f.id;
    o.textContent = f.operator + " — " + f.cls + " (" + L.rs(f.fare) + ")";
    opSel.appendChild(o);
  });
  function renderFares() {
    var seats = parseInt(seatsSel.value, 10) || 4;
    var cmp = L.compare(D.fares, seats);
    var picked = cmp.rows.filter(function (r) { return r.id === opSel.value; })[0] || cmp.cheapest;
    var html = '<div class="hero"><p class="eyebrow">CHEAPEST VS PRICIEST · ' + seats + ' SEATS · ' + esc(TODAY) + '</p>' +
      '<div class="big">' + L.rs(cmp.gap) + ' apart</div>' +
      '<p>' + esc(cmp.cheapest.operator) + ' ' + esc(cmp.cheapest.cls) + ' ' + L.rs(cmp.cheapest.total) +
      ' vs ' + esc(cmp.priciest.operator) + ' ' + esc(cmp.priciest.cls) + ' ' + L.rs(cmp.priciest.total) +
      '. Same M-2, same 375 km. Return gap ' + L.rs(cmp.returnGap) + '.</p></div>';
    cmp.rows.forEach(function (r) {
      html += '<div class="row"><div><span class="name">' + esc(r.operator) + ' — ' + esc(r.cls) + '</span>' +
        (r.tag ? '<span class="tag">' + esc(r.tag) + '</span>' : '') +
        '<div class="sub">' + esc(r.note) + ' · ' + seats + ' × ' + L.rs(r.fare) + '</div></div>' +
        '<div class="val">' + L.rs(r.total) + '<div class="sub">return ' + L.rs(r.returnTotal) + '</div></div></div>';
    });
    el("fare-result").innerHTML = html;
    el("fare-summary").textContent = "You picked " + picked.operator + " " + picked.cls + ": " + seats + " × " + L.rs(picked.fare) +
      " = " + L.rs(picked.total) + " one-way, " + L.rs(picked.returnTotal) + " return. Fares checked 11 Dec 2026 — confirm at booking.";
  }
  el("fare-btn").addEventListener("click", renderFares);
  seatsSel.addEventListener("change", renderFares);
  opSel.addEventListener("change", renderFares);

  el("routes-list").innerHTML = D.otherRoutes.map(function (r) {
    return '<div class="row"><div><span class="name">' + esc(r.route) + '</span><div class="sub">' + esc(r.source) + (r.time ? " · " + esc(r.time) : "") + '</div></div><div class="val">' + esc(r.fare) + '</div></div>';
  }).join("");

  // Planner
  var timeSel = el("planner-time");
  D.departures.forEach(function (d) {
    var o = document.createElement("option"); o.value = d.hour; o.textContent = d.time + " — " + d.verdict;
    if (d.hour === 10) o.selected = true; timeSel.appendChild(o);
  });
  function renderPlanner() {
    var hour = parseInt(timeSel.value, 10);
    var dep = D.departures.filter(function (d) { return d.hour === hour; })[0];
    var verdict = L.verdictForHour(hour);
    el("planner-result").innerHTML = '<div class="hero"><p class="eyebrow">DEPARTURE VERDICT · SAMPLE FOG STATUS</p>' +
      '<div class="big">' + esc(dep.time) + ' — ' + esc(verdict) + '</div>' +
      '<p>' + esc(dep.note) + '. Arrival ' + esc(dep.arrival) + ' (journey ~4h 30m, 375 km via M-2).</p></div>' +
      D.departures.map(function (d) {
        return '<div class="row"><div><span class="name">' + esc(d.time) + ' departure</span><div class="sub">' + esc(d.note) + '</div></div><div class="val">' + esc(d.verdict) + '<div class="sub">arrive ' + esc(d.arrival) + '</div></div></div>';
      }).join("");
    el("planner-summary").textContent = "NHMP advice: travel 10am–6pm. Helpline 130 (24h), advisory nhmp.gov.pk/travel-advisory. Sample status — not a live feed.";
  }
  el("planner-btn").addEventListener("click", renderPlanner);
  timeSel.addEventListener("change", renderPlanner);

  // Trips
  el("trips-list").innerHTML =
    '<div class="hero"><p class="eyebrow">MY TRIPS · HAMZA TARIQ, 29 · LAHORE · SAMPLE</p>' +
    '<div class="big">Sat 12 Dec · 10:00 AM</div>' +
    '<p>Lahore → Islamabad, 4 seats, Skyways Executive Plus, ' + L.rs(7600) + '. Arrive ~2:30 PM, in time for the family event.</p></div>' +
    [['Skyways · 4 seats', '4 × Rs 1,900 · Executive Plus', 'Rs 7,600'],
     ['Terminal', 'next to Metro, Islamabad side', 'Faizabad'],
     ['Journey', '~4–4.5 hours · arrive ~2:30 PM', '375 km · M-2'],
     ['Fog check', 'NHMP helpline before leaving', 'Call 130'],
     ['Return (sample)', 'Skyways return vs Platinum return Rs 28,880', 'Rs 15,200']]
    .map(function (r) {
      return '<div class="row"><div><span class="name">' + esc(r[0]) + '</span><div class="sub">' + esc(r[1]) + '</div></div><div class="val">' + esc(r[2]) + '</div></div>';
    }).join("");

  // Checklist (trips)
  function renderChecklist() {
    el("checklist-list").innerHTML = D.checklist.map(function (c, i) {
      return '<div class="check-item"><label><input type="checkbox" id="check-' + i + '"> ' + esc(c) + '</label></div>';
    }).join("");
    D.checklist.forEach(function (_, i) { el("check-" + i).addEventListener("change", updateChecklist); });
    updateChecklist();
  }
  function updateChecklist() {
    var done = 0;
    D.checklist.forEach(function (_, i) { if (el("check-" + i).checked) done++; });
    var p = L.progress(done, D.checklist.length);
    el("checklist-progress").textContent = p.done + " of " + p.total + " checks done (" + p.pct + "%).";
  }

  // Spotter quiz + traps + facts
  function renderQuiz() {
    el("quiz-list").innerHTML = D.quiz.map(function (q, i) {
      return '<div class="quiz-item"><p><strong>' + (i + 1) + '.</strong> ' + esc(q.q) + '</p>' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-true" value="true"> True</label> ' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-false" value="false"> False</label></div>';
    }).join("");
  }
  el("quiz-btn").addEventListener("click", function () {
    var answers = D.quiz.map(function (_, i) {
      if (el("quiz-" + i + "-true").checked) return true;
      if (el("quiz-" + i + "-false").checked) return false;
      return null;
    });
    var r = L.scoreQuiz(D.quiz, answers);
    el("quiz-result").innerHTML = '<div class="hero"><p class="eyebrow">YOUR SCORE</p><div class="big">' + r.score + ' of ' + r.total + '</div><p>' +
      (r.score === r.total ? "You know all 8 traps. Keep Rs 6,840." : "Check the traps below — each one costs money or the bus.") + '</p></div>' +
      r.detail.map(function (d, i) {
        return '<div class="row"><div><span class="name">' + (i + 1) + '. ' + (d.ok ? "Correct" : "Not quite") + '</span><div class="sub">' + esc(d.why) + '</div></div></div>';
      }).join("");
  });
  el("flags-list").innerHTML = D.traps.map(function (t, i) {
    return '<div class="row"><div><span class="name">' + (i + 1) + '. ' + esc(t.title) + '</span><div class="sub">' + esc(t.fix) + '</div></div></div>';
  }).join("");
  el("facts-strip").innerHTML = D.facts.map(function (f) {
    return '<div class="row"><div>' + esc(f) + '</div></div>';
  }).join("");

  el("reset-demo").addEventListener("click", function () {
    seatsSel.value = "4"; opSel.value = "skyways"; timeSel.value = "10";
    renderFares(); renderPlanner(); renderChecklist(); renderQuiz();
    el("quiz-result").innerHTML = "";
  });

  renderFares(); renderPlanner(); renderChecklist(); renderQuiz();
})();

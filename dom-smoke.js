// BusPak DOM smoke test — fake DOM, node dom-smoke.js
const fs = require("fs");
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }
function has(id, s, msg) { ok(els[id].innerHTML.includes(s) || els[id].textContent.includes(s), msg + " (missing: " + s + ")"); }

class El {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.style = {}; this.className = "";
    this._innerHTML = ""; this.textContent = ""; this.value = ""; this.checked = false;
    this.selected = false; this.listeners = {};
  }
  set innerHTML(v) {
    this._innerHTML = v;
    const re = /id="([^"]+)"/g; let m;
    while ((m = re.exec(v))) { if (!els[m[1]]) els[m[1]] = new El("div"); }
  }
  get innerHTML() { return this._innerHTML; }
  appendChild(c) {
    this.children.push(c);
    if (c.selected) this.value = c.value;
    if (!this.value) this.value = c.value;
    return c;
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  dispatch(ev) { (this.listeners[ev] || []).forEach(fn => fn()); }
}

const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const els = {};
let m; const idRe = /id="([^"]+)"/g;
while ((m = idRe.exec(html))) els[m[1]] = new El("div");
ok(Object.keys(els).length >= 20, "index.html exposes ids");

global.document = {
  getElementById: id => { if (!els[id]) els[id] = new El("div"); return els[id]; },
  createElement: tag => new El(tag)
};
global.BusPakData = require("./data.js");
global.BusPakLogic = require("./logic.js");
require("./app.js");

// Initial fares render: canonical figures
has("fare-result", "Rs 6,840 apart", "hero gap");
has("fare-result", "Rs 7,600", "Skyways total");
has("fare-result", "Rs 14,440", "Platinum total");
has("fare-result", "Rs 13,680", "return gap");
has("fare-result", "Skyways", "Skyways row");
has("fare-result", "CHEAPEST", "cheapest tag");
has("fare-summary", "confirm at booking", "fare honesty");
has("routes-list", "Lahore–Karachi", "other routes");
has("routes-list", "May 2026 list", "list labelled");

// Change seats to 1 -> solo gap Rs 1,710
els["fare-seats"].value = "1"; els["fare-seats"].dispatch("change");
has("fare-result", "Rs 1,710 apart", "solo gap");
els["fare-seats"].value = "4"; els["fare-btn"].dispatch("click");
has("fare-result", "Rs 6,840 apart", "family gap restored");

// Planner default + verdicts
has("planner-result", "10:00 AM — SAFEST", "planner safest");
has("planner-result", "HIGH RISK", "planner high risk row");
has("planner-summary", "130", "NHMP helpline");
els["planner-time"].value = "6"; els["planner-time"].dispatch("change");
has("planner-result", "6:00 AM — HIGH RISK", "6am verdict");
els["planner-time"].value = "20"; els["planner-btn"].dispatch("click");
has("planner-result", "CAUTION", "8pm caution");
has("planner-result", "~12:30 AM", "8pm arrival");

// Trips
has("trips-list", "HAMZA TARIQ", "persona");
has("trips-list", "Rs 7,600", "trip total");
has("trips-list", "Faizabad", "terminal");
has("checklist-progress", "0 of 6", "checklist start");
els["check-0"].checked = true; els["check-0"].dispatch("change");
has("checklist-progress", "1 of 6", "checklist progress");

// Spotter: traps, facts, quiz all-correct
has("flags-list", "Never share OTP", "trap 8");
has("facts-strip", "111-007-008", "Daewoo helpline");
const D = global.BusPakData;
D.quiz.forEach((q, i) => { els["quiz-" + i + (q.a ? "-true" : "-false")].checked = true; });
els["quiz-btn"].dispatch("click");
has("quiz-result", "8 of 8", "quiz perfect score");
has("quiz-result", "Keep Rs 6,840", "quiz reward line");

// Tabs switch sections
els["tab-planner"].dispatch("click");
ok(els["section-planner"].style.display === "", "planner visible");
ok(els["section-fares"].style.display === "none", "fares hidden");
ok(els["tab-planner"].className.includes("active"), "planner tab active");
els["tab-spotter"].dispatch("click");
ok(els["section-spotter"].style.display === "", "spotter visible");
els["tab-fares"].dispatch("click");
ok(els["section-fares"].style.display === "", "fares visible again");

// Reset restores defaults
els["reset-demo"].dispatch("click");
has("fare-result", "Rs 6,840 apart", "reset fares");
has("planner-result", "SAFEST", "reset planner");
ok(els["quiz-result"].innerHTML === "", "reset quiz cleared");

// HTML honesty + structure
["SAMPLE DATA", "confirm at booking", "not a live feed", "abbasmomand98@gmail.com",
 "Rs 1,900 or Rs 3,610", "NHMP 130"].forEach(s => ok(html.includes(s), "html contains " + s));
["data.js", "logic.js", "app.js", "style.css"].forEach(f => ok(html.includes(f), "html loads " + f));

console.log(n + " DOM assertions passed");

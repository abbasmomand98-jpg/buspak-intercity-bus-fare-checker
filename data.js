// BusPak canonical sample data. Fares checked 11 Dec 2026 (Sastaticket/Bookme
// per ticketbus.online guide); list fares labelled. People/dates SAMPLE.
// Fog status SAMPLE, not a live feed.
const BusPakData = {
  today: "2026-12-12",
  route: { from: "Lahore", to: "Islamabad", km: 375, via: "M-2", hours: "~4–4.5 hours" },
  persona: { name: "Hamza Tariq", age: 29, city: "Lahore", seats: 4, date: "Sat 12 Dec 2026" },
  fares: [
    { id: "skyways", operator: "Skyways", cls: "Executive Plus", fare: 1900, note: "~23 departures/day · Faizabad terminal next to Metro", tag: "CHEAPEST" },
    { id: "fmbt", operator: "Faisal Movers (FMBT)", cls: "Luxury", fare: 2000, fareHigh: 2150, note: "Rs 2,000–2,150 range · discounted Rs 1,806 seen 11 Dec", tag: "HAMZA" },
    { id: "daewoo-offpeak", operator: "Daewoo Express", cls: "Luxury (off-peak)", fare: 2250, note: "early / late departures", tag: "" },
    { id: "daewoo-day", operator: "Daewoo Express", cls: "Luxury (daytime)", fare: 2750, note: "price varies by departure time/season", tag: "" },
    { id: "daewoo-platinum", operator: "Daewoo Express", cls: "Platinum", fare: 3610, fareLow: 3570, note: "Rs 3,570–3,610 range", tag: "" }
  ],
  otherRoutes: [
    { route: "Lahore–Multan", fare: "Luxury Rs 2,040 · Gold Rs 2,580", time: "~4h", source: "Daewoo May 2026 list" },
    { route: "Lahore–Faisalabad", fare: "Rs 920", time: "~2h", source: "Daewoo May 2026 list" },
    { route: "Lahore–Peshawar", fare: "Rs 2,800", time: "", source: "Daewoo May 2026 list" },
    { route: "Lahore–Karachi", fare: "from Rs 7,950", time: "", source: "Daewoo May 2026 list" },
    { route: "Islamabad–Karachi", fare: "Rs 7,940", time: "~16h", source: "Daewoo May 2026 list" },
    { route: "Islamabad–Faisalabad", fare: "Rs 1,680", time: "~3h", source: "Daewoo May 2026 list" },
    { route: "Multan–Islamabad", fare: "Rs 2,490 · Gold Rs 3,610", time: "~5h", source: "Daewoo May 2026 list" },
    { route: "Lahore–Islamabad (Faisal Movers)", fare: "Executive Rs 2,200 · Business Rs 3,000", time: "", source: "Faisal Movers Jan 2026 list" },
    { route: "Lahore–Karachi (Faisal Movers)", fare: "Executive Rs 5,900 · Business Rs 7,300", time: "", source: "Faisal Movers Jan 2026 list" },
    { route: "Islamabad–Karachi (Faisal Movers)", fare: "Rs 6,300 / Rs 7,900", time: "", source: "Faisal Movers Jan 2026 list" }
  ],
  departures: [
    { time: "6:00 AM", hour: 6, verdict: "HIGH RISK", arrival: "unpredictable", note: "M-2 often closed till ~10:20am in fog" },
    { time: "10:00 AM", hour: 10, verdict: "SAFEST", arrival: "~2:30 PM", note: "fog-safe window start · NHMP advice 10am–6pm" },
    { time: "2:00 PM", hour: 14, verdict: "SAFE", arrival: "~6:30 PM", note: "arrive by evening" },
    { time: "8:00 PM", hour: 20, verdict: "CAUTION", arrival: "~12:30 AM", note: "fog building overnight" }
  ],
  traps: [
    { title: "Tout at the terminal charging above counter fare", fix: "Pay at the counter, not the tout." },
    { title: "\"Platinum\" sold but a Luxury bus arrives", fix: "Check the class printed on your ticket." },
    { title: "Old fare screenshot", fix: "May 2026 list Rs 2,660 vs live Rs 2,250–2,750 by departure time." },
    { title: "Booking 6am in fog season without checking", fix: "Call NHMP 130 (24h) before you book." },
    { title: "Wrong terminal", fix: "Daewoo Thokar Niaz Baig vs Kalma Chowk shuttle; Faizabad vs Jhangi Sayyedan." },
    { title: "No seat number, cash with no receipt", fix: "No receipt = no proof. Keep the receipt." },
    { title: "Luggage charged extra without a tag", fix: "No tag, no claim if it vanishes." },
    { title: "Fake booking page asking full card + OTP", fix: "Official app/counter only. Never share OTP." }
  ],
  quiz: [
    { q: "A tout offers a seat cheaper than the counter. Safe?", a: false, why: "Trap #1 — pay at the counter." },
    { q: "The class on your ticket should match the bus that arrives.", a: true, why: "Trap #2 — check the printed class." },
    { q: "A May 2026 fare screenshot is today's price.", a: false, why: "Trap #3 — fares vary by time/season." },
    { q: "A 6am December departure is the safest in fog.", a: false, why: "Trap #4 — M-2 often closed till ~10:20am." },
    { q: "Daewoo Lahore terminal is Thokar Niaz Baig, with a Kalma Chowk shuttle.", a: true, why: "Trap #5 — wrong terminal loses the bus." },
    { q: "Cash with no receipt and no seat number is fine.", a: false, why: "Trap #6 — no proof, no seat." },
    { q: "Luggage charged extra should come with a tag.", a: true, why: "Trap #7 — no tag, no claim." },
    { q: "A booking page may ask for your OTP to confirm.", a: false, why: "Trap #8 — never share OTP." }
  ],
  checklist: [
    "Compare all operators before booking",
    "Check fog: call NHMP 130 (24h)",
    "Pick a 10am–6pm departure in fog season",
    "Confirm the exact terminal (not the shuttle stop)",
    "Check class + seat number on the receipt",
    "Tag every bag; never share OTP"
  ],
  facts: [
    "Lahore–Islamabad 375 km via M-2, ~4–4.5 hours",
    "Daewoo helpline 111-007-008",
    "NHMP helpline 130 (24h) · nhmp.gov.pk/travel-advisory",
    "4 Dec 2026: M-2, M-3, M-4, M-5, M-11 closed for a 5th day",
    "Visibility 0–50m on parts of the national highway, 5 Dec 2026"
  ]
};
if (typeof module !== "undefined") module.exports = BusPakData;

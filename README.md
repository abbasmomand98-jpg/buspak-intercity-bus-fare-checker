# BusPak — Intercity Bus Fare & Fog Checker (UX Concept)

Rs 1,900 or Rs 3,610. Same motorway.

BusPak is an intercity bus fare and fog checker for Pakistan. December 2026, fog season: Lahore to Islamabad is 375 km via the M-2, yet one seat costs Rs 1,900 on Skyways and Rs 3,610 on Daewoo Platinum. Families book the first counter they find — then sit in a 6am fog closure. BusPak compares every operator, checks the departure against the fog, tracks the trip, and spots the 8 terminal traps.

**Live demo:** https://abbasmomand98-jpg.github.io/buspak-intercity-bus-fare-checker/
**Code:** https://github.com/abbasmomand98-jpg/buspak-intercity-bus-fare-checker
**Case study:** https://www.behance.net/gallery/259842143/BusPak-Intercity-Bus-Fare-Fog-Checker-(UX-Concept)

## The sample story

Hamza Tariq, 29, Lahore, is travelling to Islamabad on Sat 12 Dec 2026 with his family of 4 and needs to arrive by evening for a family event. Four full seats:

| Operator / class | Per seat | 4 seats | Return |
|---|---|---|---|
| Skyways Executive Plus | Rs 1,900 | Rs 7,600 | Rs 15,200 |
| Faisal Movers (FMBT) Luxury | Rs 2,000 | Rs 8,000 | Rs 16,000 |
| Daewoo Luxury (off-peak) | Rs 2,250 | Rs 9,000 | Rs 18,000 |
| Daewoo Luxury (daytime) | Rs 2,750 | Rs 11,000 | Rs 22,000 |
| Daewoo Platinum | Rs 3,610 | Rs 14,440 | Rs 28,880 |

Cheapest vs priciest for the family: **Rs 6,840 apart** one-way, **Rs 13,680 apart** return. Solo gap: Rs 1,710. Fog verdicts: 6:00 AM HIGH RISK (M-2 often closed till ~10:20am), 10:00 AM SAFEST (arrive ~2:30 PM), 2:00 PM SAFE (arrive ~6:30 PM), 8:00 PM CAUTION (arrive ~12:30 AM, fog building).

## Honesty note

All people and dates are sample data. Fares were checked 11 Dec 2026 on Sastaticket/Bookme (per the ticketbus.online guide) or are labelled list prices (Daewoo May 2026 list; Faisal Movers Jan 2026 list). Fares are checked/list prices, not a quote — they vary by departure time and season, and the price at booking is final. Confirm at booking. Fog status in this demo is SAMPLE, not a live feed — for live advice call NHMP on 130 (24h) or see nhmp.gov.pk/travel-advisory. Daewoo helpline: 111-007-008. BusPak is an unofficial UX concept, not a booking service, and is not affiliated with any operator named here.

Grounded facts used: Lahore–Islamabad 375 km via M-2, ~4–4.5 hours. Skyways Executive Plus Rs 1,900 (~23 departures/day, Faizabad terminal next to Metro); Faisal Movers Luxury Rs 2,000–2,150 (discounted Rs 1,806 seen 11 Dec); Daewoo Luxury Rs 2,250 off-peak / Rs 2,750 daytime; Daewoo Platinum Rs 3,570–3,610; Daewoo May 2026 list Luxury Rs 2,660, Gold Rs 3,100+. Terminals: Daewoo Thokar Niaz Baig Lahore + Kalma Chowk shuttle, Rawalpindi Jhangi Sayyedan + G-7 shuttle; Faisal Movers near Chowk Yateem Khana Lahore, Faizabad/I-8/26 Number twin cities; Skyways Faizabad. Fog: on 4 Dec 2026 NHMP closed M-2 Lahore–Kot Momin, M-3, M-4, M-5 Multan–Zahir Pir and M-11 Lahore–Sambrial for a fifth day; sections close at night/early morning and reopen mid-morning (~10:20am); NHMP advice travel 10am–6pm; visibility 0–50m on parts of the national highway on 5 Dec; M-1 Peshawar–Swabi also closed.

## How it works

Pure HTML/CSS/JS, no frameworks, no build step. Open `index.html` and it runs.

- `data.js` — all canonical sample data in one place: fares, other routes, departures, the 8 traps, quiz, checklist, facts. Every number on the page comes from here.
- `logic.js` — pure functions with no DOM access: `compare(fares, seats)` (totals, cheapest/priciest, one-way and return gaps), `verdictForHour(hour)` (fog verdict), `arrival(hour)` (~4h30m journey), `scoreQuiz(...)`, `progress(...)`, and `rs(n)` rupee formatting. Because it is pure, Node can test it directly.
- `app.js` — page wiring only: tab switching, rendering fare/planner/trips/spotter sections from the data, and handling clicks. "Today" is pinned to 2026-12-12 so the sample figures stay stable.
- `index.html` / `style.css` — semantic sections per tab, deep teal `#0F766E` on warm paper `#F7FAF9`, amber fog warnings, red traps.
- `test.js` — unit tests for the logic and canonical math. Run `node test.js`.
- `dom-smoke.js` — a fake-DOM smoke test that loads the real `app.js`, simulates clicks, and checks the rendered figures. Run `node dom-smoke.js`.

## What you can learn from this project

- **Separate data, logic, and wiring.** Fares live in `data.js`, maths in `logic.js`, DOM in `app.js`. Change a fare once and the table, hero, summary and tests all agree.
- **Pure functions are testable functions.** `compare()` and `verdictForHour()` take inputs and return outputs, so 185 unit assertions run in Node with no browser.
- **Design for the season.** The fog planner exists because it is December: the same app in June would lead with heat and load-shedding instead. Local context is a feature.
- **Honesty as UI.** "SAMPLE DATA" pills, "checked 11 Dec 2026 — confirm at booking", and "sample fog status, call 130" are part of the interface, not fine print. Never fake a live feed.
- **One canonical story.** Hamza's family of 4 (Rs 7,600 vs Rs 14,440, Rs 6,840 apart) anchors every screen, so the numbers never drift between pages.
- **A fake DOM can smoke-test real wiring.** `dom-smoke.js` builds just enough DOM to run `app.js` and click through it — 45 assertions, no dependencies.

## Fork it

Fork this repo and adapt the pattern to your own local problem: swap `data.js` for your city's routes, fares, or prices; keep the compare → verdict → tracker → spotter structure; write your own canonical story with real, dated, labelled figures; and keep the honesty notes. If your town's pain is rickshaw fares, water tankers, or exam-date clashes — the pattern travels.

Available for new projects: abbasmomand98@gmail.com

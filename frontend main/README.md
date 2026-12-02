# Velocity Motors Atelier — Luxury Hypercar Marketplace & Telemetry Portal

A production-grade, full-stack automotive marketplace and technical telemetry portal built for ultra-high-net-worth collectors, purveyors of bespoke engineering, and automotive connoisseurs.

Designed according to the **Obsidian & Gilded Horizon** luxury design language (`obsidian_gilded_horizon/DESIGN.md`), pairing **Precision Luxury Dark Minimalism** with **Tactile Technical Glassmorphism**.

---

## ⚡ Full-Stack Architecture

### 🖥️ Backend Architecture (`backend/`, `server.js`)
- **Native High-Performance Node.js HTTP Engine**: Zero third-party dependency vulnerabilities, instant boot, and rapid sub-millisecond JSON serialization.
- **Persistent Atomic Data Store (`backend/db.js`)**:
  - Automatically initializes and manages JSON persistence in `data/` (`cars.json`, `bookings.json`, `inquiries.json`, `customizations.json`).
- **Production RESTful API Suite (`backend/api.js`)**:
  - `GET /api/health` — Server health, uptime, and engine status.
  - `GET /api/stats` — Total portfolio valuation (₹ Cr), allocation counts, active bookings, and speed benchmarks.
  - `GET /api/cars` — Multi-faceted vehicle query engine (search, marque, category, powertrain, price bracket, sort, pagination).
  - `GET /api/cars/:id` — Single vehicle telemetry dossier.
  - `POST /api/cars` — Allocation creation endpoint for atelier directors.
  - `PUT /api/cars/:id` — Telemetry & allocation specification updates.
  - `DELETE /api/cars/:id` — Decommission allocation from live fleet.
  - `GET /api/bookings` — Live VIP reservations list for private test drive appointments.
  - `POST /api/bookings` — VIP booking creation with cryptographic Atelier Cipher generation (`VM-[SUITE]-####`).
  - `PATCH /api/bookings/:id` — Status lifecycle updates (`Confirmed`, `Chauffeur Dispatched`, `Completed`, `Cancelled`).
  - `DELETE /api/bookings/:id` — Cancellation endpoint.
  - `GET /api/inquiries` & `POST /api/inquiries` — Chief Valuer Trade-In Appraisals & bespoke acquisition requests.
  - `POST /api/customizations` & `GET /api/customizations/:code` — Bespoke build sheet recording and retrieval (`VM-SPEC-XXXX`).
  - `POST /api/financing/calculate` — Prime luxury auto loan calculation with statutory road tax (12%), insurance, and monthly EMI.
  - `GET /api/telemetry/live` — Real-time telemetry feed providing live track conditions (Pista di Fiorano, Nürburgring Nordschleife, Silverstone) and live currency exchange rates (EUR, USD, GBP).

---

### 🎨 Frontend Architecture (`index.html`, `js/`)
- **REST Client Module (`js/api.js`)**: Clean async client with graceful offline fallback.
- **Unified Reactive Client Router (`js/app.js`)**: Hash router (`#home`, `#inventory`, `#dossier?car=:id`, `#compare`, `#categories`, `#about`, `#contact`, `#concierge`).
- **Atelier Executive Concierge Desk (`#view-concierge`)**:
  - Live metric cards: Fleet Valuation, Allocations Count, VIP Sessions, Inquiries.
  - VIP Reservations Manager with one-click actions: "Dispatch Maybach Chauffeur", "Mark Complete", "Cancel".
  - Chief Valuer Trade-In & Bespoke Commission Management.
  - Fleet Management Deck with live allocation minting & decommissioning.
- **Live Atelier Telemetry & Currency Ribbon**:
  - Ticker bar displaying live circuit conditions and forex rates.
  - Glowing backend engine status indicator (`● ATELIER REST ENGINE: ONLINE`).
- **Interactive Bespoke Livery Customizer & Certificate**:
  - Save custom liveries (Rosso Corsa, Giallo Modena, etc.) and generate authenticated Atelier Build Certificates with shareable Spec Codes.
- **Trade-In Valuation Appraisal Modal**:
  - Collector intake modal submitting existing supercar details to the Chief Valuer.
- **Interactive AI Atelier Concierge Assistant**:
  - Floating concierge chat widget offering real-time guidance on 0-100 sprint benchmarks, track comparisons, test drive bookings, and financing terms.
- **Pure Web Audio API Supercar Acoustics Synthesizer (`js/soundEngine.js`)**:
  - Starter ignition crank, idle rumble, 8,500 RPM throttle blips, and overrun exhaust crackles.

---

## 📁 Project Structure

```
stitch_velocity_motors_luxury_marketplace/
├── backend/
│   ├── api.js                                        # Comprehensive RESTful API router & endpoints
│   └── db.js                                         # Persistent JSON database manager & seeder
├── data/                                             # Auto-initialized persistent database stores
│   ├── cars.json                                     # Active allocations fleet
│   ├── bookings.json                                 # VIP test drive reservations
│   ├── inquiries.json                                # Trade-in appraisals & bespoke inquiries
│   └── customizations.json                           # Recorded bespoke vehicle build sheets
├── js/
│   ├── api.js                                        # Frontend REST API client
│   ├── app.js                                        # Master application router & UI controller
│   ├── data.js                                       # Rich telemetry & initial vehicle catalog
│   ├── soundEngine.js                                # Web Audio API acoustics synthesizer
│   └── bridge.js                                     # Standalone prototype navigation bridge
├── index.html                                        # Unified Atelier Single Page Application
├── server.js                                         # Production HTTP server with API & static routing
├── package.json                                      # Node scripts & configuration
├── test_backend.js                                   # API integration test suite
├── test_build.js                                     # Stack verification suite
└── obsidian_gilded_horizon/
    └── DESIGN.md                                     # Luxury design tokens, typography, and palette
```

---

## 🚀 How to Run & Verify

### 1. Launch the Server
```bash
node server.js
```
Then navigate to `http://localhost:3000` in any browser.

### 2. Run Stack & Syntax Verification
```bash
node test_build.js
```

### 3. Run Backend API Integration Tests
```bash
node test_backend.js
```

---

## 🎨 Design System Compliance
- **Surfaces**: `#111317` Obsidian base, `#0c0e11` abyssal viewport, `#1e2023` floating carbon panels.
- **Accents**: `#D4AF37` / `#f2ca50` Champagne Gilt, `#9EABB8` Brushed Titanium.
- **Typography**: Display in `Syne`, Technical Readouts in `Plus Jakarta Sans`.

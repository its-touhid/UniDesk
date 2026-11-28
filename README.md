# UniDesk — Offline University Student Desktop Workspace

UniDesk is an offline-first desktop productivity application engineered for university students (configured for **BAUST — Department of Computer Science & Engineering**). Built strictly with **Electron**, **pure HTML5**, **pure Vanilla CSS** (no Tailwind, no Bootstrap), and **pure Vanilla JavaScript (ES6+)**, UniDesk prioritizes security, speed, and privacy with zero reliance on cloud APIs or external CSS/JS frameworks.

---

## 🏛️ Architectural Pillars

1. **Strictly Pure Vanilla Frontend**
   - Zero CSS frameworks (no Tailwind, Bootstrap, Sass).
   - Zero JavaScript frameworks (no React, Vue, Svelte, Angular).
   - Responsive layout powered by pure CSS Flexbox, Grid, and Custom Properties (CSS variables).
   - Client-side Single Page Application (SPA) routing powered by a custom vanilla hash router (`router.js`).
2. **Zero Native C++ Database Modules**
   - No `sqlite3`, `better-sqlite3`, or native node-gyp bindings.
   - Offline data persistence uses Node.js's built-in `fs` module with atomic file replacement (`database.json.tmp` → `database.json`) in `app.getPath('userData')`.
3. **Hardened Security Architecture**
   - `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`
   - Strict Content Security Policy (CSP) in `index.html`
   - Minimal async IPC bridge via Electron `contextBridge`

---

## ✨ Implemented Features

### 1. Student Dashboard
- Personalized academic profile header (**MD. TOUHID ISLAM** • `0802520205101021` • CSE 21st Batch • Level-2, Term-I).
- Live summary of running credits (`20.25 cr`), assignment status (`0 pending — all submitted`), cumulative CGPA (`2.84`), and remaining monthly pocket money (`৳6,000` budget).
- Automatic snapshot of today's scheduled classes from the weekly routine.
- Persistent Student Scratchpad synced directly to `database.json`.

### 2. Academics & Performance
- **Weekly Class Routine (Summer 2026, Section A)**: Full Sunday–Thursday grid covering Periods 1–9, the `10:50 - 11:30` break, room allocations, and multi-period sessional lab blocks.
- **Running Courses & Assessment Entry**:
  - **5 Theory Courses** (`CHEM 2133`, `CSE 2101`, `CSE 2103`, `CSE 2105`, `MATH 2145`) with persistent inputs for **CT 1, CT 2, CT 3**, and **Midterm Exam**, plus automatic Best-2 CT average calculation.
  - **4 Sessional Courses** (`CSE 2100`, `CSE 2102`, `CSE 2104`, `CSE 2108`) designated as continuous lab/project evaluation (no CT/Midterm entry required).
- **8-Semester GPA & CGPA Progression**:
  - Official results for **Semester 1 (Summer 2025 — GPA 2.63)** and **Semester 2 (Winter 2026 — GPA 3.05, Cumulative CGPA 2.84, 33.50 Earned Credits)** including consolidated RIB exam records.
  - **Semester 3 (Running)** and **Semesters 4–8 (Upcoming)** interactive target GPA simulator calculating projected 8-semester CGPA.
  - Referred/Backlog tracker highlighting `MATH 1141` and `MATH 1243`.

### 3. Campus Life & Student Ledger
- **Monthly Allowance & Hall Ledger (`৳12,000 BDT`)**:
  - Fixed breakdown of `৳6,000` Varsity Hall Fee (with Paid/Pending toggle) and `৳6,000` Pocket Money.
  - Interactive pocket money expense logger with category tags, remaining balance progress bar, and instant local persistence.
- **BAUST Clubs & Societies Directory**:
  - Categorized directory across *Technical & Engineering*, *Business & Career*, and *Language, Debate & Culture*, with category filters and interactive membership toggles.

### 4. Upcoming Modules (Future Scope)
- **Study Hub**: Spaced repetition flashcards and offline Markdown lecture notes.
- **Desktop Tools**: Scientific calculator, base converter (Binary/Octal/Hex), and formula sheets.
- **Focus Mode**: Pomodoro timer with Web Audio API ambient soundscapes.

---

## 📁 Project File Tree

```
UniDesk/
├── .gitignore
├── README.md
├── package.json
├── assets/
│   └── icon.png
└── src/
    ├── main/
    │   ├── ipc-handlers.js
    │   ├── main.js
    │   └── storage.js
    ├── preload/
    │   └── preload.js
    └── renderer/
        ├── index.html
        ├── academics/
        │   └── academics.js
        ├── campus-life/
        │   └── campus-life.js
        ├── dashboard/
        │   └── dashboard.js
        ├── desktop-tools/
        │   └── desktop-tools.js
        ├── focus/
        │   └── focus.js
        ├── js/
        │   ├── app.js
        │   └── router.js
        ├── study/
        │   └── study.js
        └── styles/
            ├── main.css
            └── variables.css
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run in Development Mode
```bash
npm start
```

### 3. Build macOS Apple Silicon (.dmg)
```bash
npm run build:mac
```
Output is generated inside `dist/UniDesk-1.0.0-arm64.dmg` with unsigned local packaging (`"identity": null`).

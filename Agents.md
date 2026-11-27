# UntungKu — High-Craft UI Prototype Build Prompt (For OpenCode)

## 1. Role & Objective
Act as a Senior Product Designer and Frontend Engineer. Build a polished, production-grade interactive UI prototype for **UntungKu**—an offline-first Progressive Web App (PWA) for Malaysian micro-food vendors (hawkers) to track daily cash flow, digitize DuitNow QR / e-wallet screenshots via PaddleOCR, and generate bank-ready financial statements.

This UI will be rendered in the browser and screenshotted for **Section 6 (Figures 6.1–6.6)** of a Software Engineering final report. Avoid plain, generic Tailwind boxes—design it with the visual craft, typography, spacing, and polish of modern Malaysian fintech apps (such as **GXBank, MAE, DuitNow, and Stripe**).

---

## 2. Pre-Flight Workspace Inspection & Dependencies
1. Inspect `package.json`, `tailwind.config.js`, `src/index.css`, and `src/App.tsx` first.
2. Install **`lucide-react`** for crisp, consistent icons and **`recharts`** for real interactive charts (if not already installed).
3. Load **Plus Jakarta Sans** (UI text) and **JetBrains Mono** (reference IDs, hashes, RM figures) in `index.html`, and configure `tabular-nums` on all currency displays so numbers align cleanly.
4. Do **not** modify any existing backend, `services/`, or `context/` files unless needed for compilation.

---

## 3. Visual Design System & Ergonomics
- **Aesthetic:** Modern Malaysian fintech meets tactile mobile POS. Clean off-white canvas (`#F6F8F7`), elevated pure-white cards with subtle hairline borders (`border-slate-200/80`) and soft multi-layered shadows (`shadow-sm` / `shadow-md`).
- **Color Palette:**
  - **Primary Brand:** Deep Emerald (`#047857` / `#059669`) with subtle emerald-to-teal gradients on hero headers and primary CTAs.
  - **Digital QR / Info Accent:** Royal Blue (`#2563EB`) for DuitNow QR / e-wallet indicators and deduplication badges.
  - **Expenses / Alerts:** Warm Rose (`#E11D48`) for cash-out expenses and blocked/error states.
  - **Review / Offline Warning:** Amber (`#D97706`) for `< 90%` OCR confidence highlights and offline IndexedDB sync badges.
  - **Admin / Security:** Deep Slate (`#0F172A`) for locked day states, PDF headers, and Admin RBAC sidebar.
- **Mobile-First Ergonomics (NFR-1 & NFR-2):**
  - Every interactive button and input on Vendor screens MUST have a minimum touch target of **`min-h-[48px]`**.
  - Include a realistic **sticky mobile bottom navigation bar** (`Cash Flow`, `OCR Scan`, `Close Day`, `Reports`, `Profile`) on Vendor operational views (Figures 6.2–6.4).
  - Include a **collapsible desktop sidebar navigation** on Analytics (Figure 6.5) and Admin Console (Figure 6.6).
- **Clean Screenshot Mode:**
  - Add a sleek floating **Figure Switcher pill** at the bottom (`Fig 6.1` through `Fig 6.6`) with a **`Hide Bar (H)`** button and keyboard shortcut (`H`) so all preview chrome disappears completely when taking screenshots.

---

## 4. Recommended File Structure
Organize cleanly inside `src/`:
- `src/data/untungkuMockData.ts` — Shared realistic Malaysian hawker mock data (*Warung Nasi Lemak Kak Ani*, SSM `202403198421 (PG0541298-K)`, *Tapak Penjaja Sungai Dua, 11700 Gelugor, Pulau Pinang*, RM values, DuitNow QR / Touch 'n Go / MAE entries).
- `src/components/AppShell.tsx` — Shared top brand header, mobile bottom navigation bar, desktop sidebar, and toggleable Figure Switcher.
- `src/pages/AuthProfilePage.tsx` — Figure 6.1
- `src/pages/DailyCashFlowPage.tsx` — Figure 6.2
- `src/pages/OcrPipelinePage.tsx` — Figure 6.3
- `src/pages/DayClosingPage.tsx` — Figure 6.4
- `src/pages/AnalyticsReportPage.tsx` — Figure 6.5
- `src/pages/AdminTelemetryPage.tsx` — Figure 6.6
- Wire all 6 screens in `src/App.tsx` so switching is instant without page reloads.

---

## 5. Detailed Screen Specifications (Mapped to SRS Rubric)

### Figure 6.1 — Authentication & Business Profile (`FR-1.1, FR-1.3`)
- Polished mobile-first card with an emerald fintech hero header, UntungKu mark, and segmented tab switcher between **Sign In** and **Business Profile**.
- **Sign In Tab:**
  - Authentic **"Continue with Google (OAuth 2.0)"** button with a proper multi-color Google SVG icon.
  - Email and password inputs (`min-h-[48px]`) with show/hide password toggle.
  - Footer security badge showing `TLS 1.3 • bcrypt • HS256 Signed JWT`.
- **Business Profile Tab:**
  - Stall logo preview card with upload trigger showing how branding populates A4 bank-ready PDF statements.
  - Fields for Business Name, Optional SSM Registration ID, Contact Phone (`+60 12-489 3310`), and Operating Location.

### Figure 6.2 — Daily Cash Flow & Offline Sync (`FR-2.1, FR-2.2, NFR-1, NFR-2, NFR-3, NFR-4`)
- **3-Step Daily Shift Stepper:** `1. Morning Float` → `2. Shift Expenses` → `3. OCR & Close`.
- **Interactive Connectivity Banner:** Clickable toggle between **Offline Mode (`2 items queued in IndexedDB • Pending Sync`)** with amber pulse dot and **Online (`Synced to PostgreSQL`)** with green check.
- **Morning Opening Float Card (`FR-2.1`):** Large `RM 150.00` input with quick-tap preset chips (`RM 100`, `RM 150`, `RM 200`).
- **Categorized Cash-Out Expense Logger (`FR-2.2`):** 2×2 tactile icon cards for **Raw Ingredients, Packaging, Utilities, Miscellaneous** (`min-h-[48px]`), working add-expense form, and itemized daily ledger showing timestamps, category pills, and `Pending Sync` badges.

### Figure 6.3 — Bulk OCR Pipeline & Side-by-Side Verification (`FR-2.3, FR-2.4, FR-2.5, FR-2.6, FR-2.7, NFR-5`)
Make this screen the technical centerpiece that clearly visualizes **how the OCR pipeline works**:
- **Batch Summary & Upload Strip:** Shows `4 screenshots uploaded • Processed in 4.2s (NFR-5 Target: 5–8s / 10 imgs)` and a prominent deduplication badge: **`1 Duplicate Blocked (Tier-1 pHash, Hamming dist = 2 ≤ 5)`** + **`1 Overlap Skipped (Tier-2 SHA-256)`**.
- **Visual 4-Stage Pipeline Bar:**
  1. `Tier-1 pHash Check` (64-bit perceptual hash filter)
  2. `OpenCV Preprocess` (grayscale, denoise, adaptive contrast)
  3. `PaddleOCR Detection` (text bounding boxes + confidence score)
  4. `Regex + SHA-256` (extract RM / Date / Ref ID & row-level dedup)
- **Side-by-Side Workspace (2-Column Desktop / Stacked Mobile):**
  - **Left Column (Source E-Wallet Screenshot):** Realistic smartphone frame displaying a Malaysian DuitNow QR / Touch 'n Go / MAE merchant transaction history list. Include two interactive inspector toggles:
    - **`PaddleOCR Bounding Boxes` toggle:** Overlays crisp dashed green (`≥ 90%`) and amber (`< 90%`) detection boxes with floating confidence badges (`98%`, `95%`, `82%`, `96%`) directly over each transaction row on the screenshot.
    - **`OpenCV Grayscale Filter` toggle:** Applies a live CSS `grayscale contrast-150` filter to demonstrate image preprocessing.
  - **Right Column (Editable Extracted Table):**
    - Rows with confidence `≥ 90%` display a green **Auto-Accepted** pill and confidence progress bar.
    - Rows with confidence `< 90%` (e.g., `MAE QR • 82%`) are highlighted in warm amber with a **"Review Needed"** tag and focused inline RM input.
    - Include a working **"Manual Fallback Entry (FR-2.7)"** drawer/modal and a primary **"Confirm & Commit Batch"** CTA.

### Figure 6.4 — End-of-Day Closing, Record Lock & Audit Modal (`FR-2.8, FR-3.1, FR-3.2, FR-3.3, FR-3.4, NFR-8`)
- **Evening Counted Cash Card (`FR-2.8`):** Large `RM 480.00` input (disabled when locked) with status pill (`LOCKED • HTTP 409 Guard` vs. `OPEN SESSION`).
- **Receipt-Style Profit Waterfall Card (`FR-3.1, FR-3.2`):** Clean accounting layout dynamically calculating:
  - `Evening Counted Cash (RM 480.00)` − `Opening Float (RM 150.00)` = **`Net Cash Sales (RM 330.00)`**
  - `+ Verified OCR Digital Sales (RM 295.50)`
  - `− Total Cash-Out Expenses (RM 142.00)`
  - Highlighted **`Daily Net Profit = RM 483.50`** banner.
- **Record Locking & Reopen Audit Modal (`FR-3.3, FR-3.4`):**
  - Buttons for **Close & Lock Day** and **Reopen Day**.
  - Interactive **Reopen Day Modal** (openable/closable) displaying a mandatory written justification textarea, warning that all changes write an append-only snapshot to `AUDIT_LOGS`, and a mini audit history list below.

### Figure 6.5 — Analytics Dashboard & Bank-Ready A4 PDF Preview (`FR-4.1, FR-4.2`)
- **Desktop Workspace with Sidebar Navigation.**
- **Controls:** Segmented `Daily | Weekly | Monthly` timeframe switcher (updates KPI numbers smoothly) + **"Export Bank-Ready PDF (FR-4.2)"** button.
- **4 Fintech KPI Cards:** Gross Sales, Net Profit (with margin %), QR Digital Share %, and Total Expenses, each with trend delta pills (`+12.4%`).
- **Real `recharts` Visualizations:**
  - Responsive **BarChart / AreaChart** for daily revenue vs. expenses (Mon–Sun).
  - **PieChart (Donut)** for Physical Cash (51.8%) vs. QR Digital Sales (48.2%) split.
- **Formal A4 PDF Preview Card (`FR-4.2`):** Realistic white A4 document preview styled like a **WeasyPrint** bank statement with stall header, SSM ID, tabular cash flow summary, verification timestamp, and footer note (*Suitable for TEKUN Nasional / Amanah Ikhtiar Malaysia micro-financing assessment*).

### Figure 6.6 — Admin System Telemetry, Support Tickets & Privacy Guard (`FR-1.4, FR-5.1, FR-5.2, FR-5.3, FR-5.4`)
- **Dark Slate Admin Sidebar** with tabs: `System Telemetry`, `Support Tickets`, and `Vendor Accounts`.
- **Strict Privacy Guard Banner (`FR-5.4`):** Prominent dark-slate & emerald shield banner stating: *"Strict Privacy Enforcement Active — Individual vendor financial ledgers are masked; direct ledger endpoints return HTTP 403 Forbidden."*
- **4 Telemetry KPI Cards (`FR-5.1, FR-5.2`):** Avg API Latency (`142 ms`), Total OCR Uploads (`1,248`), OCR Auto-Accept Rate (`92.4%`), and Field Correction Rate (`7.6% • Target ≤ 10%`).
- **OCR Accuracy Trend Mini-Chart (`recharts`)** + **Support Ticket Queue (`FR-5.3`)** with filter pills (`ALL`, `new`, `in_progress`, `resolved`) and interactive status advancement button (`new → in_progress → resolved`).
- **Vendor Account Status Tab (`FR-1.4`):** Table showing anonymized/registered stalls with interactive Active / Disabled toggle (no financial columns shown).

---

## 6. Verification Before Finishing
1. Run `npm run build` (or `npx tsc --noEmit`) to confirm zero TypeScript or Tailwind compilation errors.
2. Verify all 6 screens render cleanly at both **Mobile (`390×844`)** and **Desktop (`1280×800`)** viewports with no horizontal overflow.

Inspect package.json, src/App.tsx, and src/index.css first. Install `lucide-react` and `recharts` if not already installed.

Build a polished, fintech-grade UI prototype for "UntungKu" (an offline-first cash flow and PaddleOCR bookkeeping PWA for Malaysian food micro-vendors) inside this React + TypeScript + Tailwind CSS project.

### 1. Global Design System & Shared Components
- Palette: Deep Emerald (#047857 / emerald-700) and Teal accents, Slate-50 canvas, crisp white cards with subtle border-slate-200 and soft shadow-sm.
- Typography: Use `tabular-nums` on all RM currency values, clean visual hierarchy, and high-contrast pill badges.
- Mobile-first ergonomics (NFR-1): All primary buttons and form inputs on vendor pages must have `min-h-[48px]` and generous padding.
- Shared navigation:
  - Create `src/components/VendorBottomNav.tsx` (Cash Flow, OCR Scan, Close Day, Reports, Profile) for mobile vendor screens.
  - Create `src/components/DesktopSidebar.tsx` for desktop vendor/admin screens.
- Routing & Preview Switcher (`src/App.tsx`):
  - Register routes `/preview/1` through `/preview/6` (defaulting `/` to `/preview/1`).
  - Add a subtle floating bottom switcher bar to jump between Fig 6.1–6.6, plus a keyboard shortcut (`H` key) and button to hide/show the bar for clean screenshots.

### 2. Six Constituent Pages to Create in `src/pages/`

#### Page 1: `src/pages/AuthAndProfilePage.tsx` (Figure 6.1 — Mobile 390px)
- Polished fintech onboarding screen with a gradient emerald header, UntungKu brand mark, and a segmented pill toggle between "Sign In" and "Business Profile".
- Sign In tab (FR-1.1): Prominent "Continue with Google" button with official-style G badge, divider, Email & Password inputs (`min-h-[48px]`, Lucide icons, show/hide password toggle), primary emerald CTA button, and a subtle footer badge ("Secured via TLS 1.3 • HS256 JWT").
- Business Profile tab (FR-1.3): Interactive stall logo upload preview card explaining it auto-populates A4 PDF bank statements, plus pre-filled inputs for Stall Name ("Warung Nasi Lemak Kak Ani"), optional SSM ID ("202403198421 (PG0541298-K)"), Contact Phone ("+60 12-489 3310"), and Location ("Tapak Penjaja Sungai Dua, 11700 Gelugor, Pulau Pinang").

#### Page 2: `src/pages/DailyCashFlowPage.tsx` (Figure 6.2 — Mobile 390px + VendorBottomNav)
- Compact 3-step shift progress bar at the top: `1. Morning Float`, `2. Shift Expenses` (active), `3. OCR & Close` (NFR-2).
- Clickable connectivity banner toggling between Offline Mode ("Offline — 2 Entries Queued in IndexedDB • Workbox Active", amber badge) and Online Synced Mode (emerald badge) (NFR-3, NFR-4).
- Morning Opening Float card (FR-2.1) with bold `tabular-nums` "RM 150.00" input and `min-h-[48px]` Save button.
- Quick Cash-Out Expense card (FR-2.2) with 2x2 large icon-backed category selector tiles (`Raw Ingredients`, `Packaging`, `Utilities`, `Miscellaneous` — all `min-h-[52px]`), item description + RM amount inputs, and a working "+ Record Expense" button.
- Today's Expense List showing realistic local items:
  - Ayam Segar & Santan — RM 85.00 [Synced]
  - Bungkus Nasi & Plastik — RM 24.50 [Pending Sync]
  - Ais Batu & Gas — RM 32.50 [Pending Sync]
  with timestamps, category chips, and a bold running total.

#### Page 3: `src/pages/OcrReviewPage.tsx` (Figure 6.3 — Desktop 1280px Split-Pane)
- Top 4-Stage Visual Pipeline Card with Lucide icons, batch telemetry ("4 screenshots • 4.2s processing time", NFR-5), and two interactive pill toggles: "PaddleOCR Bounding Boxes" (default ON) and "OpenCV Grayscale Preview":
  1. Stage 1: Tier-1 pHash Check (1 duplicate screenshot blocked, Hamming dist = 2 <= 5) (FR-2.6)
  2. Stage 2: OpenCV Preprocessing (Grayscale, denoise, adaptive threshold)
  3. Stage 3: PaddleOCR Engine (Text bounding boxes + confidence scoring) (FR-2.4)
  4. Stage 4: Regex & Tier-2 SHA-256 (1 overlapping scroll row skipped) (FR-2.6)
- Left Pane (Source E-Wallet Screenshot): Realistic dark-themed Malaysian DuitNow QR / Touch 'n Go / MAE phone screen mockup showing 4 transactions with timestamps and reference IDs. When "PaddleOCR Bounding Boxes" is ON, overlay crisp dashed emerald boxes (>=90%) and an amber dashed box (<90%) with floating confidence tags (`OCR 98%`, `OCR 82%`) directly on the rows. When "OpenCV Grayscale" is ON, apply grayscale and high contrast to the phone mockup.
- Right Pane (Editable Verification Table, FR-2.5): Side-by-side structured rows matching the left pane. Rows >=90% have emerald "Auto-Accepted" badges; the 82% MAE QR row is highlighted in amber with a "Review Needed (82%)" badge and an active inline RM input field. Include an expandable "Manual Fallback (FR-2.7)" form and a primary "Confirm & Commit Batch" button.

#### Page 4: `src/pages/DayClosingPage.tsx` (Figure 6.4 — Mobile 390px + VendorBottomNav)
- Financial summary header with date ("Friday, 27 Nov 2026") and a prominent status badge toggling between "LOCKED • Immutable" (dark slate with Lock icon) and "OPEN SESSION" (emerald) (FR-3.3).
- Evening Counted Cash input (`RM 480.00`, disabled when locked, FR-2.8) feeding an itemized accounting breakdown card with `tabular-nums` (FR-3.1, FR-3.2):
  - Net Cash Sales (Counted Cash - Opening Float RM 150.00): RM 330.00
  - Plus: Verified PaddleOCR Digital Sales: + RM 295.50
  - Less: Total Cash-Out Expenses: - RM 142.00
  - Highlighted Daily Net Profit Banner: RM 483.50
- Two `min-h-[48px]` action buttons: "Close & Lock Day" and "Reopen Day (Audit Required)".
- Render a visible, closable "Reopen Locked Day" modal/drawer card (open by default for screenshotting, FR-3.4, NFR-8) explaining that direct edits return `HTTP 409 Conflict` and reopening writes an append-only entry to `AUDIT_LOGS`, with a pre-filled mandatory reason textarea ("Missed RM 12.00 cash purchase for extra daun pisang at 11:30 AM.") and an amber "Log Reason & Unlock" button.

#### Page 5: `src/pages/AnalyticsReportPage.tsx` (Figure 6.5 — Desktop 1280px + DesktopSidebar)
- Top toolbar with Daily / Weekly / Monthly segmented filter and a dark slate "Export Bank-Ready PDF" button with FileText icon.
- Four fintech KPI cards with trend badges (FR-4.1):
  - Weekly Gross Sales: RM 4,380.00 (+12.4%)
  - Weekly Net Profit: RM 2,895.50 (66.1% margin)
  - QR Digital Share: 48.2% (RM 2,111.00)
  - Total Expenses: RM 1,484.50
- Two-column lower section:
  - Left column: Recharts `ResponsiveContainer` `BarChart` showing Mon–Sat daily revenue in RM (emerald bars with rounded top corners and tooltips) plus a Recharts `PieChart` donut showing Cash (51.8%) vs. QR Digital (48.2%).
  - Right column (toggleable, visible by default, FR-4.2): Realistic paper-styled A4 PDF Statement Preview card with crisp borders, header ("WARUNG NASI LEMAK KAK ANI • SSM: 202403198421"), formal cash-flow table (Opening Balance, Gross Inflow, Operating Expenses, Verified Net Operating Profit RM 10,809.50), and a WeasyPrint footer referencing TEKUN Nasional / Amanah Ikhtiar Malaysia micro-financing assessment.

#### Page 6: `src/pages/AdminTelemetryPage.tsx` (Figure 6.6 — Desktop 1280px + Dark-Slate Admin Sidebar)
- Prominent Privacy Enforcement Banner (FR-5.4) in deep slate with a `ShieldCheck` icon: "Privacy Guard Active — Individual Vendor Financial Ledgers Masked (HTTP 403 Forbidden)".
- Four system telemetry KPI cards (FR-5.1, FR-5.2):
  - Avg API Latency: 142 ms
  - Total OCR Uploads: 1,248 (0.8% error rate)
  - OCR Auto-Accept Rate: 92.4% (FCR 7.6%, target <= 10%)
  - Registered Vendors: 26 (25 Active, 1 Disabled)
- Tabbed lower workspace switching between:
  - "Support Ticket Queue (FR-5.3)" (default): Filter pills for `ALL`, `new`, `in_progress`, `resolved`, and a clean table with Ticket ID, Anonymized Vendor ID (e.g., Vendor #V-019), Issue Description (e.g., "MAE dark mode screenshot low contrast"), Date, and color-coded status badges matching `new → in_progress → resolved`.
  - "Account Status (FR-1.4)": List of vendor accounts with interactive Active / Disabled toggle buttons and zero financial data displayed.

Ensure `npm run build` / TypeScript compilation passes with zero errors before finishing.
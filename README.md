# RechargeHub – Telecom Prepaid Plans & Recharge Portal

A responsive, dark-themed telecom prepaid recharge web application built purely with **HTML5, CSS3, and ES6+ JavaScript** (zero external frameworks or libraries). RechargeHub dynamically loads prepaid plans across **Jio, Airtel, Vi, and BSNL** from a local JSON datastore and provides live search, multi-criteria filtering, sorting, per-day cost calculation, and a 3-step simulated payment workflow.

---

## Problem Statement
Telecom retailers and customers often deal with static, cluttered rate charts or fragmented operator apps when comparing prepaid plans across different validity periods and daily data limits. **RechargeHub** solves this by offering a fast, unified frontend portal where users can browse multi-operator plans, filter by validity, compare daily value, and complete a simulated recharge checkout in seconds.

---

## Key Features
- **Asynchronous JSON Data Loading:** Fetches 12 structured prepaid plans (`Jio`, `Airtel`, `Vi`, `BSNL`) from `recharge.json` using `fetch()` with `async/await` and `try-catch` error handling.
- **Live Search (`onkeyup`):** Case-insensitive instant search across operator name, plan title, and price without requiring a submit button.
- **Validity Filters (`onclick`):** One-click filter pills for **All**, **28 Days**, **56 Days**, **84 Days**, and **300+ Days** (`>= 300`).
- **Dynamic Sorting (`onchange`):** Sort filtered results by **Price: Low to High** (`a.price - b.price`) or **Validity: Long to Short** (`b.validity - a.validity`).
- **Card Micro-Interactions (Scoped DOM):**
  - **Single-Click (`onclick`):** Toggles hidden plan benefits (`.benefit-box`) exclusively on the clicked `<article>` card using `card.querySelector()`.
  - **Double-Click (`ondblclick`):** Reveals the calculated daily cost (`₹/day`) rounded to two decimal places via `.toFixed(2)`.
- **3-Step Simulated Payment Modal:**
  1. **Form Step (`#formStep`):** Pre-fills selected operator and plan price, validates a 10-digit numeric mobile number, and captures payment mode (`UPI`, `Debit Card`, or `Net Banking`).
  2. **Pending Step (`#pendingStep`):** Displays a CSS `@keyframes spin` loader for `1500ms` via `setTimeout()`.
  3. **Confirmation Step (`#doneStep`):** Displays a receipt summary with transaction details and a close option.

---

## Project File Structure

    RechargeHub/
    ├── index.html      # Semantic HTML5 structure (Header, Top Control Bar, Card Container, Payment Modal)
    ├── style.css       # Dark theme styling, Flexbox grid, hover transitions, loader keyframes & Media Queries
    ├── script.js       # Modular 4-part ES6+ JS (Async Fetch, DOM Rendering, Filter/Sort, Payment Flow)
    ├── recharge.json   # Local JSON dataset containing 12 prepaid plans across Jio, Airtel, Vi & BSNL
    ├── logo.png        # Brand logo displayed in the centered page header
    └── README.md       # Project documentation

---

## Application Workflow & Data Flow

### 1. Unidirectional Data Pipeline

    recharge.json
          │
          ▼  getPlans() [async/await + fetch()]
     allPlans[]  (Master array of 12 plan objects)
          │
          ▼  filterAndSort() [.filter() + .sort()]
      result[]   (Filtered by search text & validity, sorted by price/days)
          │
          ▼  displayPlans() [.map() + .join("")]
    #cardsBox    (Injected as responsive <article class="card"> elements)

### 2. Checkout Modal State Flow

    Click "Recharge Now" ──▶ openPopup(price, sim) ──▶ [Step 1: Form Input & Validation]
                                                                   │
                                                       Valid 10-digit number?
                                                           ├── No  ──▶ Show #popError
                                                           └── Yes ──▶ [Step 2: 1.5s Spinner]
                                                                              │
                                                                     setTimeout(1500ms)
                                                                              ▼
                                                                    [Step 3: Success Receipt]

---

## Responsive Breakpoints
Built using **CSS Flexbox (`display: flex` + `flex-wrap: wrap`)** and Media Queries without CSS Grid:

| Device Category | Breakpoint | Card Width | Cards Per Row |
| :--- | :--- | :--- | :--- |
| **Desktop / Laptop** | `> 768px` | `30%` | 3 Columns |
| **Tablet** | `max-width: 768px` | `47%` | 2 Columns |
| **Mobile** | `max-width: 480px` | `100%` | 1 Column |

---

## How to Run Locally
> **Important:** Because the app uses `fetch('recharge.json')`, opening `index.html` directly via the `file://` protocol may trigger browser CORS restrictions. Always serve the project over HTTP.

1. Clone or download this repository:

       git clone https://github.com/ManasYadav/RechargeHub.git

2. Open the folder in **Visual Studio Code**.
3. Install the **Live Server** extension (if not already installed).
4. Right-click `index.html` and select **"Open with Live Server"** (runs on `http://127.0.0.1:5500`).

---

## Edge Cases & Validation Handled
- **Zero-Division Guard:** `if (plan.validity > 0)` prevents `Infinity` output when calculating `plan.price / plan.validity`.
- **Empty Search Results:** Displays a clear `"No records found"` message in `#errorMsg` when no plans match the active search or filter criteria.
- **Fetch Failure Fallback:** `try-catch` block inside `getPlans()` catches missing/corrupt JSON errors and displays `"Unable to load recharge plans!"`.
- **Strict Mobile Number Validation:** `mobile.length != 10 || isNaN(mobile)` blocks non-numeric characters as well as numbers shorter or longer than 10 digits.

---

## Future Enhancements
- Persist completed recharge history in `localStorage` with a "Recent Recharges" drawer.
- Add operator filter tabs (`All`, `Jio`, `Airtel`, `Vi`, `BSNL`) alongside validity filters.
- Integrate a promo-code discount calculator inside the payment modal.

---

## Author
**Manas Yadav**

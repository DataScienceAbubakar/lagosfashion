# DBSLagosFashion — E-Commerce Technology Prototype

A production-grade, mobile-first, data-light e-commerce web application prototype designed for a high-end fashion SME based in Lekki Phase 1, Lagos, Nigeria.

This prototype accompanies **Question 3 – E-Commerce Technology Infrastructure (Module 3)** and puts into code every recommendation from our advisory report regarding cost, internet penetration, and mobile data usage in Nigeria.

---

## 🌟 Key Features & Architectural Highlights

### 1. Jumia-Style Multi-Channel Payment System (`checkout.html`)
Nigerian consumers expect flexible, reliable payment options matching local banking habits:
* **Debit / Credit Card (Paystack/Interswitch Simulated):** Live card number input masking, card type auto-recognition (Verve, Visa, Mastercard), and simulated 3D Secure / OTP modal verification.
* **Instant Bank Transfer:** Generates a dedicated virtual account (Titan/Wema Bank) with an account number copy button and an active 15:00 countdown timer.
* **USSD Dial Payment:** Real-time bank selection (GTBank `*737*`, Zenith `*966*`, Access `*901*`, FirstBank `*894*`, UBA `*919*`) generating the exact string with one-click copy.
* **Pay on Delivery (Cash or POS):** Zone-aware delivery eligibility check (active for Lagos Island & Mainland).

### 2. Mobile-First & Data-Light Architecture
* **Under 1MB Total Payload:** All product illustrations are high-resolution, lightweight SVG vectors (< 3KB each). The entire site loads in under 300KB on initial load!
* **Interactive Data-Saver ("Lite Mode"):** Customers can toggle Lite Mode from the announcement bar to turn off heavy shadows, animations, and non-essential visual elements to save bandwidth.
* **Progressive Web App (PWA):** Equipped with `manifest.json` and `sw.js` (Service Worker) enabling home screen installation, stale-while-revalidate caching, and offline resilience during patchy Lagos network coverage.
* **WhatsApp Social Commerce Integration:** Every product page and the shopping bag include one-click WhatsApp buttons with pre-filled order messages to connect directly with the Lekki atelier stylist.

### 3. Lagos Delivery Logistics & Courier Zones
Dynamic dispatch calculator configured with genuine Lagos courier pricing:
* **Lagos Island** (Lekki, VI, Ikoyi, Ajah): ₦2,500 (Same-Day / Next-Day)
* **Lagos Mainland** (Ikeja, Yaba, Surulere, Gbagada): ₦3,000 (1–2 Days)
* **Lagos Outskirts** (Ikorodu, Epe, Badagry): ₦4,000 (2–3 Days)
* **Interstate Nationwide**: ₦5,500 (3–5 Days)

---

## 📁 8 Pages Built & Navigation Map

| # | File | Page Title | Key Functionality |
|---|------|------------|-------------------|
| 1 | `index.html` | **Homepage** | Hero runway banner, 4 feature pillars, curated category banners, signature bestsellers grid, "Made in Nigeria" artisan story, mobile bottom bar. |
| 2 | `catalog.html` | **Shop / Catalog** | Category filters (All, Women, Men, Accessories, Unisex), sorting (Price low-high, high-low, rating), live stock indicator, dynamic product grid. |
| 3 | `product.html` | **Product Details** | Multi-image gallery with thumbnail switcher, color & size pickers, Nigerian standard size guide modal, stock countdown, Add to Bag, Instant Buy, WhatsApp order. |
| 4 | `cart.html` | **Shopping Bag** | Line items breakdown, interactive quantity adjustments, coupon validation (`LAGOS10`, `EKO2026`), Lagos delivery zone selector, order summary. |
| 5 | `checkout.html` | **Full Checkout** | 3-step progress stepper, Lagos customer & landmark address form, Jumia-like 4-tab payment selector, card OTP modal simulation. |
| 6 | `order-confirmation.html` | **Order Success** | Real-time 4-stage tracking stepper, printable invoice receipt, generated order reference, one-click WhatsApp courier tracker. |
| 7 | `about.html` | **Our Atelier** | Brand story, Abeokuta Adire dyers, Iseyin Aso-Oke weavers, ethical local tailoring, Creative Director's note. |
| 8 | `contact.html` | **Contact & Studio** | Lekki Phase 1 studio address, showroom opening hours, concierge hotlines, interactive fitting booking form, Lagos delivery FAQ. |

---

## 🚀 How to Run & Preview the Prototype

The prototype uses standard modern HTML5, CSS3, and Vanilla JavaScript with **zero build steps or external npm dependencies** required:

### Option A: Open directly in your browser
Double-click `index.html` in file explorer or open:
`file:///C:/Users/PC/Desktop/Github/lagosfashion/index.html`

### Option B: Local Web Server (Recommended for PWA Service Worker testing)
Using any local HTTP server:
```bash
# Using Python (if available):
cd C:\Users\PC\Desktop\Github\lagosfashion
python -m http.server 8080

# Using Node / npx:
npx serve C:\Users\PC\Desktop\Github\lagosfashion

# Or using VS Code:
Right-click index.html -> "Open with Live Server"
```
Visit `http://localhost:8080` or `http://127.0.0.1:5500`.

---

## 🏷️ Test Coupons for Checkout Demo
* `LAGOS10` — 10% off entire order
* `EKO2026` — ₦5,000 off orders

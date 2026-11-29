# DPDP Act (India) Compliance Audit & Implementation Log

- **Project:** Trident Fitness (Tarakeswar, Hooghly, West Bengal 712410)
- **Branch:** `compliance/dpdp` *(local branch only — not pushed to remote)*
- **Regulation:** The Digital Personal Data Protection Act, 2023 (No. 22 of 2023) ("DPDP Act")
- **Audit Date:** 2026-11-29

---

## 1. Audit of Personal Data Collection Points, Trackers & Third-Party Services

### 1.1 Personal Data Collection Points Identified
| Location in Codebase | Personal Data Elements Collected | Purpose | Pre-Audit Gap | Remediation Implemented |
| :--- | :--- | :--- | :--- | :--- |
| `src/components/contact/InquiryForm.jsx` | Full Name (`name`), 10-digit Indian Mobile Number (`phone`), Program choice (`program`), Batch slot (`slot`), Free-text note (`message` — previously prompted *"Goals, injuries, questions…"*). | Scheduling a free trial session and routing the inquiry via WhatsApp (`wa.me/919830000000`). | 1. No Section 5 Notice link at point of collection.<br>2. No unticked per-purpose opt-in checkboxes (Sec. 6).<br>3. No minor/parental verification gate (Sec. 9) despite marketing to ages 15+.<br>4. Prompted for *"injuries"* (health data) over unencrypted URL query string.<br>5. No consent audit record stored. | 1. Linked `/privacy` Notice directly above form.<br>2. Added 3 **unticked-by-default, per-purpose checkboxes** (Purpose 1: Trial Contact [Required]; Purpose 2: Age 18+ or Verifiable Parental Consent [Required]; Purpose 3: Promotional Batch Updates [Optional]).<br>3. Removed `"injuries"` prompt from free-text placeholder and added warning not to share sensitive medical history.<br>4. Logged timestamped consent receipts (`DPDP-...`) via `src/utils/consent.js`. |
| Direct WhatsApp (`waLink()`) & `tel:` / `mailto:` CTAs (`Navbar.jsx`, `Hero.jsx`, `Pricing.jsx`, `Services.jsx`, `CTABanner.jsx`, `WhatsAppFloat.jsx`, `Footer.jsx`) | User's phone number, WhatsApp profile name, and pre-filled message text when clicking through to `wa.me`, or caller ID / email address. | Direct user-initiated trial booking or desk inquiry. | Third-party sharing with Meta Platforms, Inc. (WhatsApp) was not disclosed in a Privacy Notice. | Disclosed Meta Platforms, Inc. (WhatsApp) role, data elements shared, and retention rules in Section 4 of the new Privacy Notice (`/privacy`). |

### 1.2 Local Storage, Trackers & Third-Party Services Identified
| Service / Storage Key | File(s) | Data Transmitted to Third Party | Pre-Audit Status | Remediation Implemented |
| :--- | :--- | :--- | :--- | :--- |
| **Google Maps Embed (`<iframe>`)** | `src/components/contact/MapEmbed.jsx`, `src/data/site.js` | User IP address, browser `User-Agent`, referrer, and Google cookies (`NID`, `CONSENT`) transmitted to Google LLC (`www.google.com/maps`). | **Non-Compliant:** Loaded automatically on page visit without prior user consent. | **Gated behind opt-in consent:** `MapEmbed.jsx` now blocks the Google Maps `<iframe>` by default and displays a DPDP consent placeholder card until the user opts in via `ConsentBanner.jsx` or the inline *"Consent & Load Map"* button. |
| **Local Storage (`trident-theme`)** | `src/components/ui/ThemeToggle.jsx` | None (stays in user's browser `localStorage`). | Strictly necessary UI preference (`"light"` / `"dark"`). | Classified as Strictly Necessary in `ConsentBanner.jsx` and disclosed in the Privacy Notice data inventory. |
| **Google Fonts CDN** (`fonts.googleapis.com`, `fonts.gstatic.com`) | `index.html` | User IP address and browser headers transmitted to Google LLC when downloading `Anton` and `Inter` font files. | Loaded on initial page load. | Disclosed in Privacy Notice Section 4 and flagged in Section 4 below for self-hosting in `public/fonts/` to eliminate third-party IP leakage. |
| **Unsplash Image CDN** (`images.unsplash.com`) | `index.html`, `src/data/programs.js`, `src/components/sections/Hero.jsx`, `WhyTrident.jsx`, `About.jsx` | User IP address and browser headers transmitted to Unsplash Inc. when loading stock gym photos. | Loaded on page render. | Disclosed in Privacy Notice Section 4 and flagged in Section 4 below to replace with locally hosted gym photos under `public/images/`. |

---

## 2. Summary of DPDP Compliance Features Built

1. **Dedicated DPDP Privacy Notice Page (`src/pages/Privacy.jsx` at `/privacy`):**
   - Itemized table of personal data collected, specific purpose, lawful basis (Section 6 affirmative consent), and retention/erasure schedule (90-day auto-erasure for unconverted trial leads; Section 8(7) statutory retention for active members).
   - Dedicated Children's Data clause (Section 9) addressing teenage athletes (15–17) and verifiable parental consent.
   - Complete Third-Party & Cross-Border disclosure table (Meta/WhatsApp, Google Maps, Google Fonts, Unsplash, Vercel, GitHub Pages).
   - Clear breakdown of Data Principal Rights (Sections 6(4), 11, 12, 13, 14) and Duties (Section 15).
   - Visible `[LEGAL COPY MARKED FOR COUNSEL REVIEW]` banner and section tags.
2. **Granular Per-Purpose Opt-In Consent & Audit Ledger (`src/utils/consent.js` & `src/components/contact/InquiryForm.jsx`):**
   - Added 3 unticked-by-default checkboxes separated by purpose (Trial Contact, Age 18+/Guardian Confirmation, Optional Promotional Updates).
   - Every consent grant or withdrawal generates a unique receipt ID (`DPDP-<TIMESTAMP>-<HASH>`) with ISO timestamp, notice version (`1.0 (DPDP-2023)`), source, and purposes, persisted in `localStorage` (`trident-dpdp-consent-records`) and appended to the inquiry payload.
3. **Consent Banner & Non-Essential Tracker Gate (`src/components/ui/ConsentBanner.jsx` & `src/components/contact/MapEmbed.jsx`):**
   - Non-intrusive bottom consent dialog with **"Essential Only (Reject Trackers)"**, **"Allow Google Maps & All"**, and **"Granular Choices"** (unticked by default).
   - `MapEmbed.jsx` renders a zero-tracker fallback card with an external directions link until `thirdPartyMaps` consent is explicitly granted.
4. **Published Grievance Officer Contact (`src/data/site.js`, `src/components/layout/Footer.jsx`, `src/pages/Privacy.jsx`):**
   - Published designated Data Protection & Grievance Officer details (**Subhajit Chatterjee**, `grievance@tridentfitness.in`, `+91 98300 00000`, Station Road, Tarakeswar 712410, 7-day acknowledgement SLA / 30-day resolution SLA) in both the global site footer and `/privacy#grievance-officer`.
5. **Interactive Data Principal Rights & Withdrawal Form (`src/components/contact/DataRightsForm.jsx`):**
   - **One-Click Local Consent Withdrawal (Sec. 6(4)):** Revokes all non-essential browser consents immediately and logs a withdrawal receipt.
   - **Formal Rights Request Form (Sec. 11–14):** Supports Access, Correction, Erasure, Consent Withdrawal, Nomination, and Grievance filings via pre-filled signed email to `grievance@tridentfitness.in` or official WhatsApp desk, plus a live viewer for the user's on-device consent receipts.
6. **Terms of Service with Mandatory DPDP Clause (`src/pages/Terms.jsx` at `/terms`):**
   - Added `/terms` route with Clause 4 explicitly binding the Data Fiduciary and Data Principal to DPDP Act Sections 5, 6, 8, 9, and 11–15.
7. **72-Hour Personal Data Breach Runbook (`BREACH_RUNBOOK.md`):**
   - Step-by-step 0h → 6h (CERT-In) → 24h → 72h (Data Protection Board of India + affected Data Principals) response playbooks and ready-to-send notification templates.

---

## 3. Security Gaps Flagged (Requirement #9)

During the security & architecture audit of the codebase, the following gaps were identified and flagged for remediation:

| # | Security Gap Category | Finding in Current Codebase | Risk Under DPDP Act (Sec. 8(5) Reasonable Security Safeguards — Penalty up to ₹250 Cr) | Recommended Remediation |
| :- | :--- | :--- | :--- | :--- |
| **1** | **Unverified / Missing CAPTCHA & Rate Limiting on Forms** | Neither `InquiryForm.jsx` nor `DataRightsForm.jsx` includes bot verification (e.g., Cloudflare Turnstile / hCaptcha) or server-side rate limiting. While current submissions open the user's local `wa.me` / `mailto:` client, any future backend endpoint or automated script could be abused to flood the Grievance Officer inbox or spoof Data Principal requests. | High risk of automated spam, denial-of-service on grievance channels, or fraudulent Section 12 erasure/access requests (violating Sec. 8(5) & Sec. 15 verification). | Integrate a privacy-preserving bot check and OTP/magic-link phone verification before executing any server-side data access, correction, or erasure request. |
| **2** | **Plaintext / Fail-Open Storage & Unencrypted URL Parameter Passing** | 1. Consent receipts in `localStorage` (`trident-dpdp-consent-records`) are stored as unencrypted plaintext JSON in the browser and fail open (`catch {}` ignores storage errors so the user isn't blocked).<br>2. `InquiryForm.jsx` passes the user's name, mobile number, and note inside a `https://wa.me/...?text=...` URL query parameter, which can be exposed in browser history, shoulder-surfing, or local proxy logs before WhatsApp's end-to-end encryption takes over. | If a shared/public computer is used at a cybercafé or college lab, subsequent users can read local consent logs or browser history containing the previous user's mobile number. | 1. Move inquiry submission and consent receipt storage to an authenticated backend API (`POST /api/inquiries`, `POST /api/consents`) with AES-256 encryption at rest and HMAC-signed consent receipts.<br>2. Add a *"Clear my local receipt history"* button for shared devices. |
| **3** | **HTTPS Enforcement, Missing CSP / HSTS Headers & Placeholder Contact Endpoints** | 1. While Vercel and GitHub Pages serve over HTTPS, `vercel.json` and `index.html` do not currently configure strict `Content-Security-Policy` (CSP), `Strict-Transport-Security` (HSTS), `X-Frame-Options`, or `Permissions-Policy` headers.<br>2. Local development (`http://localhost:5173`) runs over unencrypted HTTP.<br>3. `src/data/site.js` still contains placeholder phone/WhatsApp digits (`+91 98300 00000` / `919830000000`) which must be replaced with the gym's real registered number so personal data is never misrouted to an unintended recipient. | Misrouting a `wa.me` link to a placeholder number would immediately disclose the Data Principal's name and phone number to an unauthorized third party (constituting an accidental personal data breach under Sec. 2(u)). | 1. **CRITICAL:** Replace `919830000000` in `src/data/site.js` with Trident Fitness's verified official WhatsApp Business number before production launch.<br>2. Add HSTS, CSP, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin` headers in `vercel.json`. |
| **4** | **Third-Party CDN IP Leakage (Google Fonts & Unsplash)** | `index.html` and program cards fetch fonts and images directly from `fonts.googleapis.com` and `images.unsplash.com` on page load, transmitting visitor IP addresses to US-based CDNs prior to consent. | Unauthorized cross-border metadata disclosure if strict interpretation of IP-as-personal-data is applied. | Self-host `Anton` and `Inter` `.woff2` files in `public/fonts/` and replace Unsplash URLs with locally optimized `.webp` gym photos in `public/images/`. |

---

## 4. Items Requiring Qualified Indian Legal Counsel Review

1. **Privacy Notice (`src/pages/Privacy.jsx`):**
   - Review all sections tagged `[LEGAL REVIEW]`, specifically the **90-day retention period** for unconverted trial leads and the **3-year post-membership retention period** under Indian tax/limitation laws (Section 8(7)).
   - Confirm whether WhatsApp Business (Meta Platforms, Inc.) should be contractually listed as an independent Data Fiduciary or Data Processor for click-to-chat inquiries.
   - Provide **Bengali and Hindi translations** of the Privacy Notice and Consent checkboxes to satisfy **Section 5(3)** (option to access notice in English or any language specified in the Eighth Schedule to the Constitution of India).
2. **Parental Consent Workflow for Teenagers Aged 15–17 (`src/pages/Privacy.jsx` & `InquiryForm.jsx`):**
   - Validate the front-desk physical guardian signature + government ID verification workflow against upcoming DPDP Rules under **Section 9(1)** (verifiable consent of parent/lawful guardian).
3. **Terms of Service Data Protection Clause (`src/pages/Terms.jsx` — Clause 4):**
   - Review Clause 4 and Clause 5 (Hooghly court jurisdiction subject to Data Protection Board of India and TDSAT statutory jurisdiction under Sections 27–29 of the DPDP Act).
4. **Breach Runbook (`BREACH_RUNBOOK.md`):**
   - Verify the DPBI filing template and CERT-In 6-hour escalation triggers once the Central Government notifies the final DPBI portal address and Rules.

---

## 5. Open Engineering & Operational Items

- [ ] Replace placeholder phone/WhatsApp number (`+91 98300 00000`) and verify live mailbox routing for `grievance@tridentfitness.in` in `src/data/site.js`.
- [ ] Add Bengali (`bn`) and Hindi (`hi`) language switcher for the Privacy Notice and Consent checkboxes (DPDP Act Section 5(3)).
- [ ] Self-host Google Fonts (`Anton`, `Inter`) and replace Unsplash stock URLs with local gym images so zero third-party requests fire on initial page load.
- [ ] Build a server-side Consent Ledger & Rights Ticketing database (with AES-256 encryption at rest and OTP phone verification) to replace client-only `localStorage` receipts.
- [ ] Add security headers (`Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`) to `vercel.json`.

# Personal Data Breach Incident Response Runbook (DPDP Act, 2023 — India)

> **[LEGAL & SECURITY REVIEW REQUIRED]**
> This runbook is drafted for **Trident Fitness, Tarakeswar** in compliance with **Section 8(5) and Section 8(6) of the Digital Personal Data Protection Act, 2023 (No. 22 of 2023)** ("DPDP Act"), existing **CERT-In Directions of 28 April 2022** (Section 70B of the Information Technology Act, 2000), and draft DPDP Rules. Must be reviewed by Indian legal counsel before adoption.

---

## 1. Statutory Mandate & Timelines

Under **Section 2(u)** of the DPDP Act, a **"personal data breach"** means *any unauthorised processing of personal data or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data, that compromises the confidentiality, integrity or availability of personal data*.

Unlike certain foreign frameworks that exempt minor breaches, **Section 8(6) of the DPDP Act requires notification of EVERY personal data breach** to:
1. **The Data Protection Board of India (DPBI)**; and
2. **Each affected Data Principal**.

| Regulatory Body / Recipient | Trigger | Statutory / Target Timeline |
| :--- | :--- | :--- |
| **CERT-In** (`incident@cert-in.org.in`) | Qualifying cyber security incident (under IT Act Sec. 70B Directions, 2022) | **Within 6 hours** of noticing or being brought to notice |
| **Data Protection Board of India (DPBI)** — Initial Intimation | Any personal data breach (DPDP Act Sec. 8(6)) | **Without delay** (Initial intimation immediately / within **24 hours** of detection) |
| **Data Protection Board of India (DPBI)** — Detailed Report | Full root-cause, scope, impact & remedial filing | **Within 72 hours** of becoming aware of the breach (or such period as notified under DPDP Rules) |
| **Affected Data Principals** (Members / Trial Leads) | Any personal data breach affecting their digital personal data | **Concurrently / without delay** (Target: within **24–72 hours** of detection, in clear and plain language) |

> **Statutory Penalty Warning (Schedule to DPDP Act, 2023):**
> - Failure to take reasonable security safeguards to prevent a personal data breach (Sec. 8(5)): Penalty up to **₹250 Crore**.
> - Failure to notify the Data Protection Board of India and affected Data Principals in the event of a personal data breach (Sec. 8(6)): Penalty up to **₹200 Crore**.

---

## 2. Incident Response Team & Escalation Contacts

| Role | Designated Officer | Contact |
| :--- | :--- | :--- |
| **Incident Commander & Data Protection / Grievance Officer** | Subhajit Chatterjee | `grievance@tridentfitness.in` · `+91 98300 00000` |
| **Front-Desk / WhatsApp Device Custodian** | Shift Manager on Duty | Station Road, Tarakeswar, Hooghly 712410 |
| **External Legal Counsel (DPDP Act)** | `[TO BE APPOINTED BY MANAGEMENT]` | `[COUNSEL EMAIL / PHONE]` |
| **Cloud / Hosting Providers** | Vercel Security / GitHub Support / Meta WhatsApp Business Support | See vendor portals |

---

## 3. Step-by-Step Breach Response Procedure (0h → 72h)

### Phase 1: Detection & Containment (Hour 0 – Hour 6)
1. **Log T0 (Timestamp of Discovery):** Record the exact IST timestamp (`YYYY-MM-DD HH:MM:SS +05:30`) when the breach was detected or reported.
2. **Isolate Affected Systems:**
   - **If WhatsApp Business device / front-desk phone is lost, stolen, or compromised:** Immediately revoke all linked WhatsApp Web/Desktop sessions, lock the SIM card with the telecom operator, remotely wipe the handset via Android Find My Device / iCloud, and rotate 2FA PINs.
   - **If email account (`hello@` / `grievance@`) or member spreadsheet is compromised:** Revoke active OAuth tokens/sessions, force password reset, enable hardware/TOTP MFA, and revoke shared drive links.
   - **If website repository / hosting (Vercel / GitHub) is compromised:** Rotate GitHub Personal Access Tokens and Vercel deployment keys, inspect recent commits on `main` and `gh-pages`, and roll back to the last verified commit hash.
3. **Preserve Forensic Evidence:** Do **not** delete logs. Export Vercel access logs, GitHub audit logs, and WhatsApp session history for forensic review.
4. **6-Hour CERT-In Check:** If the incident involves unauthorised access to IT systems, identity theft, or data breach falling under the CERT-In Mandate, submit the initial 6-hour report to `incident@cert-in.org.in`.

### Phase 2: Assessment & Initial DPBI + User Notification (Hour 6 – Hour 24)
1. **Determine Scope:**
   - How many Data Principals (trial leads, active members, minors under 18, staff) are affected?
   - Which data elements were exposed (Name, 10-digit mobile number, fitness/health notes, payment receipts, parental consent records)?
2. **Dispatch Initial Intimation to the Data Protection Board of India** (using Template A below).
3. **Dispatch Direct Notice to Affected Data Principals** via Email/SMS/WhatsApp (using Template B below).

### Phase 3: Remediation & 72-Hour Detailed Board Filing (Hour 24 – Hour 72)
1. Complete root-cause analysis (RCA) and patch the vulnerability.
2. Submit the **72-Hour Detailed Breach Report** to the Data Protection Board of India (using Template A — Part 2 below).
3. Log the incident in the gym's permanent **DPDP Personal Data Breach Register**.

---

## 4. Template A: 72-Hour Notice to the Data Protection Board of India (DPBI)

> **[LEGAL REVIEW — DRAFT TEMPLATE UNDER SECTION 8(6) OF THE DPDP ACT, 2023]**

```text
TO:
The Chairperson / Registrar,
Data Protection Board of India (DPBI)
[Official Portal / Address as notified by MeitY]

FILING TYPE: [ ] Initial Intimation (Within 24h)   [X] Detailed 72-Hour Statutory Report
DATE & TIME OF FILING (IST): [YYYY-MM-DD HH:MM IST]

1. DETAILS OF DATA FIDUCIARY:
   • Name of Data Fiduciary: Trident Fitness
   • Postal Address: Station Road, Near Tarakeswar Railway Station, Tarakeswar, Hooghly, West Bengal 712410
   • Data Protection & Grievance Officer: Subhajit Chatterjee
   • Email & Telephone: grievance@tridentfitness.in | +91 98300 00000

2. BREACH TIMELINE:
   • Date & Time of Occurrence (Estimated): [YYYY-MM-DD HH:MM IST]
   • Date & Time of Detection (T0): [YYYY-MM-DD HH:MM IST]
   • How Detected: [e.g., Unauthorised WhatsApp Web session alert / Stolen front-desk device / Hosting log alert]

3. DESCRIPTION & NATURE OF THE PERSONAL DATA BREACH:
   • Nature of Incident: [Unauthorised access / Accidental disclosure / Loss of device / Exfiltration]
   • Systems Affected: [e.g., Front-desk WhatsApp Business inquiry ledger / Membership spreadsheet]
   • Categories of Personal Data Involved:
     [ ] Full Names
     [ ] Indian Mobile Numbers
     [ ] Email Addresses
     [ ] Program / Batch Preferences & Voluntary Fitness Notes
     [ ] Minor / Parental Consent Records (Section 9)
   • Approximate Number of Affected Data Principals: [Number]

4. LIKELY CONSEQUENCES & RISK ASSESSMENT:
   • Potential impact on Data Principals: [e.g., Unsolicited spam/phishing calls or SMS targeting exposed mobile numbers; unauthorized disclosure of gym attendance]

5. MITIGATION & REMEDIAL MEASURES TAKEN / PROPOSED:
   • Immediate Containment Actions: [e.g., Revoked all sessions at HH:MM IST, rotated credentials, wiped lost device]
   • Long-Term Preventative Measures: [e.g., Enforced hardware MFA, encrypted local member database at rest]

6. NOTIFICATION TO AFFECTED DATA PRINCIPALS:
   • Have affected Data Principals been notified?: [Yes / In Progress]
   • Date, Time & Mode of Notification: [YYYY-MM-DD HH:MM IST via Email / SMS / WhatsApp]
   • Copy of User Notice Attached: [Yes — Annexure 1]

DECLARATION:
I hereby declare on behalf of Trident Fitness that the particulars furnished above are true and complete to the best of my knowledge and belief.

Signature: ___________________________
Name: Subhajit Chatterjee
Designation: Data Protection & Grievance Officer, Trident Fitness
```

---

## 5. Template B: Personal Data Breach Notice to Affected Data Principals (Users)

> **[LEGAL REVIEW — DRAFT TEMPLATE UNDER SECTION 8(6) OF THE DPDP ACT, 2023]**
> *Note: Under Section 5(3) and Section 8(6), user communications must be in clear, plain language, and made available in English and regional Eighth Schedule languages (e.g., Bengali / Hindi) where applicable.*

```text
SUBJECT: Important Security Notice Regarding Your Personal Data — Trident Fitness Tarakeswar

Dear [Name of Member / Trial Applicant],

We are writing to inform you of a personal data security incident at Trident Fitness, Tarakeswar, in accordance with Section 8(6) of the Digital Personal Data Protection Act, 2023 (India).

1. WHAT HAPPENED
On [Date] at approximately [Time IST], we detected [plain-language description, e.g., unauthorized access to our front-desk inquiry register / loss of a password-protected reception device used for WhatsApp trial scheduling].

2. WHAT PERSONAL DATA WAS INVOLVED
Based on our investigation, the following details associated with your inquiry or membership between [Start Date] and [End Date] may have been affected:
  • Your Full Name
  • Your Mobile Phone Number ([last 4 digits: XXXX])
  • Your selected training program / batch timing preference
  • [If applicable: Any voluntary note included in your trial booking message]
No bank account numbers, UPI PINs, credit/debit card details, or Aadhaar numbers were stored in the affected system.

3. WHAT WE ARE DOING
  • We immediately isolated the affected account/device within [X] hours of detection, revoked all active sessions, and rotated all security credentials.
  • We have reported this incident to the Data Protection Board of India [and CERT-In, where applicable].
  • We have implemented [specific technical fix] to prevent a recurrence.

4. WHAT YOU CAN DO TO PROTECT YOURSELF
  • Be cautious of unsolicited phone calls, WhatsApp messages, or SMS claiming to be from Trident Fitness asking for OTPs, UPI payments, or personal documents. Trident Fitness never asks for OTPs or online payment links over unsolicited messages.
  • You may exercise your statutory rights (including immediate erasure of your data or withdrawal of consent) at any time at: https://shadowninja271828.github.io/D1/privacy#data-rights

5. CONTACT OUR GRIEVANCE OFFICER
If you have any questions, concerns, or wish to register a grievance regarding this incident, please contact our Data Protection & Grievance Officer directly:
  • Name: Subhajit Chatterjee (Data Protection & Grievance Officer)
  • Email: grievance@tridentfitness.in
  • Phone: +91 98300 00000
  • Address: Station Road, Near Tarakeswar Railway Station, Tarakeswar, Hooghly, West Bengal 712410

We sincerely apologise for the inconvenience and concern this incident may cause.

Sincerely,
Subhajit Chatterjee
Data Protection & Grievance Officer
Trident Fitness, Tarakeswar
```

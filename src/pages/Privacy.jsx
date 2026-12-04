import { Link } from 'react-router-dom'
import { AlertTriangle, ShieldCheck, Phone, Mail, MapPin, Clock } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader.jsx'
import DataRightsForm from '../components/contact/DataRightsForm.jsx'
import { SITE } from '../data/site.js'
import usePageTitle from '../hooks/usePageTitle.js'

const DATA_INVENTORY = [
  {
    category: 'Identity & Contact Data',
    elements: 'Full name, 10-digit Indian mobile number, email address (when contacting Grievance Officer)',
    purpose: 'Scheduling free trial sessions, membership administration, and responding to inquiries or rights requests',
    lawfulBasis: 'Explicit affirmative consent (DPDP Act Sec. 6)',
    retention:
      'Trial leads who do not join: erased within 90 days of inquiry. Active members: duration of membership + 3 years (or as required under Indian tax/accounting law, Sec. 8(7)).',
  },
  {
    category: 'Training Preferences & Voluntary Notes',
    elements: 'Selected program (Kickboxing, CrossFit, HIIT, etc.), preferred time batch, optional fitness goals note',
    purpose: 'Allocating coach capacity and assigning an appropriate beginner or intermediate batch',
    lawfulBasis: 'Explicit affirmative consent (DPDP Act Sec. 6)',
    retention: 'Erased within 90 days for non-converting trial leads, or immediately upon consent withdrawal.',
  },
  {
    category: 'Optional Promotional Opt-In Flag',
    elements: 'Boolean opt-in choice for receiving WhatsApp updates on new batch timings, leagues, and offers',
    purpose: 'Sending periodic gym announcements via WhatsApp (only if Purpose 3 checkbox is ticked)',
    lawfulBasis: 'Separate granular opt-in consent (DPDP Act Sec. 6(1))',
    retention: 'Until consent is withdrawn by the Data Principal.',
  },
  {
    category: 'Device & Browser Technical Data',
    elements:
      'Local storage keys (`ironpeak-theme`, `ironpeak-dpdp-tracker-prefs`, `ironpeak-dpdp-consent-records`); IP address & User-Agent headers when third-party CDNs or opt-in Google Maps are loaded',
    purpose:
      'Remembering light/dark UI preference, storing verifiable DPDP consent receipts on-device, and rendering fonts/maps',
    lawfulBasis: 'Strictly necessary local storage / Explicit opt-in for Google Maps iframe',
    retention: 'Stored locally in your browser until cleared or revoked via the One-Click Withdrawal button.',
  },
]

const THIRD_PARTIES = [
  {
    name: 'Meta Platforms, Inc. (WhatsApp Click-to-Chat)',
    role: 'Communication Platform / Independent Data Fiduciary & Processor',
    dataShared: 'Phone number, pre-filled inquiry text, and timestamp when you initiate a WhatsApp chat via wa.me',
    safeguard: 'Triggered only when you click "Send via WhatsApp" or a WhatsApp CTA after ticking Purpose 1 consent.',
  },
  {
    name: 'Google LLC (Google Maps Embed)',
    role: 'Third-Party Map Service',
    dataShared: 'IP address, browser User-Agent, and Google NID/CONSENT cookies when the map iframe loads',
    safeguard: 'Blocked by default across the entire site until you explicitly opt in via the Consent Banner or Map card.',
  },
  {
    name: 'Google LLC (Google Fonts CDN) & Unsplash Inc.',
    role: 'Content Delivery Networks (Static Fonts & Stock Imagery)',
    dataShared: 'Standard HTTP request headers (IP address, User-Agent) when fetching Anton/Inter fonts and images',
    safeguard: 'No tracking cookies set; flagged in engineering roadmap for self-hosting to eliminate third-party IP leakage.',
  },
  {
    name: 'Vercel Inc. & GitHub, Inc. (GitHub Pages)',
    role: 'Cloud Website Hosting Infrastructure (Data Processors)',
    dataShared: 'Standard HTTP access logs (IP address, request path, timestamp) for security and DDoS mitigation',
    safeguard: 'Served exclusively over HTTPS/TLS.',
  },
]

export default function Privacy() {
  usePageTitle(
    'Privacy Notice & DPDP Act Rights',
    'Digital Personal Data Protection Act (DPDP Act, 2023) Privacy Notice, Data Principal Rights Form, and Grievance Officer contact for IronPeak Fitness Pune.',
  )

  const go = SITE.grievanceOfficer

  return (
    <>
      <PageHeader crumb="Privacy Notice (DPDP Act)" title="Privacy Notice &" accent="Data Rights.">
        Published in compliance with Section 5 and Section 6 of the Digital Personal Data Protection Act, 2023 (India).
        Clear, itemized disclosure of what personal data we collect, why we process it, how long we keep it, and how
        you can exercise your rights.
      </PageHeader>

      <section className="py-16 sm:py-24">
        <div className="container-x space-y-12">
          {/* Mandatory Lawyer Review Banner */}
          <div
            role="note"
            className="flex items-start gap-4 rounded-3xl border border-amber-500/40 bg-amber-500/10 p-6 text-sm"
          >
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-400" />
            <div>
              <p className="font-semibold text-bone uppercase tracking-wider text-xs">
                [LEGAL COPY MARKED FOR COUNSEL REVIEW — DPDP ACT, 2023 (INDIA)]
              </p>
              <p className="mt-1 leading-relaxed text-bone/85">
                This Privacy Notice, retention schedule, and Data Principal rights workflow have been engineered for
                alignment with the Digital Personal Data Protection Act, 2023 (No. 22 of 2023). All bracketed{' '}
                <code className="text-amber-300">[LEGAL REVIEW]</code> clauses, retention periods, and Data Processor
                classifications must be reviewed and signed off by qualified Indian legal counsel prior to commercial
                enforcement.
              </p>
            </div>
          </div>

          {/* 1. Data Fiduciary Identity */}
          <article className="rounded-3xl border border-line bg-coal p-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              Section 1 · Identity of Data Fiduciary [LEGAL REVIEW]
            </span>
            <h2 className="mt-2 font-display text-3xl uppercase">Who We Are</h2>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              <strong className="text-bone">{SITE.name}</strong>, located at {SITE.address.line1}, {SITE.address.line2},
              operates this website and acts as the <strong className="text-bone">Data Fiduciary</strong> under the
              Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) in respect of the digital personal
              data collected through our website, trial booking forms, and official WhatsApp/email channels.
            </p>
          </article>

          {/* 2. Itemized Data Inventory, Purpose & Retention */}
          <article className="rounded-3xl border border-line bg-coal p-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              Section 2 · Itemized Notice (DPDP Act Section 5(1) &amp; Section 8(7)) [LEGAL REVIEW]
            </span>
            <h2 className="mt-2 font-display text-3xl uppercase">
              What Personal Data We Collect, Purpose &amp; Retention Schedule
            </h2>
            <p className="mt-2 text-sm text-mute">
              We strictly follow data minimization. We only collect personal data that you affirmatively submit for the
              specified purposes below, and we erase it as soon as the specified purpose is no longer being served
              (unless retention is required for compliance with any law in force in India).
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-ink">
              <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-line bg-steel/60 font-semibold tracking-wider text-blaze uppercase">
                    <th className="py-3.5 px-4">Data Category</th>
                    <th className="py-3.5 px-4">Data Elements</th>
                    <th className="py-3.5 px-4">Specified Purpose</th>
                    <th className="py-3.5 px-4">Lawful Basis</th>
                    <th className="py-3.5 px-4">Retention &amp; Erasure</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {DATA_INVENTORY.map((row) => (
                    <tr key={row.category} className="align-top">
                      <td className="py-4 px-4 font-semibold text-bone">{row.category}</td>
                      <td className="py-4 px-4 text-bone/85">{row.elements}</td>
                      <td className="py-4 px-4 text-bone/85">{row.purpose}</td>
                      <td className="py-4 px-4 text-blaze">{row.lawfulBasis}</td>
                      <td className="py-4 px-4 text-mute">{row.retention}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* 3. Children's Personal Data (Section 9) */}
          <article className="rounded-3xl border border-line bg-coal p-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              Section 3 · Processing of Personal Data of Children (DPDP Act Section 9) [LEGAL REVIEW]
            </span>
            <h2 className="mt-2 font-display text-3xl uppercase">Minors Under 18 Years of Age</h2>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Under the DPDP Act, a &ldquo;Child&rdquo; means an individual who has not completed 18 years of age. Since
              IronPeak Fitness trains student athletes aged 15 and above:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-bone/85">
              <li>
                Online trial bookings require the applicant to affirmatively tick our age/guardian verification checkbox
                confirming they are 18+ or that a parent/lawful guardian is submitting the request on the minor&apos;s
                behalf.
              </li>
              <li>
                Before any minor under 18 is enrolled at the gym floor in Kothrud, Pune, <strong className="text-bone">verifiable parental/guardian consent</strong> is physically recorded and signed at the front desk.
              </li>
              <li>
                We do <strong className="text-bone">not</strong> undertake tracking, behavioural monitoring, or
                targeted advertising directed at children (Section 9(3)).
              </li>
            </ul>
          </article>

          {/* 4. Third Parties & Cross-Border Disclosure */}
          <article className="rounded-3xl border border-line bg-coal p-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              Section 4 · Third-Party Services, Processors &amp; Cross-Border Transfers (Sec. 8 &amp; 16) [LEGAL REVIEW]
            </span>
            <h2 className="mt-2 font-display text-3xl uppercase">Third Parties Who Receive Data</h2>
            <p className="mt-2 text-sm text-mute">
              We do not sell or rent your personal data. The table below lists every third-party platform or processor
              interacted with when you use this website, including services whose servers may be located outside India
              (subject to Central Government notifications under Section 16 of the DPDP Act):
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {THIRD_PARTIES.map((tp) => (
                <div key={tp.name} className="rounded-2xl border border-line bg-ink p-5">
                  <p className="text-xs font-semibold text-blaze uppercase">{tp.role}</p>
                  <h3 className="mt-1 font-semibold text-bone">{tp.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-mute">
                    <strong className="text-bone/85">Data Shared:</strong> {tp.dataShared}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-mute">
                    <strong className="text-bone/85">DPDP Safeguard:</strong> {tp.safeguard}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* 5. Data Principal Rights */}
          <article className="rounded-3xl border border-line bg-coal p-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              Section 5 · Your Rights as a Data Principal (Sections 6(4), 11, 12, 13 &amp; 14) [LEGAL REVIEW]
            </span>
            <h2 className="mt-2 font-display text-3xl uppercase">Your Statutory Rights Under the DPDP Act</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-line bg-ink p-5">
                <h3 className="font-semibold text-bone">1. Right to Access (Sec. 11)</h3>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  Obtain a summary of the personal data being processed by us, the processing activities undertaken, and
                  the identities of all other Data Fiduciaries and Data Processors with whom your personal data has been
                  shared.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-ink p-5">
                <h3 className="font-semibold text-bone">2. Right to Correction &amp; Erasure (Sec. 12)</h3>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  Request correction of inaccurate or misleading personal data, completion of incomplete personal data,
                  updating of your details, and erasure of personal data that is no longer necessary for the specified
                  purpose.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-ink p-5">
                <h3 className="font-semibold text-bone">3. Right to Withdraw Consent (Sec. 6(4))</h3>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  Withdraw your consent at any time with the same ease with which it was given. Upon withdrawal, we will
                  cease processing your personal data within a reasonable time.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-ink p-5">
                <h3 className="font-semibold text-bone">4. Right to Nominate (Sec. 14)</h3>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  Nominate any other individual who shall, in the event of your death or incapacity, exercise your
                  rights as a Data Principal in accordance with the DPDP Act.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-ink p-5">
                <h3 className="font-semibold text-bone">5. Right to Grievance Redressal (Sec. 13)</h3>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  Have readily available means of registering a grievance with our Data Protection &amp; Grievance
                  Officer. You must exhaust this opportunity before approaching the Data Protection Board of India.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-ink p-5">
                <h3 className="font-semibold text-bone">6. Duties of Data Principal (Sec. 15)</h3>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  You must not impersonate another person, suppress material information, register false or frivolous
                  grievances, or furnish unverifiable information when applying for correction or erasure.
                </p>
              </div>
            </div>
          </article>

          {/* 6. Grievance Officer Contact Card */}
          <article id="grievance-officer" className="scroll-mt-28 rounded-3xl border border-blaze/40 bg-coal p-6 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-blaze uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>Section 6 · Statutory Grievance Redressal Contact (DPDP Act Sec. 5(1)(c), 8(9) &amp; 13)</span>
            </div>
            <h2 className="mt-2 font-display text-3xl uppercase">Data Protection &amp; Grievance Officer</h2>
            <p className="mt-2 text-sm text-mute">
              For any questions about this Privacy Notice, to exercise your Data Principal rights, or to lodge a privacy
              complaint, contact our designated Grievance Officer:
            </p>

            <div className="mt-6 grid gap-4 rounded-2xl border border-line bg-ink p-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs text-mute uppercase">Officer Name &amp; Role</p>
                <p className="mt-1 font-semibold text-bone">{go.name}</p>
                <p className="text-xs text-blaze">{go.designation}</p>
              </div>
              <div>
                <p className="text-xs text-mute uppercase">Dedicated Email</p>
                <a href={`mailto:${go.email}`} className="mt-1 inline-flex items-center gap-1.5 font-semibold text-bone hover:text-blaze">
                  <Mail className="h-4 w-4 text-blaze" /> {go.email}
                </a>
              </div>
              <div>
                <p className="text-xs text-mute uppercase">Telephone &amp; SLA</p>
                <a href={go.phoneHref} className="mt-1 inline-flex items-center gap-1.5 font-semibold text-bone hover:text-blaze">
                  <Phone className="h-4 w-4 text-blaze" /> {go.phoneDisplay}
                </a>
                <p className="mt-1 flex items-center gap-1 text-xs text-mute">
                  <Clock className="h-3.5 w-3.5 text-blaze" /> Ack: {go.responseSlaDays}d · Resolution: {go.resolutionSlaDays}d
                </p>
              </div>
              <div>
                <p className="text-xs text-mute uppercase">Postal Address</p>
                <a
                  href={SITE.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-start gap-1.5 text-xs text-bone/85 transition-colors hover:text-blaze"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blaze" />
                  <span>{go.address}</span>
                </a>
              </div>
            </div>
          </article>

          {/* 7. Interactive Data Rights Request Form & Local Audit Trail */}
          <DataRightsForm />

          <p className="text-center text-xs text-mute">
            Also review our{' '}
            <Link to="/terms" className="text-blaze underline">
              Terms of Service &amp; Data Protection Clause
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}

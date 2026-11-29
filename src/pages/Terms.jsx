import { Link } from 'react-router-dom'
import { AlertTriangle, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader.jsx'
import { SITE } from '../data/site.js'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Terms() {
  usePageTitle(
    'Terms of Service & Data Protection Clause',
    'Terms of Service, Gym Membership Rules, and DPDP Act (India) Data Protection Clause for Trident Fitness Tarakeswar.',
  )

  const go = SITE.grievanceOfficer

  return (
    <>
      <PageHeader crumb="Terms of Service" title="Terms of Service &" accent="Data Protection.">
        Governing your use of the Trident Fitness website, free trial bookings, and membership services in Tarakeswar,
        Hooghly, West Bengal, including our mandatory Digital Personal Data Protection Act (DPDP Act, 2023) clause.
      </PageHeader>

      <section className="py-16 sm:py-24">
        <div className="container-x max-w-4xl space-y-10">
          {/* Lawyer Review Banner */}
          <div
            role="note"
            className="flex items-start gap-4 rounded-3xl border border-amber-500/40 bg-amber-500/10 p-6 text-sm"
          >
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-400" />
            <div>
              <p className="text-xs font-semibold tracking-wider text-bone uppercase">
                [LEGAL COPY MARKED FOR COUNSEL REVIEW — INDIAN CONTRACT ACT &amp; DPDP ACT, 2023]
              </p>
              <p className="mt-1 leading-relaxed text-bone/85">
                These Terms of Service and Clause 4 (Data Protection &amp; DPDP Act Compliance) are marked for review by
                qualified Indian legal counsel prior to formal execution.
              </p>
            </div>
          </div>

          <article className="space-y-4 rounded-3xl border border-line bg-coal p-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              Clause 1 · Acceptance &amp; Eligibility [LEGAL REVIEW]
            </span>
            <h2 className="font-display text-3xl uppercase">1. Scope of Services &amp; Trial Eligibility</h2>
            <p className="text-sm leading-relaxed text-mute">
              By accessing this website or booking a free trial session at <strong className="text-bone">{SITE.name}</strong> ({SITE.address.line1}, {SITE.address.line2}), you agree to be bound by these Terms. Free trial sessions are
              limited to one (1) session per resident and require prior slot confirmation via our front desk. Minors
              under 18 years of age may train only after a parent or lawful guardian signs our physical consent and
              par-Q health declaration at the Tarakeswar facility.
            </p>
          </article>

          <article className="space-y-4 rounded-3xl border border-line bg-coal p-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              Clause 2 · Health, Safety &amp; Floor Conduct [LEGAL REVIEW]
            </span>
            <h2 className="font-display text-3xl uppercase">2. Physical Training &amp; Floor Etiquette</h2>
            <p className="text-sm leading-relaxed text-mute">
              Kickboxing, CrossFit, HIIT, calisthenics, aerobics, and barbell strength training involve strenuous
              physical exertion. Members must disclose any relevant injury or cardiovascular condition to the floor
              coach before beginning a batch, use clean indoor training shoes, re-rack weights after use, and follow
              coach safety cues at all times.
            </p>
          </article>

          <article className="space-y-4 rounded-3xl border border-line bg-coal p-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              Clause 3 · Membership Fees &amp; Freeze Policy [LEGAL REVIEW]
            </span>
            <h2 className="font-display text-3xl uppercase">3. Billing, Cancellations &amp; Freezes</h2>
            <p className="text-sm leading-relaxed text-mute">
              Published monthly and quarterly membership rates are denominated in Indian Rupees (INR). Quarterly plans
              include up to 15 days of membership freeze with prior written notice at the front desk. Membership dues
              paid are non-transferable.
            </p>
          </article>

          {/* Mandatory DPDP Act Data Protection Clause */}
          <article
            id="dpdp-clause"
            className="scroll-mt-28 space-y-5 rounded-3xl border border-blaze/50 bg-coal p-6 sm:p-10"
          >
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-blaze uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>Clause 4 · Mandatory Data Protection Clause (DPDP Act, 2023 — India) [LEGAL REVIEW]</span>
            </div>
            <h2 className="font-display text-3xl uppercase">
              4. Personal Data Protection, Consent &amp; Statutory Rights
            </h2>
            <p className="text-sm leading-relaxed text-bone/90">
              Both <strong className="text-bone">{SITE.name}</strong> (acting as a <strong className="text-bone">Data Fiduciary</strong>) and you (acting as a <strong className="text-bone">Data Principal</strong>) agree that all collection, storage, processing, and erasure
              of digital personal data through this website and associated booking channels are governed by the{' '}
              <strong className="text-bone">Digital Personal Data Protection Act, 2023 (No. 22 of 2023)</strong> (&ldquo;DPDP Act&rdquo;) and rules framed thereunder:
            </p>
            <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-mute">
              <li>
                <strong className="text-bone">Notice &amp; Granular Consent (Sections 5 &amp; 6):</strong> Personal data
                submitted via our website is processed solely for the specific, itemized purpose(s) for which you
                provide free, specific, informed, unconditional, and unambiguous affirmative consent via unticked opt-in
                checkboxes, as detailed in our{' '}
                <Link to="/privacy" className="text-blaze underline">
                  Privacy Notice
                </Link>
                .
              </li>
              <li>
                <strong className="text-bone">Security Safeguards &amp; Breach Notification (Section 8(5)–(6)):</strong>{' '}
                We implement reasonable security safeguards to prevent personal data breaches. In the event of any
                personal data breach, we shall notify the Data Protection Board of India and each affected Data
                Principal in the form and manner prescribed under the DPDP Act.
              </li>
              <li>
                <strong className="text-bone">Data Retention &amp; Erasure (Section 8(7)):</strong> We erase personal
                data upon withdrawal of your consent or as soon as it is reasonable to assume that the specified purpose
                is no longer being served (90 days for unconverted trial inquiries), unless retention is mandated by
                Indian law.
              </li>
              <li>
                <strong className="text-bone">Verifiable Parental Consent for Minors (Section 9):</strong> No personal
                data of any individual under 18 years of age is processed without verifiable consent of the parent or
                lawful guardian, and no behavioural tracking or targeted advertising is directed at children.
              </li>
              <li>
                <strong className="text-bone">Data Principal Rights &amp; Duties (Sections 11–15):</strong> You may
                exercise your statutory rights of Access, Correction, Erasure, Consent Withdrawal, Nomination, and
                Grievance Redressal at any time via our{' '}
                <Link to="/privacy#data-rights" className="text-blaze underline">
                  Data Principal Rights Form
                </Link>{' '}
                or by emailing our Grievance Officer (<strong className="text-bone">{go.name}</strong> at{' '}
                <a href={`mailto:${go.email}`} className="text-blaze underline">
                  {go.email}
                </a>
                ). In turn, you agree to comply with the Duties of Data Principals under Section 15, including not
                impersonating another individual or filing false or frivolous grievances.
              </li>
            </ol>
          </article>

          <article className="space-y-4 rounded-3xl border border-line bg-coal p-6 sm:p-10">
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              Clause 5 · Governing Law &amp; Jurisdiction [LEGAL REVIEW]
            </span>
            <h2 className="font-display text-3xl uppercase">5. Governing Law &amp; Dispute Resolution</h2>
            <p className="text-sm leading-relaxed text-mute">
              These Terms are governed by the laws of India. Subject to the statutory jurisdiction of the Data
              Protection Board of India and the Appellate Tribunal (TDSAT) for matters arising under the DPDP Act, 2023,
              the courts of competent jurisdiction in Hooghly, West Bengal shall have exclusive jurisdiction over any
              contractual disputes.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}

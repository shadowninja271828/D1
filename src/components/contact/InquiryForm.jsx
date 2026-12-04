import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { Send, CheckCircle2, ShieldCheck } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { PROGRAMS } from '../../data/programs.js'
import { waLink } from '../../data/site.js'
import { recordConsent } from '../../utils/consent.js'
import { openExternalUrl } from '../../utils/browser.js'

const INITIAL = {
  name: '',
  phone: '',
  program: '',
  slot: 'Morning (5:30 – 11 AM)',
  message: '',
  // DPDP Act Section 6: All consent checkboxes MUST be unticked (false) by default, per-purpose.
  consentTrialContact: false,
  consentAgeOrGuardian: false,
  consentPromoUpdates: false,
}
const SLOTS = ['Morning (5:30 – 11 AM)', 'Afternoon (11 AM – 4 PM)', 'Evening (4 – 10 PM)']

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  const digits = v.phone.replace(/\D/g, '').replace(/^(91|0)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit Indian mobile number.'
  if (!v.program) e.program = 'Pick the program you are interested in.'
  if (!v.consentTrialContact) {
    e.consentTrialContact =
      'You must provide affirmative consent for us to process your contact details for trial scheduling (DPDP Act Sec. 6).'
  }
  if (!v.consentAgeOrGuardian) {
    e.consentAgeOrGuardian =
      'Please confirm you are 18+ or have verifiable parent/guardian consent (DPDP Act Sec. 9).'
  }
  return e
}

const inputCls =
  'w-full rounded-xl border bg-ink px-4 py-3.5 text-[15px] text-bone placeholder:text-mute/60 transition-colors focus:border-blaze focus:outline-none'

/**
 * Inquiry form with DPDP Act (India) Section 5 & 6 per-purpose opt-in consent
 * checkboxes (unticked by default) and local verifiable consent receipt logging.
 */
export default function InquiryForm() {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [sentReceipt, setSentReceipt] = useState(null)

  const update = (e) => {
    const { name, value, type, checked } = e.target
    const nextVal = type === 'checkbox' ? checked : value
    setValues((v) => ({ ...v, [name]: nextVal }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    // Store timestamped, per-purpose consent receipt in localStorage audit log
    const receipt = recordConsent({
      source: 'trial_inquiry_form',
      status: 'granted',
      purposes: {
        trial_booking_contact: Boolean(values.consentTrialContact),
        age_18_or_verifiable_parental_consent: Boolean(values.consentAgeOrGuardian),
        promotional_batch_updates_opt_in: Boolean(values.consentPromoUpdates),
      },
      dataCategories: [
        'Full Name',
        'Indian Mobile Number',
        'Program & Batch Preference',
        values.message.trim() ? 'Voluntary Note (Fitness Goals / Injury)' : null,
      ].filter(Boolean),
    })

    const msg = [
      'Hi IronPeak Fitness! New trial enquiry from the website:',
      `• Name: ${values.name.trim()}`,
      `• Phone: ${values.phone.trim()}`,
      `• Program: ${values.program}`,
      `• Preferred time: ${values.slot}`,
      values.message.trim() && `• Note: ${values.message.trim()}`,
      `• DPDP Consent ID: ${receipt.consentId}`,
      `• Promo Opt-In: ${values.consentPromoUpdates ? 'Yes' : 'No (Trial contact only)'}`,
    ]
      .filter(Boolean)
      .join('\n')

    openExternalUrl(waLink(msg))
    setSentReceipt(receipt)
    setValues(INITIAL)
  }

  return (
    <div className="relative rounded-3xl border border-line bg-coal p-6 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {sentReceipt ? (
          <m.div
            key="sent"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
            role="status"
          >
            <CheckCircle2 className="h-14 w-14 text-blaze" />
            <h3 className="mt-5 font-display text-3xl uppercase">You&apos;re almost in!</h3>
            <p className="mt-3 max-w-sm text-mute">
              Hit <strong className="text-bone">send</strong> in WhatsApp and our front desk will confirm your free
              trial slot — usually within 30 minutes during open hours.
            </p>
            <div className="mt-5 rounded-xl border border-line bg-ink px-4 py-3 text-left text-xs text-mute">
              <p className="font-semibold text-bone">DPDP Consent Receipt Logged</p>
              <p className="mt-1">
                Receipt ID: <code className="text-blaze">{sentReceipt.consentId}</code>
              </p>
              <p>Timestamp: {new Date(sentReceipt.timestamp).toLocaleString('en-IN')}</p>
            </div>
            <Button variant="outline" className="mt-8" onClick={() => setSentReceipt(null)}>
              Send another enquiry
            </Button>
          </m.div>
        ) : (
          <m.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-3xl uppercase">Book your free trial</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink px-3 py-1 text-[11px] font-semibold text-blaze">
                <ShieldCheck className="h-3.5 w-3.5" /> DPDP Act Compliant
              </span>
            </div>
            <p className="mt-2 text-sm text-mute">
              Takes 30 seconds. No payment, no commitment.{' '}
              <Link to="/privacy" className="text-blaze underline underline-offset-2">
                View Privacy Notice
              </Link>
              .
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name} id="name">
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g. Rahul Das"
                  value={values.name}
                  onChange={update}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={`${inputCls} ${errors.name ? 'border-red-500/70' : 'border-line'}`}
                />
              </Field>
              <Field label="Mobile number" error={errors.phone} id="phone">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="98XXX XXXXX"
                  value={values.phone}
                  onChange={update}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  className={`${inputCls} ${errors.phone ? 'border-red-500/70' : 'border-line'}`}
                />
              </Field>
              <Field label="Program" error={errors.program} id="program">
                <select
                  id="program"
                  name="program"
                  value={values.program}
                  onChange={update}
                  aria-invalid={!!errors.program}
                  aria-describedby={errors.program ? 'program-error' : undefined}
                  className={`${inputCls} appearance-none ${errors.program ? 'border-red-500/70' : 'border-line'} ${values.program ? '' : 'text-mute/60'}`}
                >
                  <option value="" disabled>
                    Choose a program
                  </option>
                  {PROGRAMS.map((p) => (
                    <option key={p.slug} value={p.name} className="text-bone">
                      {p.name}
                    </option>
                  ))}
                  <option value="Not sure yet — need guidance" className="text-bone">
                    Not sure yet — guide me
                  </option>
                </select>
              </Field>
              <Field label="Preferred time" id="slot">
                <select id="slot" name="slot" value={values.slot} onChange={update} className={`${inputCls} appearance-none border-line`}>
                  {SLOTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field
                label="Goals or questions (optional — avoid sharing sensitive medical history here)"
                id="message"
                className="sm:col-span-2"
              >
                <textarea
                  id="message"
                  name="message"
                  rows={2}
                  placeholder="e.g. Morning commuter batch, fat loss, beginner kickboxing…"
                  value={values.message}
                  onChange={update}
                  className={`${inputCls} resize-none border-line`}
                />
              </Field>
            </div>

            {/* Granular Per-Purpose DPDP Opt-In Checkboxes (All Unticked by Default) */}
            <fieldset className="mt-6 space-y-3 rounded-2xl border border-line bg-ink p-4">
              <legend className="px-1 text-xs font-semibold tracking-wider text-blaze uppercase">
                Consent Preferences (DPDP Act, 2023)
              </legend>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-bone/90">
                  <input
                    type="checkbox"
                    name="consentTrialContact"
                    checked={values.consentTrialContact}
                    onChange={update}
                    aria-invalid={!!errors.consentTrialContact}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-blaze"
                  />
                  <span>
                    <strong className="text-bone">[Required — Purpose 1: Trial Scheduling]</strong> I consent to IronPeak
                    Fitness collecting my name, mobile number, and program preference to schedule my free trial via
                    WhatsApp/phone, in accordance with the{' '}
                    <Link to="/privacy" className="text-blaze underline">
                      Privacy Notice
                    </Link>
                    .
                  </span>
                </label>
                {errors.consentTrialContact && (
                  <p className="mt-1 pl-7 text-xs text-red-400">{errors.consentTrialContact}</p>
                )}
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-bone/90">
                  <input
                    type="checkbox"
                    name="consentAgeOrGuardian"
                    checked={values.consentAgeOrGuardian}
                    onChange={update}
                    aria-invalid={!!errors.consentAgeOrGuardian}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-blaze"
                  />
                  <span>
                    <strong className="text-bone">[Required — Purpose 2: Age / Parental Verification (Sec. 9)]</strong>{' '}
                    I confirm that I am 18 years of age or older, OR I am the parent/lawful guardian submitting this
                    request on behalf of a minor under 18.
                  </span>
                </label>
                {errors.consentAgeOrGuardian && (
                  <p className="mt-1 pl-7 text-xs text-red-400">{errors.consentAgeOrGuardian}</p>
                )}
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-mute">
                  <input
                    type="checkbox"
                    name="consentPromoUpdates"
                    checked={values.consentPromoUpdates}
                    onChange={update}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-blaze"
                  />
                  <span>
                    <strong className="text-bone/85">[Optional — Purpose 3: Promotional &amp; Batch Offers]</strong> I
                    also opt in to receive occasional WhatsApp updates about new batch timings, seasonal discounts, and
                    weekend sports leagues. (Leave unticked if you only want trial confirmation.)
                  </span>
                </label>
              </div>
            </fieldset>

            <Button type="submit" size="lg" className="mt-6 w-full">
              <Send className="h-5 w-5" /> Send via WhatsApp
            </Button>
            <p className="mt-3 text-center text-xs text-mute">
              You can withdraw consent or request erasure at any time via our{' '}
              <Link to="/privacy#data-rights" className="text-blaze underline">
                Data Principal Rights Form
              </Link>
              .
            </p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({ label, error, id, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold tracking-wider text-bone/80 uppercase">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

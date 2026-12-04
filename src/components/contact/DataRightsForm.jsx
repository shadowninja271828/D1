import { useState } from 'react'
import { CheckCircle2, Mail, Trash2, ShieldAlert } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { WhatsAppIcon } from '../ui/BrandIcons.jsx'
import { SITE, waLink } from '../../data/site.js'
import { getConsentRecords, withdrawAllConsents, recordConsent } from '../../utils/consent.js'
import { openExternalUrl } from '../../utils/browser.js'

const REQUEST_TYPES = [
  {
    id: 'access',
    label: 'Right to Access (Sec. 11) — Summary of my personal data & processing activities',
  },
  {
    id: 'correction',
    label: 'Right to Correction / Updating (Sec. 12(1)) — Correct inaccurate or incomplete personal data',
  },
  {
    id: 'erasure',
    label: 'Right to Erasure (Sec. 12(3)) — Delete my personal data from inquiry & membership records',
  },
  {
    id: 'withdraw',
    label: 'Right to Withdraw Consent (Sec. 6(4)) — Stop processing my data for previously consented purposes',
  },
  {
    id: 'nomination',
    label: 'Right to Nominate (Sec. 14) — Nominate an individual to exercise my rights in case of death/incapacity',
  },
  {
    id: 'grievance',
    label: 'Grievance Redressal (Sec. 13) — File a formal data protection complaint with the Grievance Officer',
  },
]

const INITIAL = {
  fullName: '',
  phone: '',
  email: '',
  requestType: 'access',
  consentIdRef: '',
  details: '',
  verifyIdentityAck: false,
}

const inputCls =
  'w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-bone placeholder:text-mute/60 focus:border-blaze focus:outline-none'

/**
 * Data Principal Rights & Grievance Redressal Request Form
 * (DPDP Act, 2023 — Sections 6(4), 11, 12, 13, and 14).
 */
export default function DataRightsForm() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [submittedRef, setSubmittedRef] = useState(null)
  const [records, setRecords] = useState(() => getConsentRecords())
  const [withdrawnToast, setWithdrawnToast] = useState(false)

  const update = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (form.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
    const digits = form.phone.replace(/\D/g, '').replace(/^(91|0)/, '')
    if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter the 10-digit Indian mobile number associated with your record.'
    if (!form.details.trim()) e.details = 'Please describe your request (e.g., what data to correct/erase).'
    if (!form.verifyIdentityAck) {
      e.verifyIdentityAck = 'Please confirm that you are the Data Principal (or authorised parent/nominee).'
    }
    return e
  }

  const buildPayloadText = (ticketId) => {
    const typeObj = REQUEST_TYPES.find((r) => r.id === form.requestType)
    return [
      `DPDP ACT DATA PRINCIPAL REQUEST [${ticketId}]`,
      `• Request Type: ${typeObj?.label || form.requestType}`,
      `• Data Principal Name: ${form.fullName.trim()}`,
      `• Registered Mobile: ${form.phone.trim()}`,
      form.email.trim() ? `• Email: ${form.email.trim()}` : null,
      form.consentIdRef.trim() ? `• Consent Receipt ID: ${form.consentIdRef.trim()}` : null,
      `• Details: ${form.details.trim()}`,
      `• Submitted At: ${new Date().toISOString()}`,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const handleSubmit = (channel) => (e) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    const ticket = recordConsent({
      source: `dpdp_rights_form_${form.requestType}`,
      status: form.requestType === 'withdraw' ? 'withdrawn' : 'rights_request_logged',
      purposes: { [form.requestType]: true },
      dataCategories: ['Data Principal Identity Verification', 'DPDP Rights Request'],
    })

    const body = buildPayloadText(ticket.consentId)

    if (channel === 'email') {
      const subject = encodeURIComponent(`DPDP Act Request [${ticket.consentId}] - ${form.requestType.toUpperCase()}`)
      openExternalUrl(`mailto:${SITE.grievanceOfficer.email}?subject=${subject}&body=${encodeURIComponent(body)}`, {
        newTab: false,
      })
    } else {
      openExternalUrl(waLink(body))
    }

    setRecords(getConsentRecords())
    setSubmittedRef(ticket.consentId)
    setForm(INITIAL)
  }

  const handleInstantLocalWithdraw = () => {
    withdrawAllConsents()
    setRecords(getConsentRecords())
    setWithdrawnToast(true)
    setTimeout(() => setWithdrawnToast(false), 5000)
  }

  return (
    <div id="data-rights" className="scroll-mt-28 space-y-8">
      {/* Instant One-Click Browser Consent Withdrawal (Sec. 6(4)) */}
      <div className="rounded-3xl border border-line bg-coal p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
              DPDP Act Section 6(4) · Ease of Withdrawal
            </span>
            <h3 className="mt-1 font-display text-2xl uppercase">One-Click Local Consent Withdrawal</h3>
            <p className="mt-1 text-xs leading-relaxed text-mute">
              Withdrawing consent must be as easy as giving it. Click below to immediately revoke third-party Google
              Maps embed permissions on this browser and log a formal withdrawal receipt.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('ironpeak:open-consent-manager'))}
              className="rounded-full border border-line bg-ink px-4 py-2.5 text-xs font-semibold text-bone transition-colors hover:border-blaze"
            >
              Manage Tracker Choices
            </button>
            <button
              type="button"
              onClick={handleInstantLocalWithdraw}
              className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-4 py-2.5 text-xs font-semibold text-red-300 border border-red-500/30 transition-colors hover:bg-red-500/25"
            >
              <Trash2 className="h-3.5 w-3.5" /> Withdraw Browser Consents Now
            </button>
          </div>
        </div>
        {withdrawnToast && (
          <p className="mt-3 rounded-xl border border-blaze/40 bg-ink px-4 py-2.5 text-xs text-blaze" role="status">
            All non-essential browser consents (including Google Maps embeds) have been revoked and logged in your local
            DPDP audit trail below.
          </p>
        )}
      </div>

      {/* Formal Data Principal Rights Request Form */}
      <div className="rounded-3xl border border-line bg-coal p-6 sm:p-8">
        <span className="text-xs font-semibold tracking-widest text-blaze uppercase">
          Sections 11, 12, 13 &amp; 14 · Data Principal Rights Form
        </span>
        <h3 className="mt-1 font-display text-3xl uppercase">
          Submit an Access, Correction, Erasure, Nomination, or Grievance Request
        </h3>
        <p className="mt-2 text-sm text-mute">
          Requests are routed directly to our Data Protection &amp; Grievance Officer (
          <strong className="text-bone">{SITE.grievanceOfficer.name}</strong>,{' '}
          <a href={`mailto:${SITE.grievanceOfficer.email}`} className="text-blaze underline">
            {SITE.grievanceOfficer.email}
          </a>
          ). We acknowledge all requests within <strong className="text-bone">{SITE.grievanceOfficer.responseSlaDays} days</strong> and resolve them within{' '}
          <strong className="text-bone">{SITE.grievanceOfficer.resolutionSlaDays} days</strong>.
        </p>

        {submittedRef && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blaze/40 bg-ink p-4 text-xs">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blaze" />
            <div>
              <p className="font-semibold text-bone">Request Packet Generated — Reference ID: {submittedRef}</p>
              <p className="mt-1 text-mute">
                Please complete sending the pre-filled email or WhatsApp message so our Grievance Officer receives your
                signed request. Keep Reference ID <code className="text-blaze">{submittedRef}</code> for your records.
              </p>
            </div>
          </div>
        )}

        <form className="mt-6 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit('email')} noValidate>
          <div>
            <label htmlFor="dp-name" className="mb-1.5 block text-xs font-semibold tracking-wider text-bone/80 uppercase">
              Full Name (Data Principal) *
            </label>
            <input
              id="dp-name"
              name="fullName"
              value={form.fullName}
              onChange={update}
              placeholder="e.g. Rahul Das"
              className={inputCls}
            />
            {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="dp-phone" className="mb-1.5 block text-xs font-semibold tracking-wider text-bone/80 uppercase">
              Registered Mobile Number *
            </label>
            <input
              id="dp-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={update}
              placeholder="98XXX XXXXX"
              className={inputCls}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="dp-email" className="mb-1.5 block text-xs font-semibold tracking-wider text-bone/80 uppercase">
              Email Address (for written response)
            </label>
            <input
              id="dp-email"
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              placeholder="you@example.com"
              className={inputCls}
            />
          </div>

          <div>
            <label htmlFor="dp-cid" className="mb-1.5 block text-xs font-semibold tracking-wider text-bone/80 uppercase">
              Consent Receipt ID (optional, shown below)
            </label>
            <input
              id="dp-cid"
              name="consentIdRef"
              value={form.consentIdRef}
              onChange={update}
              placeholder="e.g. DPDP-..."
              className={inputCls}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="dp-type" className="mb-1.5 block text-xs font-semibold tracking-wider text-bone/80 uppercase">
              Right You Wish to Exercise *
            </label>
            <select id="dp-type" name="requestType" value={form.requestType} onChange={update} className={inputCls}>
              {REQUEST_TYPES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="dp-details" className="mb-1.5 block text-xs font-semibold tracking-wider text-bone/80 uppercase">
              Specific Details of Request *
            </label>
            <textarea
              id="dp-details"
              name="details"
              rows={3}
              value={form.details}
              onChange={update}
              placeholder="Specify what personal data you want accessed, corrected, or erased, or provide nominee details…"
              className={`${inputCls} resize-none`}
            />
            {errors.details && <p className="mt-1 text-xs text-red-400">{errors.details}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-bone/85">
              <input
                type="checkbox"
                name="verifyIdentityAck"
                checked={form.verifyIdentityAck}
                onChange={update}
                className="mt-0.5 h-4 w-4 shrink-0 accent-blaze"
              />
              <span>
                I affirm under Section 15 of the DPDP Act, 2023 (Duties of Data Principal) that I am the Data Principal
                (or lawful parent/guardian/nominee) for the mobile number above and that I am not furnishing false
                particulars or impersonating another person.
              </span>
            </label>
            {errors.verifyIdentityAck && <p className="mt-1 pl-7 text-xs text-red-400">{errors.verifyIdentityAck}</p>}
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:col-span-2 sm:flex-row">
            <Button type="submit" size="md">
              <Mail className="h-4 w-4" /> Submit to Grievance Officer via Email
            </Button>
            <Button type="button" variant="outline" size="md" onClick={handleSubmit('whatsapp')}>
              <WhatsAppIcon className="h-4 w-4" /> Submit via Official WhatsApp Desk
            </Button>
          </div>
        </form>
      </div>

      {/* Verifiable Local Consent Ledger */}
      <div className="rounded-3xl border border-line bg-coal p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl uppercase">Your Device Consent Receipts</h3>
            <p className="text-xs text-mute">
              Local audit log of consent actions recorded on this browser (`localStorage: ironpeak-dpdp-consent-records`).
            </p>
          </div>
          <span className="rounded-full border border-line bg-ink px-3 py-1 text-xs font-semibold text-blaze">
            {records.length} {records.length === 1 ? 'record' : 'records'}
          </span>
        </div>

        {records.length === 0 ? (
          <p className="mt-4 flex items-center gap-2 text-xs text-mute">
            <ShieldAlert className="h-4 w-4 text-blaze" /> No consent receipts recorded on this device yet.
          </p>
        ) : (
          <div className="mt-4 max-h-56 overflow-y-auto rounded-2xl border border-line bg-ink">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-line bg-coal text-mute uppercase">
                <tr>
                  <th className="py-2.5 px-4">Receipt ID</th>
                  <th className="py-2.5 px-4">Timestamp</th>
                  <th className="py-2.5 px-4">Source</th>
                  <th className="py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {records.map((r) => (
                  <tr key={r.consentId}>
                    <td className="py-2.5 px-4 font-mono text-blaze">{r.consentId}</td>
                    <td className="py-2.5 px-4 text-mute">{new Date(r.timestamp).toLocaleString('en-IN')}</td>
                    <td className="py-2.5 px-4 text-bone">{r.source}</td>
                    <td className="py-2.5 px-4 font-semibold text-bone">{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

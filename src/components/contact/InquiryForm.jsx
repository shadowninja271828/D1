import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Send, CheckCircle2 } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { PROGRAMS } from '../../data/programs.js'
import { waLink } from '../../data/site.js'

const INITIAL = { name: '', phone: '', program: '', slot: 'Morning (5:30 – 11 AM)', message: '' }
const SLOTS = ['Morning (5:30 – 11 AM)', 'Afternoon (11 AM – 4 PM)', 'Evening (4 – 10 PM)']

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  const digits = v.phone.replace(/\D/g, '').replace(/^(91|0)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit Indian mobile number.'
  if (!v.program) e.program = 'Pick the program you are interested in.'
  return e
}

const inputCls =
  'w-full rounded-xl border bg-ink px-4 py-3.5 text-[15px] text-bone placeholder:text-mute/60 transition-colors focus:border-blaze focus:outline-none'

/**
 * Inquiry form with no backend required: on submit it validates and opens
 * WhatsApp with a pre-filled, structured message to the gym.
 */
export default function InquiryForm() {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    const msg = [
      'Hi Trident Fitness! New trial enquiry from the website:',
      `• Name: ${values.name.trim()}`,
      `• Phone: ${values.phone.trim()}`,
      `• Program: ${values.program}`,
      `• Preferred time: ${values.slot}`,
      values.message.trim() && `• Note: ${values.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    setSent(true)
    setValues(INITIAL)
  }

  return (
    <div className="relative rounded-3xl border border-line bg-coal p-6 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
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
            <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>
              Send another enquiry
            </Button>
          </m.div>
        ) : (
          <m.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate>
            <h3 className="font-display text-3xl uppercase">Book your free trial</h3>
            <p className="mt-2 text-sm text-mute">Takes 30 seconds. No payment, no commitment.</p>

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
              <Field label="Anything we should know? (optional)" id="message" className="sm:col-span-2">
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Goals, injuries, questions…"
                  value={values.message}
                  onChange={update}
                  className={`${inputCls} resize-none border-line`}
                />
              </Field>
            </div>

            <Button type="submit" size="lg" className="mt-7 w-full">
              <Send className="h-5 w-5" /> Send via WhatsApp
            </Button>
            <p className="mt-3 text-center text-xs text-mute">We only use your number to confirm your trial. No spam, ever.</p>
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

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

type FormValues = {
  name: string
  email: string
  phone: string
  audience: string
  message: string
}

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  audience: 'creator',
  message: '',
}

const fieldClass =
  'focus-ring w-full rounded-xl border border-input bg-white px-4 py-3 text-sm text-ink shadow-[0_1px_2px_rgba(16,24,40,0.04)] placeholder:text-muted-foreground/60'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [status, setStatus] = useState<Status>('idle')

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')

    try {
      // In local dev there is no Netlify Forms endpoint, so simulate success.
      if (import.meta.env.DEV) {
        await new Promise((resolve) => setTimeout(resolve, 600))
        setStatus('success')
        setValues(initialValues)
        return
      }

      const body = new URLSearchParams({
        'form-name': 'contact',
        'bot-field': '',
        ...values,
      })

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })

      if (!response.ok) throw new Error(`Submit failed: ${response.status}`)

      setStatus('success')
      setValues(initialValues)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center rounded-2xl border border-border bg-white px-6 py-14 text-center"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal/10 text-teal">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em]">
          Message sent — thank you.
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          We have got it. You will hear back within one working day, usually
          sooner. If it is urgent, email us directly and we will pick it up.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6 h-11 rounded-full border-ink/15 px-5"
          onClick={() => setStatus('idle')}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 md:p-8"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Do not fill this out if you are human:
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-ink/70">
            Your name <span className="text-coral">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Your name"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-ink/70">
            Email <span className="text-coral">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-ink/70">
            Phone or WhatsApp <span className="text-muted-foreground">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="audience" className="mb-1.5 block text-xs font-medium text-ink/70">
            I am a…
          </label>
          <select
            id="audience"
            name="audience"
            value={values.audience}
            onChange={handleChange}
            className={fieldClass}
          >
            <option value="creator">Creator (under 100K)</option>
            <option value="business">Business</option>
            <option value="other">Something else</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-ink/70">
            What would you like to build? <span className="text-coral">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={values.message}
            onChange={handleChange}
            placeholder="A sentence or two is plenty. Creators: mention your platform and rough audience size. Businesses: mention what you do and what your site should achieve."
            className={`${fieldClass} resize-y`}
          />
        </div>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          Something went wrong sending that. Please try again, or email us
          directly.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[34ch] text-xs leading-relaxed text-muted-foreground">
          No spam, no list-building. Just a reply from a human.
        </p>
        <Button
          type="submit"
          disabled={status === 'sending'}
          className="h-12 shrink-0 rounded-full bg-coral px-6 text-base text-ink hover:bg-[#ff6d4c] disabled:opacity-70"
        >
          {status === 'sending' ? (
            <>
              Sending
              <Loader2 className="h-4 w-4 animate-spin" />
            </>
          ) : (
            <>
              Send message
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  )
}

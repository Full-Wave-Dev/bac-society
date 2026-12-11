'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

// Native Full Wave dashboard lead form. The dashboard matches the lead to a
// website by the request origin and verifies the Turnstile token server-side.
const FORMS_ENDPOINT = 'https://dash.fullwavedev.com/api/forms'
const FORM_NAME = 'Contact Form'
// Turnstile 2 public site key (the original shared widget is at its 10-hostname cap).
const TURNSTILE_SITE_KEY = '0x4AAAAAAEs-SQdtogVeBlsA'
const CONTACT_EMAIL = 'ohiobacchanaliansociety@gmail.com'

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string
      reset: (id?: string) => void
      remove: (id?: string) => void
    }
  }
}

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [gotcha, setGotcha] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [verified, setVerified] = useState(false)
  const [verifyFailed, setVerifyFailed] = useState(false)
  const widgetBox = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)

  function renderWidget() {
    if (!window.turnstile || !widgetBox.current || widgetId.current !== null) return
    widgetId.current = window.turnstile.render(widgetBox.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: 'auto',
      'refresh-expired': 'manual',
      callback: () => { setVerified(true); setVerifyFailed(false) },
      'expired-callback': () => {
        setVerified(false)
        if (widgetId.current !== null) window.turnstile?.reset(widgetId.current)
      },
      'error-callback': () => { setVerified(false); setVerifyFailed(true) },
    })
  }

  useEffect(() => {
    renderWidget()
    return () => {
      if (widgetId.current !== null) {
        window.turnstile?.remove(widgetId.current)
        widgetId.current = null
      }
    }
  }, [status === 'success'])

  function resetWidget() {
    setVerified(false)
    if (widgetId.current !== null) window.turnstile?.reset(widgetId.current)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Honeypot: bots fill the hidden field. Show the normal success state and send nothing.
    if (gotcha) {
      setStatus('success')
      return
    }
    const tokenInput = e.currentTarget.querySelector<HTMLInputElement>('[name="cf-turnstile-response"]')
    const turnstileToken = tokenInput?.value ?? ''
    if (!turnstileToken) {
      setStatus('error')
      return
    }
    setStatus('loading')
    const payload = {
      formName: FORM_NAME,
      data: { Name: name, Email: email, Message: message },
      turnstileToken,
    }
    try {
      const res = await fetch(FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      setName(''); setEmail(''); setMessage('')
    } catch {
      // 403, 429 and 500 responses carry no CORS headers and surface here as a thrown error.
      setStatus('error')
      resetWidget()
    }
  }

  return (
    <>
      <Nav transparent />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={renderWidget}
      />
      <div className="section">
        <div className="container">
          <div className="w-layout-grid contact-form-grid">
            <div className="contact-form-wrap">
              <div className="contact-form-heading-wrap">
                <h2 className="contact-heading">Contact us</h2>
                <div className="paragraph-light">
                  Any questions or concerns about an upcoming events? Fill out the form below or email us and we will get back to you as soon as possible.
                </div>
              </div>
              <div className="contact-form w-form">
                {status === 'success' ? (
                  <div className="status-message cc-success-message w-form-done" style={{ display: 'block' }}>
                    <div>Thank you! Your submission has been received!</div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} id="contact-form" name="contact-form" className="get-in-touch-form">
                    <label htmlFor="Name">Name</label>
                    <input
                      className="text-field cc-contact-field w-input"
                      maxLength={256}
                      name="name"
                      placeholder="Enter your name"
                      type="text"
                      id="Name"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                    />
                    <label htmlFor="Email">Email Address</label>
                    <input
                      className="text-field cc-contact-field w-input"
                      maxLength={256}
                      name="Email"
                      placeholder="Enter your email"
                      type="email"
                      id="Email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                    />
                    <label htmlFor="Message">Message</label>
                    <textarea
                      id="Message"
                      name="Message"
                      placeholder="Hey there, I was meaning to ask..."
                      maxLength={5000}
                      required
                      className="text-field cc-textarea cc-contact-field w-input"
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                    />
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      style={{ display: 'none' }}
                      value={gotcha}
                      onChange={e => setGotcha(e.target.value)}
                    />
                    <div ref={widgetBox} className="cf-turnstile cf-fw-widget" style={{ margin: '12px 0 16px', minHeight: 65 }} />
                    {verifyFailed && (
                      <div className="status-message cc-error-message" style={{ display: 'block' }}>
                        <div>Verification could not load. Please email us at {CONTACT_EMAIL}.</div>
                      </div>
                    )}
                    {status === 'error' && (
                      <div className="status-message cc-error-message w-form-fail" style={{ display: 'block' }}>
                        <div>Oops! Something went wrong while submitting the form. Please email us at {CONTACT_EMAIL}.</div>
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={!verified || status === 'loading'}
                      className="primary-button w-button"
                      style={{
                        border: 'none',
                        opacity: !verified || status === 'loading' ? 0.55 : 1,
                        cursor: !verified || status === 'loading' ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {status === 'loading' ? 'Please wait...' : 'Submit'}
                    </button>
                  </form>
                )}
              </div>
            </div>
            <div>
              <div className="details-wrap">
                <div className="label">CONTACT</div>
                <a href="mailto:ohiobacchanaliansociety@gmail.com" className="contact-email-link">
                  ohiobacchanaliansociety@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section cc-cta">
        <div className="container">
          <div className="cta-wrap">
            <div>
              <div className="cta-text">
                <div className="heading-jumbo-small">Winter Bacchanalian Wine Tasting<br /></div>
                <div className="paragraph-bigger cc-bigger-light">January 28, 2027 · 7pm–10pm<br />TQL Stadium First Financial Club<br />Malbec<br /></div>
              </div>
              <Link href="/events" className="primary-button cc-jumbo-button w-inline-block">
                <div>View Info</div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

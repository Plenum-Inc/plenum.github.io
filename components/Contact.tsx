'use client';

import { useState, type FormEvent } from 'react';
import { useLanguage } from './i18n/LanguageProvider';

type Status = 'idle' | 'sending' | 'waiting' | 'submitted' | 'error' | 'unknown';

const SHOW_WAITING_MS = 10_000;
const RESPONSE_TIMEOUT_MS = 90_000;

async function sendInquiry(data: FormData) {
  data.set('_subject', '[Plenum] お問い合わせ / Contact Us');
  data.set('_template', 'table');
  // Standard form encoding avoids an extra CORS preflight before the POST.
  const body = new URLSearchParams();
  data.forEach((value, key) => body.append(key, String(value)));
  const response = await fetch('https://formsubmit.co/ajax/contact@plenum.co.jp', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body,
    signal: AbortSignal.timeout(RESPONSE_TIMEOUT_MS),
  });
  if (!response.ok) {
    return response.status >= 400 && response.status < 500 && response.status !== 408
      ? 'error' : 'unknown';
  }
  const result = await response.json();
  // FormSubmit can return an activation notice or a rejection with HTTP 200.
  if (String(result.success) === 'false' || /activat/i.test(result.message)) return 'error';
  return String(result.success) === 'true' ? 'submitted' : 'unknown';
}

export default function Contact() {
  const { copy } = useLanguage();
  const labels = copy.contact;
  const [status, setStatus] = useState<Status>('idle');
  const pending = status === 'sending' || status === 'waiting';
  const locked = pending || status === 'submitted';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')) {
      const value = field.value.trim();
      if (!value) {
        field.setCustomValidity(labels.invalid);
        field.reportValidity();
        return;
      }
      data.set(field.name, value);
    }

    setStatus('sending');
    const timer = setTimeout(() => setStatus('waiting'), SHOW_WAITING_MS);
    try {
      setStatus(await sendInquiry(data));
    } catch {
      // Losing the response does not mean FormSubmit stopped processing the email.
      setStatus('unknown');
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <section id="contact" className="section-shell contact-section" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-label">{copy.sections.contact}</h2>
      <form className="contact-form" onSubmit={handleSubmit} method="post"
        onInput={({ target }) => {
          if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
            target.setCustomValidity('');
          }
        }}>
        <fieldset disabled={locked} aria-busy={pending}>
          <div className="contact-row">
            <label>{labels.name}<input name="name" autoComplete="name" required /></label>
            <label>{labels.company}<input name="company" autoComplete="organization" required /></label>
          </div>
          <label>{labels.email}
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>{labels.message}<textarea name="message" rows={5} required /></label>
          <input type="text" name="_honey" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" aria-live="polite">{locked ? labels[status] : labels.submit}</button>
          <p className="contact-note">{labels.note}</p>
        </fieldset>
        {(status === 'error' || status === 'unknown') && <p role="alert">{labels[status]}</p>}
      </form>
    </section>
  );
}

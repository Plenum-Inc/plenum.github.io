'use client';

import { useState, type FormEvent } from 'react';
import { useLanguage } from './i18n/LanguageProvider';

type Status = 'idle' | 'sending' | 'submitted' | 'error';

async function sendInquiry(data: FormData) {
  data.set('_subject', '[Plenum] お問い合わせ / Contact Us');
  data.set('_template', 'table');
  const response = await fetch('https://formsubmit.co/ajax/contact@plenum.co.jp', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(data)),
    signal: AbortSignal.timeout(20000),
  });
  const result = await response.json();
  // FormSubmit can return an activation notice or a rejection with HTTP 200.
  if (!response.ok || String(result.success) !== 'true' || /activat/i.test(result.message)) {
    throw new Error('Inquiry was not accepted');
  }
}

export default function Contact() {
  const { copy } = useLanguage();
  const labels = copy.contact;
  const [status, setStatus] = useState<Status>('idle');
  const locked = status === 'sending' || status === 'submitted';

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
    try {
      await sendInquiry(data);
      setStatus('submitted');
    } catch {
      setStatus('error');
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
        <fieldset disabled={locked} aria-busy={status === 'sending'}>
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
        {status === 'error' && <p role="alert">{labels.error}</p>}
      </form>
    </section>
  );
}

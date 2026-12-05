import { useState } from 'react';
import emailjs from 'emailjs-com';

export default function Contact() {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      await emailjs.sendForm('service_t56l6am', 'template_7vfhqx8', form, 'p21b-cgK9stAjae-8');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="wrap content-section contact" id="contact">
      <div>
        <h2>Get in touch</h2>
        <p>Reach out about software and automation roles or projects.</p>
        <div className="contact-links">
          <a href="mailto:mohamedallam.tu@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/mohamedhassanallam/">LinkedIn</a>
          <a href="https://github.com/mohamedallam13">GitHub</a>
        </div>
      </div>
      <details className="contact-form">
        <summary>Send a message</summary>
        <form onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="user_name" autoComplete="name" required />
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="user_email" type="email" autoComplete="email" required />
          <label htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="user_subject" required />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="4" required />
          <button className="button primary" disabled={status === 'sending'} type="submit">
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className="form-status" role="status">
            {status === 'sent' && 'Message sent.'}
            {status === 'error' && 'The message could not be sent. Please try again or use the email link.'}
          </p>
        </form>
      </details>
    </section>
  );
}

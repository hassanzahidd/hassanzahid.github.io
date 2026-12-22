import React, { useState } from 'react';
import { CONTACT_DATA, CONTACT_ENDPOINT } from '../data/portfolio';
import { HandshakeIllustration } from './Icons';
import { MetroTiltButton } from './MetroTilt';

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent'; message: string }
  | { kind: 'error'; message: string };

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>({ kind: 'idle' });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ kind: 'error', message: 'Please fill in all fields.' });
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setStatus({
        kind: 'sent',
        message: 'Message ready — connect CONTACT_ENDPOINT in src/data/portfolio.ts when live.',
      });
      setName('');
      setEmail('');
      setMessage('');
      return;
    }

    setStatus({ kind: 'submitting' });
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }
      setStatus({ kind: 'sent', message: 'Message sent. Thanks for reaching out!' });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus({
        kind: 'error',
        message: 'Could not send message right now. Please try again.',
      });
    }
  };

  return (
    <>
      <div className="panorama-content panorama-content--top contact-content-wrap">
        <div className="contact-layout">
          <p
            className="contact-prompt metro-stagger"
            style={{ '--stagger': 0 } as React.CSSProperties}
          >
            {CONTACT_DATA.promptLines.map((line, index) => (
              <React.Fragment key={line}>
                {line}
                {index < CONTACT_DATA.promptLines.length - 1 && (
                  <>
                    {' '}
                    <br className="contact-prompt-br" />
                  </>
                )}
              </React.Fragment>
            ))}
          </p>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div
              className="contact-field metro-stagger"
              style={{ '--stagger': 1 } as React.CSSProperties}
            >
              <label htmlFor="contact-name" className="contact-label">
                name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="contact-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
              />
            </div>

            <div
              className="contact-field metro-stagger"
              style={{ '--stagger': 2 } as React.CSSProperties}
            >
              <label htmlFor="contact-email" className="contact-label">
                email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="contact-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div
              className="contact-field metro-stagger"
              style={{ '--stagger': 3 } as React.CSSProperties}
            >
              <label htmlFor="contact-message" className="contact-label">
                message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="contact-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <div
              className="contact-actions metro-stagger"
              style={{ '--stagger': 4 } as React.CSSProperties}
            >
              <MetroTiltButton
                type="submit"
                className="contact-submit"
                maxHoverTilt={5}
                maxPressTilt={11}
                disabled={status.kind === 'submitting'}
              >
                <span>{status.kind === 'submitting' ? 'sending...' : CONTACT_DATA.submitLabel}</span>
                {status.kind !== 'submitting' && (
                  <span className="contact-submit__arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </MetroTiltButton>

              {status.kind === 'sent' && (
                <span className="contact-status contact-status--success" role="status">
                  {status.message}
                </span>
              )}
              {status.kind === 'error' && (
                <span className="contact-status" role="alert">
                  {status.message}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Full-height right Metro dark-gray panel (#333333) with centered green handshake */}
      <aside className="contact-art-panel" aria-hidden="true">
        <HandshakeIllustration className="contact-handshake" />
      </aside>
    </>
  );
};

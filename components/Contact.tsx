import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import BentoCard from './ui/BentoCard';
import SectionHeading from './ui/SectionHeading';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  // No backend needed: open the visitor's mail client with the message prefilled.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${t.contact.mailSubject} ${name.trim()}`;
    const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
    window.location.href =
      `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable (permissions, insecure context): the mailto link remains.
    }
  };

  const rowIcon = 'p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent';

  return (
    <section id="contact" className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="05" title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Info */}
          <BentoCard className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-10">
            <p className="font-display text-2xl sm:text-3xl font-bold leading-snug text-cream">{t.contact.pitch}</p>

            <ul className="space-y-5">
              <li className="flex items-center gap-4">
                <span className={rowIcon}><Mail size={18} /></span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs uppercase tracking-widest text-sand-dim">{t.contact.emailLabel}</p>
                  <a href={`mailto:${PROFILE.email}`} className="block truncate text-cream/80 hover:text-accent transition-colors">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-cream/10 text-xs text-cream/80 hover:text-cream hover:border-cream/25 transition-colors"
                >
                  {copied ? <Check size={13} className="text-accent" /> : <Copy size={13} />}
                  <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
                </button>
              </li>
              <li className="flex items-center gap-4">
                <span className={rowIcon}><Phone size={18} /></span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-sand-dim">{t.contact.phoneLabel}</p>
                  <p className="text-cream/80">{PROFILE.phone}</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className={rowIcon}><MapPin size={18} /></span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-sand-dim">{t.contact.locationLabel}</p>
                  <p className="text-cream/80">{PROFILE.location}</p>
                </div>
              </li>
            </ul>
          </BentoCard>

          {/* Form */}
          <BentoCard tilt={0} delay={100} className="lg:col-span-7 p-7 sm:p-9">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  aria-label={t.contact.namePlaceholder}
                  className="field"
                />
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.emailPlaceholder}
                  aria-label={t.contact.emailPlaceholder}
                  className="field"
                />
              </div>
              <textarea
                rows={6}
                name="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                aria-label={t.contact.messagePlaceholder}
                className="field resize-none"
              />
              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-accent text-ink font-semibold transition-all"
              >
                <Send size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                {t.contact.sendButton}
              </button>
              <p className="text-xs text-center text-sand-dim">{t.contact.mailHint}</p>
            </form>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};

export default Contact;

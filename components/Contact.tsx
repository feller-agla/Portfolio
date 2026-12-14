import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // No backend needed: open the visitor's mail client with the message prefilled.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${t.contact.mailSubject} ${name.trim()}`;
    const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
    window.location.href =
      `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-cyber-secondary">&lt;</span>
            {t.contact.title}
            <span className="text-cyber-secondary">/&gt;</span>
          </h2>
          <p className="text-gray-400">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-lg text-cyber-secondary border border-white/5">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold mb-1">Email</h3>
                <a href={`mailto:${PROFILE.email}`} className="text-gray-400 hover:text-cyber-secondary transition-colors">
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-lg text-cyber-secondary border border-white/5">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold mb-1">Phone</h3>
                <p className="text-gray-400">{PROFILE.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-800 rounded-lg text-cyber-secondary border border-white/5">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold mb-1">Location</h3>
                <p className="text-gray-400">{PROFILE.location}</p>
              </div>
            </div>
          </div>

          {/* Form */}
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
                className="bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-secondary/50 transition-colors"
              />
              <input
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contact.emailPlaceholder}
                aria-label={t.contact.emailPlaceholder}
                className="bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-secondary/50 transition-colors"
              />
            </div>
            <textarea
              rows={4}
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.messagePlaceholder}
              aria-label={t.contact.messagePlaceholder}
              className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-secondary/50 transition-colors"
            ></textarea>
            <button 
              type="submit"
              className="w-full bg-cyber-secondary hover:bg-emerald-400 text-slate-900 font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Send size={18} />
              {t.contact.sendButton}
            </button>
            <p className="text-xs text-center text-gray-500">{t.contact.mailHint}</p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
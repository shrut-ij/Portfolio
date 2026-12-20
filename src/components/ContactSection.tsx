import React, { useState } from 'react';
import { Check, Copy, FileText, Send } from 'lucide-react';
import { CanvasSurface } from '../data/portfolio';

interface ContactSectionProps {
  surface: CanvasSurface;
  onOpenResume: () => void;
}

const CONTACT_EMAIL = 'shrutijain3477.sj@gmail.com';

export const ContactSection: React.FC<ContactSectionProps> = ({
  surface,
  onOpenResume,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const isSpace = surface === 'space';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Clipboard fallback silently handled
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message before sending.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className={`py-14 border-t ${
        isSpace ? 'border-white/10' : 'border-[#141418]/10'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left: Heading · one line · email · résumé button */}
        <div
          className={`lg:col-span-5 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-8 ${
            isSpace
              ? 'bg-[#12121A] border-white/10'
              : 'bg-white border-[#141418]/10'
          }`}
        >
          <div className="space-y-4">
            <p className="text-xs font-mono text-[#4A6FA5]">09. Get in Touch</p>
            <h2 className="text-3xl font-bold tracking-tight [text-wrap:balance]">
              Let’s build something worth measuring.
            </h2>
            <p
              className={`text-sm sm:text-base leading-relaxed ${
                isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/72'
              }`}
            >
              Open to full-time Data, ML, and AI engineering roles as well as thoughtful technical collaborations.
            </p>
          </div>

          <div className="space-y-4">
            <div
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border ${
                isSpace
                  ? 'bg-[#0B0B10] border-white/10'
                  : 'bg-[#FAF8F5] border-[#141418]/10'
              }`}
            >
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm font-mono truncate hover:text-[#EC4899] transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A6FA5] hover:text-[#EC4899] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSpace
                  ? 'border-white/20 hover:bg-white/10'
                  : 'border-[#141418]/18 hover:bg-[#141418]/5'
              }`}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>View résumé</span>
            </button>
          </div>
        </div>

        {/* Right: Form (name, email, message, send button) */}
        <div
          className={`lg:col-span-7 rounded-2xl border p-6 sm:p-8 flex flex-col justify-center ${
            isSpace
              ? 'bg-[#12121A] border-white/10'
              : 'bg-white border-[#141418]/10'
          }`}
        >
          {submitted ? (
            <div className="space-y-4 py-8">
              <div className="w-11 h-11 rounded-full bg-[#EC4899]/15 text-[#EC4899] flex items-center justify-center">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">Message received</h3>
              <p
                className={`text-sm leading-relaxed max-w-md ${
                  isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/72'
                }`}
              >
                Thanks, {name}. In a deployed version this note delivers directly to {CONTACT_EMAIL}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="text-xs font-semibold text-[#EC4899] hover:text-[#DB2777] cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-semibold">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-[#EC4899] transition-colors ${
                      isSpace
                        ? 'bg-[#0B0B10] border-white/15 text-[#FAF8F5]'
                        : 'bg-[#FAF8F5] border-[#141418]/15 text-[#141418]'
                    }`}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-semibold">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-[#EC4899] transition-colors ${
                      isSpace
                        ? 'bg-[#0B0B10] border-white/15 text-[#FAF8F5]'
                        : 'bg-[#FAF8F5] border-[#141418]/15 text-[#141418]'
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-semibold">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, team, or project..."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-[#EC4899] transition-colors resize-none ${
                    isSpace
                      ? 'bg-[#0B0B10] border-white/15 text-[#FAF8F5]'
                      : 'bg-[#FAF8F5] border-[#141418]/15 text-[#141418]'
                  }`}
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#EC4899]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

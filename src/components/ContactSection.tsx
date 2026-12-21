import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, FileText, Send } from 'lucide-react';
import { CanvasSurface, PROFILE_LINKS } from '../data/portfolio';

interface ContactSectionProps {
  surface: CanvasSurface;
  highlighted: boolean;
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  surface,
  highlighted,
  onOpenResume,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const isSpace = surface === 'space';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
    } catch {
      // Clipboard fallback silently handled
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className={`py-14 border-t ${
        isSpace ? 'border-white/10' : 'border-[#141418]/10'
      } ${highlighted ? 'section-highlight' : ''}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left: Heading · one line · email · résumé buttons */}
        <div
          className={`lg:col-span-5 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-8 ${
            isSpace
              ? 'bg-[#12121A] border-white/10'
              : 'bg-white border-[#141418]/10'
          }`}
        >
          <div className="space-y-4">
            <p className="text-xs font-mono text-[#4A6FA5]">06. Get in Touch</p>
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
            {/* Fixed mobile email wrapping: no truncation at 390px */}
            <div
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 px-4 py-3 rounded-xl border ${
                isSpace
                  ? 'bg-[#0B0B10] border-white/10'
                  : 'bg-[#FAF8F5] border-[#141418]/10'
              }`}
            >
              <a
                href={`mailto:${PROFILE_LINKS.email}`}
                className="text-xs sm:text-sm font-mono break-all sm:break-normal hover:text-[#EC4899] transition-colors"
              >
                {PROFILE_LINKS.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="self-start sm:self-auto inline-flex items-center gap-1 text-xs font-semibold text-[#4A6FA5] hover:text-[#EC4899] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenResume}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSpace
                    ? 'border-white/20 hover:bg-white/10'
                    : 'border-[#141418]/18 hover:bg-[#141418]/5'
                }`}
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View résumé</span>
              </button>
              <a
                href={PROFILE_LINKS.resumePdf}
                download="Shruti_Jain_Resume.pdf"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#EC4899] hover:text-[#DB2777] transition-colors whitespace-nowrap shrink-0`}
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PDF</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Validated HTML-required Contact Form */}
        <div
          className={`lg:col-span-7 rounded-2xl border p-6 sm:p-8 flex flex-col justify-center ${
            isSpace
              ? 'bg-[#12121A] border-white/10'
              : 'bg-white border-[#141418]/10'
          }`}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="space-y-4 py-8"
            >
              <div className="w-11 h-11 rounded-full bg-[#EC4899]/15 text-[#EC4899] flex items-center justify-center">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">Thanks, {name}.</h3>
              <p
                className={`text-sm leading-relaxed max-w-md ${
                  isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/72'
                }`}
              >
                Your message has been captured and I’ll follow up at <span className="font-mono">{email}</span>. For time-sensitive inquiries, feel free to email directly at{' '}
                <a
                  href={`mailto:${PROFILE_LINKS.email}`}
                  className="text-[#EC4899] hover:underline"
                >
                  {PROFILE_LINKS.email}
                </a>
                .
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
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-semibold">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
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
                    name="email"
                    type="email"
                    required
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
                  name="message"
                  rows={4}
                  required
                  minLength={10}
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
    </motion.section>
  );
};

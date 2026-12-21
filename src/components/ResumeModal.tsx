import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Github, Linkedin, X } from 'lucide-react';
import {
  CanvasSurface,
  EDUCATION,
  EXPERIENCE,
  PROFILE_LINKS,
} from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  surface: CanvasSurface;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  surface,
  onClose,
}) => {
  const isSpace = surface === 'space';

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Shruti Jain Résumé"
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0B0B10]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-3xl rounded-2xl border shadow-2xl max-h-[88vh] flex flex-col overflow-hidden ${
              isSpace
                ? 'bg-[#12121A] text-[#FAF8F5] border-white/15'
                : 'bg-white text-[#141418] border-[#141418]/10'
            }`}
          >
            {/* Header */}
            <div
              className={`px-6 sm:px-8 py-5 border-b flex flex-wrap items-center justify-between gap-4 ${
                isSpace ? 'border-white/10' : 'border-[#141418]/10'
              }`}
            >
              <div className="space-y-1">
                <h2 className="text-xl font-bold tracking-tight">Shruti Jain</h2>
                <p className="text-xs font-mono opacity-65">
                  Data &amp; AI Engineer · Toronto, ON · {PROFILE_LINKS.email}
                </p>
                <div className="flex items-center gap-4 text-xs font-mono pt-0.5">
                  <a
                    href={PROFILE_LINKS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#EC4899] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE_LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#EC4899] transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE_LINKS.resumePdf}
                  download="Shruti_Jain_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close résumé"
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    isSpace ? 'hover:bg-white/10' : 'hover:bg-[#141418]/10'
                  }`}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 sm:p-8 space-y-8 overflow-y-auto text-sm">
              <div className="space-y-4">
                <h3 className="text-xs font-mono text-[#4A6FA5] font-semibold">
                  Experience
                </h3>
                {EXPERIENCE.map((role) => (
                  <div key={role.id} className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold">
                        {role.role}{' '}
                        <span className="font-normal opacity-65">· {role.company}</span>
                      </p>
                      <span className="text-xs font-mono opacity-60 tabular-nums">
                        {role.period}
                      </span>
                    </div>
                    <ul className="space-y-1 text-sm opacity-80">
                      {role.impact.map((line) => (
                        <li key={line}>· {line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div
                className={`pt-6 border-t space-y-4 ${
                  isSpace ? 'border-white/10' : 'border-[#141418]/10'
                }`}
              >
                <h3 className="text-xs font-mono text-[#4A6FA5] font-semibold">
                  Education
                </h3>
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <div>
                      <p className="font-semibold">{edu.title}</p>
                      <p className="text-xs opacity-65">{edu.institution}</p>
                    </div>
                    <span className="text-xs font-mono opacity-60 tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

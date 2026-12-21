import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CanvasSurface, EXPERIENCE } from '../data/portfolio';

interface ExperienceSectionProps {
  surface: CanvasSurface;
  highlighted: boolean;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  surface,
  highlighted,
}) => {
  const [showAll, setShowAll] = useState(false);
  const isSpace = surface === 'space';

  const visibleRoles = showAll ? EXPERIENCE : EXPERIENCE.filter((r) => r.featured);

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className={`py-14 border-t space-y-8 ${
        isSpace ? 'border-white/10' : 'border-[#141418]/10'
      } ${highlighted ? 'section-highlight' : ''}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#4A6FA5]">03. Career History</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Experience</h2>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-[#EC4899] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{showAll ? 'show recent' : 'see all'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Role Cards with AnimatePresence expansion */}
      <div className="space-y-4">
        <AnimatePresence initial={false}>
          {visibleRoles.map((role) => (
            <motion.div
              key={role.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-2xl border p-6 grid grid-cols-1 md:grid-cols-12 gap-5 transition-colors ${
                isSpace
                  ? 'bg-[#12121A] border-white/10'
                  : 'bg-white border-[#141418]/10'
              }`}
            >
              <div className="md:col-span-3 space-y-1">
                <p className="font-mono text-sm font-semibold tabular-nums text-[#EC4899]">
                  {role.period}
                </p>
                <p className="text-xs opacity-65">{role.location}</p>
              </div>

              <div className="md:col-span-9 space-y-3">
                <div>
                  <h3 className="text-lg font-bold tracking-tight">
                    {role.role}{' '}
                    <span className="font-normal opacity-60">· {role.company}</span>
                  </h3>
                  <p
                    className={`mt-1 text-sm leading-relaxed ${
                      isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/72'
                    }`}
                  >
                    {role.summary}
                  </p>
                </div>

                <ul className="space-y-1.5 text-sm leading-relaxed">
                  {role.impact.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-[#4A6FA5] font-mono">·</span>
                      <span className={isSpace ? 'text-[#FAF8F5]/85' : 'text-[#141418]/82'}>
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="pt-1 text-xs font-mono opacity-65">
                  {role.stack.join(' · ')}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CanvasSurface, EDUCATION } from '../data/portfolio';

interface EducationTimelineProps {
  surface: CanvasSurface;
  highlighted: boolean;
}

export const EducationTimeline: React.FC<EducationTimelineProps> = ({
  surface,
  highlighted,
}) => {
  const [selectedId, setSelectedId] = useState<string>('ai-diploma');
  const isSpace = surface === 'space';

  const selectedIndex = Math.max(
    0,
    EDUCATION.findIndex((item) => item.id === selectedId)
  );
  const selected = EDUCATION[selectedIndex];
  const progressFraction = selectedIndex / Math.max(1, EDUCATION.length - 1);

  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className={`py-14 border-t space-y-10 ${
        isSpace ? 'border-white/10' : 'border-[#141418]/10'
      } ${highlighted ? 'section-highlight' : ''}`}
    >
      <div className="space-y-1.5">
        <p className="text-xs font-mono text-[#4A6FA5]">02. Academic Path</p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Education</h2>
      </div>

      {/* Horizontal Orbital Node Track with Animated Line Draw */}
      <div className="relative pt-4 pb-2">
        <div
          aria-hidden="true"
          className={`absolute top-[29px] left-[16%] right-[16%] h-px ${
            isSpace ? 'bg-white/15' : 'bg-[#141418]/15'
          }`}
        />
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: progressFraction }}
          viewport={{ once: true, amount: 0.3 }}
          animate={{ scaleX: progressFraction }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="origin-left absolute top-[28.5px] left-[16%] right-[16%] h-[2px] bg-[#EC4899]"
        />

        <div className="relative grid grid-cols-3 gap-2">
          {EDUCATION.map((item, idx) => {
            const isSelected = item.id === selected.id;
            const isPassed = idx <= selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
                className="flex flex-col items-center gap-3 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899] rounded-lg py-1"
              >
                <span
                  className={`relative z-10 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                    isSelected
                      ? 'border-[#EC4899] bg-[#EC4899]/15 scale-110'
                      : isPassed
                        ? 'border-[#EC4899]/70 bg-[#FAF8F5] dark:bg-[#07070B]'
                        : isSpace
                          ? 'border-white/30 bg-[#07070B] group-hover:border-[#F7C5D8]'
                          : 'border-[#141418]/25 bg-[#FAF8F5] group-hover:border-[#EC4899]'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      isSelected || isPassed
                        ? 'bg-[#EC4899]'
                        : isSpace
                          ? 'bg-white/30'
                          : 'bg-[#141418]/25'
                    }`}
                  />
                </span>
                <div className="text-center">
                  <span
                    className={`block text-xs sm:text-sm font-semibold transition-colors ${
                      isSelected ? 'text-[#EC4899]' : 'opacity-75 group-hover:opacity-100'
                    }`}
                  >
                    {item.shortLabel}
                  </span>
                  <span className="hidden sm:block text-xs font-mono opacity-55 tabular-nums mt-0.5">
                    {item.period}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Selected Programme Detail Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={`rounded-2xl border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 transition-colors duration-200 ${
            isSpace
              ? 'bg-[#12121A] border-white/10'
              : 'bg-white border-[#141418]/10'
          }`}
        >
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-mono text-[#EC4899] tabular-nums">
              {selected.period} · {selected.location}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              {selected.title}
            </h3>
            <p className="text-sm font-medium opacity-75">{selected.institution}</p>
            <p
              className={`text-sm leading-relaxed pt-1 ${
                isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/72'
              }`}
            >
              {selected.focus}
            </p>
          </div>

          <div
            className={`lg:col-span-7 lg:pl-8 lg:border-l space-y-5 ${
              isSpace ? 'lg:border-white/10' : 'lg:border-[#141418]/10'
            }`}
          >
            <div className="space-y-2">
              <p className="text-xs font-mono opacity-60">Highlights</p>
              <ul className="space-y-2 text-sm leading-relaxed">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="text-[#EC4899] font-mono">·</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`pt-4 border-t text-xs font-mono opacity-70 ${
                isSpace ? 'border-white/10' : 'border-[#141418]/10'
              }`}
            >
              Key coursework: {selected.coursework.join(' · ')}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
};

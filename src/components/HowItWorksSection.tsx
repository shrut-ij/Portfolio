import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  ARCHITECTURE_STAGES,
  ArchitectureStage,
  CanvasSurface,
  SEARCH_INDEX,
} from '../data/portfolio';
import { CountUpMetric } from './CountUpMetric';

interface HowItWorksSectionProps {
  surface: CanvasSurface;
  highlighted: boolean;
  onFocusAskInput: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  surface,
  highlighted,
  onFocusAskInput,
}) => {
  const [selectedId, setSelectedId] = useState<ArchitectureStage['id']>('assistant');
  const isSpace = surface === 'space';

  const selectedStage =
    ARCHITECTURE_STAGES.find((s) => s.id === selectedId) || ARCHITECTURE_STAGES[3];

  return (
    <motion.section
      id="how-it-works"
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
          <p className="text-xs font-mono text-[#4A6FA5]">04. Under the Hood</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            How this site works
          </h2>
        </div>
        <p className="text-xs font-mono opacity-65 tabular-nums">
          <CountUpMetric value={SEARCH_INDEX.length} suffix=" indexed portfolio records" />
        </p>
      </div>

      {/* 4 Connected Horizontal Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ARCHITECTURE_STAGES.map((stage, idx) => {
          const active = stage.id === selectedStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              aria-pressed={active}
              className={`relative text-left rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899] ${
                active
                  ? 'border-[#EC4899] bg-[#EC4899]/8'
                  : isSpace
                    ? 'bg-[#12121A] border-white/10 hover:border-white/25'
                    : 'bg-white border-[#141418]/10 hover:border-[#4A6FA5]/50'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={active ? 'text-[#EC4899] font-semibold' : 'opacity-55'}>
                  {stage.step}
                </span>
                {idx < ARCHITECTURE_STAGES.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block w-3.5 h-3.5 opacity-40"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold tracking-tight">{stage.label}</h3>
                <p className="text-xs opacity-70">{stage.shortDesc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Explanation with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedStage.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`rounded-2xl border p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 ${
            isSpace
              ? 'bg-[#12121A] border-white/10'
              : 'bg-white border-[#141418]/10'
          }`}
        >
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-mono text-[#EC4899] font-semibold">
              {selectedStage.step}. {selectedStage.label} · {selectedStage.technicalNote}
            </p>
            <p
              className={`text-sm leading-relaxed ${
                isSpace ? 'text-[#FAF8F5]/80' : 'text-[#141418]/75'
              }`}
            >
              {selectedStage.detail}
            </p>
          </div>

          <button
            type="button"
            onClick={onFocusAskInput}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#EC4899]/40 text-[#EC4899] hover:bg-[#EC4899] hover:text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Try Ask Shruti</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CanvasSurface, ImpactVizDatum } from '../data/portfolio';

interface ProjectImpactChartProps {
  data: ImpactVizDatum[];
  surface: CanvasSurface;
}

export const ProjectImpactChart: React.FC<ProjectImpactChartProps> = ({
  data,
  surface,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const isSpace = surface === 'space';
  const item = data[selectedIdx] || data[0];
  const maxVal = Math.max(item.before, item.after, 1);

  const beforePct = Math.max(8, (item.before / maxVal) * 100);
  const afterPct = Math.max(8, (item.after / maxVal) * 100);

  return (
    <div
      className={`rounded-xl border p-4 space-y-4 ${
        isSpace
          ? 'bg-[#0B0B10] border-white/10'
          : 'bg-[#FAF8F5] border-[#141418]/10'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono opacity-65">Before vs. After Impact</span>
        {data.length > 1 && (
          <div className="flex items-center gap-1">
            {data.map((metric, idx) => (
              <button
                key={metric.label}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  idx === selectedIdx
                    ? 'bg-[#EC4899] text-white'
                    : isSpace
                      ? 'bg-white/5 hover:bg-white/10 text-[#FAF8F5]/75'
                      : 'bg-white hover:bg-[#141418]/5 text-[#141418]/75 border border-[#141418]/10'
                }`}
              >
                {metric.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-semibold">{item.label}</p>
          <span className="font-mono text-sm font-bold text-[#EC4899] tabular-nums">
            {item.deltaText}
          </span>
        </div>

        {/* Before Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="opacity-65">Before</span>
            <span className="tabular-nums opacity-80">
              {item.before} {item.unit}
            </span>
          </div>
          <div
            className={`h-3 rounded-full overflow-hidden ${
              isSpace ? 'bg-white/10' : 'bg-[#141418]/10'
            }`}
          >
            <motion.div
              key={`before-${item.label}`}
              initial={{ width: 0 }}
              animate={{ width: `${beforePct}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-[#4A6FA5]/75"
            />
          </div>
        </div>

        {/* After Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-semibold text-[#EC4899]">After</span>
            <span className="tabular-nums font-semibold">
              {item.after} {item.unit}
            </span>
          </div>
          <div
            className={`h-3 rounded-full overflow-hidden ${
              isSpace ? 'bg-white/10' : 'bg-[#141418]/10'
            }`}
          >
            <motion.div
              key={`after-${item.label}`}
              initial={{ width: 0 }}
              animate={{ width: `${afterPct}%` }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-[#EC4899]"
            />
          </div>
        </div>

        <p className="text-xs opacity-65 pt-0.5">{item.summaryNote}</p>
      </div>
    </div>
  );
};

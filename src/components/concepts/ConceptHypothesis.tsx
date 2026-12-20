import React, { useMemo, useState } from 'react';
import { FlaskConical, RotateCcw } from 'lucide-react';
import { CanvasSurface, STICKER_CROPS } from '../../data/concepts';
import { CroppedSticker } from '../ResilientImage';

interface ConceptHypothesisProps {
  surface: CanvasSurface;
}

// Standard normal CDF approximation (Abramowitz & Stegun)
function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p =
    d *
    t *
    (0.3193815 +
      t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

function normalPdf(x: number): number {
  return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * x * x);
}

export const ConceptHypothesis: React.FC<ConceptHypothesisProps> = ({ surface }) => {
  const [zStat, setZStat] = useState<number>(2.42);
  const [hasTested, setHasTested] = useState<boolean>(false);
  const [animKey, setAnimKey] = useState<number>(0);
  const isSpace = surface === 'space';

  const pValue = useMemo(() => {
    const twoTailed = 2 * (1 - normalCdf(Math.abs(zStat)));
    return Math.max(0.0001, twoTailed);
  }, [zStat]);

  const isSignificant = pValue < 0.05;

  // Build SVG path for Normal Distribution from x = -3.6 to +3.6
  const { curvePath, rightTailPath, leftTailPath, markerX, markerY } = useMemo(() => {
    const width = 440;
    const height = 210;
    const padX = 24;
    const baseLine = 176;
    const scaleY = 340;
    const minX = -3.6;
    const maxX = 3.6;

    const toSvgX = (x: number) =>
      padX + ((x - minX) / (maxX - minX)) * (width - padX * 2);
    const toSvgY = (y: number) => baseLine - y * scaleY;

    const points: string[] = [];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const x = minX + (i / steps) * (maxX - minX);
      const px = toSvgX(x).toFixed(1);
      const py = toSvgY(normalPdf(x)).toFixed(1);
      points.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
    }

    const buildTail = (start: number, end: number) => {
      const pts: string[] = [`M ${toSvgX(start).toFixed(1)} ${baseLine}`];
      const segs = 36;
      for (let i = 0; i <= segs; i++) {
        const x = start + (i / segs) * (end - start);
        pts.push(`L ${toSvgX(x).toFixed(1)} ${toSvgY(normalPdf(x)).toFixed(1)}`);
      }
      pts.push(`L ${toSvgX(end).toFixed(1)} ${baseLine} Z`);
      return pts.join(' ');
    };

    const crit = Math.min(3.5, Math.max(1.0, zStat));

    return {
      curvePath: points.join(' '),
      rightTailPath: buildTail(crit, maxX),
      leftTailPath: buildTail(minX, -crit),
      markerX: toSvgX(zStat),
      markerY: toSvgY(normalPdf(zStat)),
    };
  }, [zStat]);

  const handleRunTest = () => {
    setHasTested(true);
    setAnimKey((k) => k + 1);
  };

  return (
    <div
      className={`rounded-2xl border transition-colors duration-200 ${
        isSpace
          ? 'bg-[#0B0B10] text-[#FAF8F5] border-white/10'
          : 'bg-[#FAF8F5] text-[#141418] border-[#141418]/10'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch px-6 sm:px-10 py-10 lg:py-14">
        {/* Left Column: Hypothesis Statement & Controls */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-mono text-[#4A6FA5] tracking-wide">
              Experimentation &amp; Causal Inference · α = 0.05
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] [text-wrap:balance]">
              Rejecting the null hypothesis on mediocre data workflows.
            </h2>
            <p
              className={`text-base leading-relaxed ${
                isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/70'
              }`}
            >
              Every model launch, feature flag, and RAG prompt shift is backed by power analysis and two-tailed significance testing—never guesswork.
            </p>
          </div>

          <div
            className={`rounded-xl border p-5 space-y-4 ${
              isSpace
                ? 'bg-white/[0.03] border-white/10'
                : 'bg-white border-[#141418]/10'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="z-score-slider"
                className="text-xs font-semibold tracking-tight"
              >
                Observed Test Statistic (z-score)
              </label>
              <span className="font-mono text-sm font-bold tabular-nums text-[#EC4899]">
                z = {zStat.toFixed(2)}
              </span>
            </div>

            <input
              id="z-score-slider"
              type="range"
              min={1.1}
              max={3.3}
              step={0.05}
              value={zStat}
              onChange={(e) => {
                setZStat(parseFloat(e.target.value));
                if (hasTested) setAnimKey((k) => k + 1);
              }}
              className="w-full accent-[#EC4899] cursor-pointer"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                <span className="opacity-65">Critical threshold: |z| ≥ 1.96</span>
                <span aria-hidden="true" className="opacity-35">·</span>
                <span className={isSignificant ? 'text-[#EC4899] font-semibold' : 'opacity-75'}>
                  p = {pValue.toFixed(4)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {hasTested && (
                  <button
                    type="button"
                    onClick={() => {
                      setHasTested(false);
                      setZStat(2.42);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSpace
                        ? 'border-white/15 hover:bg-white/10 text-[#FAF8F5]/80'
                        : 'border-[#141418]/15 hover:bg-[#141418]/5 text-[#141418]/80'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRunTest}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FlaskConical className="w-4 h-4" aria-hidden="true" />
                  <span>Run Significance Test</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Bell Curve Micro-Visualization + P < 0.05 Heart Pop-up */}
        <div className="lg:col-span-6 flex items-stretch">
          <div
            className={`relative w-full rounded-2xl border p-6 flex flex-col justify-between gap-4 ${
              isSpace
                ? 'bg-[#13131B] border-white/10'
                : 'bg-white border-[#141418]/10'
            }`}
          >
            <div className="flex items-center justify-between gap-4 text-xs font-mono">
              <span className="opacity-70">Normal Distribution · H₀ vs H₁</span>
              <span className="tabular-nums font-semibold text-[#4A6FA5]">
                p-value = {pValue.toFixed(4)}
              </span>
            </div>

            {/* Bell Curve SVG */}
            <div className="relative w-full">
              <svg
                key={animKey}
                viewBox="0 0 440 210"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Normal distribution bell curve highlighting critical tail probability"
              >
                <defs>
                  <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F7C5D8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#F7C5D8" stopOpacity="0.05" />
                  </linearGradient>
                </defs>

                {/* Baseline */}
                <line
                  x1="24"
                  y1="176"
                  x2="416"
                  y2="176"
                  stroke={isSpace ? 'rgba(255,255,255,0.18)' : 'rgba(20,20,24,0.18)'}
                  strokeWidth="1"
                />

                {/* Soft blush area under curve */}
                <path
                  d={`${curvePath} L 416 176 L 24 176 Z`}
                  fill="url(#curveFill)"
                />

                {/* Shaded Hot-Pink Tails on test run */}
                {hasTested && (
                  <>
                    <path
                      d={leftTailPath}
                      fill={isSignificant ? '#EC4899' : '#4A6FA5'}
                      fillOpacity={isSignificant ? 0.55 : 0.35}
                      className="transition-opacity duration-200"
                    />
                    <path
                      d={rightTailPath}
                      fill={isSignificant ? '#EC4899' : '#4A6FA5'}
                      fillOpacity={isSignificant ? 0.55 : 0.35}
                      className="transition-opacity duration-200"
                    />
                  </>
                )}

                {/* Curve Stroke */}
                <path
                  d={curvePath}
                  fill="none"
                  stroke={isSpace ? '#FAF8F5' : '#141418'}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Mean reference line */}
                <line
                  x1="220"
                  y1="38"
                  x2="220"
                  y2="176"
                  stroke="#4A6FA5"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* Observed Z Marker */}
                <line
                  x1={markerX}
                  y1={markerY}
                  x2={markerX}
                  y2="176"
                  stroke="#EC4899"
                  strokeWidth="1.75"
                />
                <circle cx={markerX} cy={markerY} r="4.5" fill="#EC4899" />

                {/* Axis labels */}
                <text
                  x="220"
                  y="196"
                  textAnchor="middle"
                  className="font-mono text-[10px]"
                  fill={isSpace ? 'rgba(250,248,245,0.6)' : 'rgba(20,20,24,0.6)'}
                >
                  μ = 0
                </text>
                <text
                  x={markerX}
                  y="196"
                  textAnchor="middle"
                  className="font-mono text-[10px] font-semibold"
                  fill="#EC4899"
                >
                  z={zStat.toFixed(2)}
                </text>
              </svg>
            </div>

            {/* Result Readout + Scalloped P < 0.05 Heart Reveal */}
            <div
              className={`rounded-xl border p-4 transition-all duration-200 flex items-center gap-4 ${
                hasTested
                  ? isSignificant
                    ? isSpace
                      ? 'bg-[#EC4899]/10 border-[#EC4899]/40'
                      : 'bg-[#F7C5D8]/25 border-[#EC4899]/35'
                    : isSpace
                      ? 'bg-white/5 border-white/15'
                      : 'bg-[#4A6FA5]/10 border-[#4A6FA5]/25'
                  : isSpace
                    ? 'bg-white/[0.02] border-white/10'
                    : 'bg-[#FAF8F5] border-[#141418]/10'
              }`}
            >
              {hasTested && isSignificant ? (
                <div className="shrink-0 w-16 h-16 rounded-xl bg-white p-1 shadow-sm -rotate-3 transition-transform duration-200">
                  <CroppedSticker
                    spec={STICKER_CROPS.pValueHeart}
                    className="w-full"
                    blendLight={false}
                  />
                </div>
              ) : (
                <div
                  className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-mono text-xs font-bold ${
                    isSpace ? 'bg-white/10 text-[#F7C5D8]' : 'bg-[#F7C5D8]/40 text-[#141418]'
                  }`}
                >
                  H₀
                </div>
              )}

              <div className="min-w-0 flex-1">
                <p className="text-xs font-mono font-semibold">
                  {!hasTested
                    ? 'Awaiting test execution'
                    : isSignificant
                      ? 'Result · Statistically Significant (P < 0.05)'
                      : 'Result · Fail to Reject H₀ (P ≥ 0.05)'}
                </p>
                <p
                  className={`text-sm mt-0.5 leading-snug ${
                    isSpace ? 'text-[#FAF8F5]/85' : 'text-[#141418]/80'
                  }`}
                >
                  {!hasTested
                    ? 'Click "Run Significance Test" to shade the rejection tail and evaluate impact.'
                    : isSignificant
                      ? 'Statistically significant likelihood of elevating your data & AI workflows.'
                      : 'Increase the z-score slider above 1.96 to observe the P < 0.05 rejection region.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

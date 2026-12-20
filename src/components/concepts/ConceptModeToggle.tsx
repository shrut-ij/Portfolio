import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CanvasSurface, STICKER_CROPS } from '../../data/concepts';
import { CroppedSticker, ResilientImage } from '../ResilientImage';

interface ConceptModeToggleProps {
  surface: CanvasSurface;
}

export const ConceptModeToggle: React.FC<ConceptModeToggleProps> = ({ surface }) => {
  const [era, setEra] = useState<'minimal' | 'tech-girl'>('minimal');
  const isSpace = surface === 'space';
  const isTechGirl = era === 'tech-girl';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border transition-colors duration-200 ${
        isSpace
          ? 'bg-[#0B0B10] text-[#FAF8F5] border-white/10'
          : 'bg-[#FAF8F5] text-[#141418] border-[#141418]/10'
      }`}
    >
      {/* Subtle 4-point star motifs that fade in only during Tech Girl Era */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isTechGirl ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <svg
          className="absolute top-12 left-10 w-8 h-8 text-[#F7C5D8]/60"
          viewBox="0 0 32 32"
          fill="currentColor"
        >
          <path d="M16 0L19.5 12.5L32 16L19.5 19.5L16 32L12.5 19.5L0 16L12.5 12.5Z" />
        </svg>
        <svg
          className="absolute bottom-14 left-1/3 w-6 h-6 text-[#EC4899]/35"
          viewBox="0 0 32 32"
          fill="currentColor"
        >
          <path d="M16 0L19.5 12.5L32 16L19.5 19.5L16 32L12.5 19.5L0 16L12.5 12.5Z" />
        </svg>
        <svg
          className="absolute top-24 right-[46%] w-5 h-5 text-[#4A6FA5]/40"
          viewBox="0 0 32 32"
          fill="currentColor"
        >
          <path d="M16 0L19.5 12.5L32 16L19.5 19.5L16 32L12.5 19.5L0 16L12.5 12.5Z" />
        </svg>
      </div>

      {/* Hero Preview Inner Top Bar + Mode Toggle */}
      <div
        className={`relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 py-5 border-b ${
          isSpace ? 'border-white/10' : 'border-[#141418]/10'
        }`}
      >
        <div className="flex items-center gap-3 text-xs font-mono tracking-tight">
          <span className="font-semibold">Maya Lin</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span className="opacity-70">Data &amp; AI Engineer</span>
        </div>

        {/* Sleek Pill Toggle: [ Minimal ] <-> [ Tech Girl Era ] */}
        <div
          role="group"
          aria-label="Hero presentation mode"
          className={`inline-flex items-center p-1 rounded-full border transition-colors ${
            isSpace
              ? 'bg-white/5 border-white/15'
              : 'bg-[#141418]/5 border-[#141418]/10'
          }`}
        >
          <button
            type="button"
            onClick={() => setEra('minimal')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              !isTechGirl
                ? isSpace
                  ? 'bg-[#FAF8F5] text-[#0B0B10] shadow-sm'
                  : 'bg-[#141418] text-[#FAF8F5] shadow-sm'
                : isSpace
                  ? 'text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
                  : 'text-[#141418]/70 hover:text-[#141418]'
            }`}
          >
            Minimal
          </button>
          <button
            type="button"
            onClick={() => setEra('tech-girl')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              isTechGirl
                ? 'bg-[#EC4899] text-white shadow-sm'
                : isSpace
                  ? 'text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
                  : 'text-[#141418]/70 hover:text-[#141418]'
            }`}
          >
            <span>Tech Girl Era</span>
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Split-Screen Hero Content */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch px-6 sm:px-10 py-10 lg:py-14">
        {/* Left Column: Typography, Value Prop, Morphing Skills */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <p
              className={`text-xs font-mono tracking-wide ${
                isTechGirl ? 'text-[#EC4899]' : 'text-[#4A6FA5]'
              }`}
            >
              {isTechGirl
                ? 'Statistically significant engineering · P < 0.05'
                : 'Applied Machine Learning · Experimentation Systems'}
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] [text-wrap:balance]">
              {isTechGirl
                ? 'Shipping production AI pipelines with empirical rigor and personality.'
                : 'Designing reliable data pipelines, statistical models, and production LLM systems.'}
            </h2>

            <p
              className={`text-base leading-relaxed max-w-xl ${
                isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/70'
              }`}
            >
              {isTechGirl
                ? 'Same production throughput, fewer dull dashboards. From causal uplift testing to low-latency RAG retrieval—built cleanly in Python and SQL.'
                : 'Specializing in end-to-end experimentation platforms, automated evaluation harnesses, and scalable warehouse modeling for product teams.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => setEra(isTechGirl ? 'minimal' : 'tech-girl')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isTechGirl ? 'Switch to Recruiter View' : 'Enter Tech Girl Era'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span
                className={`text-xs font-mono tabular-nums ${
                  isSpace ? 'text-[#FAF8F5]/65' : 'text-[#141418]/60'
                }`}
              >
                San Francisco · Open to Senior Data &amp; AI Roles
              </span>
            </div>
          </div>

          {/* Skill Morph Region: Clean unboxed text in Minimal -> Die-cut stickers in Tech Girl Era */}
          <div
            className={`pt-6 border-t ${
              isSpace ? 'border-white/10' : 'border-[#141418]/10'
            }`}
          >
            {!isTechGirl ? (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                <span className="font-semibold">Core Stack</span>
                <span aria-hidden="true" className="opacity-35">·</span>
                <span className="font-mono text-xs sm:text-sm opacity-80">Python</span>
                <span aria-hidden="true" className="opacity-35">·</span>
                <span className="font-mono text-xs sm:text-sm opacity-80">Statistical Testing (P &lt; 0.05)</span>
                <span aria-hidden="true" className="opacity-35">·</span>
                <span className="font-mono text-xs sm:text-sm opacity-80">LLM Evaluation</span>
                <span aria-hidden="true" className="opacity-35">·</span>
                <span className="font-mono text-xs sm:text-sm opacity-80">dbt &amp; SQL</span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <div className="p-1.5 rounded-xl bg-white shadow-sm -rotate-2 transition-transform duration-200 hover:rotate-0">
                  <CroppedSticker
                    spec={STICKER_CROPS.prettyPython}
                    className="w-36 sm:w-40"
                    blendLight={false}
                  />
                </div>
                <div className="p-1.5 rounded-xl bg-white shadow-sm rotate-2 transition-transform duration-200 hover:rotate-0">
                  <CroppedSticker
                    spec={STICKER_CROPS.pValueHeart}
                    className="w-16 sm:w-20"
                    blendLight={false}
                  />
                </div>
                <div className="p-1.5 rounded-xl bg-white shadow-sm -rotate-1 transition-transform duration-200 hover:rotate-0">
                  <CroppedSticker
                    spec={STICKER_CROPS.barbieEngineer}
                    className="w-36 sm:w-44"
                    blendLight={false}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Editorial Headshot Card <-> Illustrated Avatar Flip */}
        <div className="lg:col-span-5 flex items-stretch">
          <div className="w-full min-h-[340px] lg:min-h-[420px] [perspective:1200px]">
            <div
              className="relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d]"
              style={{ transform: isTechGirl ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
            >
              {/* Front Face: Minimalist Recruiter Portrait */}
              <div
                className={`absolute inset-0 [backface-visibility:hidden] rounded-2xl border p-6 flex flex-col justify-between ${
                  isSpace
                    ? 'bg-[#13131B] border-white/10'
                    : 'bg-white border-[#141418]/10'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono opacity-65">
                  <span>Recruiter Profile</span>
                  <span className="tabular-nums">2026 Portfolio</span>
                </div>

                <div className="my-auto flex flex-col items-center justify-center py-6">
                  {/* Crisp architectural geometric silhouette + blush/blue ring */}
                  <div
                    className={`relative w-36 h-36 rounded-full flex items-center justify-center border ${
                      isSpace ? 'border-white/15 bg-[#0B0B10]' : 'border-[#141418]/10 bg-[#FAF8F5]'
                    }`}
                  >
                    <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="#4A6FA5"
                        strokeWidth="1.25"
                        strokeDasharray="4 4"
                      />
                      <circle cx="60" cy="44" r="17" fill="#F7C5D8" />
                      <path
                        d="M28 96 C28 76, 92 76, 92 96"
                        fill="none"
                        stroke={isSpace ? '#FAF8F5' : '#141418'}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <circle cx="96" cy="28" r="5" fill="#EC4899" />
                    </svg>
                  </div>
                  <p className="mt-4 text-sm font-semibold tracking-tight">Maya Lin</p>
                  <p className="text-xs opacity-65 mt-0.5">Senior Data &amp; AI Engineer</p>
                </div>

                <div
                  className={`grid grid-cols-3 gap-3 pt-4 border-t text-center font-mono ${
                    isSpace ? 'border-white/10' : 'border-[#141418]/10'
                  }`}
                >
                  <div>
                    <div className="text-base font-bold tabular-nums">5+ yrs</div>
                    <div className="text-[11px] opacity-60">Production ML</div>
                  </div>
                  <div>
                    <div className="text-base font-bold tabular-nums">-40%</div>
                    <div className="text-[11px] opacity-60">Query Latency</div>
                  </div>
                  <div>
                    <div className="text-base font-bold tabular-nums text-[#EC4899]">60+</div>
                    <div className="text-[11px] opacity-60">A/B Launches</div>
                  </div>
                </div>
              </div>

              {/* Back Face: Custom Illustrated Avatar with IT Lanyard */}
              <div
                className={`absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl border overflow-hidden flex flex-col ${
                  isSpace
                    ? 'bg-[#13131B] border-[#EC4899]/40'
                    : 'bg-white border-[#EC4899]/30'
                }`}
              >
                <div className="relative flex-1 min-h-0">
                  <ResilientImage
                    src="/assets/aistudio/a7f834f87e5b83ccc6037e2f83d5c74d_4a8da7c0.jpg"
                    alt="Illustrated engineer wearing an IT lanyard surrounded by floating code, cloud, and binary motifs"
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover object-top"
                    fallbackLabel="Illustrated Engineer Avatar"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B10]/85 via-[#0B0B10]/40 to-transparent p-5 text-white">
                    <p className="text-xs font-mono text-[#F7C5D8]">Active Persona · Tech Girl Era</p>
                    <p className="text-sm font-semibold mt-0.5">
                      IT Lanyard · 10101 Binary · Cloud &amp; Code
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

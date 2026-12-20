import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CanvasSurface } from '../data/concepts';

interface GuardrailsSectionProps {
  surface: CanvasSurface;
}

const PALETTE_TOKENS = [
  {
    ratio: '80%',
    role: 'Neutral Canvas',
    name: 'Warm Cream / Deep Space',
    hex: '#FAF8F5',
    altHex: '#0B0B10',
    usage: 'Primary viewport background, generous negative space, and base reading field.',
  },
  {
    ratio: '15%',
    role: 'Secondary Accent',
    name: 'Soft Blush & Slate Blue',
    hex: '#F7C5D8',
    altHex: '#4A6FA5',
    usage: 'Curve fills, orbital rings, dot-grid textures, and subtle structural framing.',
  },
  {
    ratio: '5%',
    role: 'Active Focus',
    name: 'Hot Barbie Pink',
    hex: '#EC4899',
    altHex: '#DB2777',
    usage: 'Primary CTAs, active tabs, P < 0.05 tail highlights, and focal metrics.',
  },
];

export const GuardrailsSection: React.FC<GuardrailsSectionProps> = ({ surface }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const isSpace = surface === 'space';

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1400);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1400);
    }
  };

  return (
    <section
      id="guardrails"
      className={`py-14 border-t ${
        isSpace ? 'border-white/10' : 'border-[#141418]/10'
      }`}
    >
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-[#4A6FA5]">
              02. Design Guardrails
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance]">
              80 / 15 / 5 color discipline &amp; typographic hierarchy
            </h2>
          </div>
          <p
            className={`text-sm max-w-md ${
              isSpace ? 'text-[#FAF8F5]/70' : 'text-[#141418]/70'
            }`}
          >
            Every hero concept isolates one focal interaction while keeping 80% of the viewport neutral and legible.
          </p>
        </div>

        {/* Proportional 80 / 15 / 5 Bar */}
        <div className="h-3 rounded-full overflow-hidden flex border border-black/10">
          <div
            className="h-full transition-colors duration-200"
            style={{
              width: '80%',
              backgroundColor: isSpace ? '#0B0B10' : '#FAF8F5',
            }}
            title="80% Neutral Canvas"
          />
          <div
            className="h-full"
            style={{ width: '9%', backgroundColor: '#F7C5D8' }}
            title="Blush Accent"
          />
          <div
            className="h-full"
            style={{ width: '6%', backgroundColor: '#4A6FA5' }}
            title="Slate Blue Accent"
          />
          <div
            className="h-full"
            style={{ width: '5%', backgroundColor: '#EC4899' }}
            title="5% Hot Pink Active State"
          />
        </div>

        {/* 3-Column Palette & Type Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PALETTE_TOKENS.map((token) => (
            <div
              key={token.role}
              className={`rounded-2xl border p-6 flex flex-col justify-between gap-5 ${
                isSpace
                  ? 'bg-[#13131B] border-white/10'
                  : 'bg-white border-[#141418]/10'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#EC4899]">
                    {token.ratio}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(token.hex)}
                      title={`Copy ${token.hex}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-black/10 text-xs font-mono cursor-pointer hover:border-[#EC4899] transition-colors"
                      style={{
                        backgroundColor: token.hex,
                        color: token.hex === '#FAF8F5' || token.hex === '#F7C5D8' ? '#141418' : '#FFFFFF',
                      }}
                    >
                      <span>{token.hex}</span>
                      {copiedHex === token.hex ? (
                        <Check className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3 h-3 opacity-70" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(token.altHex)}
                      title={`Copy ${token.altHex}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/15 text-xs font-mono cursor-pointer hover:border-[#EC4899] transition-colors text-white"
                      style={{ backgroundColor: token.altHex }}
                    >
                      <span>{token.altHex}</span>
                      {copiedHex === token.altHex ? (
                        <Check className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3 h-3 opacity-70" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold tracking-tight">{token.name}</h3>
                  <p className="text-xs font-mono opacity-60 mt-0.5">{token.role}</p>
                </div>
              </div>

              <p
                className={`text-sm leading-relaxed ${
                  isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/70'
                }`}
              >
                {token.usage}
              </p>
            </div>
          ))}
        </div>

        {/* Typography Specimen Strip */}
        <div
          className={`rounded-2xl border p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center ${
            isSpace ? 'bg-[#13131B] border-white/10' : 'bg-white border-[#141418]/10'
          }`}
        >
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-[#4A6FA5]">Display &amp; Body Typeface</p>
            <p className="text-2xl font-bold tracking-tight">
              Plus Jakarta Sans — Clean Editorial Authority
            </p>
            <p className="text-sm opacity-70">
              Anchored headlines and readable case-study prose without decorative clutter.
            </p>
          </div>
          <div
            className={`space-y-1.5 md:pl-6 md:border-l ${
              isSpace ? 'md:border-white/10' : 'md:border-[#141418]/10'
            }`}
          >
            <p className="text-xs font-mono text-[#EC4899]">Data &amp; Metric Typeface</p>
            <p className="text-xl font-mono font-semibold tabular-nums">
              JetBrains Mono · P &lt; 0.05 · z = 2.42
            </p>
            <p className="text-sm opacity-70">
              Tabular numerals keep bell-curve outputs, code cells, and metrics vertically aligned.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

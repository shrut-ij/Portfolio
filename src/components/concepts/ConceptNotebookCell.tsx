import React, { useEffect, useState } from 'react';
import { Check, Play, RotateCcw } from 'lucide-react';
import { CanvasSurface, STICKER_CROPS } from '../../data/concepts';
import { CroppedSticker } from '../ResilientImage';

interface ConceptNotebookCellProps {
  surface: CanvasSurface;
}

const STACK_METRICS = [
  { label: 'Python & pandas', pct: 96, detail: '5.2 yrs' },
  { label: 'LLM Evals & RAG', pct: 91, detail: '3.5 yrs' },
  { label: 'SQL & dbt Models', pct: 94, detail: '4.8 yrs' },
  { label: 'A/B & Causal Stats', pct: 89, detail: 'P < 0.05' },
];

const BINARY_FRAMES = [
  '10101 01010 11001',
  '01010 11010 00110',
  '11001 00101 10101',
  '01011 10100 11010',
];

export const ConceptNotebookCell: React.FC<ConceptNotebookCellProps> = ({ surface }) => {
  const [eraArg, setEraArg] = useState<'tech_girl' | 'minimal'>('tech_girl');
  const [execState, setExecState] = useState<'idle' | 'running' | 'done'>('idle');
  const [binaryIdx, setBinaryIdx] = useState<number>(0);
  const [runCount, setRunCount] = useState<number>(1);
  const isSpace = surface === 'space';

  useEffect(() => {
    if (execState !== 'running') return;
    const interval = window.setInterval(() => {
      setBinaryIdx((i) => (i + 1) % BINARY_FRAMES.length);
    }, 95);
    const timeout = window.setTimeout(() => {
      window.clearInterval(interval);
      setExecState('done');
    }, 520);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [execState]);

  const handleRunCell = () => {
    if (execState === 'done') {
      setRunCount((c) => c + 1);
    }
    setExecState('running');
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
        {/* Left Column: Bold Name & Role */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-xs font-mono text-[#4A6FA5]">
              Interactive Notebook Bio · Python 3.12
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.12] [text-wrap:balance]">
              Maya Lin — Data &amp; AI Engineer.
            </h2>
            <p
              className={`text-base leading-relaxed ${
                isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/70'
              }`}
            >
              Data analysts and ML engineers live in notebooks. Execute the cell on the right to inspect core stack proficiency, production metrics, and statistical rigor.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-mono opacity-65">Cell Parameter Preset</p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setEraArg('tech_girl')}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  eraArg === 'tech_girl'
                    ? 'bg-[#EC4899] text-white border-[#EC4899]'
                    : isSpace
                      ? 'border-white/15 hover:border-white/30 text-[#FAF8F5]/80'
                      : 'border-[#141418]/15 hover:border-[#141418]/30 text-[#141418]/80'
                }`}
              >
                era="tech_girl"
              </button>
              <button
                type="button"
                onClick={() => setEraArg('minimal')}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  eraArg === 'minimal'
                    ? 'bg-[#4A6FA5] text-white border-[#4A6FA5]'
                    : isSpace
                      ? 'border-white/15 hover:border-white/30 text-[#FAF8F5]/80'
                      : 'border-[#141418]/15 hover:border-[#141418]/30 text-[#141418]/80'
                }`}
              >
                era="minimal"
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Pink-Trimmed Jupyter Code Cell */}
        <div className="lg:col-span-7 flex flex-col">
          <div
            className={`rounded-2xl border overflow-hidden flex-1 flex flex-col ${
              isSpace
                ? 'bg-[#13131B] border-[#F7C5D8]/25'
                : 'bg-white border-[#EC4899]/25 shadow-sm'
            }`}
          >
            {/* Notebook Cell Header */}
            <div
              className={`flex items-center justify-between gap-4 px-5 py-3.5 border-b ${
                isSpace ? 'border-white/10 bg-white/[0.03]' : 'border-[#141418]/10 bg-[#FAF8F5]'
              }`}
            >
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-[#EC4899] font-semibold tabular-nums">
                  In [{execState === 'done' ? runCount : ' '}]:
                </span>
                <span className="opacity-65">talent_summary.ipynb</span>
              </div>

              <div className="flex items-center gap-2">
                {execState === 'done' && (
                  <button
                    type="button"
                    onClick={() => setExecState('idle')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSpace
                        ? 'border-white/15 hover:bg-white/10'
                        : 'border-[#141418]/15 hover:bg-[#141418]/5'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRunCell}
                  disabled={execState === 'running'}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] disabled:opacity-75 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>{execState === 'running' ? 'Executing...' : 'Run Cell'}</span>
                </button>
              </div>
            </div>

            {/* Code Editor Body */}
            <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto bg-[#14141B] text-[#FAF8F5]">
              <div className="flex gap-4">
                <div className="select-none text-right opacity-35 tabular-nums">
                  <div>1</div>
                  <div>2</div>
                  <div>3</div>
                  <div>4</div>
                  <div>5</div>
                </div>
                <pre className="m-0">
                  <code>
                    <span className="text-[#F7C5D8]">import</span> pandas{' '}
                    <span className="text-[#F7C5D8]">as</span> pd{'\n'}
                    <span className="text-[#F7C5D8]">from</span> talent{' '}
                    <span className="text-[#F7C5D8]">import</span>{' '}
                    <span className="text-[#8FB3E8]">DataAI_Engineer</span>
                    {'\n\n'}
                    me = <span className="text-[#8FB3E8]">DataAI_Engineer</span>(era=
                    <span className="text-[#F9A8D4]">"{eraArg}"</span>, p_value=
                    <span className="text-[#93C5FD]">0.01</span>){'\n'}
                    me.summarize_impact()
                  </code>
                </pre>
              </div>
            </div>

            {/* Output Area */}
            <div
              className={`p-5 sm:p-6 border-t flex-1 flex flex-col justify-center ${
                isSpace ? 'border-white/10' : 'border-[#141418]/10'
              }`}
            >
              {execState === 'idle' && (
                <div className="flex items-center justify-between gap-4 text-xs font-mono opacity-65">
                  <span>Click "Run Cell" to execute summary output</span>
                  <span className="tabular-nums">Kernel idle</span>
                </div>
              )}

              {execState === 'running' && (
                <div className="py-6 flex flex-col items-center justify-center gap-2 font-mono">
                  <span className="text-sm font-semibold tracking-widest text-[#EC4899] tabular-nums">
                    {BINARY_FRAMES[binaryIdx]}
                  </span>
                  <span className="text-xs opacity-65">Computing impact distribution...</span>
                </div>
              )}

              {execState === 'done' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="text-[#4A6FA5] font-semibold tabular-nums">
                        Out [{runCount}]:
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#EC4899]">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          Statistically Significant (P &lt; 0.05) · mode=&quot;{eraArg}&quot;
                        </span>
                      </span>
                    </div>

                    {eraArg === 'tech_girl' && (
                      <div className="flex items-center gap-2">
                        <div className="w-10 rounded-md bg-white p-0.5 shadow-sm">
                          <CroppedSticker
                            spec={STICKER_CROPS.pValueHeart}
                            className="w-full"
                            blendLight={false}
                          />
                        </div>
                        <div className="w-24 rounded-md bg-white p-0.5 shadow-sm">
                          <CroppedSticker
                            spec={STICKER_CROPS.prettyPython}
                            className="w-full"
                            blendLight={false}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Stack Bar Chart */}
                  <div className="space-y-3">
                    {STACK_METRICS.map((item) => (
                      <div key={item.label} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="font-medium">{item.label}</span>
                          <span className="tabular-nums opacity-75">
                            {item.pct}% · {item.detail}
                          </span>
                        </div>
                        <div
                          className={`h-2 rounded-full overflow-hidden ${
                            isSpace ? 'bg-white/10' : 'bg-[#141418]/10'
                          }`}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${item.pct}%`,
                              backgroundColor:
                                eraArg === 'tech_girl' ? '#EC4899' : '#4A6FA5',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Cpu,
  Database,
  FileText,
  Send,
  Sigma,
} from 'lucide-react';
import {
  AssistantReply,
  CanvasSurface,
  HERO_ORBIT_NODES,
  OrbitPillarId,
  ProjectCategory,
  queryPortfolioIndex,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface OrbitAskHeroProps {
  surface: CanvasSurface;
  onOpenResume: () => void;
  onJumpToSection: (sectionId: string, filter?: ProjectCategory) => void;
}

const NODE_ICONS: Record<OrbitPillarId, React.ReactNode> = {
  data: <Database className="w-3.5 h-3.5" aria-hidden="true" />,
  ml: <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />,
  maths: <Sigma className="w-3.5 h-3.5" aria-hidden="true" />,
  ai: <Cpu className="w-3.5 h-3.5" aria-hidden="true" />,
};

function nodeToReply(id: OrbitPillarId): AssistantReply {
  const node = HERO_ORBIT_NODES.find((n) => n.id === id) || HERO_ORBIT_NODES[0];
  return {
    question: node.question,
    answer: node.answer,
    sourceLabel: node.pillarTitle,
    metric: node.headlineMetric,
    sectionId: node.linkedSectionId,
    filterCategory: node.linkedFilter,
    linkLabel: node.linkLabel,
  };
}

export const OrbitAskHero: React.FC<OrbitAskHeroProps> = ({
  surface,
  onOpenResume,
  onJumpToSection,
}) => {
  const [centerVisual, setCenterVisual] = useState<'maths-brain' | 'doodle-brain' | 'heart'>('maths-brain');
  const [activeNodeId, setActiveNodeId] = useState<OrbitPillarId>('data');
  const [isPaused, setIsPaused] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [inputValue, setInputValue] = useState('');
  const [reply, setReply] = useState<AssistantReply>(() => nodeToReply('data'));
  const [isCustomQuery, setIsCustomQuery] = useState(false);
  const timerRef = useRef<number | null>(null);

  const isSpace = surface === 'space';

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerReply = (nextReply: AssistantReply, custom: boolean) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setIsTyping(true);
    setIsCustomQuery(custom);
    timerRef.current = window.setTimeout(() => {
      setReply(nextReply);
      setIsTyping(false);
    }, 320);
  };

  const handleSelectOrbitNode = (id: OrbitPillarId, lockPause = true) => {
    setActiveNodeId(id);
    if (lockPause) setIsPaused(true);
    triggerReply(nodeToReply(id), false);
  };

  const handleHoverNode = (id: OrbitPillarId) => {
    setIsPaused(true);
    if (id !== activeNodeId || isCustomQuery) {
      setActiveNodeId(id);
      setIsCustomQuery(false);
      setReply(nodeToReply(id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setIsPaused(true);
    triggerReply(queryPortfolioIndex(trimmed), true);
    setInputValue('');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx * 5, y: ny * -5 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
    setIsPaused(false);
  };

  return (
    <section
      id="hero"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-6 pb-8"
    >
      {/* Left Column: Intro (status · headline · two sentences · two buttons · skills row) */}
      <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-4 lg:py-8">
        <div className="space-y-6">
          <p className="text-xs font-mono text-[#4A6FA5]">
            Open to Data &amp; AI roles · Toronto &amp; Remote · 2026
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] [text-wrap:balance]">
            Turning messy data into reliable ML and calm product decisions.
          </h1>

          <p
            className={`text-base sm:text-lg leading-relaxed max-w-xl ${
              isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/72'
            }`}
          >
            I’m Shruti Jain, a Data &amp; AI engineer blending statistical experimentation with production pipelines. From dbt warehouses to evaluated LLM retrieval, I build systems teams can trust.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onJumpToSection('projects', 'all')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSpace
                  ? 'border-white/20 hover:bg-white/10 text-[#FAF8F5]'
                  : 'border-[#141418]/18 hover:bg-[#141418]/5 text-[#141418]'
              }`}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>View résumé</span>
            </button>
          </div>
        </div>

        {/* Unboxed Skills Row */}
        <div
          className={`pt-6 border-t space-y-2 ${
            isSpace ? 'border-white/10' : 'border-[#141418]/10'
          }`}
        >
          <p className="text-xs font-mono opacity-60">Core focus</p>
          <p className="text-sm font-medium leading-relaxed">
            <span>Python</span>
            <span aria-hidden="true" className="mx-2 opacity-35">·</span>
            <span>SQL &amp; dbt</span>
            <span aria-hidden="true" className="mx-2 opacity-35">·</span>
            <span>Machine Learning</span>
            <span aria-hidden="true" className="mx-2 opacity-35">·</span>
            <span>Experimentation (P &lt; 0.05)</span>
            <span aria-hidden="true" className="mx-2 opacity-35">·</span>
            <span>LLM Evaluation</span>
          </p>
        </div>
      </div>

      {/* Right Column: Orbit-Powered "Ask Shruti" */}
      <div className="lg:col-span-6 flex items-stretch">
        <div
          className={`w-full rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors duration-200 ${
            isSpace
              ? 'bg-[#12121A] border-[#4A6FA5]/40'
              : 'bg-white border-[#4A6FA5]/30 shadow-sm'
          }`}
        >
          {/* Card Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold tracking-tight">Ask Shruti</h2>
              <p className="text-xs opacity-65">
                Pick an orbiting topic or ask a question below
              </p>
            </div>

            {/* Centerpiece Visual Switcher */}
            <div
              role="group"
              aria-label="Center orbital visual"
              className={`inline-flex items-center p-0.5 rounded-lg border text-xs ${
                isSpace
                  ? 'bg-white/5 border-white/15'
                  : 'bg-[#FAF8F5] border-[#141418]/10'
              }`}
            >
              <button
                type="button"
                onClick={() => setCenterVisual('maths-brain')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  centerVisual === 'maths-brain'
                    ? 'bg-[#EC4899] text-white'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                AI Brain
              </button>
              <button
                type="button"
                onClick={() => setCenterVisual('doodle-brain')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  centerVisual === 'doodle-brain'
                    ? 'bg-[#EC4899] text-white'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                Doodle
              </button>
              <button
                type="button"
                onClick={() => setCenterVisual('heart')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  centerVisual === 'heart'
                    ? 'bg-[#EC4899] text-white'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                P &lt; 0.05
              </button>
            </div>
          </div>

          {/* Interactive Orbit Stage */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`relative flex items-center justify-center py-2 ${
              isPaused ? 'orbit-paused' : ''
            }`}
          >
            <div
              className="relative w-[228px] h-[228px] sm:w-[252px] sm:h-[252px] flex items-center justify-center transition-transform duration-150 ease-out"
              style={{
                transform: `perspective(800px) rotateX(${parallax.y}deg) rotateY(${parallax.x}deg)`,
              }}
            >
              {/* Outer Ring */}
              <div
                className={`absolute inset-0 rounded-full border ${
                  isSpace ? 'border-[#4A6FA5]/45' : 'border-[#4A6FA5]/30'
                }`}
              >
                <div className="absolute inset-0 animate-orbit-reverse">
                  {HERO_ORBIT_NODES.filter((n) => n.ring === 'outer').map((node) => {
                    const rad = (node.angleDeg * Math.PI) / 180;
                    const x = 50 + 50 * Math.cos(rad);
                    const y = 50 + 50 * Math.sin(rad);
                    const isActive = !isCustomQuery && activeNodeId === node.id;

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onMouseEnter={() => handleHoverNode(node.id)}
                        onClick={() => handleSelectOrbitNode(node.id)}
                        style={{ left: `${x}%`, top: `${y}%` }}
                        aria-label={`Ask: ${node.question}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899] rounded-full"
                      >
                        <span
                          className={`animate-orbit-reverse-counter inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono font-semibold shadow-sm transition-colors whitespace-nowrap ${
                            isActive
                              ? 'bg-[#EC4899] text-white border-[#EC4899]'
                              : isSpace
                                ? 'bg-[#12121A] text-[#FAF8F5] border-white/20 hover:border-[#F7C5D8]'
                                : 'bg-white text-[#141418] border-[#141418]/15 hover:border-[#EC4899]'
                          }`}
                        >
                          {NODE_ICONS[node.id]}
                          <span>{node.shortLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Inner Ring */}
              <div
                className={`absolute inset-8 sm:inset-9 rounded-full border border-dashed ${
                  isSpace ? 'border-[#F7C5D8]/40' : 'border-[#EC4899]/35'
                }`}
              >
                <div className="absolute inset-0 animate-orbit">
                  {HERO_ORBIT_NODES.filter((n) => n.ring === 'inner').map((node) => {
                    const rad = (node.angleDeg * Math.PI) / 180;
                    const x = 50 + 50 * Math.cos(rad);
                    const y = 50 + 50 * Math.sin(rad);
                    const isActive = !isCustomQuery && activeNodeId === node.id;

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onMouseEnter={() => handleHoverNode(node.id)}
                        onClick={() => handleSelectOrbitNode(node.id)}
                        style={{ left: `${x}%`, top: `${y}%` }}
                        aria-label={`Ask: ${node.question}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899] rounded-full"
                      >
                        <span
                          className={`animate-orbit-counter inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono font-semibold shadow-sm transition-colors whitespace-nowrap ${
                            isActive
                              ? 'bg-[#EC4899] text-white border-[#EC4899]'
                              : isSpace
                                ? 'bg-[#12121A] text-[#FAF8F5] border-white/20 hover:border-[#F7C5D8]'
                                : 'bg-white text-[#141418] border-[#141418]/15 hover:border-[#EC4899]'
                          }`}
                        >
                          {NODE_ICONS[node.id]}
                          <span>{node.shortLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Centerpiece Visual */}
              <div
                className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 flex items-center justify-center shadow-sm transition-colors duration-200 ${
                  centerVisual === 'heart'
                    ? isSpace
                      ? 'bg-white border-[#F7C5D8]/60'
                      : 'bg-white border-[#EC4899]/40'
                    : isSpace
                      ? 'bg-[#FAF8F5] border-[#F7C5D8]/60'
                      : 'bg-[#FAF8F5] border-[#EC4899]/40'
                }`}
              >
                {centerVisual === 'maths-brain' && (
                  <ResilientImage
                    src="/src/assets/images/orbit_maths_ai_emblem_1797807269412.jpg"
                    alt="Maths and AI split-brain emblem with bell curve, sigma, and neural nodes"
                    className="w-full h-full flex items-center justify-center"
                    imgClassName="w-full h-full object-contain scale-[1.16]"
                    fallbackLabel="AI Brain"
                  />
                )}

                {centerVisual === 'doodle-brain' && (
                  <ResilientImage
                    src="/src/assets/images/orbit_brain_recolored_1797807270497.jpg"
                    alt="Recolored hand-drawn split-brain doodle matched to blush pink and slate blue palette"
                    className="w-full h-full flex items-center justify-center"
                    imgClassName="w-full h-full object-contain scale-[1.14]"
                    fallbackLabel="Brain Doodle"
                  />
                )}

                {centerVisual === 'heart' && (
                  <ResilientImage
                    src="/assets/aistudio/3c99eac9d5f63f4eac459239f5b831ee_2508b560.jpg"
                    alt="Scalloped pink heart displaying P < 0.05"
                    className="w-full h-full flex items-center justify-center p-1.5"
                    imgClassName="w-full h-full object-contain"
                    fallbackLabel="P < 0.05"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Direct Accessible Node Selector Row (4 Suggested Questions Mirror) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {HERO_ORBIT_NODES.map((node) => {
              const selected = !isCustomQuery && activeNodeId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectOrbitNode(node.id, true)}
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
                    selected
                      ? 'border-[#EC4899] bg-[#EC4899]/10 text-[#EC4899]'
                      : isSpace
                        ? 'border-white/10 hover:border-white/25 text-[#FAF8F5]/75'
                        : 'border-[#141418]/10 hover:border-[#141418]/25 text-[#141418]/75'
                  }`}
                >
                  {node.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Single Response Card (Live Chat Preview) */}
          <div
            className={`rounded-xl border p-4 space-y-2.5 min-h-[138px] flex flex-col justify-between transition-colors ${
              isSpace
                ? 'bg-[#0B0B10] border-white/10'
                : 'bg-[#FAF8F5] border-[#141418]/10'
            }`}
          >
            {isTyping ? (
              <div className="my-auto flex items-center gap-2 text-xs font-mono opacity-75">
                <span>Searching portfolio index</span>
                <span aria-hidden="true" className="text-[#EC4899]">···</span>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#4A6FA5] font-medium truncate">
                      {reply.sourceLabel}
                    </span>
                    {reply.metric && (
                      <span className="text-[#EC4899] font-semibold tabular-nums whitespace-nowrap">
                        {reply.metric}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold opacity-90">
                    “{reply.question}”
                  </p>
                  <p
                    className={`text-sm leading-relaxed ${
                      isSpace ? 'text-[#FAF8F5]/80' : 'text-[#141418]/75'
                    }`}
                  >
                    {reply.answer}
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onJumpToSection(reply.sectionId, reply.filterCategory)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC4899] hover:text-[#DB2777] transition-colors cursor-pointer"
                  >
                    <span>{reply.linkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Free-form Question Input + Send */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <label htmlFor="ask-shruti-input" className="sr-only">
              Ask a question about Shruti’s work
            </label>
            <input
              id="ask-shruti-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about dbt, churn ML, CUPED, or education..."
              className={`flex-1 min-w-0 px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-[#EC4899] transition-colors ${
                isSpace
                  ? 'bg-[#0B0B10] border-white/15 text-[#FAF8F5] placeholder:text-[#FAF8F5]/40'
                  : 'bg-[#FAF8F5] border-[#141418]/15 text-[#141418] placeholder:text-[#141418]/45'
              }`}
            />
            <button
              type="submit"
              aria-label="Send question"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Cpu,
  Database,
  FileText,
  Github,
  Linkedin,
  Send,
  Sigma,
} from 'lucide-react';
import {
  AssistantReply,
  CORE_FOCUS_SKILLS,
  CanvasSurface,
  CoreFocusSkill,
  HERO_ORBIT_NODES,
  OrbitPillarId,
  PROFILE_LINKS,
  ProjectCategory,
  STARTER_QUESTIONS,
  queryPortfolioIndex,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface OrbitAskHeroProps {
  surface: CanvasSurface;
  showStarterChips: boolean;
  onSetShowStarterChips: (show: boolean) => void;
  onOpenResume: () => void;
  onJumpToSection: (sectionId: string, filter?: ProjectCategory, highlightKeyword?: string) => void;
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
  showStarterChips,
  onSetShowStarterChips,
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
    }, 280);
  };

  const handleSelectOrbitNode = (id: OrbitPillarId, lockPause = true) => {
    setActiveNodeId(id);
    if (lockPause) setIsPaused(true);
    onSetShowStarterChips(false);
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

  const handleAskQuestion = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    setIsPaused(true);
    onSetShowStarterChips(false);
    triggerReply(queryPortfolioIndex(trimmed), true);
    setInputValue('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAskQuestion(inputValue);
  };

  const handleSkillClick = (skill: CoreFocusSkill) => {
    onJumpToSection('projects', skill.filter, skill.matchKeyword);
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

  // Seamless blending: multiply on cream dissolves light background; invert+hue-rotate+screen on space dissolves background while preserving pink & slate hues!
  const emblemBlendClass = isSpace
    ? 'mix-blend-screen [filter:invert(0.93)_hue-rotate(180deg)_saturate(1.2)_contrast(1.08)]'
    : 'mix-blend-multiply';

  return (
    <section
      id="hero"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-stretch pt-4 pb-5"
    >
      {/* Left Column: Intro */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-6 flex flex-col justify-between gap-6 py-2 lg:py-4"
      >
        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="text-xs font-mono text-[#4A6FA5]"
          >
            Open to Data &amp; AI roles · Toronto &amp; Remote · 2026
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight leading-[1.09] [text-wrap:balance]"
          >
            Turning messy data into reliable ML and calm product decisions.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className={`text-sm sm:text-base leading-relaxed max-w-xl ${
              isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/72'
            }`}
          >
            I’m Shruti Jain, a Data &amp; AI engineer blending statistical experimentation with production pipelines. From dbt warehouses to evaluated LLM retrieval, I build systems teams can trust.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.28 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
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
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSpace
                  ? 'border-white/20 hover:bg-white/10 text-[#FAF8F5]'
                  : 'border-[#141418]/18 hover:bg-[#141418]/5 text-[#141418]'
              }`}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>View résumé</span>
            </button>
          </motion.div>

          {/* Placeholder-ready Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.36 }}
            className="flex flex-wrap items-center gap-5 pt-1 text-xs font-mono"
          >
            <a
              href={PROFILE_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 hover:text-[#EC4899] transition-colors ${
                isSpace ? 'text-[#FAF8F5]/70' : 'text-[#141418]/70'
              }`}
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 hover:text-[#EC4899] transition-colors ${
                isSpace ? 'text-[#FAF8F5]/70' : 'text-[#141418]/70'
              }`}
            >
              <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onSetShowStarterChips(true);
                const el = document.getElementById('ask-shruti-input') as HTMLInputElement | null;
                el?.focus();
              }}
              className={`inline-flex items-center gap-1.5 hover:text-[#EC4899] transition-colors cursor-pointer ${
                isSpace ? 'text-[#FAF8F5]/60' : 'text-[#141418]/60'
              }`}
            >
              <span>Quick search</span>
              <kbd
                className={`px-1.5 py-0.5 rounded border text-[10px] ${
                  isSpace ? 'border-white/20 bg-white/5' : 'border-[#141418]/15 bg-white'
                }`}
              >
                ⌘K
              </kbd>
            </button>
          </motion.div>
        </div>

        {/* Clickable Core Focus Skill Chips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.42 }}
          className={`pt-4 border-t space-y-2.5 ${
            isSpace ? 'border-white/10' : 'border-[#141418]/10'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-mono opacity-60">Core focus</p>
            <span className="text-[11px] font-mono opacity-50">Click to filter projects</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {CORE_FOCUS_SKILLS.map((skill) => (
              <button
                key={skill.id}
                type="button"
                onClick={() => handleSkillClick(skill)}
                className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-all duration-150 hover:border-[#EC4899] hover:text-[#EC4899] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSpace
                    ? 'bg-white/[0.03] border-white/12 text-[#FAF8F5]/85'
                    : 'bg-white border-[#141418]/12 text-[#141418]/85'
                }`}
              >
                {skill.label}
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Right Column: Orbit-Powered "Ask Shruti" */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-6 flex items-stretch"
      >
        <div
          className={`w-full rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors duration-200 ${
            isSpace
              ? 'bg-[#12121A] border-[#4A6FA5]/35'
              : 'bg-white border-[#4A6FA5]/25 shadow-sm'
          }`}
        >
          {/* Card Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold tracking-tight">Ask Shruti</h2>
              <p className="text-[11px] opacity-65">
                Hover to pause · Click a topic or type below
              </p>
            </div>

            {/* Centerpiece Visual Switcher */}
            <div
              role="group"
              aria-label="Center orbital visual"
              className={`inline-flex items-center p-0.5 rounded-lg border text-[11px] ${
                isSpace
                  ? 'bg-white/5 border-white/15'
                  : 'bg-[#FAF8F5] border-[#141418]/10'
              }`}
            >
              {(
                [
                  { id: 'maths-brain', label: 'AI Brain' },
                  { id: 'doodle-brain', label: 'Doodle' },
                  { id: 'heart', label: 'P < 0.05' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCenterVisual(opt.id)}
                  className={`px-2 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    centerVisual === opt.id
                      ? 'bg-[#EC4899] text-white'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Single-Ring Orbit Stage (4 pills evenly spaced 90° apart) */}
          <div
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={handleMouseLeave}
            className={`relative flex items-center justify-center py-2 ${
              isPaused ? 'orbit-paused' : ''
            }`}
          >
            <div
              className="relative w-[206px] h-[206px] sm:w-[224px] sm:h-[224px] flex items-center justify-center transition-transform duration-150 ease-out"
              style={{
                transform: `perspective(800px) rotateX(${parallax.y}deg) rotateY(${parallax.x}deg)`,
              }}
            >
              {/* Decorative Static Inner Ring */}
              <div
                aria-hidden="true"
                className={`absolute inset-7 rounded-full border border-dashed ${
                  isSpace ? 'border-[#F7C5D8]/22' : 'border-[#EC4899]/22'
                }`}
              />

              {/* Single Rotating Ring with 4 Nodes at 90° intervals */}
              <div
                className={`absolute inset-0 rounded-full border ${
                  isSpace ? 'border-[#4A6FA5]/40' : 'border-[#4A6FA5]/30'
                }`}
              >
                <div className="absolute inset-0 animate-orbit">
                  {HERO_ORBIT_NODES.map((node) => {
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
                          className={`animate-orbit-counter inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-mono font-semibold shadow-sm transition-colors whitespace-nowrap ${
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

              {/* Seamless Centerpiece Emblem (no white circle border in Space mode) */}
              <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center rounded-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={centerVisual}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.22 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    {centerVisual === 'maths-brain' && (
                      <ResilientImage
                        src="/src/assets/images/orbit_maths_ai_emblem_1797807269412.jpg"
                        alt="Maths and AI split-brain emblem with bell curve, sigma, and neural nodes"
                        className="w-full h-full flex items-center justify-center"
                        imgClassName={`w-full h-full object-contain scale-[1.18] ${emblemBlendClass}`}
                        fallbackLabel="AI Brain"
                      />
                    )}
                    {centerVisual === 'doodle-brain' && (
                      <ResilientImage
                        src="/src/assets/images/orbit_brain_recolored_1797807270497.jpg"
                        alt="Recolored hand-drawn split-brain doodle matched to blush pink and slate blue palette"
                        className="w-full h-full flex items-center justify-center"
                        imgClassName={`w-full h-full object-contain scale-[1.16] ${emblemBlendClass}`}
                        fallbackLabel="Brain Doodle"
                      />
                    )}
                    {centerVisual === 'heart' && (
                      <ResilientImage
                        src="/assets/aistudio/3c99eac9d5f63f4eac459239f5b831ee_2508b560.jpg"
                        alt="Scalloped pink heart displaying P < 0.05"
                        className="w-full h-full flex items-center justify-center p-1"
                        imgClassName={`w-full h-full object-contain ${emblemBlendClass}`}
                        fallbackLabel="P < 0.05"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Direct Accessible Node Selector Row */}
          <div className="grid grid-cols-4 gap-1.5">
            {HERO_ORBIT_NODES.map((node) => {
              const selected = !isCustomQuery && activeNodeId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectOrbitNode(node.id, true)}
                  className={`px-2 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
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

          {/* Single Response Card */}
          <div
            className={`rounded-xl border p-3.5 space-y-1.5 min-h-[110px] flex flex-col justify-between transition-colors ${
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
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${reply.sourceLabel}-${reply.question}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col justify-between gap-2 h-full"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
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
                      className={`text-xs sm:text-[13px] leading-relaxed ${
                        isSpace ? 'text-[#FAF8F5]/80' : 'text-[#141418]/75'
                      }`}
                    >
                      {reply.answer}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onJumpToSection(reply.sectionId, reply.filterCategory)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC4899] hover:text-[#DB2777] transition-colors cursor-pointer"
                    >
                      <span>{reply.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Starter Question Chips (revealed on focus / Cmd+K) */}
          <AnimatePresence>
            {showStarterChips && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap items-center gap-1.5 pb-1">
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleAskQuestion(q)}
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer ${
                        isSpace
                          ? 'bg-white/5 border-white/15 hover:border-[#EC4899] text-[#FAF8F5]/85'
                          : 'bg-[#FAF8F5] border-[#141418]/12 hover:border-[#EC4899] text-[#141418]/85'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Free-form Question Input + Send */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <label htmlFor="ask-shruti-input" className="sr-only">
              Ask a question about Shruti’s work
            </label>
            <input
              id="ask-shruti-input"
              type="text"
              value={inputValue}
              onFocus={() => onSetShowStarterChips(true)}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about dbt, churn ML, CUPED... (⌘K)"
              className={`flex-1 min-w-0 px-3 py-2 rounded-lg border text-sm focus:outline-none focus:border-[#EC4899] transition-colors ${
                isSpace
                  ? 'bg-[#0B0B10] border-white/15 text-[#FAF8F5] placeholder:text-[#FAF8F5]/40'
                  : 'bg-[#FAF8F5] border-[#141418]/15 text-[#141418] placeholder:text-[#141418]/45'
              }`}
            />
            <button
              type="submit"
              aria-label="Send question"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

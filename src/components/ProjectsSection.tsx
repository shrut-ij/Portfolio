import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import {
  CanvasSurface,
  PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { ProjectImpactChart } from './ProjectImpactChart';
import { CountUpMetric } from './CountUpMetric';

interface ProjectsSectionProps {
  surface: CanvasSurface;
  filter: ProjectCategory;
  highlightKeyword: string | null;
  highlighted: boolean;
  onFilterChange: (next: ProjectCategory) => void;
  onClearHighlight: () => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'data', label: 'Data' },
  { id: 'ml', label: 'ML' },
  { id: 'maths', label: 'Maths' },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  surface,
  filter,
  highlightKeyword,
  highlighted,
  onFilterChange,
  onClearHighlight,
}) => {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [hoverPos, setHoverPos] = useState<{ id: string; x: number; y: number } | null>(null);
  const isSpace = surface === 'space';

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const visibleProjects =
    showAll || filter !== 'all' || !!highlightKeyword
      ? filtered
      : filtered.slice(0, 3);

  const isSkillMatch = (project: PortfolioProject) => {
    if (!highlightKeyword) return false;
    const kw = highlightKeyword.toLowerCase();
    return (
      project.keywords.some((k) => k.toLowerCase().includes(kw)) ||
      project.stack.some((s) => s.toLowerCase().includes(kw))
    );
  };

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className={`py-14 border-t space-y-8 ${
        isSpace ? 'border-white/10' : 'border-[#141418]/10'
      } ${highlighted ? 'section-highlight' : ''}`}
    >
      {/* Header Row: Title + see all -> */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#4A6FA5]">01. Selected Work</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Projects</h2>
        </div>

        <button
          type="button"
          onClick={() => {
            onFilterChange('all');
            onClearHighlight();
            setShowAll((prev) => !prev);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-[#EC4899] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{showAll ? 'show featured' : 'see all'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Filter Bar with sliding layoutId pill */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className={`inline-flex items-center gap-1 p-1 rounded-lg border ${
            isSpace
              ? 'bg-[#12121A] border-white/10'
              : 'bg-white border-[#141418]/10'
          }`}
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onClearHighlight();
                  onFilterChange(tab.id);
                }}
                className={`relative px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-white'
                    : isSpace
                      ? 'text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
                      : 'text-[#141418]/70 hover:text-[#141418]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[#EC4899]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          {highlightKeyword && (
            <button
              type="button"
              onClick={onClearHighlight}
              className="inline-flex items-center gap-1 text-[#EC4899] hover:text-[#DB2777] font-semibold cursor-pointer"
            >
              <span>Skill: {highlightKeyword}</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
          <span className="opacity-60 tabular-nums">
            Showing {visibleProjects.length} of {filtered.length}
          </span>
        </div>
      </div>

      {/* 3-Column Project Grid with pointer-tracking hover highlight & -3px lift */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => {
            const matched = isSkillMatch(project);
            const isHovered = hoverPos?.id === project.id;

            return (
              <motion.button
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                type="button"
                onClick={() => setSelectedProject(project)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setHoverPos({
                    id: project.id,
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                  });
                }}
                onMouseLeave={() => setHoverPos(null)}
                className={`relative group text-left rounded-2xl border overflow-hidden flex flex-col transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899] ${
                  matched
                    ? 'border-[#EC4899] ring-2 ring-[#EC4899]/20'
                    : isSpace
                      ? 'bg-[#12121A] border-white/10 hover:border-[#EC4899]/45'
                      : 'bg-white border-[#141418]/10 hover:border-[#EC4899]/45'
                } ${isSpace ? 'bg-[#12121A]' : 'bg-white'}`}
              >
                {/* Subtle pointer-tracking radial spotlight */}
                {isHovered && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-150"
                    style={{
                      background: `radial-gradient(240px circle at ${hoverPos.x}px ${hoverPos.y}px, rgba(236,72,153,0.1), transparent 70%)`,
                    }}
                  />
                )}

                <div className="overflow-hidden border-b border-black/5">
                  <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                    <ProjectVisual type={project.visualType} surface={surface} />
                  </div>
                </div>

                <div className="relative z-20 p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono opacity-65 tabular-nums">
                      <span className="capitalize">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="text-lg font-bold tracking-tight group-hover:text-[#EC4899] transition-colors">
                      {project.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/70'
                      }`}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div
                    className={`pt-3 border-t flex items-center justify-between text-xs font-mono ${
                      isSpace ? 'border-white/10' : 'border-[#141418]/10'
                    }`}
                  >
                    <CountUpMetric
                      value={project.metricNumber}
                      prefix={project.metricPrefix}
                      suffix={project.metricSuffix}
                      decimals={project.metricDecimals}
                      className="font-semibold text-[#EC4899]"
                    />
                    <span className="opacity-65 group-hover:opacity-100">Read case</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Detail Modal with Interactive Before/After Chart & Repo/Demo Links */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#0B0B10]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-2xl rounded-2xl border overflow-hidden shadow-2xl max-h-[90vh] flex flex-col ${
                isSpace
                  ? 'bg-[#12121A] text-[#FAF8F5] border-white/15'
                  : 'bg-white text-[#141418] border-[#141418]/10'
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#141418]/85 text-white flex items-center justify-center hover:bg-[#EC4899] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
                <div className="space-y-1.5 pr-10">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono opacity-65 tabular-nums">
                    <span className="capitalize">{selectedProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#EC4899] font-semibold">
                      {selectedProject.metric}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Interactive Before/After Metric Chart */}
                <ProjectImpactChart
                  data={selectedProject.impactViz}
                  surface={surface}
                />

                <div className="space-y-3.5 text-sm leading-relaxed">
                  <div>
                    <p className="text-xs font-mono opacity-60 mb-1">Problem</p>
                    <p className={isSpace ? 'text-[#FAF8F5]/82' : 'text-[#141418]/82'}>
                      {selectedProject.problem}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-mono opacity-60 mb-1">Approach</p>
                    <p className={isSpace ? 'text-[#FAF8F5]/82' : 'text-[#141418]/82'}>
                      {selectedProject.approach}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-mono opacity-60 mb-1">Outcome</p>
                    <p className={isSpace ? 'text-[#FAF8F5]/82' : 'text-[#141418]/82'}>
                      {selectedProject.outcome}
                    </p>
                  </div>
                </div>

                <div
                  className={`pt-4 border-t flex flex-wrap items-center justify-between gap-4 ${
                    isSpace ? 'border-white/10' : 'border-[#141418]/10'
                  }`}
                >
                  <p className="text-xs font-mono opacity-70">
                    Stack: {selectedProject.stack.join(' · ')}
                  </p>
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors hover:border-[#EC4899] hover:text-[#EC4899] ${
                        isSpace ? 'border-white/15' : 'border-[#141418]/15'
                      }`}
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub Repo</span>
                    </a>
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

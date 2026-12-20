import React, { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  CanvasSurface,
  PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsSectionProps {
  surface: CanvasSurface;
  filter: ProjectCategory;
  onFilterChange: (next: ProjectCategory) => void;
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
  onFilterChange,
}) => {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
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
    showAll || filter !== 'all' ? filtered : filtered.slice(0, 3);

  return (
    <section
      id="projects"
      className={`py-14 border-t space-y-8 ${
        isSpace ? 'border-white/10' : 'border-[#141418]/10'
      }`}
    >
      {/* Header Row: Title + see all -> */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#4A6FA5]">04. Selected Work</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Projects</h2>
        </div>

        <button
          type="button"
          onClick={() => {
            onFilterChange('all');
            setShowAll((prev) => !prev);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-[#EC4899] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{showAll ? 'show featured' : 'see all'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Filter Bar: all · data · ML · maths */}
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
                onClick={() => onFilterChange(tab.id)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#EC4899] text-white'
                    : isSpace
                      ? 'text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
                      : 'text-[#141418]/70 hover:text-[#141418]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono opacity-60 tabular-nums">
          Showing {visibleProjects.length} of {filtered.length}
        </span>
      </div>

      {/* 3-Column Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelectedProject(project)}
            className={`group text-left rounded-2xl border overflow-hidden flex flex-col transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899] ${
              isSpace
                ? 'bg-[#12121A] border-white/10 hover:border-[#EC4899]/50'
                : 'bg-white border-[#141418]/10 hover:border-[#EC4899]/50'
            }`}
          >
            <div className="overflow-hidden border-b border-black/5">
              <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                <ProjectVisual type={project.visualType} surface={surface} />
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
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
                <span className="font-semibold text-[#EC4899] tabular-nums">
                  {project.metric}
                </span>
                <span className="opacity-65 group-hover:opacity-100">Read case</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-[#0B0B10]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl rounded-2xl border overflow-hidden shadow-2xl max-h-[88vh] flex flex-col ${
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

            <div className="shrink-0">
              <ProjectVisual type={selectedProject.visualType} surface={surface} />
            </div>

            <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono opacity-65 tabular-nums">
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

              <div className="space-y-4 text-sm leading-relaxed">
                <div>
                  <p className="text-xs font-mono opacity-60 mb-1">Problem</p>
                  <p className={isSpace ? 'text-[#FAF8F5]/80' : 'text-[#141418]/80'}>
                    {selectedProject.problem}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono opacity-60 mb-1">Approach</p>
                  <p className={isSpace ? 'text-[#FAF8F5]/80' : 'text-[#141418]/80'}>
                    {selectedProject.approach}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono opacity-60 mb-1">Outcome</p>
                  <p className={isSpace ? 'text-[#FAF8F5]/80' : 'text-[#141418]/80'}>
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              <div
                className={`pt-4 border-t text-xs font-mono opacity-75 ${
                  isSpace ? 'border-white/10' : 'border-[#141418]/10'
                }`}
              >
                Stack: {selectedProject.stack.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

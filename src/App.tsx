import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  CanvasSurface,
  NOW_ITEMS,
  ProjectCategory,
} from './data/portfolio';
import { OrbitAskHero } from './components/OrbitAskHero';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationTimeline } from './components/EducationTimeline';
import { ExperienceSection } from './components/ExperienceSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#blog', label: 'Blog' },
];

export default function App() {
  const [surface, setSurface] = useState<CanvasSurface>('cream');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const isSpace = surface === 'space';

  const handleJumpToSection = (sectionId: string, filter?: ProjectCategory) => {
    if (filter) {
      setProjectFilter(filter);
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFocusAskInput = () => {
    const hero = document.getElementById('hero');
    if (hero) hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      const input = document.getElementById('ask-shruti-input') as HTMLInputElement | null;
      input?.focus();
    }, 360);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isSpace ? 'bg-[#07070B] text-[#FAF8F5]' : 'bg-[#FAF8F5] text-[#141418]'
      }`}
    >
      {/* 1 · Header — Pinned on scroll, strictly 3 zones */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200 ${
          isSpace
            ? 'bg-[#07070B]/90 border-white/10'
            : 'bg-[#FAF8F5]/90 border-[#141418]/10'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#hero"
            className="text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
          >
            Shruti Jain
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`py-1 border-b-2 border-transparent hover:border-[#EC4899] transition-colors whitespace-nowrap shrink-0 ${
                  isSpace
                    ? 'text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
                    : 'text-[#141418]/72 hover:text-[#141418]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Contact me
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 pb-10">
        {/* 2 · Hero — Intro left + Orbit-powered Ask Shruti right */}
        <OrbitAskHero
          surface={surface}
          onOpenResume={() => setIsResumeOpen(true)}
          onJumpToSection={handleJumpToSection}
        />

        {/* 3 · Now Strip — learning · building · reading */}
        <section
          aria-label="Current focus"
          className={`my-6 py-4 border-y grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 text-sm ${
            isSpace ? 'border-white/10' : 'border-[#141418]/10'
          }`}
        >
          {NOW_ITEMS.map((item) => (
            <div key={item.label} className="flex items-baseline gap-2.5 min-w-0">
              <span className="font-mono text-xs font-semibold text-[#EC4899] shrink-0">
                {item.label}
              </span>
              <span className="opacity-80 truncate">{item.value}</span>
            </div>
          ))}
        </section>

        {/* 4 · Projects (right after the hero) */}
        <ProjectsSection
          surface={surface}
          filter={projectFilter}
          onFilterChange={setProjectFilter}
        />

        {/* 5 · Education (3-node orbital timeline + detail bar) */}
        <EducationTimeline surface={surface} />

        {/* 6 · Experience (role cards: dates left, details right) */}
        <ExperienceSection surface={surface} />

        {/* 7 · How This Site Works (Content · Site · Search index · Assistant) */}
        <HowItWorksSection
          surface={surface}
          onFocusAskInput={handleFocusAskInput}
        />

        {/* 8 · Blog (3 latest posts list: title left, date right) */}
        <BlogSection surface={surface} />

        {/* 9 · Contact (heading + email + résumé | form) */}
        <ContactSection
          surface={surface}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      </main>

      {/* 10 · Footer — copyright left, short note + quiet surface toggle right */}
      <footer
        className={`border-t py-8 text-xs ${
          isSpace
            ? 'border-white/10 text-[#FAF8F5]/65'
            : 'border-[#141418]/10 text-[#141418]/65'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <span>© 2026 Shruti Jain · Built with React &amp; TypeScript</span>

          <div className="flex items-center gap-5">
            <span className="hidden sm:inline font-mono">
              Powered by a client-side portfolio search index
            </span>
            <button
              type="button"
              onClick={() => setSurface(isSpace ? 'cream' : 'space')}
              aria-label={`Switch to ${isSpace ? 'cream' : 'space'} background`}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSpace
                  ? 'border-white/15 hover:bg-white/10'
                  : 'border-[#141418]/15 hover:bg-[#141418]/5'
              }`}
            >
              {isSpace ? (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Cream</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Space</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      <ResumeModal
        isOpen={isResumeOpen}
        surface={surface}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  CanvasSurface,
  NOW_ITEMS,
  PROFILE_LINKS,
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
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'education', href: '#education', label: 'Education' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'how-it-works', href: '#how-it-works', label: 'How It Works' },
  { id: 'blog', href: '#blog', label: 'Blog' },
];

export default function App() {
  const [surface, setSurface] = useState<CanvasSurface>('cream');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [skillHighlight, setSkillHighlight] = useState<string | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('projects');
  const [highlightedSectionId, setHighlightedSectionId] = useState<string | null>(null);
  const [showStarterChips, setShowStarterChips] = useState(false);
  const highlightTimerRef = useRef<number | null>(null);

  const isSpace = surface === 'space';

  // Top #EC4899 scroll-progress hairline
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Track active nav section on scroll
  useEffect(() => {
    const ids = [...NAV_LINKS.map((l) => l.id), 'contact'];
    const handleScroll = () => {
      const marker = window.scrollY + 140;
      let current = 'projects';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFocusAskInput = useCallback(() => {
    const hero = document.getElementById('hero');
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setShowStarterChips(true);
    window.setTimeout(() => {
      const input = document.getElementById('ask-shruti-input') as HTMLInputElement | null;
      input?.focus({ preventScroll: true });
    }, 280);
  }, []);

  // Cmd/Ctrl + K opens/focuses Ask Shruti with clickable starter question chips
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        handleFocusAskInput();
      } else if (e.key === 'Escape') {
        setShowStarterChips(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleFocusAskInput]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const handleJumpToSection = (
    sectionId: string,
    filter?: ProjectCategory,
    highlightKeyword?: string
  ) => {
    if (filter) {
      setProjectFilter(filter);
    }
    if (highlightKeyword !== undefined) {
      setSkillHighlight(highlightKeyword);
    }
    setIsMobileMenuOpen(false);

    // Wait a tick so any filter layout updates settle before scrolling
    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 78;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        setActiveSectionId(sectionId);
        setHighlightedSectionId(sectionId);
        if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
        highlightTimerRef.current = window.setTimeout(() => {
          setHighlightedSectionId(null);
        }, 1500);
      }
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen transition-colors duration-200 ${
          isSpace ? 'bg-[#07070B] text-[#FAF8F5]' : 'bg-[#FAF8F5] text-[#141418]'
        }`}
      >
        {/* Top #EC4899 Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#EC4899] origin-left z-50 pointer-events-none"
        />

        {/* Pinned Header with layoutId active indicator, Space/Cream icon pill & mobile hamburger */}
        <header
          className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200 ${
            isSpace
              ? 'bg-[#07070B]/92 border-white/10'
              : 'bg-[#FAF8F5]/92 border-[#141418]/10'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
            >
              Shruti Jain
            </a>

            {/* Zone 2: Desktop Single-line Nav Links with sliding layoutId indicator */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 text-sm font-medium"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSectionId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleJumpToSection(link.id);
                    }}
                    className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? isSpace
                          ? 'text-[#FAF8F5] font-semibold'
                          : 'text-[#141418] font-semibold'
                        : isSpace
                          ? 'text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
                          : 'text-[#141418]/70 hover:text-[#141418]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#EC4899]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Clean Space/Cream icon pill + Contact action + Mobile Hamburger */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSurface(isSpace ? 'cream' : 'space')}
                aria-label={`Switch to ${isSpace ? 'Cream' : 'Space'} mode`}
                title={`Switch to ${isSpace ? 'Cream' : 'Space'} mode`}
                className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer ${
                  isSpace
                    ? 'border-white/15 bg-white/5 hover:border-[#EC4899] text-[#F7C5D8]'
                    : 'border-[#141418]/12 bg-white hover:border-[#EC4899] text-[#141418]'
                }`}
              >
                {isSpace ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleJumpToSection('contact');
                }}
                className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#EC4899] hover:bg-[#DB2777] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Contact me
              </a>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${
                  isSpace
                    ? 'border-white/15 hover:bg-white/10'
                    : 'border-[#141418]/15 hover:bg-[#141418]/5'
                }`}
              >
                {isMobileMenuOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Hamburger Menu Drawer (< md) */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={`md:hidden overflow-hidden border-t ${
                  isSpace
                    ? 'bg-[#0C0C12] border-white/10'
                    : 'bg-[#FAF8F5] border-[#141418]/10'
                }`}
              >
                <nav
                  aria-label="Mobile navigation"
                  className="px-4 py-4 flex flex-col gap-1"
                >
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSectionId === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleJumpToSection(link.id);
                        }}
                        className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#EC4899]/12 text-[#EC4899] font-semibold'
                            : isSpace
                              ? 'text-[#FAF8F5]/85 hover:bg-white/5'
                              : 'text-[#141418]/85 hover:bg-[#141418]/5'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}

                  <div
                    className={`mt-2 pt-3 border-t flex flex-wrap items-center justify-between gap-3 px-3 ${
                      isSpace ? 'border-white/10' : 'border-[#141418]/10'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsResumeOpen(true);
                      }}
                      className="text-sm font-semibold hover:text-[#EC4899] cursor-pointer"
                    >
                      View résumé
                    </button>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        handleJumpToSection('contact');
                      }}
                      className="px-4 py-2 rounded-lg bg-[#EC4899] text-white text-xs font-semibold"
                    >
                      Contact me
                    </a>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-8 pb-10">
          {/* Hero — Intro left + Orbit-powered Ask Shruti right */}
          <OrbitAskHero
            surface={surface}
            showStarterChips={showStarterChips}
            onSetShowStarterChips={setShowStarterChips}
            onOpenResume={() => setIsResumeOpen(true)}
            onJumpToSection={handleJumpToSection}
          />

          {/* Current focus strip — unwrapped cleanly on desktop & mobile */}
          <section
            aria-label="Current focus"
            className={`my-4 py-4 border-y grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 text-sm ${
              isSpace ? 'border-white/10' : 'border-[#141418]/10'
            }`}
          >
            {NOW_ITEMS.map((item) => (
              <div key={item.label} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                <span className="font-mono text-xs font-semibold text-[#EC4899] shrink-0">
                  {item.label}
                </span>
                <span className="opacity-80 leading-snug">{item.value}</span>
              </div>
            ))}
          </section>

          {/* 01 · Projects */}
          <ProjectsSection
            surface={surface}
            filter={projectFilter}
            highlightKeyword={skillHighlight}
            highlighted={highlightedSectionId === 'projects'}
            onFilterChange={setProjectFilter}
            onClearHighlight={() => setSkillHighlight(null)}
          />

          {/* 02 · Education */}
          <EducationTimeline
            surface={surface}
            highlighted={highlightedSectionId === 'education'}
          />

          {/* 03 · Experience */}
          <ExperienceSection
            surface={surface}
            highlighted={highlightedSectionId === 'experience'}
          />

          {/* 04 · How This Site Works */}
          <HowItWorksSection
            surface={surface}
            highlighted={highlightedSectionId === 'how-it-works'}
            onFocusAskInput={handleFocusAskInput}
          />

          {/* 05 · Blog */}
          <BlogSection
            surface={surface}
            highlighted={highlightedSectionId === 'blog'}
          />

          {/* 06 · Contact */}
          <ContactSection
            surface={surface}
            highlighted={highlightedSectionId === 'contact'}
            onOpenResume={() => setIsResumeOpen(true)}
          />
        </main>

        {/* Footer with GitHub, LinkedIn, and Email */}
        <footer
          className={`border-t py-8 text-xs ${
            isSpace
              ? 'border-white/10 text-[#FAF8F5]/65'
              : 'border-[#141418]/10 text-[#141418]/65'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-4">
            <span>© 2026 Shruti Jain · Built with React &amp; TypeScript</span>

            <div className="flex flex-wrap items-center gap-5 font-mono">
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#EC4899] transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#EC4899] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE_LINKS.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#EC4899] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </footer>

        <ResumeModal
          isOpen={isResumeOpen}
          surface={surface}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

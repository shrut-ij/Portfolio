import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { BLOG_POSTS, BlogPost, CanvasSurface } from '../data/portfolio';

interface BlogSectionProps {
  surface: CanvasSurface;
  highlighted: boolean;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ surface, highlighted }) => {
  const [showAll, setShowAll] = useState(false);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const isSpace = surface === 'space';

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost]);

  const visiblePosts = showAll ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.featured);

  return (
    <motion.section
      id="blog"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className={`py-14 border-t space-y-8 ${
        isSpace ? 'border-white/10' : 'border-[#141418]/10'
      } ${highlighted ? 'section-highlight' : ''}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#4A6FA5]">05. Writing &amp; Notes</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Blog</h2>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-[#EC4899] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{showAll ? 'show latest 3' : 'see all'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Blog List with AnimatePresence expansion */}
      <div
        className={`rounded-2xl border divide-y overflow-hidden ${
          isSpace
            ? 'bg-[#12121A] border-white/10 divide-white/10'
            : 'bg-white border-[#141418]/10 divide-[#141418]/10'
        }`}
      >
        <AnimatePresence initial={false}>
          {visiblePosts.map((post) => (
            <motion.button
              key={post.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              type="button"
              onClick={() => setActivePost(post)}
              className={`group w-full text-left px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 transition-colors cursor-pointer ${
                isSpace ? 'hover:bg-white/[0.03]' : 'hover:bg-[#FAF8F5]'
              }`}
            >
              <div className="min-w-0">
                <h3 className="text-base font-semibold tracking-tight group-hover:text-[#EC4899] transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs opacity-65 mt-1 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono opacity-65 tabular-nums whitespace-nowrap shrink-0">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.date}</span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePost.title}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 bg-[#0B0B10]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-2xl rounded-2xl border p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto space-y-6 ${
                isSpace
                  ? 'bg-[#12121A] text-[#FAF8F5] border-white/15'
                  : 'bg-white text-[#141418] border-[#141418]/10'
              }`}
            >
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#141418]/85 text-white flex items-center justify-center hover:bg-[#EC4899] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="space-y-2 pr-10">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono opacity-65 tabular-nums">
                  <span>{activePost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePost.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePost.readTime}</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight leading-snug">
                  {activePost.title}
                </h3>
              </div>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed">
                {activePost.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={isSpace ? 'text-[#FAF8F5]/82' : 'text-[#141418]/82'}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

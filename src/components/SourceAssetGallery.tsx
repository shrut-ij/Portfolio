import React, { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { CanvasSurface, SOURCE_ASSETS, SourceAsset } from '../data/concepts';
import { ResilientImage } from './ResilientImage';

interface SourceAssetGalleryProps {
  surface: CanvasSurface;
}

export const SourceAssetGallery: React.FC<SourceAssetGalleryProps> = ({ surface }) => {
  const [selectedAsset, setSelectedAsset] = useState<SourceAsset | null>(null);
  const isSpace = surface === 'space';

  useEffect(() => {
    if (!selectedAsset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAsset(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAsset]);

  return (
    <section
      id="assets"
      className={`py-14 border-t ${
        isSpace ? 'border-white/10' : 'border-[#141418]/10'
      }`}
    >
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-[#4A6FA5]">
              03. Source Assets &amp; Motif Mapping
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance]">
              Your attached illustrations &amp; sticker assets in context
            </h2>
          </div>
          <p
            className={`text-sm max-w-md ${
              isSpace ? 'text-[#FAF8F5]/70' : 'text-[#141418]/70'
            }`}
          >
            Click any reference card to inspect the original image and see which motifs feed each interactive hero.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOURCE_ASSETS.map((asset) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => setSelectedAsset(asset)}
              className={`group text-left rounded-2xl border overflow-hidden flex flex-col transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899] ${
                isSpace
                  ? 'bg-[#13131B] border-white/10 hover:border-[#F7C5D8]/50'
                  : 'bg-white border-[#141418]/10 hover:border-[#EC4899]/50'
              }`}
            >
              <div className="relative w-full aspect-[4/4] bg-[#FAF8F5] overflow-hidden">
                <ResilientImage
                  src={asset.src}
                  alt={asset.title}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackLabel={asset.shortLabel}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#141418]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold tracking-tight">{asset.title}</h3>
                  <p className="mt-1.5 text-xs font-mono opacity-65 tabular-nums">
                    {asset.dimensions} · {asset.usedIn}
                  </p>
                </div>
                <p className="text-xs opacity-75 leading-relaxed pt-2">
                  {asset.motifs.join(' · ')}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAsset.title}
          onClick={() => setSelectedAsset(null)}
          className="fixed inset-0 z-50 bg-[#0B0B10]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl bg-[#FAF8F5] text-[#141418] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setSelectedAsset(null)}
              aria-label="Close asset preview"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#141418] text-white flex items-center justify-center hover:bg-[#EC4899] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="md:col-span-7 bg-white flex items-center justify-center p-6 min-h-[320px] max-h-[75vh]">
              <ResilientImage
                src={selectedAsset.src}
                alt={selectedAsset.title}
                className="w-full h-full max-h-[65vh]"
                imgClassName="w-full h-full max-h-[65vh] object-contain"
                fallbackLabel={selectedAsset.shortLabel}
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-[#141418]/10">
              <div className="space-y-4">
                <p className="text-xs font-mono text-[#EC4899] font-semibold">
                  Source Reference · {selectedAsset.dimensions}
                </p>
                <h3 className="text-xl font-bold tracking-tight">{selectedAsset.title}</h3>
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-mono opacity-60">Extracted Visual Motifs</p>
                  <ul className="space-y-1.5 text-sm">
                    {selectedAsset.motifs.map((m) => (
                      <li key={m} className="flex items-start gap-2">
                        <span className="text-[#EC4899] font-mono">·</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#141418]/10 text-xs font-mono opacity-75">
                Applied in: {selectedAsset.usedIn}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

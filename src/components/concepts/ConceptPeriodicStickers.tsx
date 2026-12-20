import React, { useRef, useState } from 'react';
import { RotateCcw, Stamp, X } from 'lucide-react';
import {
  CanvasSurface,
  PERIODIC_TILES,
  STICKER_CROPS,
  StickerCropSpec,
} from '../../data/concepts';
import { CroppedSticker } from '../ResilientImage';

interface ConceptPeriodicStickersProps {
  surface: CanvasSurface;
}

interface PlacedSticker {
  uid: string;
  specKey: string;
  xPct: number;
  yPct: number;
  rotation: number;
}

const TRAY_STICKER_KEYS = [
  'pValueHeart',
  'discoPlanet',
  'prettyPython',
  'pinkLaptop',
  'barbieEngineer',
] as const;

export const ConceptPeriodicStickers: React.FC<ConceptPeriodicStickersProps> = ({
  surface,
}) => {
  const [flippedTiles, setFlippedTiles] = useState<Record<string, boolean>>({});
  const [placedStickers, setPlacedStickers] = useState<PlacedSticker[]>([]);
  const [draggingUid, setDraggingUid] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const isSpace = surface === 'space';

  const toggleTile = (symbol: string) => {
    setFlippedTiles((prev) => ({ ...prev, [symbol]: !prev[symbol] }));
  };

  const stampSticker = (specKey: string, xPct?: number, yPct?: number) => {
    const count = placedStickers.length;
    const defaultX = 62 + ((count * 9) % 24);
    const defaultY = 24 + ((count * 14) % 44);
    const rot = ((count % 5) - 2) * 4;

    setPlacedStickers((prev) => [
      ...prev,
      {
        uid: `${specKey}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        specKey,
        xPct: xPct ?? defaultX,
        yPct: yPct ?? defaultY,
        rotation: rot,
      },
    ]);
  };

  const handleCanvasDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const specKey = e.dataTransfer.getData('text/sticker-key');
    if (!specKey || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const xPct = Math.min(88, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(82, Math.max(12, ((e.clientY - rect.top) / rect.height) * 100));
    stampSticker(specKey, xPct, yPct);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingUid || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const xPct = Math.min(90, Math.max(6, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(86, Math.max(10, ((e.clientY - rect.top) / rect.height) * 100));
    setPlacedStickers((prev) =>
      prev.map((s) => (s.uid === draggingUid ? { ...s, xPct, yPct } : s))
    );
  };

  const handlePointerUp = () => {
    setDraggingUid(null);
  };

  return (
    <div
      ref={canvasRef}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleCanvasDrop}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`relative overflow-hidden rounded-2xl border min-h-[540px] flex flex-col justify-between transition-colors duration-200 ${
        isSpace
          ? 'bg-[#0B0B10] text-[#FAF8F5] border-white/10 dot-grid-space'
          : 'bg-[#FAF8F5] text-[#141418] border-[#141418]/10 dot-grid-cream'
      }`}
    >
      {/* Clean Hero Content Occupying Upper-Left & Leaving 80%+ Open Whitespace */}
      <div className="relative z-10 px-6 sm:px-10 pt-10 pb-6 max-w-4xl space-y-8">
        <div className="space-y-4">
          <p className="text-xs font-mono text-[#4A6FA5]">
            Periodic Elements · Click any tile to flip · Stamp stickers onto canvas
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] [text-wrap:balance]">
            Periodic discipline meets customizable personality.
          </h2>
          <p
            className={`text-base leading-relaxed max-w-xl ${
              isSpace ? 'text-[#FAF8F5]/75' : 'text-[#141418]/70'
            }`}
          >
            The canvas loads spotless by default. Hover or click an element tile to inspect credentials, or drag stickers from the corner drawer to personalize the workspace.
          </p>
        </div>

        {/* 4 Interactive Periodic Table Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl">
          {PERIODIC_TILES.map((tile) => {
            const isFlipped = !!flippedTiles[tile.symbol];
            return (
              <button
                key={tile.symbol}
                type="button"
                onClick={() => toggleTile(tile.symbol)}
                aria-pressed={isFlipped}
                className={`group text-left rounded-xl border p-4 min-h-[132px] flex flex-col justify-between transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899] ${
                  isFlipped
                    ? 'bg-[#EC4899] text-white border-[#EC4899]'
                    : isSpace
                      ? 'bg-[#13131B]/95 border-white/15 hover:border-[#F7C5D8]'
                      : 'bg-white/95 border-[#141418]/12 hover:border-[#EC4899]'
                }`}
              >
                {!isFlipped ? (
                  <>
                    <div className="flex items-center justify-between font-mono text-[11px] opacity-65 tabular-nums">
                      <span>{tile.atomicNumber}</span>
                      <span>{tile.weight}</span>
                    </div>
                    <div className="my-1">
                      <div className="text-2xl font-bold tracking-tight">{tile.symbol}</div>
                      <div className="text-xs font-medium opacity-80">{tile.name}</div>
                    </div>
                    <div className="text-[11px] font-mono text-[#4A6FA5] group-hover:text-[#EC4899] transition-colors">
                      Inspect details
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between font-mono text-[11px] opacity-90">
                      <span>{tile.symbol} · {tile.years}</span>
                    </div>
                    <p className="text-[11px] font-mono leading-snug opacity-95">
                      {tile.toolkit}
                    </p>
                    <p className="text-[11px] leading-tight opacity-90">
                      {tile.impact}
                    </p>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Placed Stickers Layer (Draggable across canvas) */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {placedStickers.map((item) => {
          const spec: StickerCropSpec | undefined = STICKER_CROPS[item.specKey];
          if (!spec) return null;
          const isSmall = item.specKey === 'pValueHeart' || item.specKey === 'discoPlanet';

          return (
            <div
              key={item.uid}
              onPointerDown={(e) => {
                e.stopPropagation();
                setDraggingUid(item.uid);
              }}
              style={{
                left: `${item.xPct}%`,
                top: `${item.yPct}%`,
                transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
              }}
              className="pointer-events-auto group absolute cursor-grab active:cursor-grabbing select-none"
            >
              <div className="relative p-1.5 rounded-xl bg-white shadow-md border border-black/10">
                <CroppedSticker
                  spec={spec}
                  className={isSmall ? 'w-20 sm:w-24' : 'w-28 sm:w-36'}
                  blendLight={false}
                />
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() =>
                    setPlacedStickers((prev) => prev.filter((s) => s.uid !== item.uid))
                  }
                  aria-label={`Remove ${spec.label} sticker`}
                  className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#141418] text-white flex items-center justify-center shadow transition-opacity cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Corner Docked Sticker Tray */}
      <div className="relative z-30 flex flex-wrap items-end justify-between gap-4 px-6 sm:px-10 pb-6 pt-4">
        <div className="text-xs font-mono opacity-65">
          {placedStickers.length === 0
            ? 'Canvas clean · Drag or click a sticker to stamp'
            : `${placedStickers.length} sticker${placedStickers.length === 1 ? '' : 's'} placed · Drag to reposition`}
        </div>

        <div
          className={`flex flex-wrap items-center gap-2 p-2 rounded-xl border backdrop-blur-md ${
            isSpace
              ? 'bg-[#13131B]/90 border-white/15'
              : 'bg-white/90 border-[#141418]/12 shadow-sm'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 px-2 text-xs font-mono opacity-70">
            <Stamp className="w-3.5 h-3.5 text-[#EC4899]" aria-hidden="true" />
            <span>Sticker Tray</span>
          </span>

          {TRAY_STICKER_KEYS.map((key) => {
            const spec = STICKER_CROPS[key];
            return (
              <button
                key={key}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/sticker-key', key);
                }}
                onClick={() => stampSticker(key)}
                title={`Click or drag to place "${spec.label}"`}
                aria-label={`Place ${spec.label} sticker`}
                className="p-1 rounded-lg bg-white border border-black/10 hover:border-[#EC4899] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
              >
                <CroppedSticker spec={spec} className="w-10 h-8" blendLight={false} />
              </button>
            );
          })}

          {placedStickers.length > 0 && (
            <button
              type="button"
              onClick={() => setPlacedStickers([])}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSpace
                  ? 'hover:bg-white/10 text-[#FAF8F5]/80'
                  : 'hover:bg-[#141418]/5 text-[#141418]/80'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

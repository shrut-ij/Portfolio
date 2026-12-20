import React, { useState } from 'react';
import { Code2, Cpu, Database, Heart } from 'lucide-react';
import { CanvasSurface, ORBIT_NODES, OrbitNode } from '../../data/concepts';
import { ResilientImage } from '../ResilientImage';

interface ConceptOrbitingAtomProps {
  surface: CanvasSurface;
}

const NODE_ICONS: Record<string, React.ReactNode> = {
  python: <Code2 className="w-4 h-4" aria-hidden="true" />,
  stats: <Heart className="w-4 h-4" aria-hidden="true" />,
  ai: <Cpu className="w-4 h-4" aria-hidden="true" />,
  pipelines: <Database className="w-4 h-4" aria-hidden="true" />,
};

export const ConceptOrbitingAtom: React.FC<ConceptOrbitingAtomProps> = ({ surface }) => {
  const [centerVisual, setCenterVisual] = useState<'avatar' | 'planet'>('planet');
  const [activeNodeId, setActiveNodeId] = useState<string>('ai');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const isSpace = surface === 'space';

  const activeNode: OrbitNode =
    ORBIT_NODES.find((n) => n.id === activeNodeId) || ORBIT_NODES[0];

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
    <div
      className={`rounded-2xl border transition-colors duration-200 ${
        isSpace
          ? 'bg-[#0B0B10] text-[#FAF8F5] border-white/10'
          : 'bg-[#FAF8F5] text-[#141418] border-[#141418]/10'
      }`}
    >
      {/* Top Toolbar Inside Stage */}
      <div
        className={`flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 py-5 border-b ${
          isSpace ? 'border-white/10' : 'border-[#141418]/10'
        }`}
      >
        <div className="text-xs font-mono opacity-75">
          Hover or select any orbital node to pause rotation and inspect impact
        </div>

        <div
          role="group"
          aria-label="Center orbital emblem"
          className={`inline-flex items-center p-1 rounded-lg border ${
            isSpace ? 'bg-white/5 border-white/10' : 'bg-[#141418]/5 border-[#141418]/10'
          }`}
        >
          <button
            type="button"
            onClick={() => setCenterVisual('planet')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              centerVisual === 'planet'
                ? 'bg-[#EC4899] text-white'
                : 'opacity-75 hover:opacity-100'
            }`}
          >
            Disco Planet
          </button>
          <button
            type="button"
            onClick={() => setCenterVisual('avatar')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              centerVisual === 'avatar'
                ? 'bg-[#EC4899] text-white'
                : 'opacity-75 hover:opacity-100'
            }`}
          >
            Engineer Avatar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-6 sm:px-10 py-10 lg:py-12">
        {/* Left: Orbital Atom Stage */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`lg:col-span-7 flex items-center justify-center py-6 ${
            isPaused ? 'orbit-paused' : ''
          }`}
        >
          <div
            className="relative w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] flex items-center justify-center transition-transform duration-150 ease-out"
            style={{
              transform: `perspective(900px) rotateX(${parallax.y}deg) rotateY(${parallax.x}deg)`,
            }}
          >
            {/* Outer Orbital Ring */}
            <div
              className={`absolute inset-0 rounded-full border ${
                isSpace ? 'border-[#4A6FA5]/40' : 'border-[#4A6FA5]/30'
              }`}
            >
              <div className="absolute inset-0 animate-orbit-reverse">
                {ORBIT_NODES.filter((n) => n.ring === 'outer').map((node) => {
                  const rad = (node.angleDeg * Math.PI) / 180;
                  const pctX = 50 + 50 * Math.cos(rad);
                  const pctY = 50 + 50 * Math.sin(rad);
                  const isSelected = activeNode.id === node.id;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => {
                        setIsPaused(true);
                        setActiveNodeId(node.id);
                      }}
                      onClick={() => {
                        setActiveNodeId(node.id);
                        setIsPaused((p) => (activeNode.id === node.id ? !p : true));
                      }}
                      style={{ left: `${pctX}%`, top: `${pctY}%` }}
                      className="-translate-x-1/2 -translate-y-1/2 absolute cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899]"
                      aria-label={`Inspect ${node.label}`}
                    >
                      <span
                        className={`animate-orbit-reverse-counter inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-mono font-semibold shadow-sm transition-all duration-200 whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#EC4899] text-white border-[#EC4899] scale-105'
                            : isSpace
                              ? 'bg-[#13131B] text-[#FAF8F5] border-white/20 hover:border-[#F7C5D8]'
                              : 'bg-white text-[#141418] border-[#141418]/15 hover:border-[#EC4899]'
                        }`}
                      >
                        {NODE_ICONS[node.id]}
                        <span>{node.shortTag}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inner Orbital Ring */}
            <div
              className={`absolute inset-10 sm:inset-12 rounded-full border border-dashed ${
                isSpace ? 'border-[#F7C5D8]/35' : 'border-[#EC4899]/30'
              }`}
            >
              <div className="absolute inset-0 animate-orbit">
                {ORBIT_NODES.filter((n) => n.ring === 'inner').map((node) => {
                  const rad = (node.angleDeg * Math.PI) / 180;
                  const pctX = 50 + 50 * Math.cos(rad);
                  const pctY = 50 + 50 * Math.sin(rad);
                  const isSelected = activeNode.id === node.id;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => {
                        setIsPaused(true);
                        setActiveNodeId(node.id);
                      }}
                      onClick={() => {
                        setActiveNodeId(node.id);
                        setIsPaused((p) => (activeNode.id === node.id ? !p : true));
                      }}
                      style={{ left: `${pctX}%`, top: `${pctY}%` }}
                      className="-translate-x-1/2 -translate-y-1/2 absolute cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899]"
                      aria-label={`Inspect ${node.label}`}
                    >
                      <span
                        className={`animate-orbit-counter inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-mono font-semibold shadow-sm transition-all duration-200 whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#EC4899] text-white border-[#EC4899] scale-105'
                            : isSpace
                              ? 'bg-[#13131B] text-[#FAF8F5] border-white/20 hover:border-[#F7C5D8]'
                              : 'bg-white text-[#141418] border-[#141418]/15 hover:border-[#EC4899]'
                        }`}
                      >
                        {NODE_ICONS[node.id]}
                        <span>{node.shortTag}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Central Portrait / Disco Engineer Planet */}
            <div
              className={`relative z-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 shadow-sm transition-all duration-200 ${
                isSpace ? 'border-[#F7C5D8]/60 bg-white' : 'border-[#EC4899]/40 bg-white'
              }`}
            >
              {centerVisual === 'planet' ? (
                <ResilientImage
                  src="/assets/aistudio/b3d88815dc8a690752d61c3c87e07ed2_f4ac6617.jpg"
                  alt="Disco pink ringed engineer planet surrounded by four-point stars"
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover object-center scale-110"
                  fallbackLabel="Engineer Planet"
                />
              ) : (
                <ResilientImage
                  src="/assets/aistudio/a7f834f87e5b83ccc6037e2f83d5c74d_4a8da7c0.jpg"
                  alt="Illustrated Data & AI engineer wearing an IT badge"
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover object-top scale-115"
                  fallbackLabel="Engineer Avatar"
                />
              )}
            </div>
          </div>
        </div>

        {/* Right: Single-Card Metric Preview (One Open Card at a Time) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#4A6FA5]">
              Single-Card Orbital Inspector
            </p>
            <h2 className="text-3xl font-bold tracking-tight [text-wrap:balance]">
              Four core pillars orbiting one engineering practice.
            </h2>
          </div>

          {/* Active Single Glassmorphic Card */}
          <div
            className={`rounded-2xl border p-6 backdrop-blur-md transition-all duration-200 space-y-4 ${
              isSpace
                ? 'bg-white/[0.06] border-white/15'
                : 'bg-white/85 border-[#141418]/10 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-[#EC4899] font-semibold">
                {activeNode.domain}
              </span>
              <span className="font-mono text-xs tabular-nums opacity-60">
                {activeNode.ring === 'inner' ? 'Inner Ring' : 'Outer Ring'}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-bold tracking-tight">{activeNode.label}</h3>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#EC4899]">
                {activeNode.metric}
              </p>
            </div>

            <p
              className={`text-sm leading-relaxed ${
                isSpace ? 'text-[#FAF8F5]/80' : 'text-[#141418]/75'
              }`}
            >
              {activeNode.detail}
            </p>
          </div>

          {/* Direct Node Selector Row (Accessible Keyboard & Mobile Navigation) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
            {ORBIT_NODES.map((node) => {
              const selected = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  className={`px-3 py-2 rounded-lg border text-left text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
                    selected
                      ? 'border-[#EC4899] bg-[#EC4899]/10 text-[#EC4899]'
                      : isSpace
                        ? 'border-white/10 hover:border-white/25 text-[#FAF8F5]/75'
                        : 'border-[#141418]/10 hover:border-[#141418]/25 text-[#141418]/75'
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

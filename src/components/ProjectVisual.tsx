import React from 'react';
import { CanvasSurface, PortfolioProject } from '../data/portfolio';

interface ProjectVisualProps {
  type: PortfolioProject['visualType'];
  surface: CanvasSurface;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ type, surface }) => {
  const isSpace = surface === 'space';
  const strokeMain = isSpace ? '#FAF8F5' : '#141418';
  const strokeMuted = isSpace ? 'rgba(250,248,245,0.2)' : 'rgba(20,20,24,0.16)';
  const bgClass = isSpace ? 'bg-[#171721]' : 'bg-[#F6F3EE]';

  return (
    <div className={`w-full aspect-[16/10] flex items-center justify-center p-5 ${bgClass}`}>
      {type === 'pipeline' && (
        <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
          <g stroke={strokeMuted} strokeWidth="1.5" fill="none">
            <path d="M52 38 C95 38, 95 70, 128 70" />
            <path d="M52 70 L128 70" />
            <path d="M52 102 C95 102, 95 70, 128 70" />
            <path d="M156 70 L216 70" />
          </g>
          <circle cx="44" cy="38" r="10" fill="#F7C5D8" stroke={strokeMain} strokeWidth="1.5" />
          <circle cx="44" cy="70" r="10" fill="#4A6FA5" />
          <circle cx="44" cy="102" r="10" fill="#F7C5D8" stroke={strokeMain} strokeWidth="1.5" />
          <rect x="128" y="48" width="44" height="44" rx="10" fill="#EC4899" />
          <circle cx="150" cy="70" r="7" fill="#FAF8F5" />
          <rect x="212" y="42" width="38" height="56" rx="8" fill="none" stroke={strokeMain} strokeWidth="1.75" />
          <line x1="222" y1="58" x2="240" y2="58" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="222" y1="70" x2="240" y2="70" stroke="#4A6FA5" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="222" y1="82" x2="234" y2="82" stroke={strokeMuted} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {type === 'forecast' && (
        <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
          <line x1="28" y1="112" x2="252" y2="112" stroke={strokeMuted} strokeWidth="1.25" />
          <path
            d="M28 96 L72 86 L116 90 L158 64 L202 48 L248 28 L248 112 L28 112 Z"
            fill="#F7C5D8"
            fillOpacity="0.28"
          />
          <polyline
            points="28,96 72,86 116,90 158,64 202,48 248,28"
            fill="none"
            stroke="#EC4899"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="28,100 72,96 116,94 158,84 202,78 248,68"
            fill="none"
            stroke="#4A6FA5"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <circle cx="158" cy="64" r="4.5" fill="#EC4899" />
          <circle cx="248" cy="28" r="5" fill="#EC4899" />
        </svg>
      )}

      {type === 'experiment' && (
        <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
          <line x1="24" y1="112" x2="256" y2="112" stroke={strokeMuted} strokeWidth="1.25" />
          <path
            d="M24 112 Q82 110, 114 48 Q140 8, 166 48 Q198 110, 256 112"
            fill="#F7C5D8"
            fillOpacity="0.25"
            stroke={strokeMain}
            strokeWidth="2"
          />
          <path
            d="M202 96 Q220 110, 256 112 L202 112 Z"
            fill="#EC4899"
            fillOpacity="0.7"
          />
          <line x1="140" y1="22" x2="140" y2="112" stroke="#4A6FA5" strokeWidth="1.25" strokeDasharray="4 4" />
          <line x1="202" y1="68" x2="202" y2="112" stroke="#EC4899" strokeWidth="2" />
          <circle cx="202" cy="94" r="4" fill="#EC4899" />
        </svg>
      )}

      {type === 'embeddings' && (
        <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
          <circle cx="140" cy="70" r="48" fill="none" stroke="#4A6FA5" strokeOpacity="0.3" strokeDasharray="4 4" />
          <circle cx="140" cy="70" r="24" fill="none" stroke="#EC4899" strokeOpacity="0.4" />
          <g stroke={strokeMuted} strokeWidth="1.2">
            <line x1="140" y1="70" x2="108" y2="46" />
            <line x1="140" y1="70" x2="180" y2="48" />
            <line x1="140" y1="70" x2="174" y2="96" />
            <line x1="140" y1="70" x2="96" y2="92" />
          </g>
          <circle cx="140" cy="70" r="7" fill="#EC4899" />
          <circle cx="108" cy="46" r="5" fill="#4A6FA5" />
          <circle cx="180" cy="48" r="6" fill="#F7C5D8" stroke={strokeMain} strokeWidth="1.25" />
          <circle cx="174" cy="96" r="5" fill="#4A6FA5" />
          <circle cx="96" cy="92" r="5" fill="#F7C5D8" stroke={strokeMain} strokeWidth="1.25" />
        </svg>
      )}

      {type === 'anomaly' && (
        <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="60" width="232" height="32" rx="6" fill="#4A6FA5" fillOpacity="0.12" />
          <polyline
            points="24,76 58,72 90,80 122,74 152,26 178,78 214,72 256,76"
            fill="none"
            stroke={strokeMain}
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="152" cy="26" r="10" fill="#EC4899" fillOpacity="0.2" />
          <circle cx="152" cy="26" r="4.5" fill="#EC4899" />
        </svg>
      )}

      {type === 'cohort' && (
        <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => {
              if (col > 4 - row) return null;
              const opacities = [0.95, 0.72, 0.5, 0.34, 0.2];
              const fill = col === 0 ? '#EC4899' : '#4A6FA5';
              return (
                <rect
                  key={`${row}-${col}`}
                  x={48 + col * 38}
                  y={24 + row * 24}
                  width="32"
                  height="18"
                  rx="4"
                  fill={fill}
                  fillOpacity={opacities[Math.min(col + row * 0, 4)]}
                />
              );
            })
          )}
        </svg>
      )}
    </div>
  );
};

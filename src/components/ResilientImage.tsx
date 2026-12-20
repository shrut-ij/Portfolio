import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { StickerCropSpec } from '../data/concepts';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F7C5D8]/30 to-[#4A6FA5]/20 text-center p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-5 h-5 text-[#EC4899]" aria-hidden="true" />
        <span className="text-xs font-medium opacity-80">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
        draggable={false}
      />
    </div>
  );
};

interface CroppedStickerProps {
  spec: StickerCropSpec;
  className?: string;
  blendLight?: boolean;
}

export const CroppedSticker: React.FC<CroppedStickerProps> = ({
  spec,
  className = '',
  blendLight = true,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center px-3 py-2 rounded-xl bg-[#F7C5D8]/40 border border-[#EC4899]/40 text-xs font-semibold ${className}`}
      >
        {spec.label}
      </div>
    );
  }

  const widthPct = (spec.naturalW / spec.w) * 100;
  const heightPct = (spec.naturalH / spec.h) * 100;
  const txPct = -(spec.x / spec.naturalW) * 100;
  const tyPct = -(spec.y / spec.naturalH) * 100;

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ aspectRatio: `${spec.w} / ${spec.h}` }}
      aria-label={spec.label}
    >
      <img
        src={spec.src}
        alt={spec.label}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        draggable={false}
        className={`absolute top-0 left-0 max-w-none pointer-events-none ${
          blendLight ? 'mix-blend-multiply' : ''
        }`}
        style={{
          width: `${widthPct}%`,
          height: `${heightPct}%`,
          transform: `translate(${txPct}%, ${tyPct}%)`,
        }}
      />
    </div>
  );
};

import { useState } from 'react';
import { Music2 } from 'lucide-react';
import { InstrumentVoice } from '../data/exhibitionData';

interface ArchivalImageProps {
  src?: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  svgFallbackId?: InstrumentVoice;
  className?: string;
  darkSurface?: boolean;
}

function InstrumentArchivalSvg({ id }: { id: InstrumentVoice }) {
  if (id === 'co') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Ký họa Đàn Cò hai dây"
      >
        <rect width="400" height="300" fill="#E8E3D8" />
        <rect
          x="16"
          y="16"
          width="368"
          height="268"
          fill="none"
          stroke="#C8C1B2"
          strokeWidth="1"
        />
        <line
          x1="196"
          y1="42"
          x2="196"
          y2="245"
          stroke="#0B1254"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M196 44 C196 30, 214 28, 218 38"
          fill="none"
          stroke="#0B1254"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <line
          x1="162"
          y1="62"
          x2="196"
          y2="62"
          stroke="#181715"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <line
          x1="162"
          y1="82"
          x2="196"
          y2="82"
          stroke="#181715"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="160" cy="62" r="4.5" fill="#0B1254" />
        <circle cx="160" cy="82" r="4.5" fill="#0B1254" />
        <rect
          x="174"
          y="196"
          width="44"
          height="50"
          fill="#1D1D1B"
          stroke="#0B1254"
          strokeWidth="2"
        />
        <ellipse
          cx="196"
          cy="221"
          rx="14"
          ry="19"
          fill="#D8D2C5"
          stroke="#0B1254"
          strokeWidth="1.5"
        />
        <line
          x1="192"
          y1="62"
          x2="192"
          y2="246"
          stroke="#0B1254"
          strokeWidth="1.3"
        />
        <line
          x1="200"
          y1="82"
          x2="200"
          y2="246"
          stroke="#0B1254"
          strokeWidth="1.3"
        />
        <path
          d="M92 178 Q198 156 306 184"
          fill="none"
          stroke="#181715"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <line
          x1="96"
          y1="181"
          x2="302"
          y2="187"
          stroke="#8D877D"
          strokeWidth="1.4"
        />
        <rect x="180" y="246" width="32" height="7" fill="#0B1254" />
      </svg>
    );
  }

  if (id === 'songlang') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Ký họa Song Lang giữ nhịp"
      >
        <rect width="400" height="300" fill="#E8E3D8" />
        <rect
          x="16"
          y="16"
          width="368"
          height="268"
          fill="none"
          stroke="#C8C1B2"
          strokeWidth="1"
        />
        <ellipse cx="200" cy="212" rx="92" ry="14" fill="#D8D2C5" />
        <circle
          cx="188"
          cy="168"
          r="46"
          fill="#1D1D1B"
          stroke="#0B1254"
          strokeWidth="2.5"
        />
        <circle
          cx="188"
          cy="168"
          r="38"
          fill="none"
          stroke="#F4F1EA"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path
          d="M148 168 L222 168"
          stroke="#F4F1EA"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M228 150 C268 122, 294 92, 266 76 C242 64, 208 82, 194 114"
          fill="none"
          stroke="#181715"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle
          cx="188"
          cy="118"
          r="11"
          fill="#0B1254"
          stroke="#181715"
          strokeWidth="2"
        />
      </svg>
    );
  }

  return (
    <div className="w-full h-full bg-paper-deep flex flex-col items-center justify-center p-6 text-center">
      <Music2 className="w-8 h-8 text-indigo mb-3" strokeWidth={1.5} />
      <p className="font-serif text-lg text-ebony">{altFallbackText(id)}</p>
    </div>
  );
}

function altFallbackText(id: InstrumentVoice): string {
  switch (id) {
    case 'kim':
      return 'Đàn Kìm (Nguyệt cầm)';
    case 'tranh':
      return 'Đàn Tranh (Thập lục)';
    case 'bau':
      return 'Đàn Bầu (Độc huyền cầm)';
    case 'guitar':
      return 'Ghi-ta phím lõm';
    case 'co':
      return 'Đàn Cò (Đàn Nhị)';
    case 'songlang':
      return 'Song Lang';
  }
}

export function ArchivalArtwork({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  svgFallbackId,
  className = '',
  darkSurface = false,
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden border ${
          darkSurface
            ? 'border-hairline-dark bg-obsidian'
            : 'border-hairline bg-paper-deep'
        } ${aspectClass}`}
      >
        {src && !hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        ) : svgFallbackId ? (
          <InstrumentArchivalSvg id={svgFallbackId} />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-paper-deep">
            <Music2 className="w-9 h-9 text-indigo mb-3" strokeWidth={1.5} />
            <p className="font-serif text-xl text-ebony max-w-md">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`mt-2 text-[11px] leading-relaxed ${
            darkSurface ? 'text-ivory-muted' : 'text-ebony-muted'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

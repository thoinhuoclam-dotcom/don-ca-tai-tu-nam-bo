import { useEffect, useRef, useState } from 'react';
import { Play, Square, Volume2 } from 'lucide-react';
import {
  INSTRUMENTS,
  InstrumentVoice,
  PENTATONIC_NOTES,
} from '../data/exhibitionData';
import {
  playInstrumentNote,
  playPentatonicPhrase,
  playSongLang,
} from '../audio/pentatonicSynth';
import { ArchivalArtwork } from './ArchivalArtwork';

export function InstrumentGallery() {
  const [selectedId, setSelectedId] = useState<InstrumentVoice>('kim');
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [isPlayingPhrase, setIsPlayingPhrase] = useState(false);
  const [songLangFlash, setSongLangFlash] = useState(false);
  const stopPhraseRef = useRef<(() => void) | null>(null);

  const selected =
    INSTRUMENTS.find((item) => item.id === selectedId) ?? INSTRUMENTS[0];

  const synthVoiceForScale: InstrumentVoice =
    selectedId === 'songlang' ? 'kim' : selectedId;

  useEffect(() => {
    return () => {
      stopPhraseRef.current?.();
    };
  }, []);

  const handleHearInstrument = () => {
    playInstrumentNote(selected.id, selected.sampleNoteHz);
    if (selected.id === 'songlang') {
      setSongLangFlash(true);
      window.setTimeout(() => setSongLangFlash(false), 180);
    } else {
      setActiveNoteId('ho');
      window.setTimeout(() => setActiveNoteId(null), 350);
    }
  };

  const handlePlaySingleNote = (noteId: string, hz: number) => {
    if (stopPhraseRef.current) {
      stopPhraseRef.current();
      stopPhraseRef.current = null;
      setIsPlayingPhrase(false);
    }
    setActiveNoteId(noteId);
    playInstrumentNote(synthVoiceForScale, hz, 1.15);
    window.setTimeout(() => {
      setActiveNoteId((prev) => (prev === noteId ? null : prev));
    }, 380);
  };

  const handleTogglePhrase = () => {
    if (isPlayingPhrase) {
      stopPhraseRef.current?.();
      stopPhraseRef.current = null;
      setIsPlayingPhrase(false);
      return;
    }

    setIsPlayingPhrase(true);
    stopPhraseRef.current = playPentatonicPhrase(
      synthVoiceForScale,
      (noteId) => {
        setActiveNoteId(noteId);
        if (noteId === null) {
          setIsPlayingPhrase(false);
          stopPhraseRef.current = null;
        }
      }
    );
  };

  const handleSongLangBeat = () => {
    playSongLang();
    setSongLangFlash(true);
    window.setTimeout(() => setSongLangFlash(false), 180);
  };

  return (
    <div className="space-y-12">
      {/* Instrument selector tabs */}
      <div
        role="tablist"
        aria-label="Chọn nhạc cụ trưng bày"
        className="flex flex-wrap gap-2 border-b border-hairline pb-4"
      >
        {INSTRUMENTS.map((item) => {
          const isActive = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(item.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 border cursor-pointer ${
                isActive
                  ? 'bg-indigo text-paper border-indigo'
                  : 'bg-paper text-ebony-muted border-hairline hover:border-indigo hover:text-indigo'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Museum Accession Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col">
          <ArchivalArtwork
            src={selected.imagePath}
            svgFallbackId={selected.id}
            alt={`${selected.name} — ${selected.otherName}`}
            caption={selected.caption}
            aspectClass="aspect-[4/3]"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-indigo font-mono">
              <span>{selected.accession}</span>
              <span aria-hidden="true">·</span>
              <span>{selected.category}</span>
            </div>

            <div>
              <h3 className="text-3xl sm:text-5xl font-serif font-semibold text-indigo uppercase tracking-tight leading-none">
                {selected.name}
              </h3>
              <p className="mt-2 text-sm text-ebony-muted italic font-serif">
                Tên gọi khác: {selected.otherName}
              </p>
            </div>

            <p className="text-sm sm:text-base text-ebony/90 leading-relaxed max-w-prose">
              {selected.description}
            </p>
          </div>

          <dl className="divide-y divide-hairline border-t border-b border-hairline text-sm">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-ebony-muted font-medium">Vai trò hòa tấu</dt>
              <dd className="sm:col-span-2 text-ebony">{selected.role}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-ebony-muted font-medium">Chất liệu</dt>
              <dd className="sm:col-span-2 text-ebony">{selected.material}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-ebony-muted font-medium">Kỹ thuật</dt>
              <dd className="sm:col-span-2 text-ebony">{selected.technique}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={handleHearInstrument}
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-indigo text-paper text-sm font-medium hover:bg-indigo-bright transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Nghe thử âm sắc {selected.name}</span>
            </button>
            <span className="text-xs text-ebony-muted">
              Mô phỏng trực tiếp bằng Web Audio
            </span>
          </div>
        </div>
      </div>

      {/* Dark Obsidian Pentatonic Soundboard Plate */}
      <div className="bg-obsidian text-ivory p-6 sm:p-8 space-y-6 border border-hairline-dark">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline-dark pb-5">
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-widest text-ivory-muted font-mono">
              (03.B) Thí nghiệm thanh âm ngũ cung
            </p>
            <h4 className="text-2xl sm:text-3xl font-serif font-semibold text-ivory uppercase tracking-tight">
              Hò · Xự · Xang · Xê · Cống
            </h4>
            <p className="text-sm text-ivory-muted max-w-2xl leading-relaxed">
              Nhấn từng chữ nhạc để nghe âm sắc của{' '}
              <strong className="text-ivory font-medium">
                {selectedId === 'songlang' ? 'Đàn Kìm' : selected.name}
              </strong>{' '}
              hoặc phát cả câu rao mẫu kèm nhịp Song Lang.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleSongLangBeat}
              className={`px-4 py-2.5 text-xs font-medium border transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                songLangFlash
                  ? 'bg-indigo text-paper border-indigo scale-95'
                  : 'bg-gallery text-ivory border-hairline-dark hover:border-ivory'
              }`}
            >
              Gõ nhịp Song Lang
            </button>

            <button
              type="button"
              onClick={handleTogglePhrase}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-paper text-ebony hover:bg-paper-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlayingPhrase ? (
                <>
                  <Square className="w-3.5 h-3.5" />
                  <span>Dừng câu rao</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Gảy câu rao ngũ cung</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PENTATONIC_NOTES.map((note) => {
            const isLit = activeNoteId === note.id;
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => handlePlaySingleNote(note.id, note.hz)}
                className={`group text-left p-4 border transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[110px] ${
                  isLit
                    ? 'bg-indigo text-paper border-paper/80 -translate-y-0.5'
                    : 'bg-gallery text-ivory border-hairline-dark hover:border-ivory/60'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif text-2xl font-semibold">
                    {note.label}
                  </span>
                  <span
                    className={`text-xs font-mono tabular-nums ${
                      isLit ? 'text-paper/80' : 'text-ivory-muted'
                    }`}
                  >
                    {note.solfege}
                  </span>
                </div>

                <div className="my-2 h-px w-full bg-current opacity-20 group-hover:opacity-55 transition-opacity" />

                <p
                  className={`text-xs leading-snug ${
                    isLit ? 'text-paper/90' : 'text-ivory-muted'
                  }`}
                >
                  {note.meaning}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

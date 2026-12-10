import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  CHAPTERS,
  DA_CO_IMAGE,
  HERO_IMAGE,
  INSTRUMENTS,
  SPIRIT_PILLARS,
  TIMELINE_MILESTONES,
} from './data/exhibitionData';
import { ArchivalArtwork } from './components/ArchivalArtwork';
import { FannedChapterDeck } from './components/FannedChapterDeck';
import { InstrumentGallery } from './components/InstrumentGallery';
import { ClassicsExplorer } from './components/ClassicsExplorer';
import { QuizMinigame } from './components/QuizMinigame';

type AppMode = 'exhibition' | 'minigame';

export default function App() {
  const [mode, setMode] = useState<AppMode>('exhibition');
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const scrollToChapter = useCallback(
    (index: number) => {
      const chapter = CHAPTERS[index];
      if (!chapter) return;
      setActiveChapterIdx(index);
      if (mode !== 'exhibition') {
        setMode('exhibition');
        window.setTimeout(() => {
          document
            .getElementById(chapter.id)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
        return;
      }
      document
        .getElementById(chapter.id)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [mode]
  );

  // Track active chapter on scroll
  useEffect(() => {
    if (mode !== 'exhibition') return;

    const elements = CHAPTERS.map((ch) =>
      document.getElementById(ch.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = CHAPTERS.findIndex((c) => c.id === entry.target.id);
            if (idx !== -1) {
              setActiveChapterIdx(idx);
            }
          }
        });
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [mode]);

  // Keyboard arrow navigation for live presentation
  useEffect(() => {
    if (mode !== 'exhibition') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToChapter(Math.min(CHAPTERS.length - 1, activeChapterIdx + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToChapter(Math.max(0, activeChapterIdx - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, activeChapterIdx, scrollToChapter]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const enterMinigame = () => {
    setMode('minigame');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnToExhibition = () => {
    setMode('exhibition');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Safe fallback if iframe blocks fullscreen permission
    }
  };

  const stackedGalleryInstruments = INSTRUMENTS.slice(1, 4);

  return (
    <div className="min-h-screen flex flex-col bg-gallery text-ivory selection:bg-indigo/40">
      {/* Three-Zone Dark Gallery Top Bar */}
      <header className="bg-gallery border-b border-hairline-dark">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line italic serif wordmark */}
          <button
            type="button"
            onClick={returnToExhibition}
            className="font-serif italic text-xl sm:text-2xl text-ivory tracking-tight whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            (Đờn Ca)
          </button>

          {/* Zone 2: 4 single-line links separated by `/` */}
          <nav
            aria-label="Điều hướng chương triển lãm"
            className="hidden md:flex items-center gap-3 text-xs sm:text-[13px] text-ivory-muted"
          >
            <button
              type="button"
              onClick={() => scrollToChapter(0)}
              className="hover:text-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Khởi nguồn
            </button>
            <span aria-hidden="true" className="text-hairline-dark">
              /
            </span>
            <button
              type="button"
              onClick={() => scrollToChapter(1)}
              className="hover:text-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tinh thần
            </button>
            <span aria-hidden="true" className="text-hairline-dark">
              /
            </span>
            <button
              type="button"
              onClick={() => scrollToChapter(2)}
              className="hover:text-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Nhạc cụ
            </button>
            <span aria-hidden="true" className="text-hairline-dark">
              /
            </span>
            <button
              type="button"
              onClick={() => scrollToChapter(3)}
              className="hover:text-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              20 Bản tổ
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            {mode === 'exhibition' ? (
              <button
                type="button"
                onClick={enterMinigame}
                className="text-xs sm:text-[13px] font-medium text-ivory hover:text-paper border border-hairline-dark hover:border-ivory px-3.5 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Minigame (10)
              </button>
            ) : (
              <button
                type="button"
                onClick={returnToExhibition}
                className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-ivory border border-hairline-dark hover:border-ivory px-3.5 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Về triển lãm</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Exhibition / Minigame Stage */}
      <main className="flex-1">
        {mode === 'minigame' ? (
          <QuizMinigame onReturnToExhibition={returnToExhibition} />
        ) : (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
            {/* HERO MONOGRAPH POSTER OVER FULL-BLEED ATMOSPHERIC BACKDROP */}
            <section className="relative overflow-hidden border border-hairline-dark p-5 sm:p-12 lg:p-16">
              <img
                src={HERO_IMAGE}
                alt="Nền không gian sinh hoạt Đờn ca tài tử Nam Bộ"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65 pointer-events-none"
              />

              {/* Centered Cream Archival Sheet */}
              <div className="relative z-10 max-w-5xl mx-auto bg-paper text-ebony p-6 sm:p-12 lg:p-14 shadow-2xl border border-hairline">
                <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-ebony-muted">
                  <span>(01) Triển Lãm Di Sản · UNESCO 2013</span>
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="inline-flex items-center gap-1.5 text-xs text-ebony-muted hover:text-indigo transition-colors cursor-pointer"
                  >
                    {isFullscreen ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5" />
                        <span>Thu gọn</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Trình chiếu toàn màn hình</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-8 sm:mt-10 text-center space-y-4">
                  <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-serif font-semibold text-indigo uppercase tracking-[-0.02em] leading-[0.96] max-w-3xl mx-auto">
                    ĐỜN CA TÀI TỬ NAM BỘ
                  </h1>
                  <p className="text-sm sm:text-base text-ebony-muted max-w-xl mx-auto leading-relaxed">
                    Hành trình di sản âm nhạc thính phòng miệt vườn phương Nam —
                    khám phá từng chương trước khi bước vào Minigame 10 câu hỏi.
                  </p>
                </div>

                <div className="mt-10 sm:mt-12">
                  <FannedChapterDeck
                    onSelectChapter={scrollToChapter}
                    onStartMinigame={enterMinigame}
                  />
                </div>
              </div>
            </section>

            {/* SPLIT TWO-COLUMN FRAMED POSTERS: CHAPTER 01 (DARK) & CHAPTER 02 (CREAM) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
              {/* LEFT FRAMED POSTER — CHAPTER 01: KHỞI NGUỒN & UNESCO 2013 */}
              <section
                id="chuong-1"
                className="relative overflow-hidden border border-hairline-dark p-5 sm:p-10 flex flex-col justify-between scroll-mt-6"
              >
                <img
                  src={DA_CO_IMAGE}
                  alt="Không gian đêm trăng sông nước Nam Bộ"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/55 pointer-events-none"
                />

                <div className="relative z-10 bg-obsidian/95 text-ivory border border-hairline-dark p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-8">
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 text-[11px] font-mono text-ivory-muted border-b border-hairline-dark pb-4">
                      <div>
                        <div className="text-ivory tabular-nums">05 / 12 / 2013</div>
                        <div>Baku, Azerbaijan</div>
                      </div>
                      <div className="text-right">
                        <div>Di sản Văn hóa Phi vật thể UNESCO</div>
                        <div>21 Tỉnh thành Nam Bộ</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="text-[11px] font-mono uppercase tracking-widest text-ivory-muted">
                        (01) Khởi Nguồn Lịch Sử
                      </div>
                      <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-medium text-ivory uppercase tracking-[-0.015em] leading-[0.98]">
                        TỪ NHẠC LỄ CUNG ĐÌNH ĐẾN TIẾNG LÒNG SÔNG NƯỚC (TK XIX–2013)
                      </h2>
                      <p className="text-xs sm:text-sm text-ivory-muted leading-relaxed">
                        Nảy mầm từ cuối thế kỷ XIX, nhạc lễ Nam Bộ và nhã nhạc
                        cung đình Huế theo chân các nghệ nhân như Nguyễn Quang
                        Đại, Lê Tài Khí hòa quyện cùng giọng hò điệu lý phương
                        Nam, tạo nên nghệ thuật thính phòng dân gian đặc sắc.
                      </p>
                    </div>

                    {/* Crisp Timeline Rows */}
                    <ol className="divide-y divide-hairline-dark border-t border-b border-hairline-dark">
                      {TIMELINE_MILESTONES.map((item) => (
                        <li
                          key={item.period}
                          className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 text-xs"
                        >
                          <span className="sm:col-span-4 font-mono text-ivory tabular-nums">
                            {item.period}
                          </span>
                          <span className="sm:col-span-8 text-ivory-muted leading-relaxed">
                            <strong className="text-ivory font-medium">
                              {item.title}:
                            </strong>{' '}
                            {item.body}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Specimen Image at Base of Left Dark Poster */}
                  <div className="pt-2">
                    <ArchivalArtwork
                      src={INSTRUMENTS[0].imagePath}
                      alt="Hiện vật Đàn Kìm gỗ mun khảm xà cừ"
                      caption="Hiện vật HV-01 — Đàn Kìm (Nguyệt cầm) gỗ mun khảm xà cừ, trụ cột giữ lòng bản từ thế kỷ XIX."
                      aspectClass="aspect-[4/3]"
                      darkSurface
                    />
                  </div>
                </div>
              </section>

              {/* RIGHT FRAMED POSTER — CHAPTER 02: TINH THẦN TÀI TỬ */}
              <section
                id="chuong-2"
                className="relative overflow-hidden border border-hairline-dark p-5 sm:p-10 flex flex-col justify-between scroll-mt-6"
              >
                <img
                  src={HERO_IMAGE}
                  alt="Không gian chiếu đờn miệt vườn"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/50 pointer-events-none"
                />

                <div className="relative z-10 bg-paper text-ebony border border-hairline p-6 sm:p-8 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-6">
                  {/* Left Editorial Text Column */}
                  <div className="sm:col-span-6 flex flex-col justify-between space-y-6">
                    <div className="space-y-5">
                      <div className="text-[11px] font-mono text-ebony-muted">
                        (02) Bản Sắc Cộng Đồng
                      </div>

                      {/* Justified Split-Line Display Typography matching reference */}
                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-indigo uppercase leading-[0.95] tracking-tight space-y-0.5">
                        <span className="flex justify-between">
                          <span>TINH</span>
                          <span>HOA</span>
                        </span>
                        <span className="flex justify-between">
                          <span>ĐỜN</span>
                          <span>CA</span>
                        </span>
                        <span className="block">TÀI TỬ</span>
                      </h2>

                      <p className="text-xs sm:text-sm text-ebony-muted leading-relaxed">
                        “Tài tử” là cuộc hội ngộ của những tâm hồn tri âm bên
                        chén trà, ngọn đèn dầu giữa miệt vườn — chơi bằng đam mê
                        chứ không vì mục đích thương mại.
                      </p>
                    </div>

                    <div className="space-y-4 border-t border-hairline pt-4">
                      {SPIRIT_PILLARS.map((pillar) => (
                        <div key={pillar.index} className="space-y-1">
                          <div className="text-[11px] font-mono text-indigo tabular-nums">
                            {pillar.index} · {pillar.title}
                          </div>
                          <p className="text-xs text-ebony-muted leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Vertical Photo Stack matching reference */}
                  <div className="sm:col-span-6 flex flex-col justify-between gap-4">
                    {stackedGalleryInstruments.map((inst, idx) => (
                      <ArchivalArtwork
                        key={inst.id}
                        src={inst.imagePath}
                        alt={inst.name}
                        caption={`0${idx + 2} · ${inst.name} (${inst.otherName})`}
                        aspectClass="aspect-[4/3]"
                      />
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* CHAPTER 03: PHÒNG TRƯNG BÀY NHẠC CỤ & NGŨ CUNG */}
            <section
              id="chuong-3"
              className="bg-paper text-ebony border border-hairline p-6 sm:p-10 lg:p-14 scroll-mt-6"
            >
              <div className="space-y-3 border-b border-hairline pb-6 mb-10">
                <div className="text-xs font-mono uppercase tracking-widest text-indigo">
                  (03) Phòng trưng bày hiện vật & Âm thanh trực tiếp
                </div>
                <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-indigo uppercase tracking-tight">
                  Nhạc Cụ Tứ Tuyệt & Thanh Âm Ngũ Cung
                </h2>
              </div>

              <InstrumentGallery />
            </section>

            {/* CHAPTER 04: HỆ THỐNG 20 BÀI BẢN TỔ & DẠ CỔ HOÀI LANG */}
            <section
              id="chuong-4"
              className="bg-obsidian text-ivory border border-hairline-dark p-6 sm:p-10 lg:p-14 scroll-mt-6"
            >
              <div className="space-y-3 border-b border-hairline-dark pb-6 mb-10">
                <div className="text-xs font-mono uppercase tracking-widest text-ivory-muted">
                  (04) Di sản bài bản kinh điển
                </div>
                <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ivory uppercase tracking-tight">
                  20 Bài Bản Tổ & Dạ Cổ Hoài Lang
                </h2>
              </div>

              <ClassicsExplorer />
            </section>

            {/* CHAPTER 05: CỔNG CHUYỂN TIẾP SANG MINIGAME 10 CÂU */}
            <section
              id="chuong-5"
              className="bg-indigo text-paper border border-paper/30 p-8 sm:p-14 text-center space-y-7 scroll-mt-6"
            >
              <div className="text-xs font-mono uppercase tracking-widest text-paper/75">
                (05) Giao lưu cuối bài thuyết trình
              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-semibold text-paper uppercase tracking-tight max-w-3xl mx-auto leading-none">
                Thử Thách Minigame 10 Câu Hỏi
              </h2>

              <p className="text-sm sm:text-base text-paper/85 leading-relaxed max-w-2xl mx-auto">
                Cùng ôn lại dấu mốc UNESCO, bộ nhạc cụ Tứ tuyệt, thang âm Hò –
                Xự – Xang – Xê – Cống và 20 bài bản tổ qua 10 câu trắc nghiệm 4
                lựa chọn kèm giải thích tức thì.
              </p>

              <div className="grid grid-cols-3 max-w-md mx-auto border-t border-b border-paper/25 py-4 text-center">
                <div>
                  <div className="font-serif text-3xl font-semibold text-paper tabular-nums">
                    10
                  </div>
                  <div className="text-xs text-paper/75">Câu hỏi</div>
                </div>
                <div className="border-l border-r border-paper/25">
                  <div className="font-serif text-3xl font-semibold text-paper tabular-nums">
                    4
                  </div>
                  <div className="text-xs text-paper/75">Lựa chọn</div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-semibold text-paper">
                    Tức thì
                  </div>
                  <div className="text-xs text-paper/75">Giải thích</div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={enterMinigame}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-paper text-indigo text-sm sm:text-base font-semibold hover:bg-paper-deep transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Bắt đầu Minigame 10 câu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Slim Sticky Presentation Chapter Rail (Exhibition Mode) */}
      {mode === 'exhibition' && (
        <aside
          aria-label="Thanh điều hướng trình chiếu theo chương"
          className="sticky bottom-3 z-30 px-4 pb-2 pointer-events-none"
        >
          <div className="max-w-3xl mx-auto pointer-events-auto border border-hairline-dark bg-obsidian/95 backdrop-blur-sm shadow-lg px-3 py-2 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeChapterIdx === 0}
              onClick={() =>
                scrollToChapter(Math.max(0, activeChapterIdx - 1))
              }
              aria-label="Chương trước"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-ivory disabled:opacity-35 hover:bg-gallery transition-colors cursor-pointer disabled:cursor-default whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Trước</span>
            </button>

            <div className="flex items-center gap-1 overflow-x-auto">
              {CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeChapterIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToChapter(idx)}
                    className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-indigo text-paper'
                        : 'text-ivory-muted hover:text-ivory hover:bg-gallery'
                    }`}
                  >
                    <span className="font-mono tabular-nums mr-1">
                      {ch.indexLabel}
                    </span>
                    <span className="hidden md:inline">{ch.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                if (activeChapterIdx >= CHAPTERS.length - 1) {
                  enterMinigame();
                } else {
                  scrollToChapter(activeChapterIdx + 1);
                }
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-ivory hover:bg-gallery transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">
                {activeChapterIdx >= CHAPTERS.length - 1 ? 'Chơi ngay' : 'Tiếp'}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}

      {/* Quiet Gallery Footer */}
      <footer className="border-t border-hairline-dark py-6 mt-4">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory-muted">
          <span>Triển lãm văn hóa tương tác · Đờn Ca Tài Tử Nam Bộ</span>
          <span>Phục vụ thuyết trình & tìm hiểu Di sản Văn hóa Việt Nam</span>
        </div>
      </footer>
    </div>
  );
}

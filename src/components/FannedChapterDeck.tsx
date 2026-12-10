import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface DeckCard {
  index: string;
  chapterIdx: number;
  title: string;
  summary: string;
  cta: string;
}

const DECK_CARDS: DeckCard[] = [
  {
    index: '01',
    chapterIdx: 0,
    title: 'Khởi Nguồn Di Sản',
    summary:
      'Từ nhạc lễ và nhã nhạc cung đình Huế hòa quyện dân ca Nam Bộ cuối thế kỷ XIX, được UNESCO vinh danh năm 2013.',
    cta: 'Khám phá Chương 01',
  },
  {
    index: '02',
    chapterIdx: 1,
    title: 'Tinh Thần Tài Tử',
    summary:
      'Cuộc hội ngộ của những người tri âm bên ngọn đèn dầu và ấm trà miệt vườn, chơi nhạc bằng tâm hồn thanh tao.',
    cta: 'Khám phá Chương 02',
  },
  {
    index: '03',
    chapterIdx: 2,
    title: 'Nhạc Cụ Tứ Tuyệt',
    summary:
      'Đàn Kìm, Đàn Tranh, Đàn Bầu, Đàn Cò cùng Ghi-ta phím lõm và Song Lang hòa âm theo hệ ngũ cung.',
    cta: 'Nghe thử nhạc cụ',
  },
  {
    index: '04',
    chapterIdx: 3,
    title: '20 Bài Bản Tổ',
    summary:
      'Hệ thống kinh điển gồm 6 Bắc, 3 Nam, 4 Oán, 7 Hạ cùng bước ngoặt Dạ cổ hoài lang năm 1919.',
    cta: 'Tra cứu 20 bản tổ',
  },
  {
    index: '05',
    chapterIdx: 4,
    title: 'Minigame 10 Câu',
    summary:
      'Thử thách tương tác 10 câu hỏi trắc nghiệm nhanh kèm giải thích chi tiết dành cho khán giả cuối buổi.',
    cta: 'Bắt đầu Minigame',
  },
];

interface FannedChapterDeckProps {
  onSelectChapter: (chapterIdx: number) => void;
  onStartMinigame: () => void;
}

const FAN_TRANSFORMS = [
  { rotate: 5, x: 34, y: 8 },
  { rotate: -1, x: 14, y: 3 },
  { rotate: -7, x: -8, y: 0 },
  { rotate: -13, x: -30, y: 3 },
  { rotate: -19, x: -52, y: 9 },
];

export function FannedChapterDeck({
  onSelectChapter,
  onStartMinigame,
}: FannedChapterDeckProps) {
  const [frontIdx, setFrontIdx] = useState(0);

  const orderedIndices = DECK_CARDS.map((_, i) => i).sort((a, b) => {
    if (a === frontIdx) return 1;
    if (b === frontIdx) return -1;
    return b - a;
  });

  const handleCardAction = (card: DeckCard) => {
    if (card.chapterIdx === 4) {
      onStartMinigame();
    } else {
      onSelectChapter(card.chapterIdx);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="relative w-[240px] sm:w-[270px] h-[300px] sm:h-[325px] mx-auto select-none">
        {orderedIndices.map((cardIdx) => {
          const card = DECK_CARDS[cardIdx];
          const isFront = cardIdx === frontIdx;
          const slotOffset =
            cardIdx === frontIdx
              ? 0
              : cardIdx < frontIdx
              ? cardIdx + 1
              : cardIdx;
          const pose = FAN_TRANSFORMS[slotOffset] ?? FAN_TRANSFORMS[0];

          return (
            <div
              key={card.index}
              role="button"
              tabIndex={0}
              aria-label={`${card.index} - ${card.title}`}
              onClick={() => {
                if (!isFront) {
                  setFrontIdx(cardIdx);
                } else {
                  handleCardAction(card);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (!isFront) {
                    setFrontIdx(cardIdx);
                  } else {
                    handleCardAction(card);
                  }
                }
              }}
              style={{
                transform: `translate(${pose.x}px, ${pose.y}px) rotate(${pose.rotate}deg)`,
                zIndex: isFront ? 30 : 20 - slotOffset,
              }}
              className={`absolute inset-0 bg-indigo text-paper border border-paper/80 p-5 sm:p-6 flex flex-col justify-between transition-transform duration-200 ease-out cursor-pointer shadow-xl ${
                isFront ? 'ring-1 ring-paper/40' : 'hover:-translate-y-2'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs tracking-wider text-paper/85 tabular-nums">
                  {card.index}
                </span>
                <span className="text-[11px] uppercase tracking-widest text-paper/65">
                  Chương
                </span>
              </div>

              <div className="space-y-2.5 my-auto">
                <h3 className="font-sans text-xl sm:text-2xl font-medium tracking-tight text-paper leading-tight">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-paper/80 leading-relaxed">
                  {card.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-paper/20 flex items-center justify-between text-xs font-medium text-paper">
                <span>{card.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick index selector underneath for instant presenter control */}
      <div className="flex items-center gap-1.5 pt-2">
        {DECK_CARDS.map((card, idx) => {
          const active = idx === frontIdx;
          return (
            <button
              key={card.index}
              type="button"
              onClick={() => setFrontIdx(idx)}
              className={`px-2.5 py-1 text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                active
                  ? 'bg-indigo text-paper'
                  : 'text-ebony-muted hover:text-indigo border border-hairline bg-paper'
              }`}
            >
              {card.index}
            </button>
          );
        })}
      </div>
    </div>
  );
}

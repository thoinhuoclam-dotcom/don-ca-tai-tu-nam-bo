import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/exhibitionData';
import { playFeedbackChime } from '../audio/pentatonicSynth';

interface QuizMinigameProps {
  onReturnToExhibition: () => void;
}

interface AnswerRecord {
  questionId: number;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
}

const STORAGE_KEY = 'dctt_minigame_best_score_v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function getHeritageTitle(score: number): {
  rank: string;
  message: string;
} {
  if (score >= 9) {
    return {
      rank: 'Tri Âm Tài Tử',
      message:
        'Xuất sắc! Bạn đã nắm vững gần như trọn vẹn lịch sử, nhạc cụ và hệ thống 20 bài bản tổ của Đờn ca tài tử Nam Bộ.',
    };
  }
  if (score >= 7) {
    return {
      rank: 'Nghệ Nhân Miệt Vườn',
      message:
        'Rất tốt! Bạn đã hiểu sâu sắc tinh thần tài tử, bộ Tứ tuyệt và những nét đặc trưng nhất của âm nhạc phương Nam.',
    };
  }
  if (score >= 4) {
    return {
      rank: 'Người Yêu Di Sản',
      message:
        'Khởi đầu đáng khích lệ! Bạn có thể xem lại phần giải thích bên dưới hoặc dạo lại phòng trưng bày để nhớ thêm các bài bản tổ.',
    };
  }
  return {
    rank: 'Khách Thăm Chiếu Đờn',
    message:
      'Cảm ơn bạn đã tham gia! Hãy thử ghé lại các chương triển lãm và chơi lại một lượt để chinh phục trọn bộ 10 câu hỏi.',
  };
}

export function QuizMinigame({ onReturnToExhibition }: QuizMinigameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnsweredCurrent = selectedOption !== null;
  const currentScore = records.filter((r) => r.isCorrect).length;

  useEffect(() => {
    if (isFinished) {
      const finalScore = records.filter((r) => r.isCorrect).length;
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        try {
          window.localStorage.setItem(STORAGE_KEY, String(finalScore));
        } catch {
          // Ignore storage quota errors
        }
      }
    }
  }, [isFinished, records, bestScore]);

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    const isCorrect = optionIdx === currentQuestion.correctIndex;
    setSelectedOption(optionIdx);
    setRecords((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedIndex: optionIdx,
        correctIndex: currentQuestion.correctIndex,
        isCorrect,
      },
    ]);
    if (soundEnabled) {
      playFeedbackChime(isCorrect);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setRecords([]);
    setIsFinished(false);
  };

  if (isFinished) {
    const { rank, message } = getHeritageTitle(currentScore);
    return (
      <section
        aria-label="Kết quả Minigame 10 câu hỏi"
        className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline-dark pb-4">
          <button
            type="button"
            onClick={onReturnToExhibition}
            className="inline-flex items-center gap-2 text-sm text-ivory-muted hover:text-ivory transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại triển lãm thuyết trình</span>
          </button>

          <span className="text-xs font-mono uppercase tracking-widest text-ivory-muted">
            Hoàn thành 10 / 10 câu hỏi
          </span>
        </div>

        {/* Summary Monograph Sheet */}
        <div className="bg-paper text-ebony p-8 sm:p-10 space-y-6 border border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-hairline pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-indigo font-mono">
                <Award className="w-4 h-4" />
                <span>Danh hiệu đạt được</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-serif font-semibold text-indigo uppercase tracking-tight">
                {rank}
              </h2>
            </div>

            <div className="bg-indigo text-paper px-6 py-4 text-left sm:text-right shrink-0">
              <div className="text-xs text-paper/75 uppercase tracking-wider font-mono">
                Tổng điểm
              </div>
              <div className="text-4xl font-serif font-bold text-paper tabular-nums mt-1">
                {currentScore}
                <span className="text-xl text-paper/70 font-normal">
                  {' '}
                  / {totalQuestions}
                </span>
              </div>
              <div className="text-xs text-paper/75 mt-1 tabular-nums">
                Kỷ lục tốt nhất: {Math.max(bestScore, currentScore)} /{' '}
                {totalQuestions}
              </div>
            </div>
          </div>

          <p className="text-base text-ebony/90 leading-relaxed max-w-2xl">
            {message}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-5 py-3 bg-indigo text-paper text-sm font-medium hover:bg-indigo-bright transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Chơi lại 10 câu</span>
            </button>
            <button
              type="button"
              onClick={onReturnToExhibition}
              className="inline-flex items-center gap-2 px-5 py-3 border border-hairline bg-paper text-ebony text-sm font-medium hover:border-indigo transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Xem lại nội dung triển lãm</span>
            </button>
          </div>
        </div>

        {/* Full 10-question review on dark obsidian sheet */}
        <div className="bg-obsidian border border-hairline-dark p-6 sm:p-8 space-y-4">
          <h3 className="text-2xl font-serif font-semibold text-ivory uppercase tracking-tight">
            Bảng Ôn Tập Chi Tiết 10 Câu Hỏi
          </h3>
          <div className="divide-y divide-hairline-dark border-t border-b border-hairline-dark">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const record = records[idx];
              const isCorrect = record?.isCorrect ?? false;
              return (
                <div key={q.id} className="py-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-ivory-muted tabular-nums">
                      Câu {String(idx + 1).padStart(2, '0')} · {q.topic}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-medium ${
                        isCorrect ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Trả lời đúng</span>
                        </>
                      ) : (
                        <>
                          <X className="w-3.5 h-3.5" />
                          <span>Chưa đúng</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="font-serif text-xl font-medium text-ivory">
                    {q.question}
                  </p>
                  <p className="text-sm text-ivory">
                    <span className="text-ivory-muted">Đáp án đúng: </span>
                    <span className="font-medium">
                      {OPTION_LETTERS[q.correctIndex]}.{' '}
                      {q.options[q.correctIndex]}
                    </span>
                  </p>
                  <p className="text-sm text-ivory-muted leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  const progressPercent =
    ((currentIndex + (hasAnsweredCurrent ? 1 : 0)) / totalQuestions) * 100;

  return (
    <section
      aria-label="Minigame Trắc Nghiệm Đờn Ca Tài Tử"
      className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6"
    >
      {/* Quiz Top Utility Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline-dark pb-4">
        <button
          type="button"
          onClick={onReturnToExhibition}
          className="inline-flex items-center gap-2 text-sm text-ivory-muted hover:text-ivory transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại triển lãm</span>
        </button>

        <div className="flex items-center gap-5 text-sm">
          <span className="font-mono tabular-nums text-ivory">
            Điểm: <strong>{currentScore}</strong> / {totalQuestions}
          </span>
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? 'Tắt âm báo' : 'Bật âm báo'}
            className="inline-flex items-center gap-1.5 text-xs text-ivory-muted hover:text-ivory transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Âm báo: Bật</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span>Âm báo: Tắt</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Archival Cream Question Sheet */}
      <div className="bg-paper text-ebony border border-hairline p-6 sm:p-10 space-y-7">
        {/* Progress Track */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-indigo font-mono tabular-nums">
            <span>
              ({String(currentIndex + 1).padStart(2, '0')}) /{' '}
              {totalQuestions}
            </span>
            <span className="uppercase tracking-wider">
              {currentQuestion.topic}
            </span>
          </div>
          <div className="h-1 w-full bg-paper-deep overflow-hidden">
            <div
              className="h-full bg-indigo transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-indigo leading-snug">
          {currentQuestion.question}
        </h2>

        {/* 4 Options */}
        <div className="space-y-3" role="radiogroup" aria-label="Các lựa chọn">
          {currentQuestion.options.map((optionText, idx) => {
            const isSelected = selectedOption === idx;
            const isRightAnswer = idx === currentQuestion.correctIndex;

            let optionStyle =
              'border-hairline bg-paper hover:border-indigo hover:bg-paper-deep/50 text-ebony';
            let statusTag: string | null = null;

            if (hasAnsweredCurrent) {
              if (isRightAnswer) {
                optionStyle = 'border-jade bg-jade/10 text-ebony';
                statusTag = 'Đáp án đúng';
              } else if (isSelected && !isRightAnswer) {
                optionStyle = 'border-vermilion bg-vermilion/10 text-ebony';
                statusTag = 'Bạn đã chọn';
              } else {
                optionStyle =
                  'border-hairline bg-paper text-ebony-muted opacity-60';
              }
            }

            return (
              <button
                key={optionText}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 border transition-colors flex items-start justify-between gap-4 min-h-[56px] ${optionStyle} ${
                  hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="font-mono text-sm font-medium text-indigo pt-0.5 shrink-0">
                    {OPTION_LETTERS[idx]}.
                  </span>
                  <span className="text-base leading-relaxed">{optionText}</span>
                </div>

                {hasAnsweredCurrent && statusTag && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 pt-1 ${
                      isRightAnswer ? 'text-jade' : 'text-vermilion'
                    }`}
                  >
                    {isRightAnswer ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <X className="w-4 h-4" />
                    )}
                    <span>{statusTag}</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation Box */}
        {hasAnsweredCurrent && (
          <div className="border border-hairline bg-paper-deep/65 p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              {selectedOption === currentQuestion.correctIndex ? (
                <span className="inline-flex items-center gap-2 text-jade">
                  <Check className="w-4 h-4" />
                  <span>Chính xác — Giải thích kiến thức</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 text-vermilion">
                  <X className="w-4 h-4" />
                  <span>Chưa chính xác — Giải thích kiến thức</span>
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-ebony/90 leading-relaxed">
              {currentQuestion.explanation}
            </p>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo text-paper text-sm font-medium hover:bg-indigo-bright transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {currentIndex + 1 < totalQuestions
                    ? 'Câu tiếp theo'
                    : 'Xem tổng kết điểm'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

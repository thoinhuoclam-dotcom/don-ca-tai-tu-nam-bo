import { useState } from 'react';
import {
  CLASSIC_GROUPS,
  ClassicGroupId,
  DA_CO_IMAGE,
  TWENTY_CLASSICS,
} from '../data/exhibitionData';
import { ArchivalArtwork } from './ArchivalArtwork';

export function ClassicsExplorer() {
  const [activeGroup, setActiveGroup] = useState<ClassicGroupId>('all');

  const currentMeta =
    CLASSIC_GROUPS.find((g) => g.id === activeGroup) ?? CLASSIC_GROUPS[0];
  const filteredPieces =
    activeGroup === 'all'
      ? TWENTY_CLASSICS
      : TWENTY_CLASSICS.filter((piece) => piece.group === activeGroup);

  return (
    <div className="space-y-14">
      {/* 20 Bài Bản Tổ Filterable Catalog */}
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-hairline-dark pb-5">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-2xl sm:text-4xl font-serif font-semibold text-ivory uppercase tracking-tight">
              Hệ Thống 20 Bài Bản Tổ
            </h3>
            <p className="text-sm text-ivory-muted leading-relaxed">
              {currentMeta.summary}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc theo hơi điệu trong 20 bài bản tổ"
            className="flex flex-wrap gap-1.5"
          >
            {CLASSIC_GROUPS.map((group) => {
              const isSelected = group.id === activeGroup;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroup(group.id)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border cursor-pointer ${
                    isSelected
                      ? 'bg-paper text-ebony border-paper'
                      : 'bg-gallery text-ivory-muted border-hairline-dark hover:border-ivory hover:text-ivory'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline-dark">
          {filteredPieces.map((piece) => (
            <div
              key={piece.order}
              className="p-4 border-r border-b border-hairline-dark bg-obsidian hover:bg-gallery transition-colors flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-ivory-muted">
                <span className="font-mono tabular-nums text-ivory">
                  {String(piece.order).padStart(2, '0')}
                </span>
                <span>{piece.groupLabel}</span>
              </div>
              <h4 className="font-serif text-xl font-semibold text-ivory">
                {piece.title}
              </h4>
              <p className="text-xs text-ivory-muted leading-relaxed">
                {piece.character}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Dạ Cổ Hoài Lang Archival Plate */}
      <div className="bg-paper text-ebony p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch border border-hairline">
        <div className="lg:col-span-7 flex flex-col">
          <ArchivalArtwork
            src={DA_CO_IMAGE}
            alt="Minh họa đêm trăng sông nước Bạc Liêu và cây đàn kìm bên ánh đèn dầu — Dạ Cổ Hoài Lang"
            caption="Hình 08 — Không gian đêm trăng sông nước gắn với bản Dạ cổ hoài lang năm 1919 tại Bạc Liêu."
            aspectClass="aspect-[16/9]"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
          <div className="text-xs uppercase tracking-widest text-indigo font-mono">
            Bạc Liêu · 1919 · Cố nhạc sĩ Cao Văn Lầu
          </div>
          <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-indigo uppercase tracking-tight leading-none">
            Dạ Cổ Hoài Lang Đến Vọng Cổ
          </h3>
          <p className="text-sm sm:text-base text-ebony/90 leading-relaxed">
            Ra đời từ nỗi niềm thương nhớ của người vợ trẻ nghe tiếng trống điểm
            canh khuya, <strong className="font-semibold">Dạ cổ hoài lang</strong>{' '}
            gồm 20 câu nhịp đôi do nhạc sĩ Cao Văn Lầu (Sáu Lầu) sáng tác đã trở
            thành cầu nối kỳ diệu từ Đờn ca tài tử bước sang sân khấu Cải lương.
          </p>
          <div className="border-t border-hairline pt-4 space-y-2 text-sm text-ebony-muted">
            <p className="flex items-baseline justify-between gap-4">
              <span>Nhịp khởi thủy (1919)</span>
              <span className="font-mono tabular-nums text-ebony">
                Nhịp 2 · 20 câu
              </span>
            </p>
            <p className="flex items-baseline justify-between gap-4">
              <span>Phát triển thành Vọng cổ</span>
              <span className="font-mono tabular-nums text-ebony">
                Nhịp 4 → 8 → 16 → 32
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

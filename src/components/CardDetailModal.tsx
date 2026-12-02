import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import type { Sprite } from '../types';
import { SpriteCard } from './SpriteCard';

interface CardDetailModalProps {
  open: boolean;
  sprite: Sprite | null;
  studentCode?: string;
  noticeText?: string;
  showPhase2Badges?: boolean;
  onClose: () => void;
}

export function CardDetailModal({
  open,
  sprite,
  studentCode,
  noticeText,
  showPhase2Badges = false,
  onClose,
}: CardDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && sprite) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, sprite]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isOutside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        if (isOutside) onClose();
      }}
      className="m-auto w-[min(94vw,460px)] max-h-[92dvh] overflow-y-auto rounded-3xl border border-[#D5DDD7] bg-[#F6F4EE] p-5 text-[#1F2924] shadow-2xl"
    >
      {sprite && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#4A7C59]">精靈契約檔案</p>
              <h1 id={titleId} className="text-lg font-black text-[#1F2924]">
                {studentCode ? `${studentCode} 的專屬夥伴` : sprite.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉精靈卡詳情"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5DDD7] bg-[#FCFBF7] text-[#5C6B63] transition hover:bg-[#EFECE4] hover:text-[#1F2924]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {noticeText && (
            <div className="rounded-xl border border-[#D49A3A]/40 bg-[#FDF5E3] px-3.5 py-2.5 text-sm font-bold text-[#8C5C11]">
              {noticeText}
            </div>
          )}

          <SpriteCard
            sprite={sprite}
            studentCode={studentCode}
            showPhase2Badges={showPhase2Badges}
          />

          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="inline-flex min-h-11 w-full items-center justify-center rounded-2xl border border-[#1E463A]/20 bg-[#FCFBF7] px-5 py-2.5 text-sm font-bold text-[#1E463A] transition hover:bg-[#EBF2EE]"
          >
            返回畫面
          </button>
        </div>
      )}
    </dialog>
  );
}

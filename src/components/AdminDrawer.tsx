import { useEffect, useId, useRef, useState } from 'react';
import {
  KeyRound,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { SPRITES_POOL } from '../data/spritesData';
import type { Rarity } from '../types';

interface AdminDrawerProps {
  open: boolean;
  boundCount: number;
  remainingCounts: Record<Rarity, number>;
  worldStarted: boolean;
  onClose: () => void;
  onSimulateOne: () => void;
  onSimulateThirty: () => void;
  onResetAll: () => void;
  onActivateWorld: () => void;
  onReopenSummoning: () => void;
}

const ADMIN_PASSCODE = '1234';

export function AdminDrawer({
  open,
  boundCount,
  remainingCounts,
  worldStarted,
  onClose,
  onSimulateOne,
  onSimulateThirty,
  onResetAll,
  onActivateWorld,
  onReopenSummoning,
}: AdminDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const passwordInputId = useId();

  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [confirmingReset, setConfirmingReset] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setAuthError('');
      setConfirmingReset(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === ADMIN_PASSCODE) {
      setUnlocked(true);
      setPassword('');
      setAuthError('');
    } else {
      setAuthError('密碼不正確，請重新輸入。');
    }
  };

  const remainingTotal =
    remainingCounts.rare + remainingCounts.magic + remainingCounts.normal;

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
      className="ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(92vw,400px)] overflow-y-auto rounded-none rounded-l-3xl border-l border-[#D5DDD7] bg-[#F6F4EE] p-6 text-[#1F2924] shadow-2xl"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#D5DDD7] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E463A] text-[#FAF8F2]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 id={titleId} className="text-lg font-black text-[#1F2924]">
              教師管理員後台
            </h1>
            <p className="text-xs text-[#5C6B63]">班級卡池與週期控制台</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉管理員面板"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5DDD7] bg-[#FCFBF7] text-[#5C6B63] transition hover:bg-[#EFECE4] hover:text-[#1F2924]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {!unlocked ? (
        <form onSubmit={handleUnlock} className="mt-6 space-y-4">
          <div className="rounded-2xl border border-[#D5DDD7] bg-[#FCFBF7] p-4">
            <label
              htmlFor={passwordInputId}
              className="flex items-center gap-1.5 text-sm font-bold text-[#1F2924]"
            >
              <KeyRound className="h-4 w-4 text-[#4A7C59]" />
              <span>管理員驗證密碼</span>
            </label>
            <input
              id={passwordInputId}
              type="password"
              inputMode="numeric"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (authError) setAuthError('');
              }}
              placeholder="請輸入四位數密碼"
              autoFocus
              className="mt-2.5 w-full rounded-xl border border-[#B8C7BE] bg-white px-4 py-3 text-base font-medium text-[#1F2924] placeholder:text-[#8A9890]"
            />
            {authError && (
              <p role="alert" className="mt-2 text-xs font-bold text-[#B43C2E]">
                {authError}
              </p>
            )}
            <p className="mt-2.5 text-xs text-[#5C6B63]">
              本機測試提示：預設密碼為 <span className="tabular-nums font-bold">1234</span>
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-[#1E463A] px-5 py-3 text-sm font-bold text-[#FAF8F2] transition hover:bg-[#17382E]"
          >
            驗證並開啟控制台
          </button>
        </form>
      ) : (
        <div className="mt-5 space-y-5">
          {/* Status Summary */}
          <section className="rounded-2xl border border-[#D5DDD7] bg-[#FCFBF7] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#5C6B63]">目前締結契約人數</span>
              <span className="tabular-nums text-xl font-black text-[#1E463A]">
                {boundCount} / {SPRITES_POOL.length} 人
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#1E463A]/10">
              <div
                className="h-full rounded-full bg-[#4A7C59] transition-all duration-300"
                style={{
                  width: `${Math.round((boundCount / SPRITES_POOL.length) * 100)}%`,
                }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="rounded-xl border border-[#D49A3A]/40 bg-[#FDF8EC] p-2">
                <div className="text-[11px] font-bold text-[#8C5C11]">金卡剩餘</div>
                <div className="tabular-nums text-base font-black text-[#8C5C11]">
                  {remainingCounts.rare}/5
                </div>
              </div>
              <div className="rounded-xl border border-[#3B82B6]/40 bg-[#F0F7FC] p-2">
                <div className="text-[11px] font-bold text-[#1F5A88]">藍卡剩餘</div>
                <div className="tabular-nums text-base font-black text-[#1F5A88]">
                  {remainingCounts.magic}/10
                </div>
              </div>
              <div className="rounded-xl border border-[#B8C7BE] bg-[#FCFBF7] p-2">
                <div className="text-[11px] font-bold text-[#42534A]">白卡剩餘</div>
                <div className="tabular-nums text-base font-black text-[#42534A]">
                  {remainingCounts.normal}/20
                </div>
              </div>
            </div>
          </section>

          {/* World Activation Control */}
          <section className="rounded-2xl border border-[#D49A3A]/45 bg-[#FDF8EC] p-4 space-y-3">
            <div>
              <h2 className="text-sm font-black text-[#1F2924]">
                森林世界週期狀態
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5C6B63]">
                {worldStarted
                  ? '目前已進入「森林世界・第 1 週期進行中」，已關閉新抽卡並開啟班級精靈圖鑑。'
                  : '當全班完成召喚後，點擊下方按鈕解除結界，正式啟動本週期！'}
              </p>
            </div>

            {!worldStarted ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onActivateWorld();
                }}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#D49A3A] px-4 py-3 text-sm font-black text-[#1F2924] shadow-sm transition hover:bg-[#C3892B] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                <span>開啟森林世界・正式啟動本週期</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onReopenSummoning}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#1E463A]/25 bg-[#FCFBF7] px-4 py-2.5 text-xs font-bold text-[#1E463A] transition hover:bg-[#EBF2EE]"
              >
                返回召喚階段（供測試切換）
              </button>
            )}
          </section>

          {/* Dev Simulation Helpers */}
          <section className="rounded-2xl border border-[#D5DDD7] bg-[#FCFBF7] p-4 space-y-2.5">
            <h2 className="text-sm font-black text-[#1F2924]">本機測試與模擬工具</h2>
            <p className="text-xs text-[#5C6B63]">
              快速測試卡池消耗、稀有度分布與大廳精靈牆顯示效果。
            </p>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                disabled={remainingTotal === 0}
                onClick={onSimulateOne}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#4A7C59]/35 bg-[#EEF5F0] px-4 py-2.5 text-sm font-bold text-[#1E463A] transition hover:bg-[#DFECE3] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <UserPlus className="h-4 w-4" />
                <span>模擬 1 位抽卡</span>
              </button>

              <button
                type="button"
                disabled={remainingTotal === 0}
                onClick={onSimulateThirty}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#3B82B6]/35 bg-[#EAF3FA] px-4 py-2.5 text-sm font-bold text-[#1F5A88] transition hover:bg-[#DCEBF7] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Users className="h-4 w-4" />
                <span>一鍵模擬 30 人抽卡</span>
              </button>
            </div>
          </section>

          {/* Destructive Reset with Confirmation */}
          <section className="rounded-2xl border border-[#B43C2E]/25 bg-[#FDF5F4] p-4 space-y-2.5">
            <h2 className="text-sm font-black text-[#8F2D22]">重置班級資料</h2>
            <p className="text-xs text-[#6E443F]">
              將清除所有學生契約紀錄並恢復 35 張完整卡池。
            </p>

            {!confirmingReset ? (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#B43C2E]/35 bg-white px-4 py-2.5 text-sm font-bold text-[#B43C2E] transition hover:bg-[#FCEBE9]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>重置資料</span>
              </button>
            ) : (
              <div className="space-y-2 pt-1">
                <p className="text-xs font-bold text-[#B43C2E]">
                  確定要清空全部契約紀錄並重設為 35 張卡池嗎？
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="min-h-11 rounded-xl border border-[#D5DDD7] bg-white px-3 py-2 text-xs font-bold text-[#42534A] hover:bg-[#F4F2EC]"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmingReset(false);
                    }}
                    className="min-h-11 rounded-xl bg-[#B43C2E] px-3 py-2 text-xs font-bold text-white hover:bg-[#993024]"
                  >
                    確認重置
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </dialog>
  );
}

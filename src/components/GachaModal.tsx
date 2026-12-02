import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Leaf, Sparkles, X } from 'lucide-react';
import { RARITY_META } from '../data/spritesData';
import type { Sprite } from '../types';
import { SpriteCard } from './SpriteCard';

type RitualPhase = 'ready' | 'charging' | 'flipping' | 'revealed';

interface GachaModalProps {
  open: boolean;
  studentCode: string;
  onRequestDraw: () => Sprite | null;
  onConfirmBinding: (studentCode: string, sprite: Sprite) => void;
  onClose: () => void;
}

const PARTICLES = Array.from({ length: 14 }, (_, idx) => ({
  id: idx,
  angle: (idx * 360) / 14,
  distance: 95 + (idx % 3) * 38,
  size: 6 + (idx % 3) * 3,
}));

export function GachaModal({
  open,
  studentCode,
  onRequestDraw,
  onConfirmBinding,
  onClose,
}: GachaModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<RitualPhase>('ready');
  const [drawnSprite, setDrawnSprite] = useState<Sprite | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const t of timersRef.current) window.clearTimeout(t);
    timersRef.current = [];
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setPhase('ready');
      setDrawnSprite(null);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      clearTimers();
      dialog.close();
    }

    return () => clearTimers();
  }, [open]);

  const handleStartSummon = () => {
    if (phase !== 'ready') return;
    const sprite = onRequestDraw();
    if (!sprite) {
      onClose();
      return;
    }

    setDrawnSprite(sprite);
    setPhase('charging');

    const chargeMs = prefersReducedMotion ? 350 : 1250;
    const flipMs = prefersReducedMotion ? 200 : 750;

    const t1 = window.setTimeout(() => {
      setPhase('flipping');
    }, chargeMs);

    const t2 = window.setTimeout(() => {
      setPhase('revealed');
    }, chargeMs + flipMs);

    timersRef.current.push(t1, t2);
  };

  const handleConfirm = () => {
    if (drawnSprite) {
      onConfirmBinding(studentCode, drawnSprite);
    }
    onClose();
  };

  const handleDialogCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    if (phase === 'charging' || phase === 'flipping') {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    if (phase === 'revealed' && drawnSprite) {
      onConfirmBinding(studentCode, drawnSprite);
    }
    onClose();
  };

  const rarity = drawnSprite?.rarity ?? 'normal';
  const isRareCharge = phase === 'charging' && rarity === 'rare';
  const isMagicCharge = phase === 'charging' && rarity === 'magic';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleDialogCancel}
      className="m-auto w-[min(94vw,480px)] max-h-[92dvh] overflow-y-auto rounded-3xl border border-[#D5DDD7] bg-[#F6F4EE] p-0 text-[#1F2924] shadow-2xl"
    >
      <motion.div
        animate={
          isRareCharge && !prefersReducedMotion
            ? { x: [0, -6, 6, -5, 5, -3, 3, 0], y: [0, 3, -3, 2, -2, 0] }
            : { x: 0, y: 0 }
        }
        transition={{ duration: 0.55, repeat: isRareCharge ? 1 : 0 }}
        className="relative overflow-hidden p-5 sm:p-6"
      >
        {/* Rare Light Pillar & Golden Flash */}
        <AnimatePresence>
          {isRareCharge && (
            <>
              <motion.div
                initial={{ opacity: 0, scaleY: 0.2 }}
                animate={{ opacity: [0, 0.9, 0.55], scaleY: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-40 bg-gradient-to-t from-[#D49A3A]/45 via-[#FCE6A6]/65 to-[#D49A3A]/15 blur-xl"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.55, 0] }}
                transition={{ duration: 0.9 }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#FDF3D0]"
              />
            </>
          )}
          {isMagicCharge && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 0.45, 0], scale: [0.6, 1.45, 1.85] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.15 }}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#3B82B6]/60 bg-[#8BC5EA]/20"
            />
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#4A7C59]">
              森林召喚儀式
            </p>
            <h1 id={titleId} className="text-lg font-black text-[#1F2924]">
              契約召喚者：<span className="tabular-nums text-[#1E463A]">{studentCode}</span>
            </h1>
          </div>

          {phase === 'ready' && (
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉召喚視窗"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D5DDD7] bg-[#FCFBF7] text-[#5C6B63] transition hover:bg-[#EFECE4] hover:text-[#1F2924]"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Stage Content */}
        <div className="relative z-10 mt-5">
          {/* STAGE 0 & 1: Rune Ring & Charge */}
          {(phase === 'ready' || phase === 'charging') && (
            <div className="flex flex-col items-center py-4">
              <div className="relative flex h-60 w-60 items-center justify-center">
                {/* Outer Rotating Rune Ring */}
                <motion.svg
                  viewBox="0 0 240 240"
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: 360 }
                  }
                  transition={{
                    duration: phase === 'charging' ? 2.4 : 18,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute inset-0 h-full w-full"
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="108"
                    fill="none"
                    stroke={
                      isRareCharge
                        ? '#D49A3A'
                        : isMagicCharge
                          ? '#3B82B6'
                          : '#4A7C59'
                    }
                    strokeWidth="2"
                    strokeDasharray="10 8"
                    opacity="0.7"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="92"
                    fill="none"
                    stroke={
                      isRareCharge
                        ? '#E5B95C'
                        : isMagicCharge
                          ? '#79B6E2'
                          : '#87A992'
                    }
                    strokeWidth="1.5"
                    strokeDasharray="3 7"
                  />
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <circle
                      key={deg}
                      cx={120 + 108 * Math.cos((deg * Math.PI) / 180)}
                      cy={120 + 108 * Math.sin((deg * Math.PI) / 180)}
                      r="4"
                      fill={
                        isRareCharge
                          ? '#D49A3A'
                          : isMagicCharge
                            ? '#3B82B6'
                            : '#4A7C59'
                      }
                    />
                  ))}
                </motion.svg>

                {/* Inner Aura Pulse */}
                <motion.div
                  animate={
                    phase === 'charging'
                      ? { scale: [1, 1.25, 1.08, 1.32], opacity: [0.4, 0.9, 0.6, 1] }
                      : { scale: [0.96, 1.04, 0.96], opacity: [0.25, 0.45, 0.25] }
                  }
                  transition={{
                    duration: phase === 'charging' ? 1.15 : 3.2,
                    repeat: phase === 'charging' ? 0 : Infinity,
                  }}
                  aria-hidden="true"
                  className="absolute h-40 w-40 rounded-full"
                  style={{
                    background:
                      phase === 'charging'
                        ? rarity === 'rare'
                          ? 'radial-gradient(circle, rgba(247,214,126,0.9) 0%, rgba(212,154,58,0.28) 65%, transparent 100%)'
                          : rarity === 'magic'
                            ? 'radial-gradient(circle, rgba(139,197,234,0.85) 0%, rgba(59,130,182,0.24) 65%, transparent 100%)'
                            : 'radial-gradient(circle, rgba(224,236,227,0.9) 0%, rgba(136,168,146,0.22) 65%, transparent 100%)'
                        : 'radial-gradient(circle, rgba(169,204,179,0.5) 0%, transparent 72%)',
                  }}
                />

                {/* Core Emblem */}
                <motion.div
                  animate={
                    phase === 'charging' && !prefersReducedMotion
                      ? { scale: [1, 0.92, 1.12, 0.96, 1.18], rotate: [0, -5, 5, -4, 4, 0] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 1.1 }}
                  className={`relative flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 shadow-lg ${
                    isRareCharge
                      ? 'border-[#D49A3A] bg-[#FDF6E2] text-[#9A6512]'
                      : isMagicCharge
                        ? 'border-[#3B82B6] bg-[#EDF6FC] text-[#1F5A88]'
                        : 'border-[#1E463A]/30 bg-[#FCFBF7] text-[#1E463A]'
                  }`}
                >
                  {isRareCharge ? (
                    <Sparkles className="h-10 w-10 text-[#D49A3A]" />
                  ) : (
                    <Leaf className="h-10 w-10" />
                  )}
                  <span className="mt-1 text-xs font-black">
                    {phase === 'charging' ? '魔力共鳴中' : '契約之核'}
                  </span>
                </motion.div>
              </div>

              <p className="mt-3 text-center text-sm font-medium text-[#5C6B63]">
                {phase === 'ready'
                  ? '深呼吸，按下召喚陣核心，迎接屬於你的森林夥伴！'
                  : rarity === 'rare'
                    ? '金色古森光柱降臨！傳說級夥伴正在回應你的呼喚……'
                    : rarity === 'magic'
                      ? '湛藍靈光漣漪擴散！精良夥伴即將現身……'
                      : '柔和森霧輕輕聚集，森林小精靈正朝你走來……'}
              </p>

              <button
                type="button"
                disabled={phase !== 'ready'}
                onClick={handleStartSummon}
                autoFocus
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#1E463A] px-6 py-3.5 text-base font-bold text-[#FAF8F2] shadow-md transition hover:bg-[#17382E] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Sparkles className="h-5 w-5 text-[#E8B85B]" />
                <span>
                  {phase === 'ready' ? '注入森林魔力・召喚夥伴' : '召喚陣啟動中……'}
                </span>
              </button>
            </div>
          )}

          {/* STAGE 2: 3D Card Flip */}
          {phase === 'flipping' && drawnSprite && (
            <div className="relative flex flex-col items-center justify-center py-6">
              {/* Particle Burst */}
              {!prefersReducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  {PARTICLES.map((p) => {
                    const rad = (p.angle * Math.PI) / 180;
                    const tx = Math.cos(rad) * p.distance;
                    const ty = Math.sin(rad) * p.distance;
                    return (
                      <motion.span
                        key={p.id}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                        animate={{ x: tx, y: ty, opacity: 0, scale: 1.15 }}
                        transition={{ duration: 0.72, ease: 'easeOut' }}
                        className="absolute rounded-full"
                        style={{
                          width: p.size,
                          height: p.size,
                          backgroundColor:
                            rarity === 'rare'
                              ? '#D49A3A'
                              : rarity === 'magic'
                                ? '#3B82B6'
                                : '#4A7C59',
                        }}
                      />
                    );
                  })}
                </div>
              )}

              <div className="perspective-1200 w-full max-w-[300px]">
                <motion.div
                  initial={{ rotateY: 0, scale: 0.92 }}
                  animate={{ rotateY: 180, scale: 1 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  className="preserve-3d relative h-[360px] w-full"
                >
                  {/* Card Back */}
                  <div
                    className={`backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 p-6 ${
                      rarity === 'rare'
                        ? 'border-[#D49A3A] bg-gradient-to-b from-[#2B4C3F] to-[#1A342A]'
                        : rarity === 'magic'
                          ? 'border-[#3B82B6] bg-gradient-to-b from-[#224A5E] to-[#173344]'
                          : 'border-[#8FA899] bg-gradient-to-b from-[#295143] to-[#1C3B31]'
                    }`}
                  >
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#E6C57A]/60 bg-[#FAF8F2]/10">
                      <Leaf className="h-12 w-12 text-[#E6C57A]" />
                    </div>
                    <p className="mt-4 text-sm font-bold tracking-widest text-[#FAF8F2]">
                      森林契約卡
                    </p>
                  </div>

                  {/* Card Front Peek */}
                  <div
                    style={{ transform: 'rotateY(180deg)' }}
                    className={`backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-6 text-center ${
                      rarity === 'rare'
                        ? 'card-rare'
                        : rarity === 'magic'
                          ? 'card-magic'
                          : 'card-normal'
                    }`}
                  >
                    <Sparkles className="h-10 w-10 text-[#D49A3A]" />
                    <p className="mt-3 text-lg font-black text-[#1F2924]">
                      {drawnSprite.name}
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#5C6B63]">
                      {RARITY_META[drawnSprite.rarity].label}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          )}

          {/* STAGE 3: Revealed Contract Card */}
          {phase === 'revealed' && drawnSprite && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="space-y-4"
            >
              <div className="rounded-xl bg-[#1E463A]/8 px-3.5 py-2 text-center text-xs font-bold text-[#1E463A]">
                {drawnSprite.rarity === 'rare'
                  ? '傳說降臨！你成功喚醒了極稀有的金卡精靈！'
                  : drawnSprite.rarity === 'magic'
                    ? '太棒了！你與精良藍卡精靈產生了共鳴！'
                    : '契約成立！你的森林小精靈已準備好與你一起冒險！'}
              </div>

              <SpriteCard sprite={drawnSprite} studentCode={studentCode} />

              <button
                type="button"
                onClick={handleConfirm}
                autoFocus
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#1E463A] px-6 py-3.5 text-base font-bold text-[#FAF8F2] shadow-md transition hover:bg-[#17382E] active:scale-[0.98]"
              >
                確認締結契約並返回大廳
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </dialog>
  );
}

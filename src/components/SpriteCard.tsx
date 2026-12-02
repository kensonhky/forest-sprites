import { Sparkles, Star } from 'lucide-react';
import {
  ELEMENT_META,
  RARITY_META,
  STAT_FIELDS,
  getStatSum,
} from '../data/spritesData';
import type { Sprite } from '../types';
import { SpriteArtwork } from './SpriteArtwork';

interface SpriteCardProps {
  sprite: Sprite;
  studentCode?: string;
  compact?: boolean;
  showPhase2Badges?: boolean;
  onClick?: () => void;
}

export function SpriteCard({
  sprite,
  studentCode,
  compact = false,
  showPhase2Badges = false,
  onClick,
}: SpriteCardProps) {
  const rarityMeta = RARITY_META[sprite.rarity];
  const elementMeta = ELEMENT_META[sprite.element];
  const totalPower = getStatSum(sprite.stats);

  const surfaceClass =
    sprite.rarity === 'rare'
      ? 'card-rare'
      : sprite.rarity === 'magic'
        ? 'card-magic'
        : 'card-normal';

  const Wrapper = onClick ? 'button' : 'article';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`group relative w-full overflow-hidden rounded-2xl text-left transition-transform duration-200 ${surfaceClass} ${
        onClick
          ? 'cursor-pointer hover:-translate-y-0.5 active:scale-[0.98]'
          : ''
      } ${compact ? 'p-3.5' : 'p-5'}`}
    >
      {/* Rarity Sheen Overlays */}
      {sprite.rarity === 'magic' && (
        <div
          aria-hidden="true"
          className="magic-ripple-overlay pointer-events-none absolute inset-y-0 left-0 w-1/2"
        />
      )}
      {sprite.rarity === 'rare' && (
        <div
          aria-hidden="true"
          className="rare-shimmer-overlay pointer-events-none absolute inset-y-0 left-0 w-1/2"
        />
      )}

      {/* Rare Corner Ornament Stars */}
      {sprite.rarity === 'rare' && !compact && (
        <>
          <Star
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 fill-[#D49A3A] text-[#D49A3A] opacity-80"
          />
          <Star
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 fill-[#D49A3A] text-[#D49A3A] opacity-80"
          />
        </>
      )}

      {/* Top Metadata Row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${rarityMeta.badgeBg} ${rarityMeta.badgeText} ${rarityMeta.badgeBorder}`}
        >
          {sprite.rarity === 'rare' && <Sparkles className="h-3 w-3" />}
          {compact ? rarityMeta.shortLabel : rarityMeta.label}
        </span>

        <div className="flex items-center gap-1.5">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${elementMeta.badgeBg} ${elementMeta.badgeText}`}
          >
            {sprite.element}
          </span>
          {!compact && (
            <span className="tabular-nums rounded-full bg-[#1E463A]/10 px-2 py-0.5 text-xs font-bold text-[#1E463A]">
              第 1 級
            </span>
          )}
        </div>
      </div>

      {/* Artwork Frame */}
      <div
        className={`relative z-10 mt-2.5 overflow-hidden rounded-xl border border-[#1F2924]/10 bg-[#FAF7EF] ${
          compact ? 'aspect-[200/140]' : 'aspect-[200/150]'
        }`}
      >
        <SpriteArtwork
          archetype={sprite.archetype}
          element={sprite.element}
          rarity={sprite.rarity}
          name={sprite.name}
        />
        {studentCode && (
          <div className="tabular-nums absolute bottom-2 left-2 rounded-lg bg-[#1E463A]/90 px-2.5 py-1 text-xs font-bold text-[#FAF8F2] shadow-sm">
            契約夥伴：{studentCode}
          </div>
        )}
      </div>

      {/* Name & Title */}
      <div className="relative z-10 mt-3 flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <h3
            className={`truncate font-black tracking-tight text-[#1F2924] ${
              compact ? 'text-base' : 'text-xl'
            }`}
          >
            {sprite.name}
          </h3>
          {!compact && (
            <p className="mt-0.5 text-xs font-medium text-[#5C6B63]">
              {sprite.title}
            </p>
          )}
        </div>
        <div className="shrink-0 text-right">
          <div className="text-[11px] font-medium text-[#5C6B63]">總戰力</div>
          <div className="tabular-nums text-base font-black text-[#1E463A]">
            {totalPower}
          </div>
        </div>
      </div>

      {/* Compact Footer vs Full Stats */}
      {compact ? (
        <div className="relative z-10 mt-2.5 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#5C6B63]">
            <span>成長潛力</span>
            <span className="font-bold tracking-wider text-[#B67A1E]">
              {sprite.growthStars}
            </span>
          </div>
          {showPhase2Badges && (
            <div className="flex flex-wrap gap-1 pt-1 border-t border-[#1F2924]/10">
              <span className="rounded-md bg-[#1E463A]/8 px-2 py-0.5 text-[11px] font-medium text-[#1E463A]">
                即將開放：每日好習慣打卡
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-10 mt-4 space-y-3.5">
          {/* 6-Stat Bars */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-xl bg-[#FFFFFF]/75 p-3 border border-[#1F2924]/8">
            {STAT_FIELDS.map(({ key, label, maxScale }) => {
              const value = sprite.stats[key];
              const pct = Math.min(100, Math.round((value / maxScale) * 100));
              return (
                <div key={key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#1F2924]">{label}</span>
                    <span className="tabular-nums font-bold text-[#1E463A]">
                      {value}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#1F2924]/10">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: rarityMeta.barColor,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Growth Rating */}
          <div className="flex items-center justify-between rounded-xl bg-[#FAF6EC] px-3.5 py-2 border border-[#D49A3A]/25">
            <span className="text-xs font-bold text-[#5C6B63]">成長評級</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-wider text-[#C68621]">
                {sprite.growthStars}
              </span>
              <span className="tabular-nums text-xs font-semibold text-[#1F2924]">
                {sprite.growthRateText}
              </span>
            </div>
          </div>

          {/* Signature Skill */}
          <div className="rounded-xl bg-[#1E463A]/[0.05] p-3 border border-[#1E463A]/12">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#1E463A]">
              <Sparkles className="h-3.5 w-3.5 text-[#D49A3A]" />
              <span>專屬技能：{sprite.skillName}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#42534A]">
              {sprite.skillDesc}
            </p>
            <p className="mt-1.5 text-[11px] italic text-[#5C6B63]">
              「{sprite.lore}」
            </p>
          </div>

          {/* Phase 2 Preview Actions (in World Active state) */}
          {showPhase2Badges && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="rounded-lg border border-dashed border-[#4A7C59]/45 bg-[#E9F2EC]/70 px-2.5 py-1 text-[11px] font-semibold text-[#1E463A]">
                即將開放：每日好習慣打卡
              </span>
              <span className="rounded-lg border border-dashed border-[#D49A3A]/55 bg-[#FBF2DF]/70 px-2.5 py-1 text-[11px] font-semibold text-[#8C5C11]">
                即將開放：課堂加分
              </span>
              <span className="rounded-lg border border-dashed border-[#3B82B6]/45 bg-[#E6F2FA]/70 px-2.5 py-1 text-[11px] font-semibold text-[#1F5A88]">
                即將開放：週末淘汰賽
              </span>
            </div>
          )}
        </div>
      )}
    </Wrapper>
  );
}

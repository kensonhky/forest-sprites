import { useEffect, useId, useMemo, useState } from 'react';
import {
  Award,
  CalendarCheck2,
  Compass,
  Filter,
  Leaf,
  Search,
  Settings2,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { AdminDrawer } from './components/AdminDrawer';
import { CardDetailModal } from './components/CardDetailModal';
import { GachaModal } from './components/GachaModal';
import { SpriteCard } from './components/SpriteCard';
import { WorldTransition } from './components/WorldTransition';
import {
  ALL_ELEMENTS,
  RARITY_META,
  SPRITE_BY_ID,
  SPRITES_POOL,
} from './data/spritesData';
import type {
  ElementType,
  ForestWorldState,
  Rarity,
  Sprite,
  ToastItem,
} from './types';
import {
  clearForestState,
  drawRandomSpriteFromPool,
  getRemainingCounts,
  loadForestState,
  normalizeStudentCode,
  saveForestState,
  simulatePulls,
} from './utils/storage';

export default function App() {
  const [worldState, setWorldState] = useState<ForestWorldState>(() =>
    loadForestState()
  );

  // Form states
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');
  const codeInputId = useId();

  // State B lookup & filters
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState('');
  const lookupInputId = useId();
  const [rarityFilter, setRarityFilter] = useState<Rarity | 'all'>('all');
  const [elementFilter, setElementFilter] = useState<ElementType | 'all'>('all');
  const [galleryQuery, setGalleryQuery] = useState('');

  // Overlays
  const [gachaTargetCode, setGachaTargetCode] = useState<string | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [detailState, setDetailState] = useState<{
    sprite: Sprite;
    studentCode?: string;
    noticeText?: string;
  } | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    saveForestState(worldState);
  }, [worldState]);

  const pushToast = (
    message: string,
    tone: ToastItem['tone'] = 'info'
  ) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  };

  const remainingCounts = useMemo(
    () => getRemainingCounts(worldState.availableIds),
    [worldState.availableIds]
  );

  const remainingTotal = worldState.availableIds.length;
  const boundCount = worldState.bindings.length;

  const bindingByCode = useMemo(() => {
    const map = new Map<string, { sprite: Sprite; studentCode: string }>();
    for (const b of worldState.bindings) {
      const sprite = SPRITE_BY_ID[b.spriteId];
      if (sprite) {
        map.set(b.studentCode, { sprite, studentCode: b.studentCode });
      }
    }
    return map;
  }, [worldState.bindings]);

  const filteredBindings = useMemo(() => {
    const q = normalizeStudentCode(galleryQuery);
    return worldState.bindings
      .map((b) => ({
        binding: b,
        sprite: SPRITE_BY_ID[b.spriteId],
      }))
      .filter((entry): entry is { binding: typeof entry.binding; sprite: Sprite } => {
        if (!entry.sprite) return false;
        if (rarityFilter !== 'all' && entry.sprite.rarity !== rarityFilter) {
          return false;
        }
        if (elementFilter !== 'all' && entry.sprite.element !== elementFilter) {
          return false;
        }
        if (q) {
          const codeMatch = entry.binding.studentCode.includes(q);
          const nameMatch = entry.sprite.name.toUpperCase().includes(q);
          if (!codeMatch && !nameMatch) return false;
        }
        return true;
      });
  }, [worldState.bindings, rarityFilter, elementFilter, galleryQuery]);

  // State A: Enter Summon Gate
  const handleEnterSummonGate = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeStudentCode(codeInput);
    if (!normalized) {
      setCodeError('請先輸入你的班級座號或代號（例如：3A 12）。');
      return;
    }

    setCodeError('');

    const existing = bindingByCode.get(normalized);
    if (existing) {
      pushToast('你已經與精靈締結契約囉！已為你開啟專屬夥伴卡。', 'warning');
      setDetailState({
        sprite: existing.sprite,
        studentCode: existing.studentCode,
        noticeText: '你已經與精靈締結契約囉！每位同學在每個週期僅能締結一位專屬夥伴。',
      });
      return;
    }

    if (remainingTotal === 0) {
      setCodeError('本週期 35 張精靈卡池已全數締結完畢，請通知老師開啟森林世界！');
      return;
    }

    setGachaTargetCode(normalized);
  };

  const handleRequestDraw = (): Sprite | null => {
    const sprite = drawRandomSpriteFromPool(worldState.availableIds);
    if (!sprite) {
      pushToast('卡池已空，無法進行召喚。', 'warning');
      return null;
    }
    return sprite;
  };

  const handleConfirmBinding = (studentCode: string, sprite: Sprite) => {
    setWorldState((prev) => {
      if (prev.bindings.some((b) => b.studentCode === studentCode)) {
        return prev;
      }
      return {
        ...prev,
        availableIds: prev.availableIds.filter((id) => id !== sprite.id),
        bindings: [
          {
            studentCode,
            spriteId: sprite.id,
            boundAt: new Date().toISOString(),
          },
          ...prev.bindings,
        ],
      };
    });
    setCodeInput('');
    pushToast(
      `${studentCode} 已成功與「${sprite.name}」締結契約！`,
      'success'
    );
  };

  // State B: Lookup my sprite card
  const handleLookupMyCard = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeStudentCode(lookupInput);
    if (!normalized) {
      setLookupError('請輸入班級座號或代號以查詢你的精靈卡。');
      return;
    }
    const existing = bindingByCode.get(normalized);
    if (!existing) {
      setLookupError(`查無「${normalized}」的契約紀錄，請確認班級座號是否輸入正確。`);
      return;
    }
    setLookupError('');
    setDetailState({
      sprite: existing.sprite,
      studentCode: existing.studentCode,
    });
  };

  // Admin actions
  const handleSimulateOne = () => {
    const { nextState, drawnCount } = simulatePulls(worldState, 1);
    if (drawnCount === 0) {
      pushToast('卡池已全數抽完，無法再模擬抽卡。', 'warning');
      return;
    }
    setWorldState(nextState);
    const newest = nextState.bindings[0];
    const sprite = newest ? SPRITE_BY_ID[newest.spriteId] : null;
    pushToast(
      `已模擬 ${newest?.studentCode ?? '測試學生'} 抽中「${sprite?.name ?? '森林精靈'}」。`,
      'success'
    );
  };

  const handleSimulateThirty = () => {
    const { nextState, drawnCount } = simulatePulls(worldState, 30);
    if (drawnCount === 0) {
      pushToast('卡池已全數抽完，無法再模擬抽卡。', 'warning');
      return;
    }
    setWorldState(nextState);
    pushToast(`已一鍵模擬 ${drawnCount} 位同學完成精靈契約召喚！`, 'success');
  };

  const handleResetAll = () => {
    const fresh = clearForestState();
    setWorldState(fresh);
    setCodeInput('');
    setLookupInput('');
    setRarityFilter('all');
    setElementFilter('all');
    setGalleryQuery('');
    pushToast('已重置全部契約資料，35 張森林卡池已恢復完整。', 'info');
  };

  const handleActivateWorld = () => {
    setTransitioning(true);
    window.setTimeout(() => {
      setWorldState((prev) => ({
        ...prev,
        worldStarted: true,
        worldActivatedAt: new Date().toISOString(),
      }));
      setTransitioning(false);
      pushToast('森林結界已解除！第 1 週期森林世界正式啟動。', 'success');
    }, 2000);
  };

  const handleReopenSummoning = () => {
    setWorldState((prev) => ({
      ...prev,
      worldStarted: false,
    }));
    setAdminOpen(false);
    pushToast('已切換回「召喚階段進行中」。', 'info');
  };

  return (
    <div className="paper-texture min-h-dvh pb-16">
      {/* Top Navigation & Live Pool Header */}
      <header className="sticky top-0 z-30 border-b border-[#D5DDD7]/90 bg-[#F6F4EE]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1E463A] text-[#F7DC9A] shadow-sm">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-[#1F2924] sm:text-xl">
                  {worldState.worldStarted
                    ? '森林世界・第 1 週期進行中'
                    : '森林小精靈・契約召喚祭典'}
                </h1>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    worldState.worldStarted
                      ? 'bg-[#D49A3A]/20 text-[#8C5C11]'
                      : 'bg-[#4A7C59]/15 text-[#1E463A]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      worldState.worldStarted ? 'bg-[#D49A3A]' : 'bg-[#4A7C59]'
                    }`}
                  />
                  {worldState.worldStarted ? '世界樹已甦醒' : '召喚階段進行中'}
                </span>
              </div>

              <p className="tabular-nums mt-0.5 text-xs font-medium text-[#5C6B63]">
                {worldState.worldStarted
                  ? `本週期已登錄契約夥伴：${boundCount} / ${SPRITES_POOL.length} 位`
                  : `剩餘卡池：金卡 ${remainingCounts.rare}/5 ・ 藍卡 ${remainingCounts.magic}/10 ・ 白卡 ${remainingCounts.normal}/20`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#1E463A]/20 bg-[#FCFBF7] px-4 py-2 text-sm font-bold text-[#1E463A] shadow-xs transition hover:bg-[#EBF2EE] active:scale-[0.98]"
          >
            <Settings2 className="h-4 w-4" />
            <span>管理員後台</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
        {/* ================= STATE A: SUMMONING PHASE ================= */}
        {!worldState.worldStarted ? (
          <div className="space-y-8">
            {/* Hero Summon Gate */}
            <section className="relative overflow-hidden rounded-3xl border border-[#D5DDD7] bg-[#FCFBF7] p-6 shadow-sm sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[#4A7C59]/10 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-[#D49A3A]/12 blur-2xl"
              />

              <div className="relative z-10 mx-auto max-w-xl text-center">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#4A7C59]/30 bg-[#EEF5F0] px-3.5 py-1 text-xs font-bold text-[#1E463A]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D49A3A]" />
                  <span>森林召喚大廳・35 張限量班級卡池</span>
                </div>

                <h2 className="mt-3 text-balance text-2xl font-black tracking-tight text-[#1F2924] sm:text-3xl">
                  輸入班級座號，喚醒你的專屬森林小精靈
                </h2>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-[#5C6B63]">
                  每張精靈卡都是全班獨一無二的夥伴，締結契約後即從卡池中移出並永久記錄於你的座號下。
                </p>

                {/* Live Pool Counters */}
                <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                  <div className="rounded-2xl border border-[#D49A3A]/45 bg-[#FDF8EC] px-3 py-2.5">
                    <div className="text-xs font-bold text-[#8C5C11]">金卡・傳說</div>
                    <div className="tabular-nums mt-0.5 text-lg font-black text-[#8C5C11]">
                      {remainingCounts.rare} / 5
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#3B82B6]/40 bg-[#F0F7FC] px-3 py-2.5">
                    <div className="text-xs font-bold text-[#1F5A88]">藍卡・精良</div>
                    <div className="tabular-nums mt-0.5 text-lg font-black text-[#1F5A88]">
                      {remainingCounts.magic} / 10
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#B8C7BE] bg-[#FAF9F4] px-3 py-2.5">
                    <div className="text-xs font-bold text-[#42534A]">白卡・普通</div>
                    <div className="tabular-nums mt-0.5 text-lg font-black text-[#42534A]">
                      {remainingCounts.normal} / 20
                    </div>
                  </div>
                </div>

                {/* Student Code Form */}
                <form
                  onSubmit={handleEnterSummonGate}
                  className="mt-6 space-y-3 text-left"
                >
                  <div>
                    <label
                      htmlFor={codeInputId}
                      className="block text-sm font-bold text-[#1F2924]"
                    >
                      學生班級座號 / 代號
                    </label>
                    <div className="mt-1.5 flex flex-col gap-3 sm:flex-row">
                      <input
                        id={codeInputId}
                        type="text"
                        value={codeInput}
                        onChange={(e) => {
                          setCodeInput(e.target.value);
                          if (codeError) setCodeError('');
                        }}
                        placeholder="例如：3A 12"
                        autoComplete="off"
                        className="min-h-12 flex-1 rounded-2xl border border-[#B8C7BE] bg-white px-4 py-3 text-base font-bold text-[#1F2924] placeholder:font-normal placeholder:text-[#8A9890]"
                      />
                      <button
                        type="submit"
                        className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#1E463A] px-6 py-3 text-base font-bold text-[#FAF8F2] shadow-md transition hover:bg-[#17382E] active:scale-[0.98]"
                      >
                        <Compass className="h-5 w-5 text-[#E8B85B]" />
                        <span>進入森林召喚陣</span>
                      </button>
                    </div>
                    {codeError && (
                      <p
                        role="alert"
                        className="mt-2 text-xs font-bold text-[#B43C2E]"
                      >
                        {codeError}
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </section>

            {/* Partner Wall */}
            <section aria-labelledby="partner-wall-heading" className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2
                    id="partner-wall-heading"
                    className="text-xl font-black text-[#1F2924]"
                  >
                    已締結契約的森林夥伴牆
                  </h2>
                  <p className="mt-0.5 text-xs text-[#5C6B63]">
                    點擊任一張卡片可檢視完整六維數值與專屬技能。
                  </p>
                </div>
                <span className="tabular-nums rounded-full border border-[#D5DDD7] bg-[#FCFBF7] px-3 py-1 text-xs font-bold text-[#1E463A]">
                  已契約：{boundCount} / {SPRITES_POOL.length} 位
                </span>
              </div>

              {worldState.bindings.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#B8C7BE] bg-[#FCFBF7]/80 px-6 py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF5F0] text-[#4A7C59]">
                    <Leaf className="h-7 w-7" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#1F2924]">
                    召喚祭典正等待第一位小主人！
                  </h3>
                  <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#5C6B63]">
                    在上方輸入班級座號即可啟動森林召喚陣，或由右上角「管理員後台」快速模擬班級抽卡體驗。
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {worldState.bindings.map((binding) => {
                    const sprite = SPRITE_BY_ID[binding.spriteId];
                    if (!sprite) return null;
                    return (
                      <SpriteCard
                        key={binding.studentCode}
                        sprite={sprite}
                        studentCode={binding.studentCode}
                        compact
                        onClick={() =>
                          setDetailState({
                            sprite,
                            studentCode: binding.studentCode,
                          })
                        }
                      />
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        ) : (
          /* ================= STATE B: FOREST WORLD ACTIVE ================= */
          <div className="space-y-7">
            {/* World Banner + Phase 2 Preview Bar */}
            <section className="rounded-3xl border border-[#D49A3A]/45 bg-[#FCFBF7] p-6 shadow-sm sm:p-7">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF0D5] px-3 py-1 text-xs font-bold text-[#8C5C11]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>森林結界已解除・本週期冒險展開</span>
                  </div>
                  <h2 className="text-2xl font-black text-[#1F2924]">
                    班級森林圖鑑與精靈成長基地
                  </h2>
                  <p className="max-w-2xl text-sm text-[#5C6B63]">
                    召喚階段已圓滿結束！同學可隨時查詢自己的精靈卡，並期待第二階段的每日好習慣養成與週末淘汰賽。
                  </p>
                </div>

                {/* Phase 2 Preview Buttons */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      pushToast('「每日好習慣打卡」將於第二階段開放，敬請期待！', 'info')
                    }
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-dashed border-[#4A7C59]/50 bg-[#EEF5F0] px-3.5 py-2 text-xs font-bold text-[#1E463A] transition hover:bg-[#E1EFE6]"
                  >
                    <CalendarCheck2 className="h-4 w-4 text-[#4A7C59]" />
                    <span>即將開放：每日好習慣打卡</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      pushToast('「課堂加分」將於第二階段開放，敬請期待！', 'info')
                    }
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-dashed border-[#D49A3A]/60 bg-[#FDF6E5] px-3.5 py-2 text-xs font-bold text-[#8C5C11] transition hover:bg-[#FAECcf]"
                  >
                    <Award className="h-4 w-4 text-[#D49A3A]" />
                    <span>即將開放：課堂加分</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      pushToast('「週末淘汰賽」將於第二階段開放，敬請期待！', 'info')
                    }
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-dashed border-[#3B82B6]/50 bg-[#EBF5FC] px-3.5 py-2 text-xs font-bold text-[#1F5A88] transition hover:bg-[#DCECF8]"
                  >
                    <Trophy className="h-4 w-4 text-[#3B82B6]" />
                    <span>即將開放：週末淘汰賽</span>
                  </button>
                </div>
              </div>

              {/* Lookup My Sprite Card */}
              <form
                onSubmit={handleLookupMyCard}
                className="mt-5 rounded-2xl border border-[#D5DDD7] bg-[#F6F4EE]/70 p-4"
              >
                <label
                  htmlFor={lookupInputId}
                  className="block text-sm font-bold text-[#1F2924]"
                >
                  查詢我的精靈卡
                </label>
                <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                  <input
                    id={lookupInputId}
                    type="text"
                    value={lookupInput}
                    onChange={(e) => {
                      setLookupInput(e.target.value);
                      if (lookupError) setLookupError('');
                    }}
                    placeholder="輸入班級座號（例如：3A 01）"
                    className="min-h-11 flex-1 rounded-xl border border-[#B8C7BE] bg-white px-4 py-2.5 text-sm font-bold text-[#1F2924] placeholder:font-normal placeholder:text-[#8A9890]"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1E463A] px-5 py-2.5 text-sm font-bold text-[#FAF8F2] transition hover:bg-[#17382E]"
                  >
                    <Search className="h-4 w-4" />
                    <span>查詢我的精靈卡</span>
                  </button>
                </div>
                {lookupError && (
                  <p role="alert" className="mt-2 text-xs font-bold text-[#B43C2E]">
                    {lookupError}
                  </p>
                )}
              </form>
            </section>

            {/* Gallery Filters */}
            <section aria-labelledby="gallery-heading" className="space-y-4">
              <div className="flex flex-col gap-3 rounded-2xl border border-[#D5DDD7] bg-[#FCFBF7] p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-[#4A7C59]" />
                  <h2 id="gallery-heading" className="text-base font-black text-[#1F2924]">
                    班級精靈圖鑑
                  </h2>
                  <span className="tabular-nums rounded-full bg-[#EEF5F0] px-2.5 py-0.5 text-xs font-bold text-[#1E463A]">
                    顯示 {filteredBindings.length} / {boundCount} 張
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Search */}
                  <input
                    type="search"
                    aria-label="搜尋座號或精靈名稱"
                    value={galleryQuery}
                    onChange={(e) => setGalleryQuery(e.target.value)}
                    placeholder="搜尋座號或精靈名"
                    className="min-h-11 w-44 rounded-xl border border-[#B8C7BE] bg-white px-3 py-2 text-xs font-medium text-[#1F2924]"
                  />

                  {/* Rarity Select */}
                  <select
                    aria-label="依稀有度篩選"
                    value={rarityFilter}
                    onChange={(e) =>
                      setRarityFilter(e.target.value as Rarity | 'all')
                    }
                    className="min-h-11 rounded-xl border border-[#B8C7BE] bg-white px-3 py-2 text-xs font-bold text-[#1F2924]"
                  >
                    <option value="all">全部稀有度</option>
                    <option value="rare">{RARITY_META.rare.label}</option>
                    <option value="magic">{RARITY_META.magic.label}</option>
                    <option value="normal">{RARITY_META.normal.label}</option>
                  </select>

                  {/* Element Select */}
                  <select
                    aria-label="依屬性篩選"
                    value={elementFilter}
                    onChange={(e) =>
                      setElementFilter(e.target.value as ElementType | 'all')
                    }
                    className="min-h-11 rounded-xl border border-[#B8C7BE] bg-white px-3 py-2 text-xs font-bold text-[#1F2924]"
                  >
                    <option value="all">全部屬性</option>
                    {ALL_ELEMENTS.map((el) => (
                      <option key={el} value={el}>
                        {el}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredBindings.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#B8C7BE] bg-[#FCFBF7] px-6 py-12 text-center">
                  <p className="text-sm font-bold text-[#1F2924]">
                    目前沒有符合篩選條件的精靈夥伴
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRarityFilter('all');
                      setElementFilter('all');
                      setGalleryQuery('');
                    }}
                    className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl border border-[#1E463A]/20 bg-white px-4 py-2 text-xs font-bold text-[#1E463A] hover:bg-[#EEF5F0]"
                  >
                    清除篩選條件
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredBindings.map(({ binding, sprite }) => (
                    <SpriteCard
                      key={binding.studentCode}
                      sprite={sprite}
                      studentCode={binding.studentCode}
                      compact
                      showPhase2Badges
                      onClick={() =>
                        setDetailState({
                          sprite,
                          studentCode: binding.studentCode,
                        })
                      }
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Modals & Overlays */}
      <GachaModal
        open={Boolean(gachaTargetCode)}
        studentCode={gachaTargetCode ?? ''}
        onRequestDraw={handleRequestDraw}
        onConfirmBinding={handleConfirmBinding}
        onClose={() => setGachaTargetCode(null)}
      />

      <CardDetailModal
        open={Boolean(detailState)}
        sprite={detailState?.sprite ?? null}
        studentCode={detailState?.studentCode}
        noticeText={detailState?.noticeText}
        showPhase2Badges={worldState.worldStarted}
        onClose={() => setDetailState(null)}
      />

      <AdminDrawer
        open={adminOpen}
        boundCount={boundCount}
        remainingCounts={remainingCounts}
        worldStarted={worldState.worldStarted}
        onClose={() => setAdminOpen(false)}
        onSimulateOne={handleSimulateOne}
        onSimulateThirty={handleSimulateThirty}
        onResetAll={handleResetAll}
        onActivateWorld={handleActivateWorld}
        onReopenSummoning={handleReopenSummoning}
      />

      <WorldTransition active={transitioning} />

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-[min(90vw,360px)] flex-col gap-2"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-2xl border px-4 py-3 text-sm font-bold shadow-lg ${
              toast.tone === 'success'
                ? 'border-[#4A7C59]/40 bg-[#1E463A] text-[#FAF8F2]'
                : toast.tone === 'warning'
                  ? 'border-[#D49A3A]/60 bg-[#FDF5E3] text-[#8C5C11]'
                  : 'border-[#D5DDD7] bg-[#FCFBF7] text-[#1F2924]'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Trees } from 'lucide-react';

interface WorldTransitionProps {
  active: boolean;
}

export function WorldTransition({ active }: WorldTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          aria-live="assertive"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#18372D]/95 px-6 text-center text-[#FAF8F2]"
        >
          {!prefersReducedMotion && (
            <>
              <motion.div
                initial={{ scale: 0.3, opacity: 0.85 }}
                animate={{ scale: 2.8, opacity: 0 }}
                transition={{ duration: 1.8, ease: 'easeOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute h-56 w-56 rounded-full border-2 border-[#E6C06C]"
              />
              <motion.div
                initial={{ scale: 0.4, opacity: 0.7 }}
                animate={{ scale: 2.1, opacity: 0 }}
                transition={{ duration: 1.5, delay: 0.25, ease: 'easeOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute h-56 w-56 rounded-full border border-[#8DC49E]"
              />
            </>
          )}

          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative flex flex-col items-center"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#D49A3A] bg-[#244E3F] shadow-xl">
              <Trees className="h-12 w-12 text-[#F5D383]" />
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#D49A3A]/50 bg-[#D49A3A]/15 px-4 py-1 text-xs font-bold tracking-widest text-[#F7DC9A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>第 1 週期正式啟程</span>
            </div>

            <h2 className="mt-4 text-2xl font-black tracking-wide sm:text-3xl">
              森林結界解除・世界樹甦醒
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#D6E4DB]">
              所有契約精靈已同步登錄至班級森林圖鑑，準備迎接本週期的成長冒險！
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

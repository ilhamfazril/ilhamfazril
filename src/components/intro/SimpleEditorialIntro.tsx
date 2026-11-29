'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';

interface SimpleEditorialIntroProps {
  onComplete: () => void;
}

export const SimpleEditorialIntro: React.FC<SimpleEditorialIntroProps> = ({
  onComplete,
}) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdDuration = prefersReducedMotion ? 320 : 1500;
    const exitDuration = prefersReducedMotion ? 180 : 450;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, holdDuration);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, holdDuration + exitDuration);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="editorial-intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f8fafc] text-[#111827] dark:bg-[#09090b] dark:text-slate-100 px-6 select-none"
          aria-label="Memuat portofolio Ilham Fazril"
        >
          <div className="w-full max-w-xs flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#111827] text-white dark:bg-slate-100 dark:text-[#09090b] shadow-lg shadow-blue-600/10"
            >
              <span className="font-display text-base font-bold tracking-tight">
                {PORTFOLIO_PROFILE.monogram}.
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            >
              {PORTFOLIO_PROFILE.brandPrefix}
              <span className="text-[#2563eb] dark:text-blue-400">
                {PORTFOLIO_PROFILE.brandSuffix}
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-2 font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#64748b] dark:text-slate-400"
            >
              {PORTFOLIO_PROFILE.role}
            </motion.p>

            <div className="mt-7 w-44 h-[2px] rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-[#2563eb] dark:bg-blue-400"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

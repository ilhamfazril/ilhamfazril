'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { EDUCATION_HISTORY } from '../../data/portfolioData';

export const EducationSection: React.FC = () => {
  const [pressedEduId, setPressedEduId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCardClick = (id: string) => {
    setPressedEduId(id);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setPressedEduId(null);
    }, 280);
  };

  return (
    <section
      id="education"
      className="scroll-mt-[32px] sm:scroll-mt-[24px] pt-16 pb-16 sm:pt-20 sm:pb-24 border-t border-[#e2e8f0]/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[1080px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Sticky Heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[2px] text-[#2563eb] dark:text-blue-400 mb-4">
                <span className="inline-block h-[2px] w-[22px] rounded-full bg-[#2563eb] dark:bg-blue-400" />
                <span>Riwayat Pendidikan</span>
              </p>

              <h2 className="font-display text-[30px] sm:text-[40px] font-bold leading-[1.18] tracking-[-1.2px] text-[#111827] dark:text-slate-50 mb-4">
                Perjalanan belajar.
                <br />
                Dari dasar ke industri.
              </h2>

              <p className="text-[15px] leading-[1.75] text-[#64748b] dark:text-slate-400">
                Perjalanan pendidikan formal mulai dari PAUD hingga pengalaman Praktik Kerja Lapangan (PKL) yang membentuk fondasi teknis dan kedisiplinan kerja.
              </p>
            </div>
          </div>

          {/* Right Chronological Card List (01 PAUD -> 06 PKL) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {EDUCATION_HISTORY.map((entry, idx) => {
              const isRecentlyClicked = pressedEduId === entry.id;
              return (
                <motion.article
                  key={entry.id}
                  onClick={() => handleCardClick(entry.id)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-35px' }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{
                    opacity: { duration: 0.4, delay: Math.min(idx * 0.05, 0.25) },
                    y: { type: 'spring', stiffness: 420, damping: 26 },
                    scale: { type: 'spring', stiffness: 480, damping: 24 },
                  }}
                  className={`flex items-start gap-4 sm:gap-5 rounded-[18px] border p-5 sm:p-6 transition-colors duration-200 cursor-pointer ${
                    isRecentlyClicked
                      ? 'bg-slate-200/85 border-slate-300 dark:bg-slate-800 dark:border-slate-600'
                      : 'bg-white dark:bg-[#111827] border-[#e2e8f0] dark:border-slate-800 hover:bg-slate-100/80 hover:border-slate-300 active:bg-slate-200/85 dark:hover:bg-slate-800/70 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-[#eff6ff] dark:bg-blue-950/60 font-mono-tabular text-[13px] font-bold text-[#2563eb] dark:text-blue-400">
                    {entry.index}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-[17px] sm:text-[18px] font-bold tracking-[-0.4px] text-[#111827] dark:text-slate-50">
                        {entry.institution}
                      </h3>
                      <span className="rounded-[7px] bg-[#f1f5f9] dark:bg-slate-800 px-2.5 py-1 font-mono-tabular text-[11px] font-semibold text-[#475569] dark:text-slate-300">
                        {entry.period}
                      </span>
                    </div>

                    <p className="mt-1 text-[12.5px] font-medium text-[#2563eb] dark:text-blue-400">
                      {entry.level} · {entry.location}
                    </p>

                    <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#64748b] dark:text-slate-400">
                      {entry.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

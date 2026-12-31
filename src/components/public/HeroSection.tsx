'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';

const Portrait3DShowcase = dynamic(
  () =>
    import('./Portrait3DShowcase').then((mod) => mod.Portrait3DShowcase),
  {
    ssr: false,
    loading: () => (
      <div className="w-full aspect-[4/5] rounded-2xl border border-[#dbeafe] dark:border-slate-800 bg-[#eff6ff] dark:bg-slate-900 overflow-hidden">
        <img
          src={PORTFOLIO_PROFILE.photoSrc}
          alt={PORTFOLIO_PROFILE.photoAlt}
          className="h-full w-full object-cover object-[50%_65%]"
        />
      </div>
    ),
  }
);

interface HeroSectionProps {
  theme: 'light' | 'dark';
}

export const HeroSection: React.FC<HeroSectionProps> = ({ theme }) => {
  return (
    <section
      id="home"
      className="scroll-mt-[72px] relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Subtle radial glow matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -right-56 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09)_0%,rgba(37,99,235,0)_70%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.14)_0%,rgba(59,130,246,0)_70%)]"
      />

      <div className="relative mx-auto max-w-[1080px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* Left Column: Hero Content */}
          <motion.div
            initial={{ opacity: 0.99, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[2px] text-[#2563eb] dark:text-blue-400 mb-4">
              <span className="inline-block h-[2px] w-[22px] rounded-full bg-[#2563eb] dark:bg-blue-400" />
              <span>{PORTFOLIO_PROFILE.eyebrow}</span>
            </p>

            <h1 className="font-display text-[42px] sm:text-[56px] lg:text-[68px] font-bold leading-[1.06] tracking-[-2.5px] sm:tracking-[-3.2px] text-[#111827] dark:text-slate-50 mb-6">
              {PORTFOLIO_PROFILE.headlinePrefix}
              <br />
              <span className="text-[#2563eb] dark:text-blue-400">
                {PORTFOLIO_PROFILE.headlineAccent}
              </span>
            </h1>

            <p className="max-w-[530px] text-[15px] sm:text-[16px] leading-[1.85] text-[#64748b] dark:text-slate-400 mb-8">
              {PORTFOLIO_PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <motion.a
                href="#skills"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                className="inline-flex items-center justify-center gap-2 rounded-[11px] bg-[#2563eb] hover:bg-[#1d4ed8] active:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-500 dark:active:bg-blue-700 px-5 py-3.5 text-[13px] font-bold text-white transition-colors"
              >
                <span>Lihat Keahlian</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                className="inline-flex items-center justify-center gap-2 rounded-[11px] border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3.5 text-[13px] font-bold text-[#111827] dark:text-slate-100 transition-colors hover:bg-slate-100 hover:border-slate-300 active:bg-slate-200 dark:hover:bg-slate-800 dark:hover:border-slate-700 dark:active:bg-slate-700"
              >
                <span>Hubungi Saya</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Developer Card with 3D Interactive Portrait */}
          <motion.div
            initial={{ opacity: 0.99, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[380px] rounded-[23px] border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-7 shadow-[0_24px_70px_rgba(15,23,42,0.07)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[1.7px] text-[#64748b] dark:text-slate-400">
                  Developer Card
                </span>
                <span className="font-mono-tabular text-[11px] font-medium text-[#64748b] dark:text-slate-400">
                  Cimahi, ID
                </span>
              </div>

              {/* 3D Interactive 360 Portrait */}
              <div className="mb-5">
                <Portrait3DShowcase theme={theme} />
              </div>

              <h2 className="font-display text-[22px] font-bold leading-snug text-[#111827] dark:text-slate-50">
                {PORTFOLIO_PROFILE.name}
              </h2>
              <p className="mt-1 text-[13px] text-[#64748b] dark:text-slate-400">
                {PORTFOLIO_PROFILE.role}
              </p>

              <div className="my-5 h-px w-full bg-[#e2e8f0] dark:bg-slate-800" />

              <div className="flex flex-wrap gap-1.5">
                {PORTFOLIO_PROFILE.coreTags.map((tag) => (
                  <motion.span
                    key={tag}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                    className="cursor-default select-none rounded-[7px] bg-[#f1f5f9] dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-[#475569] dark:text-slate-300 transition-colors hover:bg-slate-200/90 active:bg-slate-300/80 dark:hover:bg-slate-700 dark:active:bg-slate-600"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>

              <motion.a
                href="#contact"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 450, damping: 26 }}
                className="mt-6 flex items-center justify-between rounded-lg py-1 text-[13px] font-bold text-[#2563eb] dark:text-blue-400 transition-colors hover:text-[#1d4ed8] dark:hover:text-blue-300"
              >
                <span>WhatsApp · Instagram · TikTok</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

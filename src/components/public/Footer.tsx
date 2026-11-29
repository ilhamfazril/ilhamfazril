'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Instagram, MessageCircle } from 'lucide-react';
import { PORTFOLIO_CONTACTS, PORTFOLIO_PROFILE } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#e2e8f0] dark:border-slate-800">
      <div className="mx-auto flex min-h-[90px] max-w-[1080px] flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 py-6">
        <div>
          <div className="font-display text-[15px] font-bold text-[#111827] dark:text-slate-50">
            {PORTFOLIO_PROFILE.brandPrefix}
            <span className="text-[#2563eb] dark:text-blue-400">
              {PORTFOLIO_PROFILE.brandSuffix}
            </span>
          </div>
          <p className="mt-1 text-[12px] text-[#64748b] dark:text-slate-400">
            © 2026 {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.a
            href={PORTFOLIO_CONTACTS.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Ilham Fazril"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 24 }}
            className="grid h-9 w-9 place-items-center rounded-lg text-[#64748b] dark:text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-[#2563eb] active:bg-slate-300/70 dark:hover:bg-slate-800 dark:hover:text-blue-400"
          >
            <MessageCircle className="h-[18px] w-[18px]" />
          </motion.a>

          <motion.a
            href={PORTFOLIO_CONTACTS.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Ilham Fazril"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 24 }}
            className="grid h-9 w-9 place-items-center rounded-lg text-[#64748b] dark:text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-[#2563eb] active:bg-slate-300/70 dark:hover:bg-slate-800 dark:hover:text-blue-400"
          >
            <Instagram className="h-[18px] w-[18px]" />
          </motion.a>

          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 450, damping: 24 }}
            className="ml-1 inline-flex items-center gap-1.5 rounded-[10px] border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-[#111827] dark:text-slate-200 transition-colors hover:bg-slate-100 hover:border-slate-300 hover:text-[#2563eb] active:bg-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-400 dark:active:bg-slate-700 cursor-pointer"
          >
            <span>Ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

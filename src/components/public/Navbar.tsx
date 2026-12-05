'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Keahlian', href: '#skills' },
  { label: 'Proyek Saya', href: '#projects' },
  { label: 'Pendidikan', href: '#education' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileMenuOpen(false);
    if (href === '#home') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[#f8fafc]/92 dark:bg-[#09090b]/92 backdrop-blur-lg border-b border-slate-200/85 dark:border-slate-800/85">
      <div className="mx-auto flex h-[72px] max-w-[1080px] items-center justify-between px-6">
        {/* Left Brand */}
        <motion.a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className="inline-flex items-center gap-2.5 font-display text-[19px] font-bold tracking-tight text-[#111827] dark:text-slate-50"
          aria-label="Ilham Fazril, kembali ke beranda"
        >
          <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-[#111827] text-white dark:bg-slate-100 dark:text-[#09090b] text-[15px] tracking-tight">
            {PORTFOLIO_PROFILE.monogram}
          </span>
          <span>
            {PORTFOLIO_PROFILE.brandPrefix}
            <span className="text-[#2563eb] dark:text-blue-400">
              {PORTFOLIO_PROFILE.brandSuffix}
            </span>
          </span>
        </motion.a>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              className="rounded-lg px-2 py-1 text-[13px] font-semibold text-[#475569] dark:text-slate-400 transition-colors hover:bg-slate-200/60 hover:text-[#2563eb] active:bg-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-blue-400 dark:active:bg-slate-800"
            >
              {item.label}
            </motion.a>
          ))}

          <motion.a
            href="#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 450, damping: 25 }}
            className="inline-flex items-center gap-1 rounded-[10px] bg-[#111827] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#334155] active:bg-slate-600 dark:bg-blue-600 dark:hover:bg-blue-500 dark:active:bg-blue-700"
          >
            <span>Hubungi Saya</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.a>

          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.92, rotate: 12 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            aria-label={
              theme === 'dark' ? 'Ubah ke Mode Terang' : 'Ubah ke Mode Gelap'
            }
            className="grid h-9 w-9 place-items-center rounded-[10px] border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 text-[#111827] dark:text-slate-200 transition-colors hover:bg-slate-100 hover:border-slate-300 hover:text-[#2563eb] active:bg-slate-200 dark:hover:bg-slate-800 dark:hover:border-slate-700 dark:hover:text-blue-400 dark:active:bg-slate-700 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </motion.button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileTap={{ scale: 0.92, rotate: 12 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            aria-label={
              theme === 'dark' ? 'Ubah ke Mode Terang' : 'Ubah ke Mode Gelap'
            }
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 text-[#111827] dark:text-slate-200 active:bg-slate-200 dark:active:bg-slate-800 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </motion.button>

          <motion.button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 24 }}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#e2e8f0] dark:border-slate-800 bg-white dark:bg-slate-900 text-[#111827] dark:text-slate-200 active:bg-slate-200 dark:active:bg-slate-800 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[72px] left-0 right-0 border-b border-[#e2e8f0] dark:border-slate-800 bg-[#f8fafc]/98 dark:bg-[#09090b]/98 backdrop-blur-lg px-5 pb-5 pt-3 shadow-lg shadow-slate-900/5 dark:shadow-black/40">
          <nav className="flex flex-col gap-1" aria-label="Navigasi seluler">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#475569] dark:text-slate-300 transition-colors hover:bg-slate-200/70 hover:text-[#2563eb] active:bg-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
            <motion.a
              href="#contact"
              whileTap={{ scale: 0.97 }}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#111827] dark:bg-blue-600 px-4 py-3 text-sm font-semibold text-white active:opacity-85"
            >
              <span>Hubungi Saya</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </nav>
        </div>
      )}
    </header>
  );
};

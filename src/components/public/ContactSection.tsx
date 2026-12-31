'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { PORTFOLIO_CONTACTS } from '../../data/portfolioData';

const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const { whatsapp, instagram, tiktok } = PORTFOLIO_CONTACTS;

  return (
    <section
      id="contact"
      className="scroll-mt-[52px] sm:scroll-mt-[40px] pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-[1080px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[22px] bg-[#111827] dark:bg-[#0f172a] dark:border dark:border-slate-800 p-8 sm:p-14 text-white"
        >
          {/* Decorative circular rings matching reference contact-box */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-16 h-[330px] w-[330px] rounded-full border border-white/10 shadow-[0_0_0_35px_rgba(255,255,255,0.025),0_0_0_70px_rgba(255,255,255,0.02)]"
          />

          <div className="relative z-10 max-w-[660px]">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[2px] text-[#93c5fd] mb-4">
              <span className="inline-block h-[2px] w-[22px] rounded-full bg-[#93c5fd]" />
              <span>Let&apos;s Connect</span>
            </p>

            <h2 className="font-display text-[30px] sm:text-[42px] font-bold leading-[1.18] tracking-[-1.4px] mb-4">
              Punya ide proyek menarik?
              <br />
              Mari terhubung langsung.
            </h2>

            <p className="max-w-[520px] text-[14px] leading-[1.85] text-slate-300 mb-8">
              Saya terbuka untuk kolaborasi pengembangan website, pembuatan aplikasi web, maupun diskusi seputar software engineering. Hubungi saya langsung melalui WhatsApp, Instagram, atau TikTok di bawah ini.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
              {/* WhatsApp Direct Button Card */}
              <motion.a
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                className="group flex items-center justify-between gap-4 rounded-[14px] bg-white text-[#111827] px-5 py-4 transition-colors duration-200 hover:bg-slate-200 active:bg-slate-300"
              >
                <div className="flex items-center gap-3.5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#eff6ff] text-[#2563eb] transition-transform duration-200 group-hover:scale-105">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[1.4px] text-[#64748b]">
                      {whatsapp.label}
                    </span>
                    <span className="font-display text-[15px] font-bold text-[#111827]">
                      {whatsapp.display}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#2563eb] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>

              {/* Social Links Column: Instagram + TikTok directly underneath */}
              <div className="flex flex-col gap-3.5">
                {/* Instagram Direct Button Card */}
                <motion.a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="group flex items-center justify-between gap-4 rounded-[14px] border border-slate-600/80 bg-white/5 text-white px-5 py-4 transition-colors duration-200 hover:border-slate-400 hover:bg-white/15 active:bg-white/25"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-white/10 text-[#93c5fd] transition-transform duration-200 group-hover:scale-105">
                      <Instagram className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[1.4px] text-slate-400">
                        {instagram.label}
                      </span>
                      <span className="font-display text-[15px] font-bold text-white">
                        {instagram.display}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#93c5fd] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>

                {/* TikTok Direct Button Card */}
                <motion.a
                  href={tiktok.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="group flex items-center justify-between gap-4 rounded-[14px] border border-slate-600/80 bg-white/5 text-white px-5 py-4 transition-colors duration-200 hover:border-slate-400 hover:bg-white/15 active:bg-white/25"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-white/10 text-[#93c5fd] transition-transform duration-200 group-hover:scale-105">
                      <TikTokIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[1.4px] text-slate-400">
                        {tiktok.label}
                      </span>
                      <span className="font-display text-[15px] font-bold text-white">
                        {tiktok.display}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#93c5fd] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

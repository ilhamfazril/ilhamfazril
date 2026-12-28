'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Layers, Lock } from 'lucide-react';
import { PROJECTS_LIST } from '../../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const [pressedId, setPressedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCardPress = (id: string) => {
    setPressedId(id);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setPressedId(null);
    }, 280);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-[32px] sm:scroll-mt-[24px] pt-16 pb-16 sm:pt-20 sm:pb-24 border-t border-[#e2e8f0]/80 dark:border-slate-800/80 bg-white dark:bg-[#0c0c10]"
    >
      <div className="mx-auto max-w-[1080px] px-6">
        {/* Section Heading */}
        <div className="max-w-[620px] mb-10">
          <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[2px] text-[#2563eb] dark:text-blue-400 mb-4">
            <span className="inline-block h-[2px] w-[22px] rounded-full bg-[#2563eb] dark:bg-blue-400" />
            <span>Proyek Saya</span>
          </p>
          <h2 className="font-display text-[30px] sm:text-[40px] font-bold leading-[1.18] tracking-[-1.2px] text-[#111827] dark:text-slate-50 mb-3">
            Proyek web yang telah dibangun.
          </h2>
          <p className="text-[15px] text-[#64748b] dark:text-slate-400 max-w-[560px]">
            Pilihan aplikasi web, sistem informasi, dan platform digital interaktif yang dikembangkan untuk kebutuhan instansi maupun eksplorasi teknologi.
          </p>
        </div>

        {/* 2-Column Project Cards matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS_LIST.map((project, idx) => {
            const isRecentlyPressed = pressedId === project.id;
            return (
              <motion.article
                key={project.id}
                onClick={() => handleCardPress(project.id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-35px' }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
                transition={{
                  opacity: { duration: 0.4, delay: idx * 0.08 },
                  y: { type: 'spring', stiffness: 420, damping: 25 },
                  scale: { type: 'spring', stiffness: 480, damping: 24 },
                }}
                className={`group flex flex-col overflow-hidden rounded-[18px] border transition-colors duration-200 shadow-[0_12px_36px_rgba(15,23,42,0.04)] dark:shadow-none ${
                  isRecentlyPressed
                    ? 'bg-slate-200/80 border-slate-300 dark:bg-slate-800 dark:border-slate-600'
                    : 'bg-white dark:bg-[#111827] border-[#e2e8f0] dark:border-slate-800 hover:bg-slate-50/90 hover:border-[#bfdbfe] dark:hover:bg-slate-800/75 dark:hover:border-blue-500/50'
                }`}
              >
                {/* Sharp, Uncropped Project Preview Stage */}
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden border-b border-[#e2e8f0] dark:border-slate-800 flex items-center justify-center ${project.imageStageClass}`}
                >
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Project Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="inline-flex rounded-[7px] bg-[#eff6ff] dark:bg-blue-950/60 px-2.5 py-1 text-[11px] font-bold text-[#2563eb] dark:text-blue-400">
                      {project.category}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-slate-400 dark:text-slate-500">
                      {project.index}
                    </span>
                  </div>

                  <h3 className="font-display text-[21px] font-bold leading-snug tracking-[-0.5px] text-[#111827] dark:text-slate-50 mb-2.5">
                    {project.title}
                  </h3>

                  <p className="text-[13.5px] leading-[1.75] text-[#64748b] dark:text-slate-400 mb-5 flex-1">
                    {project.description}
                  </p>

                  {/* Tech List */}
                  <div className="flex flex-wrap gap-1.5 pb-5 border-b border-[#e2e8f0] dark:border-slate-800">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[6px] bg-[#f1f5f9] dark:bg-slate-800 px-2.5 py-1 text-[10.5px] font-semibold text-[#475569] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Footer */}
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11.5px] font-medium text-[#64748b] dark:text-slate-400">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          project.isPrivate
                            ? 'bg-amber-500'
                            : project.liveUrl
                              ? 'bg-emerald-500'
                              : 'bg-blue-500'
                        }`}
                      />
                      <span>{project.status}</span>
                    </span>

                    {project.isPrivate ? (
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#64748b] dark:text-slate-400 select-none">
                        <Lock className="h-3.5 w-3.5" />
                        <span>Khusus Internal</span>
                      </span>
                    ) : project.liveUrl ? (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[12.5px] font-bold text-[#111827] dark:text-slate-100 transition-colors hover:bg-slate-200/80 hover:text-[#2563eb] active:bg-slate-300/80 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                      >
                        <span>Kunjungi Proyek</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </motion.a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#64748b] dark:text-slate-400 select-none">
                        <Layers className="h-3.5 w-3.5" />
                        <span>Showcase Portofolio</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Braces,
  Code2,
  Container,
  Cpu,
  Database,
  Figma,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Network,
  Nfc,
  Palette,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS_LIST,
  SkillCategory,
  SkillItem,
} from '../../data/portfolioData';

function renderSkillIcon(iconKey: SkillItem['iconKey']) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'code':
      return <Code2 className={cls} />;
    case 'braces':
      return <Braces className={cls} />;
    case 'fileCode':
      return <FileCode2 className={cls} />;
    case 'terminal':
      return <Terminal className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'hardDrive':
      return <HardDrive className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'nfc':
      return <Nfc className={cls} />;
    case 'network':
      return <Network className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'gitBranch':
      return <GitBranch className={cls} />;
    case 'container':
      return <Container className={cls} />;
    case 'figma':
      return <Figma className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
  }
}

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('Semua');
  const [pressedSkillId, setPressedSkillId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSkillClick = (id: string) => {
    setPressedSkillId(id);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setPressedSkillId(null);
    }, 280);
  };

  const filteredSkills =
    activeCategory === 'Semua'
      ? SKILLS_LIST
      : SKILLS_LIST.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="scroll-mt-[32px] sm:scroll-mt-[24px] pt-16 pb-16 sm:pt-20 sm:pb-24 border-t border-[#e2e8f0]/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[1080px] px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-[620px]">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[2px] text-[#2563eb] dark:text-blue-400 mb-4">
              <span className="inline-block h-[2px] w-[22px] rounded-full bg-[#2563eb] dark:bg-blue-400" />
              <span>Tools &amp; Technologies</span>
            </p>
            <h2 className="font-display text-[30px] sm:text-[40px] font-bold leading-[1.18] tracking-[-1.2px] text-[#111827] dark:text-slate-50 mb-3">
              Keahlian &amp; Teknologi yang dikuasai.
            </h2>
            <p className="text-[15px] text-[#64748b] dark:text-slate-400 max-w-[540px]">
              Kumpulan bahasa pemrograman, framework web, manajemen database, integrasi NFC, jaringan, serta tools pengembangan perangkat lunak.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs with tactile micro-animation */}
        <div className="mb-8 flex flex-wrap gap-2">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <motion.button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                className={`rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[#2563eb] border-[#2563eb] text-white dark:bg-blue-600 dark:border-blue-600'
                    : 'bg-white dark:bg-slate-900 border-[#e2e8f0] dark:border-slate-800 text-[#475569] dark:text-slate-300 hover:bg-slate-100 hover:border-slate-300 hover:text-[#111827] active:bg-slate-200 dark:hover:bg-slate-800 dark:hover:text-white dark:active:bg-slate-700'
                }`}
              >
                {category}
              </motion.button>
            );
          })}
        </div>

        {/* Skills Grid (4 cols desktop, 2 cols mobile/tablet) with temporary grey click/hover feedback */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {filteredSkills.map((skill, idx) => {
            const isRecentlyClicked = pressedSkillId === skill.id;
            return (
              <motion.button
                key={skill.id}
                type="button"
                onClick={() => handleSkillClick(skill.id)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
                transition={{
                  opacity: { duration: 0.35, delay: Math.min(idx * 0.02, 0.2) },
                  y: { type: 'spring', stiffness: 420, damping: 24 },
                  scale: { type: 'spring', stiffness: 500, damping: 22 },
                }}
                className={`group text-left rounded-[15px] border p-5 transition-colors duration-200 cursor-pointer ${
                  isRecentlyClicked
                    ? 'bg-slate-200/90 border-slate-300 dark:bg-slate-800 dark:border-slate-600'
                    : 'bg-white dark:bg-[#111827] border-[#e2e8f0] dark:border-slate-800 hover:bg-slate-100/85 hover:border-slate-300 active:bg-slate-200/90 dark:hover:bg-slate-800/75 dark:hover:border-slate-700 dark:active:bg-slate-800'
                }`}
              >
                <div className="mb-4 grid h-[42px] w-[42px] place-items-center rounded-[11px] bg-[#f1f5f9] dark:bg-slate-800 text-[#2563eb] dark:text-blue-400 transition-transform duration-200 group-hover:scale-105 group-hover:bg-slate-200/80 dark:group-hover:bg-slate-700">
                  {renderSkillIcon(skill.iconKey)}
                </div>

                <h3 className="font-display text-[15px] font-bold tracking-[-0.3px] text-[#111827] dark:text-slate-50 mb-1.5">
                  {skill.name}
                </h3>

                <p className="text-[12px] leading-[1.65] text-[#64748b] dark:text-slate-400">
                  {skill.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

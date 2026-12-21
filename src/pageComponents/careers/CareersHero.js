"use client";

import React from "react";
import { ArrowRight, Briefcase, Flame, Globe, Coins } from "lucide-react";
import { motion } from "framer-motion";
import { careersConfig } from "../../data/careersData";
import { StaggerGrid, StaggerItem } from "../../components/common/ScrollMotion";

const statIconMap = [Briefcase, Flame, Globe, Coins];

const CareersHero = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-grid border-b border-gray-200 dark:border-white/10">
      {/* Subtle brand green ambient tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[320px] w-[620px] rounded-full bg-tertiary/15 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-tertiary/15 border border-tertiary/30 text-emerald-700 dark:text-tertiary text-xs sm:text-sm font-medium font-poppins mb-7">
            <span>{careersConfig.heroBadge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-outfit tracking-tight text-secondary dark:text-white max-w-4xl mx-auto leading-[1.15]">
            Build the Future of{" "}
            <span className="text-tertiary">
              Web3 &amp; Blockchain Security
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-labelGray dark:text-gray-300 max-w-2xl mx-auto font-nunitoSans leading-relaxed">
            {careersConfig.heroSubtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("open-roles")}
              className="group min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-tertiary hover:opacity-95 text-secondary font-semibold font-poppins text-sm sm:text-base shadow-sm transition-[background-color,transform] duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-secondary"
            >
              <span>Explore 3 Open Tracks</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("culture-and-values")}
              className="min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/80 dark:bg-white/5 border border-secondary/20 dark:border-white/10 hover:border-tertiary text-secondary dark:text-white font-medium font-poppins text-sm sm:text-base transition-colors duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-secondary"
            >
              <span>Why SecureDApp &amp; Perks</span>
            </button>
          </div>
        </motion.div>

        {/* Clean 4-column stat strip */}
        <StaggerGrid className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {careersConfig.stats.map((stat, idx) => {
            const IconComponent = statIconMap[idx] || Briefcase;
            return (
              <StaggerItem key={stat.label}>
                <div className="h-full p-5 sm:p-6 rounded-2xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-tertiary/50 text-left transition-colors duration-200">
                  <div className="w-11 h-11 rounded-xl bg-tertiary/15 text-emerald-700 dark:text-tertiary flex items-center justify-center mb-4">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="text-xl sm:text-2xl font-bold font-poppins text-secondary dark:text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-labelGray dark:text-gray-400 font-nunitoSans">
                    {stat.label}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default CareersHero;

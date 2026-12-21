"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Shield,
  Terminal,
  Zap,
  GraduationCap,
  Globe,
  Coins,
  Award,
  Compass,
  HeartPulse,
  Laptop,
  CheckCircle2,
} from "lucide-react";
import { cultureValues, perksAndBenefits } from "../../data/careersData";
import { Reveal } from "../../components/common/ScrollMotion";

const cultureIconMap = {
  ShieldAlert: Shield,
  Binary: Terminal,
  Zap,
  GraduationCap,
};

const perkIconMap = {
  Globe,
  Coins,
  Award,
  Compass,
  HeartPulse,
  Laptop,
};

const CareersCulturePerks = () => {
  const [activeTab, setActiveTab] = useState("perks");

  return (
    <section
      id="culture-and-values"
      className="py-16 sm:py-20 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm font-medium text-emerald-700 dark:text-tertiary font-nunitoSans mb-2">
            Why SecureDApp
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold font-outfit text-secondary dark:text-white tracking-tight">
            High-Impact Missions, Pure Meritocracy
          </h2>
          <p className="mt-3 text-sm sm:text-base text-labelGray dark:text-gray-300 font-nunitoSans leading-relaxed">
            We operate at the intersection of high-stakes blockchain security and decentralized
            autonomy. Explore how our team works and what you gain as an intern.
          </p>

          <div
            role="tablist"
            aria-label="Perks and Culture"
            className="mt-8 inline-flex p-1 rounded-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "perks"}
              onClick={() => setActiveTab("perks")}
              className={`min-h-[44px] cursor-pointer px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold font-poppins transition-colors duration-200 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                activeTab === "perks"
                  ? "bg-tertiary text-secondary shadow-sm"
                  : "text-labelGray dark:text-gray-300 hover:text-secondary dark:hover:text-white"
              }`}
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Perks &amp; Benefits (6)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "culture"}
              onClick={() => setActiveTab("culture")}
              className={`min-h-[44px] cursor-pointer px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold font-poppins transition-colors duration-200 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                activeTab === "culture"
                  ? "bg-tertiary text-secondary shadow-sm"
                  : "text-labelGray dark:text-gray-300 hover:text-secondary dark:hover:text-white"
              }`}
            >
              <Shield className="w-4 h-4" aria-hidden="true" />
              <span>Our DNA &amp; Values (4)</span>
            </button>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          {activeTab === "culture" ? (
            <motion.div
              key="culture"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
            >
              {cultureValues.map((val) => {
                const IconComponent = cultureIconMap[val.icon] || Shield;
                return (
                  <div
                    key={val.id}
                    className="p-6 sm:p-8 rounded-2xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-tertiary/50 backdrop-blur-md transition-colors duration-200"
                  >
                    <div className="w-12 h-12 rounded-xl bg-tertiary/15 flex items-center justify-center text-emerald-700 dark:text-tertiary mb-5">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-semibold font-outfit text-secondary dark:text-white mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed font-nunitoSans">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="perks"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {perksAndBenefits.map((perk) => {
                const IconComponent = perkIconMap[perk.icon] || Compass;
                return (
                  <div
                    key={perk.title}
                    className="p-6 rounded-2xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-tertiary/50 backdrop-blur-md flex flex-col justify-between transition-colors duration-200"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-tertiary/15 flex items-center justify-center text-emerald-700 dark:text-tertiary mb-5">
                        <IconComponent className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-semibold font-outfit text-secondary dark:text-white mb-2">
                        {perk.title}
                      </h3>
                      <p className="text-sm text-labelGray dark:text-gray-300 leading-relaxed font-nunitoSans">
                        {perk.desc}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-gray-200 dark:border-white/10 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-tertiary font-poppins">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Included for all 3 roles</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CareersCulturePerks;

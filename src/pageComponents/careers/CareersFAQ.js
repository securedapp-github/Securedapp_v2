"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircle, Mail } from "lucide-react";
import { careersFaqs, careersConfig } from "../../data/careersData";
import { Reveal } from "../../components/common/ScrollMotion";

const CareersFAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-gray-50/70 dark:bg-white/[0.02]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-medium text-emerald-700 dark:text-tertiary font-nunitoSans mb-2">
            Frequently asked
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold font-outfit text-secondary dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-labelGray dark:text-gray-300 font-nunitoSans">
            Everything you need to know about our hybrid internship program, stipend, and hiring
            roadmap.
          </p>
        </Reveal>

        <div className="space-y-3">
          {careersFaqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `careers-faq-panel-${idx}`;
            const btnId = `careers-faq-btn-${idx}`;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-white/80 dark:bg-white/5 border-tertiary/50 shadow-sm"
                    : "bg-white/80 dark:bg-white/5 border-gray-200 dark:border-white/10 hover:border-tertiary/40"
                }`}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-outfit text-base sm:text-lg font-semibold text-secondary dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-tertiary"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-emerald-700 dark:text-tertiary transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed font-nunitoSans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 p-6 rounded-2xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-base font-semibold font-outfit text-secondary dark:text-white">
              Still have a question before applying?
            </h4>
            <p className="text-xs sm:text-sm text-labelGray dark:text-gray-300 font-nunitoSans mt-0.5">
              Our talent team is available on WhatsApp or email.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3">
            <a
              href={`https://wa.me/${careersConfig.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                careersConfig.whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-tertiary/15 hover:bg-tertiary text-emerald-700 dark:text-tertiary hover:text-secondary border border-tertiary/30 text-xs sm:text-sm font-semibold font-poppins transition-colors duration-200"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={`mailto:${careersConfig.applicationEmail}?subject=${encodeURIComponent(
                "Question about SecureDApp Careers"
              )}`}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 hover:border-tertiary text-secondary dark:text-white text-xs sm:text-sm font-semibold font-poppins transition-colors duration-200"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email HR</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersFAQ;

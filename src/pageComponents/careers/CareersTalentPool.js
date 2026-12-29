"use client";

import React, { useState } from "react";
import { Copy, Check, MessageCircle, Send } from "lucide-react";
import { toast } from "react-toastify";
import { careersConfig } from "../../data/careersData";
import { Reveal } from "../../components/common/ScrollMotion";

const CareersTalentPool = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(careersConfig.applicationEmail);
    setCopied(true);
    toast.success(`Copied ${careersConfig.applicationEmail} to clipboard!`);
    setTimeout(() => setCopied(false), 2500);
  };

  const talentPoolMailto = `mailto:${careersConfig.applicationEmail}?subject=${encodeURIComponent(
    "General Application / Open Talent Pipeline - [Your Name]"
  )}&body=${encodeURIComponent(
    `Hello SecureDApp Careers Team,\n\nI would like to submit an open application for future opportunities and specialized projects at SecureDApp.\n\n• Full Name:\n• Desired Track (Marketing / BD & Sales / Software Engineering / Research):\n• Current City / Country:\n• Portfolio / GitHub / LinkedIn:\n• Attached: Resume / CV (PDF)\n\nWhat I would love to build or solve with SecureDApp:\n[Brief note on your strengths, projects, or interests]\n\nBest regards,\n`
  )}`;

  return (
    <section
      id="talent-pool"
      className="py-16 sm:py-20 border-b border-gray-200 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-secondary dark:bg-white/5 border border-white/10 px-6 py-12 sm:px-12 sm:py-16 text-center text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(18,213,118,0.15),transparent_50%)]"
            />
            <div className="relative max-w-2xl mx-auto space-y-5">
              <p className="text-sm font-medium text-tertiary font-nunitoSans">
                General talent pipeline
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold font-outfit tracking-tight">
                Don&apos;t See the Exact Match for{" "}
                <span className="text-tertiary">Your Background?</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-nunitoSans">
                We never let rigid job descriptions stand in the way of exceptional people. If you
                are passionate about cybersecurity, software engineering, crypto growth, or
                research, send us your portfolio and tell us what you want to build.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                <a
                  href={talentPoolMailto}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-tertiary hover:opacity-95 text-secondary font-semibold font-poppins text-sm shadow-sm transition-[filter,transform] duration-200 active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Spontaneous Application</span>
                </a>
                <a
                  href={`https://wa.me/${careersConfig.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    "Hi SecureDApp team, I want to introduce myself for future opportunities."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/25 hover:border-tertiary text-white font-semibold font-poppins text-sm transition-colors duration-200"
                >
                  <MessageCircle className="w-4 h-4 text-tertiary" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/20 hover:border-tertiary text-slate-200 hover:text-white font-medium font-poppins text-sm transition-colors duration-200"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-tertiary" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy {careersConfig.applicationEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CareersTalentPool;

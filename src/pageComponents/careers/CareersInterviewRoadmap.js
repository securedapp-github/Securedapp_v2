"use client";

import React from "react";
import { Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { interviewRoadmap } from "../../data/careersData";
import { Reveal, StaggerGrid, StaggerItem } from "../../components/common/ScrollMotion";

const CareersInterviewRoadmap = () => {
  return (
    <section
      id="hiring-roadmap"
      className="py-16 sm:py-20 border-b border-gray-200 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-medium text-emerald-700 dark:text-tertiary font-nunitoSans mb-2">
            Hiring process
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold font-outfit text-secondary dark:text-white tracking-tight">
            Transparent, Practical &amp; Respectful
          </h2>
          <p className="mt-3 text-sm sm:text-base text-labelGray dark:text-gray-300 font-nunitoSans leading-relaxed">
            No endless trivia rounds or week-long silences. Our selection process is fast,
            hybrid-friendly, and centers on demonstrable proof of capability.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tertiary/10 border border-tertiary/30 text-emerald-700 dark:text-tertiary text-xs font-semibold font-poppins">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Average turnaround: 3 – 7 Business Days</span>
          </div>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {interviewRoadmap.map((step, idx) => (
            <StaggerItem key={step.step} className="relative">
              <div className="h-full p-6 rounded-2xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-tertiary/50 backdrop-blur-md transition-colors duration-200 flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-2xl font-bold font-poppins text-emerald-700 dark:text-tertiary">
                    {step.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary dark:bg-secondary/60 border border-gray-200 dark:border-white/10 text-xs font-medium text-secondary dark:text-slate-200 font-poppins">
                    <Clock className="w-3 h-3 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-lg font-semibold font-outfit text-secondary dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-labelGray dark:text-gray-300 leading-relaxed font-nunitoSans">
                  {step.desc}
                </p>
              </div>

              {idx < interviewRoadmap.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-primary dark:bg-secondary border border-gray-200 dark:border-white/10 items-center justify-center text-emerald-700 dark:text-tertiary"
                >
                  <ArrowRight className="w-3 h-3" />
                </div>
              )}
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default CareersInterviewRoadmap;

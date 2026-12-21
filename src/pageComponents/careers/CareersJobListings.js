"use client";

import React, { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  MapPin,
  Clock,
  ChevronDown,
  Mail,
  Check,
  MessageCircle,
  Share2,
  CheckCircle2,
  Users,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { initialJobs, careersConfig } from "../../data/careersData";
import { Reveal } from "../../components/common/ScrollMotion";

const CareersJobListings = () => {
  const [selectedDept, setSelectedDept] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedJobId, setExpandedJobId] = useState(initialJobs[0]?.id || null);
  const [copiedJobId, setCopiedJobId] = useState(null);

  const departments = useMemo(() => {
    const counts = { All: initialJobs.length };
    initialJobs.forEach((job) => {
      counts[job.department] = (counts[job.department] || 0) + 1;
    });
    return Object.keys(counts).map((dept) => ({ name: dept, count: counts[dept] }));
  }, []);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return initialJobs.filter((job) => {
      const matchDept = selectedDept === "All" || job.department === selectedDept;
      const matchSearch =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.department.toLowerCase().includes(query) ||
        job.shortSummary.toLowerCase().includes(query) ||
        job.requirements.some((req) => req.toLowerCase().includes(query)) ||
        (job.niceToHave && job.niceToHave.some((nth) => nth.toLowerCase().includes(query)));
      return matchDept && matchSearch;
    });
  }, [selectedDept, searchQuery]);

  const toggleJob = (id) => {
    setExpandedJobId((prev) => (prev === id ? null : id));
  };

  const handleShareRole = (e, job) => {
    e.stopPropagation();
    const shareUrl =
      typeof window !== "undefined" ? `${window.location.origin}/careers#${job.slug}` : "";
    if (navigator.clipboard && shareUrl) {
      navigator.clipboard.writeText(shareUrl);
      setCopiedJobId(job.id);
      toast.success(`Link for "${job.title}" copied!`);
      setTimeout(() => setCopiedJobId(null), 2500);
    }
  };

  const getMailtoUrl = (jobTitle) => {
    const subject = `Application for ${jobTitle} - [Your Name]`;
    const body = `Hello SecureDApp Careers Team,

I am writing to apply for the position of "${jobTitle}" (Hybrid, Performance-Based Stipend) at SecureDApp.

Candidate Information:
• Full Name: 
• Phone / Telegram: 
• Current City / Country: 
• Portfolio / GitHub / LinkedIn: 
• Attached: Resume / CV (PDF)

Why I am a strong fit for this track:
[Please briefly describe your relevant background, projects, or work samples]

Thank you for your consideration.

Best regards,
`;
    return `mailto:${careersConfig.applicationEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const getWhatsAppUrl = (jobTitle) => {
    const text = `Hi SecureDApp Careers Team, I would like to inquire about applying for the ${jobTitle} role.`;
    return `https://wa.me/${careersConfig.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
      text
    )}`;
  };

  return (
    <section
      id="open-roles"
      className="py-16 sm:py-20 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-medium text-emerald-700 dark:text-tertiary font-nunitoSans mb-2">
            Active openings
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold font-outfit text-secondary dark:text-white tracking-tight">
            Explore Open Tracks
          </h2>
          <p className="mt-3 text-sm sm:text-base text-labelGray dark:text-gray-300 font-nunitoSans leading-relaxed">
            Each track is hybrid with 2 available openings and a performance-based stipend.
          </p>
        </Reveal>

        {/* Compact Filter Bar */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {departments.map((dept) => {
              const active = selectedDept === dept.name;
              return (
                <button
                  key={dept.name}
                  type="button"
                  onClick={() => setSelectedDept(dept.name)}
                  className={`min-h-[40px] cursor-pointer px-4 py-2 rounded-full text-xs sm:text-sm font-semibold font-poppins transition-colors duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                    active
                      ? "bg-tertiary border-tertiary text-secondary shadow-sm"
                      : "bg-white/80 dark:bg-white/5 border-gray-200 dark:border-white/10 text-labelGray dark:text-gray-300 hover:border-tertiary/60 hover:text-secondary dark:hover:text-white"
                  }`}
                >
                  {dept.name} ({dept.count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-labelGray dark:text-gray-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role or skill..."
              aria-label="Search roles or skills"
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-secondary dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-tertiary/20 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-secondary dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Job Cards */}
        <div className="space-y-4">
          {filteredJobs.length === 0 ? (
            <div className="p-10 text-center rounded-2xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10">
              <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 mb-4">
                No roles matched your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDept("All");
                  setSearchQuery("");
                }}
                className="px-5 py-2 rounded-full bg-tertiary text-secondary text-sm font-semibold font-poppins"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isOpen = expandedJobId === job.id;
              const panelId = `job-panel-${job.id}`;
              const btnId = `job-btn-${job.id}`;

              return (
                <article
                  key={job.id}
                  id={job.slug}
                  className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                    isOpen
                      ? "bg-white/80 dark:bg-white/5 border-tertiary/50 shadow-sm"
                      : "bg-white/80 dark:bg-white/5 border-gray-200 dark:border-white/10 hover:border-tertiary/40"
                  }`}
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleJob(job.id)}
                    className="w-full p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-tertiary"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold font-poppins bg-tertiary/15 text-emerald-700 dark:text-tertiary">
                          {job.department}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-labelGray dark:text-gray-300 font-nunitoSans">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-labelGray dark:text-gray-300 font-nunitoSans">
                          <Users className="w-3.5 h-3.5" aria-hidden="true" />
                          {job.openings}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-labelGray dark:text-gray-300 font-nunitoSans">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {job.experience}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold font-outfit text-secondary dark:text-white">
                        {job.title}
                      </h3>
                      <p className="text-sm text-labelGray dark:text-gray-300 font-nunitoSans max-w-2xl">
                        {job.shortSummary}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                      <span className="text-xs font-semibold font-poppins text-emerald-700 dark:text-tertiary">
                        {isOpen ? "Hide details" : "View details"}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-emerald-700 dark:text-tertiary transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-gray-200 dark:border-white/10 space-y-6">
                          <div className="pt-3">
                            <h4 className="text-sm font-semibold font-outfit text-secondary dark:text-white mb-2">
                              Role Overview
                            </h4>
                            <p className="text-sm text-labelGray dark:text-gray-300 leading-relaxed font-nunitoSans">
                              {job.overview}
                            </p>
                            {job.compensationNote && (
                              <p className="mt-2 text-xs text-emerald-700 dark:text-tertiary font-medium font-poppins">
                                Stipend: {job.compensationNote}
                              </p>
                            )}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-sm font-semibold font-outfit text-secondary dark:text-white mb-3">
                                Key Responsibilities
                              </h4>
                              <ul className="space-y-2.5">
                                {job.responsibilities.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm text-labelGray dark:text-gray-300 font-nunitoSans"
                                  >
                                    <CheckCircle2
                                      className="w-4 h-4 mt-0.5 shrink-0 text-emerald-700 dark:text-tertiary"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-5">
                              <div>
                                <h4 className="text-sm font-semibold font-outfit text-secondary dark:text-white mb-3">
                                  Requirements
                                </h4>
                                <ul className="flex flex-wrap gap-2">
                                  {job.requirements.map((req) => (
                                    <li
                                      key={req}
                                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-secondary dark:text-slate-200 font-nunitoSans"
                                    >
                                      {req}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {job.niceToHave && job.niceToHave.length > 0 && (
                                <div>
                                  <h4 className="text-sm font-semibold font-outfit text-secondary dark:text-white mb-2">
                                    {job.niceToHaveTitle || "Nice to Have"}
                                  </h4>
                                  <ul className="space-y-1.5">
                                    {job.niceToHave.map((nth) => (
                                      <li
                                        key={nth}
                                        className="text-xs sm:text-sm text-labelGray dark:text-gray-300 font-nunitoSans flex items-start gap-2"
                                      >
                                        <span className="text-tertiary font-bold">&bull;</span>
                                        <span>{nth}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200 dark:border-white/10 flex flex-wrap items-center gap-3">
                            <a
                              href={getMailtoUrl(job.title)}
                              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-tertiary hover:opacity-95 text-secondary text-sm font-semibold font-poppins shadow-sm transition-[filter,transform] duration-200 active:scale-[0.98]"
                            >
                              <Mail className="w-4 h-4" aria-hidden="true" />
                              <span>Apply Now</span>
                            </a>
                            <a
                              href={getWhatsAppUrl(job.title)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 dark:border-white/10 hover:border-tertiary text-secondary dark:text-white text-sm font-semibold font-poppins transition-colors duration-200"
                            >
                              <MessageCircle className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
                              <span>WhatsApp</span>
                            </a>
                            <button
                              type="button"
                              onClick={(e) => handleShareRole(e, job)}
                              className="min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-gray-200 dark:border-white/10 hover:border-tertiary text-labelGray dark:text-gray-300 hover:text-secondary dark:hover:text-white text-xs sm:text-sm font-medium font-poppins transition-colors duration-200"
                            >
                              {copiedJobId === job.id ? (
                                <>
                                  <Check className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
                                  <span>Copied Link</span>
                                </>
                              ) : (
                                <>
                                  <Share2 className="w-4 h-4" aria-hidden="true" />
                                  <span>Share Role</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default CareersJobListings;

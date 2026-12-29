"use client";

import React, { useEffect, useId, useState } from "react";
import {
  X,
  CheckCircle2,
  Calendar,
  Download,
  Loader2,
  ShieldCheck,
  ArrowRight,
  FileText,
} from "lucide-react";
import { toast } from "react-toastify";
import { sendInquiryToCRM } from "../../../utils/crmInquiryService";

export const GOOGLE_CALENDAR_URL = "https://calendar.app.google/DwaR8QDDAotwnafu5";

function useEscapeClose(isOpen, onClose) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);
}

const inputBaseClass =
  "w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white dark:bg-secondary/60 border border-gray-300 dark:border-white/15 rounded-lg text-secondary dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:outline-none focus-visible:border-tertiary focus-visible:ring-2 focus-visible:ring-tertiary/40 transition-colors";

export function ServiceConsultationModal({
  isOpen,
  onClose,
  serviceOffering = "PQC Migration as a Service",
  title = "Book a Free Consultation",
  subtitle = "Speak with SecureDApp's cryptography and compliance team",
  focusOptions = [],
  defaultTier = "",
  prefillMessage = "",
  successNote = "Our team will reach out within 4 business hours with next steps.",
}) {
  const idBase = useId();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    role: "",
    focusArea: defaultTier || focusOptions[0] || "",
    message: prefillMessage || "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setFormData((prev) => ({
        ...prev,
        focusArea: defaultTier || focusOptions[0] || prev.focusArea || "",
        message: prefillMessage || prev.message || "",
      }));
    }
  }, [isOpen, defaultTier, focusOptions, prefillMessage]);

  useEscapeClose(isOpen, onClose);

  if (!isOpen) return null;

  const openCalendar = () => {
    window.open(GOOGLE_CALENDAR_URL, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.company.trim()) {
      toast.error("Please enter your name, work email, and organisation.");
      return;
    }

    setLoading(true);
    try {
      await sendInquiryToCRM({
        fullName: formData.name.trim(),
        email: formData.email.trim(),
        mobile: formData.phone.trim(),
        accountCompany: formData.company.trim(),
        serviceOffering,
        message: `Consultation Request: ${serviceOffering}\n\nOrganisation: ${formData.company.trim()}\nRole: ${formData.role.trim() || "Not specified"}\nSelected Option: ${formData.focusArea || "General consultation"}\nPhone: ${formData.phone.trim() || "N/A"}\nNotes: ${formData.message.trim() || "N/A"}`,
        source: "website",
        leadSource: "website",
        metadata: {
          leadType: `${serviceOffering} Consultation`,
          role: formData.role.trim(),
          selectedTierOrFocus: formData.focusArea,
        },
      });
      setSubmitted(true);
      toast.success("Consultation request received. You can also choose a time on Google Calendar.");
    } catch (err) {
      console.error(err);
      toast.error("Unable to submit right now. Opening Google Calendar so you can book directly.");
      openCalendar();
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close consultation dialog"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-sm cursor-default"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${idBase}-title`}
        className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl shadow-2xl shadow-black/30 text-secondary dark:text-white"
      >
        <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10 flex items-start justify-between gap-4 bg-gray-50 dark:bg-secondary sticky top-0 z-10">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-tertiary shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h3
                id={`${idBase}-title`}
                className="text-xl font-bold font-outfit text-secondary dark:text-white leading-snug"
              >
                {title}
              </h3>
              <p className="text-xs text-labelGray dark:text-gray-300 font-nunitoSans mt-0.5">
                {subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[44px] min-h-[44px] -my-2 -mr-2 flex items-center justify-center text-labelGray hover:text-secondary dark:text-gray-300 dark:hover:text-white rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-700 dark:text-tertiary" aria-hidden="true" />
              <h4 className="text-2xl font-bold text-secondary dark:text-white font-outfit">
                Request Confirmed
              </h4>
              <p className="text-sm text-labelGray dark:text-gray-300 max-w-md mx-auto font-nunitoSans leading-relaxed">
                Thank you, <strong className="text-secondary dark:text-white">{formData.name}</strong>.{" "}
                {successNote} Confirmation will go to{" "}
                <strong className="text-secondary dark:text-white">{formData.email}</strong>.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    openCalendar();
                    onClose();
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-3 bg-tertiary hover:opacity-95 text-secondary font-bold font-poppins text-sm rounded-lg shadow-md shadow-secondary/15 transition-opacity flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Schedule on Google Calendar</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/15 text-secondary dark:text-white font-semibold font-poppins text-sm rounded-lg hover:border-tertiary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`${idBase}-name`}
                    className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                  >
                    Full Name <span className="text-red-600 dark:text-red-400">*</span>
                  </label>
                  <input
                    id={`${idBase}-name`}
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Aarav Mehta"
                    className={inputBaseClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${idBase}-email`}
                    className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                  >
                    Work Email <span className="text-red-600 dark:text-red-400">*</span>
                  </label>
                  <input
                    id={`${idBase}-email`}
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@bank.in"
                    className={inputBaseClass}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`${idBase}-company`}
                    className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                  >
                    Organisation <span className="text-red-600 dark:text-red-400">*</span>
                  </label>
                  <input
                    id={`${idBase}-company`}
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Institution or company"
                    className={inputBaseClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${idBase}-phone`}
                    className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id={`${idBase}-phone`}
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className={inputBaseClass}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`${idBase}-role`}
                    className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                  >
                    Your Role
                  </label>
                  <input
                    id={`${idBase}-role`}
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="CISO, CTO, Risk Head"
                    className={inputBaseClass}
                  />
                </div>
                {focusOptions.length > 0 && (
                  <div>
                    <label
                      htmlFor={`${idBase}-scope`}
                      className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                    >
                      Engagement or Scope
                    </label>
                    <select
                      id={`${idBase}-scope`}
                      value={formData.focusArea}
                      onChange={(e) => setFormData({ ...formData, focusArea: e.target.value })}
                      className={`${inputBaseClass} dark:bg-secondary`}
                    >
                      {focusOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${idBase}-message`}
                  className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                >
                  Brief Context (Optional)
                </label>
                <textarea
                  id={`${idBase}-message`}
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share the systems, regulators, or timelines you are planning around"
                  className={`${inputBaseClass} resize-none`}
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:flex-1 min-h-[44px] px-6 py-3 bg-tertiary hover:opacity-95 disabled:opacity-70 text-secondary font-bold font-poppins text-sm rounded-lg shadow-md shadow-secondary/15 transition-opacity flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending request...</span>
                    </>
                  ) : (
                    <>
                      <span>Request Consultation</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={openCalendar}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/15 text-secondary dark:text-white font-semibold font-poppins rounded-lg hover:border-tertiary transition-colors flex items-center justify-center gap-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <Calendar className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
                  <span>Book on Calendar</span>
                </button>
              </div>
              <p className="text-[11px] text-labelGray dark:text-gray-400 font-nunitoSans text-center">
                Logged in our CRM strictly to respond to this inquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function ChecklistLeadModal({
  isOpen,
  onClose,
  serviceOffering = "PQC Migration as a Service",
  resourceTitle = "QRA Readiness Checklist",
  resourceDescription = "Enter your details to access the resource.",
  downloadUrl = null,
  downloadFileName = "",
  downloadSizeLabel = "",
}) {
  const idBase = useId();
  const [formData, setFormData] = useState({ name: "", email: "", company: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) setSubmitted(false);
  }, [isOpen]);

  useEscapeClose(isOpen, onClose);

  if (!isOpen) return null;

  const triggerDownload = () => {
    if (!downloadUrl) return;
    const link = document.createElement("a");
    link.href = downloadUrl;
    if (downloadFileName) link.download = downloadFileName;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error("Please enter your name and work email.");
      return;
    }

    setLoading(true);
    try {
      await sendInquiryToCRM({
        fullName: formData.name.trim(),
        email: formData.email.trim(),
        accountCompany: formData.company.trim() || "Not specified",
        serviceOffering,
        message: `Resource Download Request: ${resourceTitle}\n\nOrganisation: ${formData.company.trim() || "Not specified"}\nDirect PDF Available: ${downloadUrl ? "Yes" : "Pending email delivery"}`,
        source: "website",
        leadSource: "website",
        metadata: {
          leadType: `${resourceTitle} Download`,
          resourceTitle,
          downloadUrl: downloadUrl || "CRM Email Delivery",
        },
      });
      setSubmitted(true);
      if (downloadUrl) {
        toast.success(`${resourceTitle} unlocked. Click download below.`);
      } else {
        toast.success("Request received. Our team will email you the document shortly.");
      }
    } catch (err) {
      console.error(err);
      if (downloadUrl) {
        setSubmitted(true);
        toast.info("We could not reach our CRM, but your download is ready below.");
      } else {
        toast.error("Unable to submit right now. Please try again in a moment.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close resource dialog"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-sm cursor-default"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${idBase}-title`}
        className="relative z-10 w-full max-w-md bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl shadow-2xl shadow-black/30 overflow-hidden text-secondary dark:text-white"
      >
        <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10 flex items-start justify-between gap-4 bg-gray-50 dark:bg-secondary">
          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-emerald-700 dark:text-tertiary shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h3
                id={`${idBase}-title`}
                className="text-lg font-bold font-outfit text-secondary dark:text-white leading-snug"
              >
                {resourceTitle}
              </h3>
              {downloadSizeLabel && (
                <p className="text-[11px] font-mono tabular-nums text-labelGray dark:text-gray-300 mt-0.5">
                  {downloadSizeLabel}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[44px] min-h-[44px] -my-2 -mr-2 flex items-center justify-center text-labelGray hover:text-secondary dark:text-gray-300 dark:hover:text-white rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2 className="w-11 h-11 mx-auto text-emerald-700 dark:text-tertiary" aria-hidden="true" />
              <h4 className="text-xl font-bold font-outfit text-secondary dark:text-white">
                {downloadUrl ? "Your PDF Is Ready" : "Request Received"}
              </h4>
              <p className="text-sm text-labelGray dark:text-gray-300 font-nunitoSans leading-relaxed">
                {downloadUrl
                  ? `Use the button below to download ${resourceTitle}.`
                  : `Thank you, ${formData.name}. Our team will email ${resourceTitle} to ${formData.email} shortly.`}
              </p>
              <div className="pt-2 flex flex-col gap-2.5">
                {downloadUrl && (
                  <button
                    type="button"
                    onClick={triggerDownload}
                    className="w-full min-h-[44px] px-5 py-3 bg-tertiary hover:opacity-95 text-secondary font-bold font-poppins text-sm rounded-lg shadow-md shadow-secondary/15 flex items-center justify-center gap-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download PDF{downloadSizeLabel ? ` (${downloadSizeLabel})` : ""}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full min-h-[44px] px-5 py-2.5 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/15 text-secondary dark:text-white font-semibold font-poppins text-sm rounded-lg hover:border-tertiary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-labelGray dark:text-gray-300 font-nunitoSans leading-relaxed">
                {resourceDescription}
              </p>
              <div>
                <label
                  htmlFor={`${idBase}-res-name`}
                  className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                >
                  Full Name <span className="text-red-600 dark:text-red-400">*</span>
                </label>
                <input
                  id={`${idBase}-res-name`}
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className={inputBaseClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${idBase}-res-email`}
                  className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                >
                  Work Email <span className="text-red-600 dark:text-red-400">*</span>
                </label>
                <input
                  id={`${idBase}-res-email`}
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.in"
                  className={inputBaseClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${idBase}-res-company`}
                  className="block text-xs font-semibold font-outfit text-secondary dark:text-gray-200 mb-1.5"
                >
                  Organisation
                </label>
                <input
                  id={`${idBase}-res-company`}
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Bank, NBFC, or company name"
                  className={inputBaseClass}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[44px] px-5 py-3 bg-tertiary hover:opacity-95 disabled:opacity-70 text-secondary font-bold font-poppins text-sm rounded-lg shadow-md shadow-secondary/15 transition-opacity flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Preparing...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{downloadUrl ? "Download PDF" : "Send Request"}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

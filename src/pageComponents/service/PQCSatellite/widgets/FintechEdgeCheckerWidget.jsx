"use client";

import React, { useState } from "react";
import { ArrowRight, Download, Loader2, ShieldCheck, AlertTriangle } from "lucide-react";

export default function FintechEdgeCheckerWidget({ onBook, onDownload }) {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = async (e) => {
    e.preventDefault();
    const cleaned = domain.trim().replace(/^https?:\/\//i, "").split("/")[0];
    if (!cleaned || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(cleaned)) {
      setError("Enter a valid public domain name (for example, securedapp.io).");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch(`/api/check-edge-tls?domain=${encodeURIComponent(cleaned)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not complete TLS handshake for that domain.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Unable to reach the edge checker right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl shadow-xl shadow-secondary/10 overflow-hidden">
      <form
        onSubmit={handleCheck}
        className="px-6 py-6 bg-gray-50 dark:bg-secondary border-b border-gray-200 dark:border-white/10 space-y-3"
      >
        <label htmlFor="fintech-domain-input" className="block font-outfit font-semibold text-sm text-secondary dark:text-white">
          Public domain (public endpoints only)
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="fintech-domain-input"
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="api.yourfintech.in"
            className="flex-1 min-h-[44px] px-4 py-2.5 text-sm font-mono bg-white dark:bg-secondary border border-gray-300 dark:border-white/20 rounded-lg text-secondary dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          />
          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] px-6 py-2.5 bg-tertiary hover:opacity-95 disabled:opacity-70 text-secondary font-poppins font-bold text-sm rounded-lg shadow-md shadow-secondary/15 transition-opacity flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Checking...</span>
              </>
            ) : (
              <span>Check My Edge</span>
            )}
          </button>
        </div>
        {error && (
          <p className="text-xs sm:text-sm text-red-700 dark:text-red-300 font-nunitoSans" role="alert">
            {error}
          </p>
        )}
      </form>

      <div className="p-6 sm:p-8 space-y-6">
        {result ? (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-secondary/60 border border-gray-200 dark:border-white/10">
                <div className="text-xs text-labelGray dark:text-gray-400">TLS Version</div>
                <div className="font-mono font-bold text-base text-secondary dark:text-white mt-1">
                  {result.tlsVersion}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-secondary/60 border border-gray-200 dark:border-white/10">
                <div className="text-xs text-labelGray dark:text-gray-400">Negotiated Group</div>
                <div className="font-mono font-bold text-base text-secondary dark:text-white mt-1 break-all">
                  {result.keyExchangeGroup || "Not reported"}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-secondary/60 border border-gray-200 dark:border-white/10">
                <div className="text-xs text-labelGray dark:text-gray-400">Hybrid PQC</div>
                <div
                  className={`font-outfit font-bold text-base mt-1 inline-flex items-center gap-1.5 ${
                    result.hybridPqc
                      ? "text-emerald-700 dark:text-tertiary"
                      : "text-amber-700 dark:text-amber-300"
                  }`}
                >
                  {result.hybridPqc ? (
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{result.hybridPqc ? "Yes" : "Not negotiated"}</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-secondary/60 border border-gray-200 dark:border-white/10">
                <div className="text-xs text-labelGray dark:text-gray-400">Certificate Algorithm</div>
                <div className="font-mono font-bold text-base text-secondary dark:text-white mt-1">
                  {result.certAlgorithm}
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-tertiary/[0.05] border border-tertiary/30 space-y-1.5">
              <div className="font-outfit font-bold text-sm text-secondary dark:text-white">
                What this means
              </div>
              <p className="text-sm text-labelGray dark:text-gray-300 leading-relaxed">
                {result.explanation}
              </p>
            </div>
          </div>
        ) : (
          <div className="p-5 rounded-xl bg-gray-50 dark:bg-secondary/40 border border-gray-200 dark:border-white/10 text-sm text-labelGray dark:text-gray-300 leading-relaxed">
            Runs a live read-only TLS handshake from our server against port 443 on the public domain you enter. Reports the negotiated TLS version, key-exchange group, whether hybrid post-quantum key exchange (`X25519MLKEM768` / `MLKEM`) succeeded, and the leaf certificate algorithm. Internal or private IP ranges are blocked.
          </div>
        )}

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onDownload}
            className="min-h-[44px] px-4 py-2.5 bg-white dark:bg-white/[0.05] border border-gray-300 dark:border-white/20 text-secondary dark:text-white font-poppins font-semibold text-xs sm:text-sm rounded-lg hover:border-tertiary transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          >
            <Download className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
            <span>Download the Readiness Checklist</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onBook(
                "Full Fintech QRA-S Assessment",
                result
                  ? `Edge check for ${result.domain}: ${result.tlsVersion}, group=${result.keyExchangeGroup || "n/a"}, hybridPqc=${result.hybridPqc}, cert=${result.certAlgorithm}.`
                  : "Requesting a full fintech QRA-S assessment and edge hybrid TLS verification."
              )
            }
            className="min-h-[44px] px-5 py-2.5 bg-tertiary hover:opacity-95 text-secondary font-poppins font-bold text-xs sm:text-sm rounded-lg shadow-md shadow-secondary/15 transition-opacity flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          >
            <span>Book a Full QRA-S Assessment</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

interface CopyButtonProps {
  text: string;
  label?: string;
}

export default function CopyButton({ text, label }: CopyButtonProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const displayLabel = label || t("copyAll");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`px-3 py-1.5 text-sm rounded-lg transition-all border ${
        copied
          ? "bg-[--success]/10 text-[--success] border-[--success]/30 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
          : "bg-[--bg-tertiary] hover:bg-[--bg-tertiary]/80 text-[--text-secondary] border-white/10 hover:border-[--accent-purple]/30"
      }`}
      aria-label={copied ? t("copied") : displayLabel}
    >
      {copied ? (
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {t("copied")}
        </span>
      ) : (
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          {displayLabel}
        </span>
      )}
    </button>
  );
}

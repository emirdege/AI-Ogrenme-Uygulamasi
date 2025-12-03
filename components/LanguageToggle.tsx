"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === "tr" ? "en" : "tr")}
      className="flex items-center gap-2 px-3 py-2 glass-effect rounded-lg transition-all hover:border-[--accent-purple]/30"
      aria-label={language === "tr" ? "Switch to English" : "Türkçe'ye geç"}
    >
      <span
        className={`text-sm font-medium transition-all ${
          language === "tr"
            ? "text-[--accent-gold] drop-shadow-[0_0_8px_rgba(244,185,66,0.5)]"
            : "text-[--text-muted]"
        }`}
      >
        TR
      </span>
      <div className="w-10 h-5 bg-[--bg-tertiary] rounded-full relative border border-white/10">
        <div
          className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 ${
            language === "en" ? "translate-x-5" : "translate-x-0.5"
          }`}
          style={{
            background: "linear-gradient(135deg, var(--accent-purple), var(--accent-gold))",
            boxShadow: "0 0 10px rgba(168, 85, 247, 0.5)",
          }}
        />
      </div>
      <span
        className={`text-sm font-medium transition-all ${
          language === "en"
            ? "text-[--accent-gold] drop-shadow-[0_0_8px_rgba(244,185,66,0.5)]"
            : "text-[--text-muted]"
        }`}
      >
        EN
      </span>
    </button>
  );
}

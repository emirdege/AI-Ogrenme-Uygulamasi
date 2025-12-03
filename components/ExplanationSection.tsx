"use client";

import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import CopyButton from "./CopyButton";
import { useLanguage } from "@/lib/LanguageContext";

interface ExplanationSectionProps {
  explanation: string;
}

export default function ExplanationSection({ explanation }: ExplanationSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="card-dark-gold p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-[--text-primary]">{t("explanationTitle")}</h2>
        <CopyButton text={explanation} label={t("copyExplanation")} />
      </div>
      <div className="prose max-w-none">
        <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
          {explanation}
        </ReactMarkdown>
      </div>
    </section>
  );
}

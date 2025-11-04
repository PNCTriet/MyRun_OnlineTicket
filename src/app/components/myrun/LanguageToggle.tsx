"use client";

import { Globe } from "lucide-react";
import { Language } from "./translations";

interface LanguageToggleProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function LanguageToggle({ language, onLanguageChange }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-2 p-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
      <button
        onClick={() => onLanguageChange("vi")}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
          language === "vi"
            ? "bg-myrun-neon text-myrun-black shadow-[0_0_15px_rgba(158,255,0,0.3)]"
            : "text-white/70 hover:text-white"
        }`}
      >
        VI
      </button>
      <Globe className="w-4 h-4 text-white/50" />
      <button
        onClick={() => onLanguageChange("en")}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
          language === "en"
            ? "bg-myrun-neon text-myrun-black shadow-[0_0_15px_rgba(158,255,0,0.3)]"
            : "text-white/70 hover:text-white"
        }`}
      >
        EN
      </button>
    </div>
  );
}


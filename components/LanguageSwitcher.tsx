'use client';

import { useState } from 'react';
import { LANGUAGES, getLanguageBySubdomain } from '@/lib/languages';
import { ArrowRight, Globe, Star as StarIcon } from 'lucide-react';

interface LanguageSwitcherProps {
  currentLang: string;
}

export function LanguageSwitcher({ currentLang }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const currentLanguage = LANGUAGES.find((l) => l.languageCode === currentLang);

  const otherLanguages = LANGUAGES.filter((l) => l.enabled && l.languageCode !== currentLang);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 bg-white text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors"
        aria-label="Switch language"
        aria-expanded={open}
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">
          {currentLanguage?.nativeLanguageName || currentLang}
          <ArrowRight className="w-3 h-3 ml-1" />
        </span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-200 bg-white shadow-xl shadow-brand-500/20 z-50">
          <div className="py-2">
            {otherLanguages.map((lang) => (
              <a
                key={lang.languageCode}
                href={`https://${lang.subdomain}.starhindis.com`}
                target="_self"
                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
              >
                <span className="text-lg">🌐</span>
                <div>
                  <div className="font-medium">{lang.nativeLanguageName}</div>
                  <div className="text-xs text-gray-500">{lang.languageName}</div>
                </div>
                <StarIcon className="w-3 h-3 text-brand-600 ml-auto" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

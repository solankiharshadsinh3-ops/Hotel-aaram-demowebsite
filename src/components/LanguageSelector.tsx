import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { languageOptions } from '../i18n/translations';

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentOption =
    languageOptions.find((opt) => opt.code === language) ?? languageOptions[0];

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.selectLanguage}
        className="group inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 min-h-[40px] rounded-md border border-[#FAF8F4]/25 bg-[#0B1628]/55 hover:bg-[#C6A464] hover:text-[#0B1628] hover:border-[#C6A464] text-[#FAF8F4] text-xs sm:text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0"
      >
        <Globe className="w-3.5 h-3.5 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
        <span className="sm:hidden">{currentOption.shortCode}</span>
        <span className="hidden sm:inline">{currentOption.nativeLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#D6BA82] group-hover:text-[#0B1628] transition-all duration-200 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t.nav.selectLanguage}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-2 w-48 py-1.5 rounded-lg bg-[#0B1628] border border-[#C6A464]/35 shadow-2xl z-50"
          >
            {languageOptions.map((option) => {
              const isSelected = option.code === language;
              return (
                <li key={option.code} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setLanguage(option.code);
                      setOpen(false);
                    }}
                    className={`group w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-xs sm:text-sm transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#13233C] text-[#D6BA82] hover:bg-[#C6A464] hover:text-[#0B1628] font-semibold'
                        : 'text-[#FAF8F4]/90 hover:bg-[#C6A464] hover:text-[#0B1628]'
                    }`}
                  >
                    <span className="flex flex-col">
                      <span>{option.nativeLabel}</span>
                      {option.code !== 'en' && (
                        <span className="text-[11px] text-[#E5DDD0]/60 group-hover:text-[#0B1628]/75 font-normal transition-colors">
                          {option.englishName}
                        </span>
                      )}
                    </span>
                    {isSelected && (
                      <Check className="w-4 h-4 text-[#C6A464] group-hover:text-[#0B1628] transition-colors shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

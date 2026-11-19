import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ showLabel = false, className = '' }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  const label = isDark ? t.nav.lightMode : t.nav.darkMode;
  const ariaLabel = isDark ? t.nav.switchToLight : t.nav.switchToDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={ariaLabel}
      aria-pressed={isDark}
      title={ariaLabel}
      className={`group inline-flex items-center justify-center gap-2 min-h-[40px] ${
        showLabel ? 'px-4 py-2.5' : 'w-10 h-10 sm:w-auto sm:px-2.5'
      } rounded-md border border-[#FAF8F4]/25 bg-[#0B1628]/55 hover:bg-[#C6A464] hover:text-[#0B1628] hover:border-[#C6A464] text-[#FAF8F4] text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${className}`}
    >
      {isDark ? (
        <Sun
          className="w-4 h-4 text-[#D6BA82] group-hover:text-[#0B1628] transition-transform duration-300 group-hover:rotate-45 shrink-0"
          strokeWidth={2}
        />
      ) : (
        <Moon
          className="w-4 h-4 text-[#D6BA82] group-hover:text-[#0B1628] transition-transform duration-300 group-hover:-rotate-12 shrink-0"
          strokeWidth={2}
        />
      )}
      {showLabel && <span>{label}</span>}
    </button>
  );
}

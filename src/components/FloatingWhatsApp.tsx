import type { CSSProperties } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.hero.defaultWhatsAppMsg);

  return (
    <div
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 animate-float"
      style={
        {
          '--float-distance': '-10px',
          '--float-duration': '3.6s',
          '--float-delay': '0.4s',
        } as CSSProperties
      }
    >
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatingWhatsApp.ariaLabel}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -2 }}
        className="group inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:h-auto sm:w-auto sm:px-4 sm:py-3 rounded-full bg-[#168C45] hover:bg-[#126E36] text-[#FFFFFF] border border-[#4ADE80]/55 hover:border-[#86EFAC] shadow-xl shadow-black/30 transition-colors duration-200"
      >
        <span className="flex items-center justify-center w-7 h-7 sm:w-7 sm:h-7 rounded-full bg-[#FFFFFF] group-hover:bg-[#DCFCE7] text-[#168C45] group-hover:text-[#126E36] transition-colors duration-200 shrink-0">
          <MessageCircle className="w-4 h-4" strokeWidth={2.2} />
        </span>
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap pr-1">
          {t.floatingWhatsApp.label}
        </span>
      </motion.a>
    </div>
  );
}

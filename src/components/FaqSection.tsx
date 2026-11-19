import { KeyboardEvent, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';

export function FaqSection() {
  const { t } = useLanguage();
  const [openIds, setOpenIds] = useState<string[]>(() => [t.faq.items[0]?.id ?? 'faq-location']);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const allOpen = t.faq.items.every((item) => openIds.includes(item.id));

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allOpen) {
      setOpenIds([]);
    } else {
      setOpenIds(t.faq.items.map((item) => item.id));
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = t.faq.items.length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      triggerRefs.current[(index + 1) % total]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      triggerRefs.current[(index - 1 + total) % total]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      triggerRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      triggerRefs.current[total - 1]?.focus();
    }
  };

  const whatsappUrl = buildWhatsAppUrl(t.contact.quickWhatsAppMsg);

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 bg-[#FAF8F4] dark:bg-[#070F1D] text-[#0B1628] dark:text-[#FAF8F4] border-b border-[#E5DDD0] dark:border-[#C6A464]/20 transition-colors duration-300"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#E5DDD0] dark:border-[#C6A464]/20"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] dark:text-[#D6BA82] uppercase mb-3">
              {t.faq.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-tight text-[#0B1628] dark:text-[#FAF8F4] [text-wrap:balance]">
              {t.faq.heading}
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#13233C]/80 dark:text-[#E5DDD0]/80 leading-relaxed">
              {t.faq.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="self-start sm:self-end min-h-[40px] px-4 py-2 rounded-md border border-[#D4C8B6] dark:border-[#C6A464]/35 bg-[#F1ECE2] dark:bg-[#13233C] hover:bg-[#0B1628] dark:hover:bg-[#C6A464] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] hover:border-[#0B1628] dark:hover:border-[#C6A464] text-xs font-semibold text-[#0B1628] dark:text-[#FAF8F4] transition-colors whitespace-nowrap shrink-0"
          >
            {allOpen ? t.faq.collapseAll : t.faq.expandAll}
          </button>
        </motion.div>

        {/* Accordion List */}
        <div className="mt-8 space-y-3.5">
          {t.faq.items.map((item, index) => {
            const isOpen = openIds.includes(item.id);
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-xl border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#FFFFFF] dark:bg-[#13233C] border-[#C6A464]/70 dark:border-[#C6A464]/65 shadow-sm'
                    : 'bg-[#FFFFFF]/80 dark:bg-[#0B1628] border-[#E5DDD0] dark:border-[#C6A464]/25 hover:border-[#C6A464]/50 hover:bg-[#FFFFFF] dark:hover:bg-[#13233C]/80'
                }`}
              >
                <h3>
                  <button
                    ref={(el) => {
                      triggerRefs.current[index] = el;
                    }}
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="group w-full min-h-[56px] px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 rounded-xl hover:bg-[#F1ECE2]/55 dark:hover:bg-[#1D3354]/45 transition-colors duration-200 focus-visible:outline-none"
                  >
                    <span className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                      <span className="text-xs font-semibold text-[#A88647] dark:text-[#D6BA82] tabular-nums shrink-0">
                        0{index + 1}
                      </span>
                      <span className="font-serif text-lg sm:text-xl font-semibold text-[#0B1628] dark:text-[#FAF8F4] group-hover:text-[#A88647] dark:group-hover:text-[#D6BA82] transition-colors leading-snug">
                        {item.question}
                      </span>
                    </span>

                    {/* Animated Plus / Minus Icon */}
                    <span
                      aria-hidden="true"
                      className={`relative w-9 h-9 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#0B1628] dark:bg-[#C6A464] border-[#0B1628] dark:border-[#C6A464] text-[#D6BA82] dark:text-[#0B1628] group-hover:bg-[#C6A464] dark:group-hover:bg-[#FAF8F4] group-hover:border-[#C6A464] dark:group-hover:border-[#FAF8F4] group-hover:text-[#0B1628]'
                          : 'bg-[#F1ECE2] dark:bg-[#13233C] border-[#E5DDD0] dark:border-[#C6A464]/30 text-[#0B1628] dark:text-[#FAF8F4] group-hover:bg-[#0B1628] dark:group-hover:bg-[#C6A464] group-hover:border-[#0B1628] dark:group-hover:border-[#C6A464] group-hover:text-[#FAF8F4] dark:group-hover:text-[#0B1628]'
                      }`}
                    >
                      {/* Horizontal bar (always visible) */}
                      <span className="block w-3.5 h-[1.75px] bg-current rounded-full" />
                      {/* Vertical bar (rotates & fades out when open) */}
                      <motion.span
                        initial={false}
                        animate={{
                          rotate: isOpen ? 90 : 0,
                          opacity: isOpen ? 0 : 1,
                          scaleY: isOpen ? 0.4 : 1,
                        }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute block w-[1.75px] h-3.5 bg-current rounded-full"
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-0.5 pl-12 sm:pl-14 border-t border-[#E5DDD0]/60 dark:border-[#C6A464]/20">
                        <p className="pt-3.5 text-sm sm:text-[15px] text-[#13233C]/85 dark:text-[#E5DDD0]/85 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Direct Assistance Prompt */}
        <div className="mt-10 p-5 sm:p-6 rounded-xl bg-[#F1ECE2] dark:bg-[#13233C] border border-[#E5DDD0] dark:border-[#C6A464]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#0B1628] dark:text-[#FAF8F4]">
            {t.faq.stillHaveQuestions}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0B1628] dark:bg-[#C6A464] hover:bg-[#C6A464] dark:hover:bg-[#FAF8F4] text-[#FAF8F4] dark:text-[#0B1628] hover:text-[#0B1628] text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#D6BA82] dark:text-[#0B1628] group-hover:text-[#0B1628] transition-colors" />
            <span>{t.faq.chatWhatsAppBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

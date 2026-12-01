import { ArrowRight, Briefcase, Check, MessageCircle, Sparkles, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, EventSpaceItem, hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface EventsSectionProps {
  onSelectEventInquiry: (preference: string) => void;
}

const eventIconMap: Record<EventSpaceItem['id'], typeof Sparkles> = {
  banquet: Sparkles,
  celebration: Users,
  conference: Briefcase,
};

export function EventsSection({ onSelectEventInquiry }: EventsSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="events"
      className="py-20 lg:py-28 bg-[#F1ECE2] dark:bg-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] transition-colors duration-300"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D4C8B6] dark:border-[#C6A464]/20"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] dark:text-[#D6BA82] uppercase mb-3">
              {t.events.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] dark:text-[#FAF8F4] [text-wrap:balance]">
              {t.events.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#13233C]/80 dark:text-[#E5DDD0]/80 max-w-lg leading-relaxed">
            {t.events.intro}
          </p>
        </motion.div>

        {/* Banquet, Celebrations & Conference Three-Column Showcase */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {hotelConfig.events.map((space, idx) => {
            const localized = t.events.spaces[space.id];
            const title = localized?.title ?? space.title;
            const subtitle = localized?.subtitle ?? space.subtitle;
            const description = localized?.description ?? space.description;
            const features = localized?.features ?? space.features;
            const inquiryKey = space.id === 'conference' ? 'conference-meeting' : 'banquet-event';
            const Icon = eventIconMap[space.id];

            return (
              <motion.article
                key={space.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#FAF8F4] dark:bg-[#13233C] rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#C6A464]/25 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#13233C]">
                  <ResilientImage
                    src={space.image}
                    alt={`${title} — ${hotelConfig.hotelName}`}
                    title={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/65 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3.5 left-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B1628]/90 border border-[#C6A464]/45 text-[#E5D2A7] text-xs font-medium w-fit max-w-full">
                    <Icon className="w-3.5 h-3.5 text-[#D6BA82] shrink-0" />
                    <span className="truncate">{subtitle}</span>
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1628] dark:text-[#FAF8F4]">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#13233C]/85 dark:text-[#E5DDD0]/85 leading-relaxed">
                    {description}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-[#E5DDD0] dark:border-[#C6A464]/20 space-y-2 flex-1">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-[#13233C]/85 dark:text-[#E5DDD0]/85"
                      >
                        <Check className="w-4 h-4 text-[#A88647] dark:text-[#D6BA82] mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#E5DDD0] dark:border-[#C6A464]/20 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        `${t.contact.inquiryGreeting} (${title}) - ${t.events.whatsappSuffix}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#0B1628] hover:bg-[#C6A464] text-[#FAF8F4] hover:text-[#0B1628] border border-transparent dark:border-[#C6A464]/35 text-xs font-semibold transition-colors duration-200 whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#D6BA82] shrink-0" />
                      <span>{t.events.enquireWhatsApp}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectEventInquiry(inquiryKey)}
                      className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#C6A464] hover:bg-[#0B1628] dark:hover:bg-[#FAF8F4] text-[#0B1628] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-xs font-semibold transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{t.events.bookInquiryBtn}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

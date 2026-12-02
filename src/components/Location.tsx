import { useState } from 'react';
import {
  Building2,
  ExternalLink,
  MapPin,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
  Star,
} from 'lucide-react';
import { motion } from 'motion/react';
import { hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';

export function Location() {
  const [selectedPinId, setSelectedPinId] = useState<string>(hotelConfig.landmarks[0].id);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const { t } = useLanguage();

  const selectedPin =
    hotelConfig.landmarks.find((pin) => pin.id === selectedPinId) ?? hotelConfig.landmarks[0];
  const localizedSelected = t.location.landmarks[selectedPin.id];
  const selectedName = localizedSelected?.name ?? selectedPin.name;
  const selectedNote = localizedSelected?.note ?? selectedPin.note;
  const selectedCategory = t.location.categories[selectedPin.category];

  return (
    <section
      id="location"
      className="py-20 lg:py-28 bg-[#F1ECE2] dark:bg-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] transition-colors duration-300"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] dark:text-[#D6BA82] uppercase mb-3">
            {t.location.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] dark:text-[#FAF8F4] [text-wrap:balance]">
            {t.location.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#13233C]/80 dark:text-[#E5DDD0]/80 leading-relaxed">
            {t.location.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Sarkhej & NH 8C Highway Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative rounded-xl overflow-hidden border border-[#D4C8B6] dark:border-[#C6A464]/30 bg-[#0B1628] min-h-[380px] sm:min-h-[450px] shadow-md flex flex-col justify-between"
          >
            {/* Map Controls */}
            <div className="relative z-20 flex items-center justify-between gap-2 p-4 pointer-events-none">
              <div className="pointer-events-auto px-3.5 py-2 rounded-md bg-[#0B1628]/92 border border-[#C6A464]/30 text-[#FAF8F4] text-xs font-medium">
                {t.location.mapBadge}
              </div>

              <div className="pointer-events-auto flex items-center gap-1 bg-[#0B1628]/92 border border-[#C6A464]/30 rounded-md p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))))}
                  aria-label={t.location.zoomInAria}
                  className="w-8 h-8 rounded flex items-center justify-center text-[#FAF8F4] hover:bg-[#C6A464] hover:text-[#0B1628] transition-colors duration-200"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                  aria-label={t.location.zoomOutAria}
                  className="w-8 h-8 rounded flex items-center justify-center text-[#FAF8F4] hover:bg-[#C6A464] hover:text-[#0B1628] transition-colors duration-200"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomLevel(1);
                    setSelectedPinId(hotelConfig.landmarks[0].id);
                  }}
                  aria-label={t.location.resetMapAria}
                  className="w-8 h-8 rounded flex items-center justify-center text-[#D6BA82] hover:bg-[#C6A464] hover:text-[#0B1628] transition-colors duration-200"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Interactive SVG Urban Grid Canvas */}
            <div
              className="absolute inset-0 transition-transform duration-300 ease-out origin-center"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full object-cover"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="cityGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="#1D3354"
                      strokeWidth="0.7"
                      strokeOpacity="0.6"
                    />
                  </pattern>
                </defs>

                <rect width="800" height="500" fill="#0B1628" />
                <rect width="800" height="500" fill="url(#cityGrid)" />

                {/* Milan Complex & Sarkhej Commercial Zone */}
                <path
                  d="M 40 160 L 290 160 L 290 365 L 40 365 Z"
                  fill="#13233C"
                  fillOpacity="0.65"
                  stroke="#C6A464"
                  strokeOpacity="0.2"
                  strokeWidth="1.2"
                />

                {/* NH 8C Sarkhej Highway Corridor */}
                <path
                  d="M 220 480 C 310 350, 440 230, 625 45"
                  fill="none"
                  stroke="#C6A464"
                  strokeWidth="3.5"
                  strokeOpacity="0.6"
                />
                <path
                  d="M 232 486 C 322 356, 452 236, 637 51"
                  fill="none"
                  stroke="#C6A464"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                  strokeOpacity="0.35"
                />

                {/* Sarkhej Cross Corridors */}
                <path
                  d="M 110 190 Q 430 185 730 165"
                  fill="none"
                  stroke="#1D3354"
                  strokeWidth="3"
                />
                <path
                  d="M 110 295 Q 440 290 730 275"
                  fill="none"
                  stroke="#1D3354"
                  strokeWidth="2"
                />

                <text
                  x="445"
                  y="286"
                  fill="#E5DDD0"
                  fillOpacity="0.52"
                  fontSize="11"
                  letterSpacing="1.8"
                  transform="rotate(-38 445 286)"
                >
                  NH 8C · SARKHEJ HIGHWAY CORRIDOR
                </text>
                <text
                  x="95"
                  y="272"
                  fill="#D6BA82"
                  fillOpacity="0.48"
                  fontSize="10"
                  letterSpacing="1.5"
                >
                  SARKHEJ, AHMEDABAD 382210
                </text>
              </svg>

              {/* Clickable Landmark Pins */}
              {hotelConfig.landmarks.map((pin) => {
                const isGuesthouse = pin.category === 'Guesthouse';
                const isSelected = selectedPin.id === pin.id;
                const pinLocalized = t.location.landmarks[pin.id];
                const pinName = pinLocalized?.name ?? pin.name;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setSelectedPinId(pin.id)}
                    style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group focus-visible:outline-none"
                    aria-label={pinName}
                  >
                    <span
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors duration-200 whitespace-nowrap shadow-md border ${
                        isGuesthouse
                          ? 'bg-[#C6A464] hover:bg-[#FAF8F4] text-[#0B1628] border-[#FAF8F4]'
                          : isSelected
                          ? 'bg-[#FAF8F4] hover:bg-[#C6A464] text-[#0B1628] border-[#C6A464]'
                          : 'bg-[#13233C]/95 hover:bg-[#C6A464] text-[#FAF8F4] hover:text-[#0B1628] border-[#C6A464]/35 hover:border-[#C6A464]'
                      }`}
                    >
                      {isGuesthouse ? (
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                      ) : pin.category === 'Highway & Transit' ? (
                        <Navigation
                          className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                            isSelected ? 'text-[#0B1628]' : 'text-[#D6BA82] group-hover:text-[#0B1628]'
                          }`}
                        />
                      ) : (
                        <Building2
                          className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                            isSelected ? 'text-[#0B1628]' : 'text-[#D6BA82] group-hover:text-[#0B1628]'
                          }`}
                        />
                      )}
                      <span>{isGuesthouse ? t.location.hotelPinShort : pinName.split(' (')[0]}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Pin Info Bar */}
            <div className="relative z-20 m-4 p-4 rounded-lg bg-[#0B1628]/94 border border-[#C6A464]/30 text-[#FAF8F4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-[#D6BA82] font-medium">
                  <span>{selectedCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.location.interactivePinLabel}</span>
                </div>
                <p className="font-serif text-lg font-medium text-[#FAF8F4] mt-0.5">
                  {selectedName}
                </p>
                <p className="text-xs text-[#E5DDD0]/80 mt-0.5">{selectedNote}</p>
              </div>

              <a
                href={hotelConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] rounded-md bg-[#C6A464] hover:bg-[#FAF8F4] text-[#0B1628] text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{t.location.openMaps}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right: Location Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#FAF8F4] dark:bg-[#13233C] rounded-xl border border-[#E5DDD0] dark:border-[#C6A464]/25 p-6 sm:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start gap-3.5 pb-6 border-b border-[#E5DDD0] dark:border-[#C6A464]/20">
                <div className="w-11 h-11 rounded-lg bg-[#0B1628] text-[#D6BA82] border border-[#C6A464]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1628] dark:text-[#FAF8F4]">
                    {hotelConfig.hotelName}
                  </h3>
                  <p className="mt-1 text-sm text-[#13233C]/80 dark:text-[#E5DDD0]/80 leading-relaxed">
                    {t.footer.address}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A88647] dark:text-[#D6BA82] tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-current shrink-0" />
                    <span>{t.location.googleRatingLabel}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#A88647] dark:text-[#D6BA82] mb-4">
                  {t.location.nearbyTitle}
                </h4>

                <ul className="space-y-3.5">
                  {hotelConfig.landmarks
                    .filter((item) => item.category !== 'Guesthouse')
                    .map((item) => {
                      const itemLocalized = t.location.landmarks[item.id];
                      const itemName = itemLocalized?.name ?? item.name;
                      const itemNote = itemLocalized?.note ?? item.note;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedPinId(item.id)}
                            className={`w-full text-left p-3 rounded-lg border transition-colors duration-200 ${
                              selectedPin.id === item.id
                                ? 'bg-[#F1ECE2] dark:bg-[#1D3354] hover:bg-[#E5DDD0] dark:hover:bg-[#1D3354]/90 border-[#C6A464]'
                                : 'bg-transparent dark:bg-[#0B1628]/55 border-[#E5DDD0] dark:border-[#C6A464]/20 hover:bg-[#F1ECE2] dark:hover:bg-[#1D3354]/70 hover:border-[#C6A464]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-[#0B1628] dark:text-[#FAF8F4]">
                                {itemName}
                              </span>
                              <span className="text-[11px] text-[#A88647] dark:text-[#D6BA82] font-medium shrink-0">
                                {t.location.categories[item.category]}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#13233C]/75 dark:text-[#E5DDD0]/75">
                              {itemNote}
                            </p>
                          </button>
                        </li>
                      );
                    })}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5DDD0] dark:border-[#C6A464]/20">
              <a
                href={hotelConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0B1628] dark:bg-[#C6A464] hover:bg-[#C6A464] dark:hover:bg-[#FAF8F4] text-[#FAF8F4] dark:text-[#0B1628] hover:text-[#0B1628] text-sm font-semibold transition-colors duration-200"
              >
                <MapPin className="w-4 h-4 text-[#D6BA82] dark:text-[#0B1628] group-hover:text-[#0B1628] transition-colors shrink-0" />
                <span>{t.location.getDirectionsMaps}</span>
                <ExternalLink className="w-4 h-4 text-[#D6BA82] dark:text-[#0B1628] group-hover:text-[#0B1628] transition-colors shrink-0" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

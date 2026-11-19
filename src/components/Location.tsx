import { useState } from 'react';
import { ExternalLink, Landmark, MapPin, Minus, Plus, RotateCcw, TrainFront } from 'lucide-react';
import { motion } from 'motion/react';
import { hotelConfig, LandmarkPin } from '../config/hotelConfig';

export function Location() {
  const [selectedPin, setSelectedPin] = useState<LandmarkPin>(hotelConfig.landmarks[0]);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  return (
    <section id="location" className="py-20 lg:py-28 bg-[#F1ECE2] text-[#0B1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] uppercase mb-3">
            Location &amp; Connectivity
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] [text-wrap:balance]">
            Stay Close to the City
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#13233C]/80 leading-relaxed">
            Situated in the well-connected Kalupur and Relief Road precinct, Hotel Aaram Kalupur
            keeps Ahmedabad’s main railway gateway and historic city centres conveniently within
            reach.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Kalupur & Relief Road Neighborhood Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative rounded-xl overflow-hidden border border-[#D4C8B6] bg-[#0B1628] min-h-[380px] sm:min-h-[450px] shadow-md flex flex-col justify-between"
          >
            {/* Map Controls */}
            <div className="relative z-20 flex items-center justify-between p-4 pointer-events-none">
              <div className="pointer-events-auto px-3.5 py-2 rounded-md bg-[#0B1628]/85 backdrop-blur-md border border-[#C6A464]/30 text-[#FAF8F4] text-xs font-medium">
                Kalupur · Relief Road Precinct, Ahmedabad
              </div>

              <div className="pointer-events-auto flex items-center gap-1 bg-[#0B1628]/85 backdrop-blur-md border border-[#C6A464]/30 rounded-md p-1">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))))}
                  aria-label="Zoom in map"
                  className="w-8 h-8 rounded flex items-center justify-center text-[#FAF8F4] hover:bg-[#13233C] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                  aria-label="Zoom out map"
                  className="w-8 h-8 rounded flex items-center justify-center text-[#FAF8F4] hover:bg-[#13233C] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomLevel(1);
                    setSelectedPin(hotelConfig.landmarks[0]);
                  }}
                  aria-label="Reset map focus"
                  className="w-8 h-8 rounded flex items-center justify-center text-[#D6BA82] hover:bg-[#13233C] transition-colors"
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

                {/* Sabarmati River band on west edge */}
                <path
                  d="M 75 0 C 95 160, 55 320, 85 500 L 0 500 L 0 0 Z"
                  fill="#13233C"
                  stroke="#C6A464"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />

                {/* Arterial roads: Relief Road, Station Road, Gandhi Road */}
                <path
                  d="M 80 255 Q 320 235 645 205"
                  fill="none"
                  stroke="#C6A464"
                  strokeWidth="2.5"
                  strokeOpacity="0.45"
                />
                <path
                  d="M 80 345 Q 350 325 650 305"
                  fill="none"
                  stroke="#1D3354"
                  strokeWidth="2"
                />
                <path
                  d="M 415 55 L 430 445"
                  fill="none"
                  stroke="#1D3354"
                  strokeWidth="2"
                />
                <path
                  d="M 620 40 L 635 455"
                  fill="none"
                  stroke="#C6A464"
                  strokeWidth="1.8"
                  strokeDasharray="5 5"
                  strokeOpacity="0.35"
                />

                {/* Subtle road labels */}
                <text
                  x="275"
                  y="228"
                  fill="#E5DDD0"
                  fillOpacity="0.45"
                  fontSize="11"
                  letterSpacing="2"
                >
                  RELIEF ROAD
                </text>
                <text
                  x="15"
                  y="250"
                  fill="#D6BA82"
                  fillOpacity="0.45"
                  fontSize="10"
                  letterSpacing="1.5"
                  transform="rotate(-90 15 250)"
                >
                  SABARMATI RIVER
                </text>
              </svg>

              {/* Clickable Landmark Pins */}
              {hotelConfig.landmarks.map((pin) => {
                const isHotel = pin.category === 'Hotel';
                const isSelected = selectedPin.id === pin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setSelectedPin(pin)}
                    style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group focus-visible:outline-none"
                    aria-label={`Select ${pin.name}`}
                  >
                    <span
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-all whitespace-nowrap shadow-md border ${
                        isHotel
                          ? 'bg-[#C6A464] text-[#0B1628] border-[#FAF8F4]'
                          : isSelected
                          ? 'bg-[#FAF8F4] text-[#0B1628] border-[#C6A464]'
                          : 'bg-[#13233C]/95 text-[#FAF8F4] border-[#C6A464]/35 hover:border-[#C6A464]'
                      }`}
                    >
                      {isHotel ? (
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                      ) : pin.category === 'Transit' ? (
                        <TrainFront className="w-3.5 h-3.5 text-[#D6BA82] shrink-0" />
                      ) : (
                        <Landmark className="w-3.5 h-3.5 text-[#D6BA82] shrink-0" />
                      )}
                      <span>{isHotel ? 'Hotel Aaram' : pin.name.split(' (')[0]}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Pin Info Bar */}
            <div className="relative z-20 m-4 p-4 rounded-lg bg-[#0B1628]/92 backdrop-blur-md border border-[#C6A464]/30 text-[#FAF8F4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-[#D6BA82] font-medium">
                  <span>{selectedPin.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Interactive Locality Pin</span>
                </div>
                <p className="font-serif text-lg font-medium text-[#FAF8F4] mt-0.5">
                  {selectedPin.name}
                </p>
                <p className="text-xs text-[#E5DDD0]/80 mt-0.5">{selectedPin.note}</p>
              </div>

              <a
                href={hotelConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] rounded-md bg-[#C6A464] hover:bg-[#D6BA82] text-[#0B1628] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Maps</span>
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
            className="lg:col-span-5 bg-[#FAF8F4] rounded-xl border border-[#E5DDD0] p-6 sm:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start gap-3.5 pb-6 border-b border-[#E5DDD0]">
                <div className="w-11 h-11 rounded-lg bg-[#0B1628] text-[#D6BA82] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1628]">
                    {hotelConfig.hotelName}
                  </h3>
                  <p className="mt-1 text-sm text-[#13233C]/80 leading-relaxed">
                    {hotelConfig.addressLine1}
                    <br />
                    {hotelConfig.addressLine2}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#A88647] mb-4">
                  Nearby Transit &amp; City Attractions
                </h4>

                <ul className="space-y-3.5">
                  {hotelConfig.landmarks
                    .filter((item) => item.category !== 'Hotel')
                    .map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedPin(item)}
                          className={`w-full text-left p-3 rounded-lg border transition-colors ${
                            selectedPin.id === item.id
                              ? 'bg-[#F1ECE2] border-[#C6A464]'
                              : 'bg-transparent border-[#E5DDD0] hover:bg-[#F1ECE2]/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#0B1628]">
                              {item.name}
                            </span>
                            <span className="text-[11px] text-[#A88647] font-medium shrink-0">
                              {item.category}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#13233C]/75">{item.note}</p>
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5DDD0]">
              <a
                href={hotelConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0B1628] hover:bg-[#13233C] text-[#FAF8F4] text-sm font-semibold transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#D6BA82]" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-4 h-4 text-[#D6BA82]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

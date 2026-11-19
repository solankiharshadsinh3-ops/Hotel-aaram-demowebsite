import { Compass, HeartHandshake, MapPin, TrainFront, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { hotelConfig } from '../config/hotelConfig';
import { ResilientImage } from './ResilientImage';

const pillars = [
  {
    icon: HeartHandshake,
    title: 'Warm, Friendly Hospitality',
    text: 'Attentive 24-hour reception focused on making your arrival and stay effortless.',
  },
  {
    icon: TrainFront,
    title: 'Railway Station & City Access',
    text: 'Conveniently situated near Kalupur & Relief Road for seamless transit and local sightseeing.',
  },
  {
    icon: Users,
    title: 'For Families, Solo Guests & Groups',
    text: 'Versatile room options suited for family visits, business errands, and short stays.',
  },
  {
    icon: Compass,
    title: 'Peaceful Base in Old Ahmedabad',
    text: 'Return to quiet, clean interiors after exploring vibrant local markets and heritage lanes.',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF8F4] text-[#0B1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Reception & Lobby Image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] rounded-xl overflow-hidden border border-[#E5DDD0] shadow-md">
              <ResilientImage
                src={hotelConfig.aboutImage}
                alt="Reception desk and welcoming lounge at Hotel Aaram Kalupur, Ahmedabad"
                title="Reception & Lounge"
                className="w-full h-full lg:h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/65 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2.5 text-[#FAF8F4]">
                <MapPin className="w-4 h-4 text-[#D6BA82] shrink-0" />
                <span className="text-xs sm:text-sm font-medium tracking-wide">
                  Kalupur &amp; Relief Road · Heart of Ahmedabad
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Copy & Key Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] uppercase mb-3">
              About Hotel Aaram
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.14] text-[#0B1628] [text-wrap:balance]">
              Your Comfortable Stay in Ahmedabad
            </h2>

            <p className="mt-5 text-base text-[#13233C]/85 leading-relaxed max-w-xl">
              Whether you are arriving by train for a family celebration, visiting Ahmedabad on
              business, or stopping over between journeys, Hotel Aaram Kalupur offers a clean,
              dependable, and welcoming stay in the centre of the city.
            </p>

            <p className="mt-3.5 text-base text-[#13233C]/80 leading-relaxed max-w-xl">
              Positioned close to Kalupur Railway Station, Relief Road markets, and Ahmedabad’s
              historic quarters, our property balances everyday convenience with calm hospitality so
              every guest feels genuinely looked after.
            </p>

            <div className="mt-8 pt-8 border-t border-[#E5DDD0] grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#F1ECE2] border border-[#E5DDD0] flex items-center justify-center shrink-0 text-[#0B1628]">
                      <Icon className="w-5 h-5 text-[#A88647]" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#0B1628]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#13233C]/75 leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

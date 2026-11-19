export interface RoomCategory {
  id: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  highlights: string[];
  /** Editable icon keys mapped to general room/hotel comfort icons */
  iconKeys: Array<'bed' | 'ac' | 'wifi' | 'housekeeping' | 'family' | 'reception'>;
}

export interface AmenityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconKey: 'ac' | 'wifi' | 'roomService' | 'reception' | 'family' | 'housekeeping' | 'terrace';
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Rooms' | 'Interiors' | 'Terrace & Bath';
  image: string;
  aspect: 'landscape' | 'portrait';
}

export interface LandmarkPin {
  id: string;
  name: string;
  category: 'Hotel' | 'Transit' | 'Heritage & Market';
  note: string;
  xPercent: number;
  yPercent: number;
}

/**
 * CENTRAL EDITABLE CONFIGURATION — HOTEL AARAM KALUPUR
 * Update the placeholder phone, WhatsApp number, Google Maps profile URL,
 * Instagram handle, rooms, and amenities below before going live.
 */
export const hotelConfig = {
  brandShort: 'AARAM',
  hotelName: 'Hotel Aaram Kalupur',
  cityLine: 'Kalupur · Ahmedabad, Gujarat',
  tagline: 'Comfortable Stays. Warm Hospitality. A Place to Relax.',
  heroSubtitle: 'Experience a convenient and comfortable stay in the heart of Ahmedabad.',
  addressLine1: 'Near Kalupur / Relief Road Area',
  addressLine2: 'Kalupur, Ahmedabad, Gujarat, India',

  /**
   * Placeholder contact configuration.
   * Replace `whatsappNumber` (digits with country code, no +) and `callPhoneHref`
   * with the hotel's verified contact number.
   */
  whatsappNumber: '910000000000',
  displayPhone: '+91 00000 00000 (Configure Number)',
  callPhoneHref: 'tel:+910000000000',
  isPlaceholderContact: true,

  /**
   * Replace with the exact verified Google Maps profile / Share link
   * and Instagram profile link for Hotel Aaram Kalupur.
   */
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hotel+Aaram+Kalupur+Relief+Road+Ahmedabad',
  instagramUrl: 'https://www.instagram.com/',
  instagramHandle: '@hotelaaramkalupur',

  heroImage: '/src/assets/images/hero_aaram_bedroom_1795082165103.jpg',
  aboutImage: '/src/assets/images/about_reception_lobby_1795082165506.jpg',

  rooms: [
    {
      id: 'standard-room',
      name: 'Standard Room',
      subtitle: 'Practical & Cozy Comfort',
      shortDescription:
        'A neat, quiet space designed for solo travelers and short city visits with restful bedding and essential comforts.',
      fullDescription:
        'Designed for guests seeking a clean, peaceful base near Kalupur and Relief Road. Features fresh cotton linens, warm bedside lighting, and daily housekeeping attention. Specific room configurations and seasonal tariffs can be confirmed directly with our reception desk.',
      image: '/src/assets/images/room_standard_1795082165583.jpg',
      highlights: [
        'Fresh linens & daily housekeeping care',
        'Calm lighting for restful sleep',
        '24-hour reception support for check-in',
        'Room specifications & tariff available on inquiry',
      ],
      iconKeys: ['bed', 'ac', 'wifi', 'housekeeping'],
    },
    {
      id: 'deluxe-room',
      name: 'Deluxe Room',
      subtitle: 'Added Space to Unwind',
      shortDescription:
        'An inviting room offering extra breathing room, warm wood accents, and a relaxing seating corner after exploring the city.',
      fullDescription:
        'Thoughtfully arranged for business visitors and leisure guests who appreciate extra comfort at the end of the day. Includes comfortable bedding, curated warm tones, and attentive room service. Contact our desk for current availability and direct booking rates.',
      image: '/src/assets/images/room_deluxe_1795082165550.jpg',
      highlights: [
        'Comfortable seating area to relax',
        'Warm interior finishes & window drapes',
        'Direct room service & Wi-Fi access',
        'Room specifications & tariff available on inquiry',
      ],
      iconKeys: ['bed', 'ac', 'wifi', 'reception'],
    },
    {
      id: 'family-room',
      name: 'Family Room',
      subtitle: 'Together Under One Roof',
      shortDescription:
        'Spacious accommodation tailored for families and small groups visiting Ahmedabad, keeping everyone comfortable together.',
      fullDescription:
        'A welcoming family-friendly layout with multiple beds and generous floor space so parents, children, or traveling companions can settle in comfortably. Reach out directly on WhatsApp or phone to confirm bed arrangements for your family.',
      image: '/src/assets/images/room_family_1795082165617.jpg',
      highlights: [
        'Family-friendly multi-bed layout',
        'Storage wardrobe & natural daylight',
        'Daily housekeeping & attentive reception',
        'Bed setup & tariff confirmed upon inquiry',
      ],
      iconKeys: ['family', 'ac', 'wifi', 'housekeeping'],
    },
    {
      id: 'dormitory',
      name: 'Dormitory',
      subtitle: 'Clean & Organized Shared Stay',
      shortDescription:
        'Tidy, well-maintained shared accommodation suited for budget-conscious travelers, transit stops, and group journeys.',
      fullDescription:
        'Ideal for rail passengers, solo backpackers, and group travelers looking for a clean, dependable rest stop near Kalupur. Maintained with regular housekeeping and round-the-clock reception assistance. Contact us directly for bed availability and group bookings.',
      image: '/src/assets/images/room_dormitory_1795082165688.jpg',
      highlights: [
        'Clean, well-organized bunk layout',
        'Individual bedside reading lights',
        '24-hour front desk assistance',
        'Availability & bed tariff on direct inquiry',
      ],
      iconKeys: ['bed', 'wifi', 'housekeeping', 'reception'],
    },
  ] as RoomCategory[],

  amenities: [
    {
      id: 'air-conditioning',
      index: '01',
      title: 'Air Conditioning',
      description: 'Cool, climate-controlled interiors to help you rest comfortably through Ahmedabad’s warm days.',
      iconKey: 'ac',
    },
    {
      id: 'free-wifi',
      index: '02',
      title: 'Free Wi-Fi',
      description: 'Complimentary wireless internet access so you can stay connected with family and travel plans.',
      iconKey: 'wifi',
    },
    {
      id: 'room-service',
      index: '03',
      title: 'Room Service',
      description: 'Courteous in-room assistance available to support a convenient and unhurried stay.',
      iconKey: 'roomService',
    },
    {
      id: 'reception-24h',
      index: '04',
      title: '24-Hour Reception',
      description: 'Round-the-clock front desk hospitality ready to welcome early trains and late arrivals.',
      iconKey: 'reception',
    },
    {
      id: 'family-rooms',
      index: '05',
      title: 'Family Rooms',
      description: 'Thoughtful accommodation options suited for families traveling together with comfort.',
      iconKey: 'family',
    },
    {
      id: 'daily-housekeeping',
      index: '06',
      title: 'Daily Housekeeping',
      description: 'Consistent daily care to keep your room fresh, neat, and welcoming throughout your stay.',
      iconKey: 'housekeeping',
    },
    {
      id: 'terrace',
      index: '07',
      title: 'Terrace',
      description: 'An open-air terrace space to enjoy evening breeze and quiet moments above the bustling city.',
      iconKey: 'terrace',
    },
  ] as AmenityItem[],

  gallery: [
    {
      id: 'gal-hero-suite',
      title: 'Warm Guest Bedroom',
      caption: 'Crisp cotton bedding and soft evening lamp lighting for a calm night’s rest.',
      category: 'Rooms',
      image: '/src/assets/images/hero_aaram_bedroom_1795082165103.jpg',
      aspect: 'landscape',
    },
    {
      id: 'gal-reception',
      title: 'Reception & Welcome Lounge',
      caption: 'Our 24-hour front desk ready to assist with check-ins and local guidance.',
      category: 'Interiors',
      image: '/src/assets/images/about_reception_lobby_1795082165506.jpg',
      aspect: 'landscape',
    },
    {
      id: 'gal-corridor',
      title: 'Quiet Interior Stairway',
      caption: 'Well-lit corridors and peaceful guest wings away from street noise.',
      category: 'Interiors',
      image: '/src/assets/images/gallery_interior_corridor_1795082165582.jpg',
      aspect: 'portrait',
    },
    {
      id: 'gal-deluxe',
      title: 'Deluxe Room Ambiance',
      caption: 'Rich navy and warm wood details paired with a relaxing window seating nook.',
      category: 'Rooms',
      image: '/src/assets/images/room_deluxe_1795082165550.jpg',
      aspect: 'landscape',
    },
    {
      id: 'gal-terrace',
      title: 'Open-Air Rooftop Terrace',
      caption: 'Unwind during golden hour on our pleasant rooftop terrace overlooking Ahmedabad.',
      category: 'Terrace & Bath',
      image: '/src/assets/images/gallery_terrace_1795082165403.jpg',
      aspect: 'landscape',
    },
    {
      id: 'gal-bathroom',
      title: 'Clean Modern Washroom',
      caption: 'Fresh towels, bright vanity mirrors, and hygienic stone-tiled fittings.',
      category: 'Terrace & Bath',
      image: '/src/assets/images/gallery_bathroom_1795082164869.jpg',
      aspect: 'landscape',
    },
    {
      id: 'gal-family',
      title: 'Family Room Setup',
      caption: 'Generous twin-double arrangement designed for comfortable family stays.',
      category: 'Rooms',
      image: '/src/assets/images/room_family_1795082165617.jpg',
      aspect: 'landscape',
    },
    {
      id: 'gal-standard',
      title: 'Standard Double Room',
      caption: 'Clean, bright daytime comfort tailored for solo guests and short stays.',
      category: 'Rooms',
      image: '/src/assets/images/room_standard_1795082165583.jpg',
      aspect: 'landscape',
    },
    {
      id: 'gal-dorm',
      title: 'Organized Dormitory Wing',
      caption: 'Neat bunk beds with personal reading lamps and storage lockers.',
      category: 'Rooms',
      image: '/src/assets/images/room_dormitory_1795082165688.jpg',
      aspect: 'landscape',
    },
  ] as GalleryItem[],

  landmarks: [
    {
      id: 'hotel-aaram',
      name: 'Hotel Aaram Kalupur',
      category: 'Hotel',
      note: 'Located in the Kalupur / Relief Road hospitality district, Ahmedabad.',
      xPercent: 52,
      yPercent: 48,
    },
    {
      id: 'kalupur-station',
      name: 'Ahmedabad Junction (Kalupur Railway Station)',
      category: 'Transit',
      note: 'Primary rail gateway connecting Ahmedabad across Gujarat and India.',
      xPercent: 78,
      yPercent: 40,
    },
    {
      id: 'relief-road',
      name: 'Relief Road Commercial Corridor',
      category: 'Heritage & Market',
      note: 'Bustling shopping, electronics, and local dining street nearby.',
      xPercent: 44,
      yPercent: 60,
    },
    {
      id: 'jhulta-minar',
      name: 'Sidi Bashir Mosque (Jhulta Minar)',
      category: 'Heritage & Market',
      note: 'Historic architectural landmark in the Kalupur precinct.',
      xPercent: 80,
      yPercent: 62,
    },
    {
      id: 'teen-darwaza',
      name: 'Teen Darwaza & Manek Chowk',
      category: 'Heritage & Market',
      note: 'Iconic Old City gateway and renowned evening street food square.',
      xPercent: 28,
      yPercent: 68,
    },
    {
      id: 'sabarmati',
      name: 'Sabarmati Riverfront',
      category: 'Heritage & Market',
      note: 'Scenic promenade and central city leisure stretch.',
      xPercent: 16,
      yPercent: 44,
    },
  ] as LandmarkPin[],
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = hotelConfig.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

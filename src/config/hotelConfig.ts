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
  category: 'Rooms' | 'Interiors' | 'Bath & Facilities';
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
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
   * Official verified contact & social details for Hotel Aaram Kalupur.
   */
  whatsappNumber: '919712810429',
  displayPhone: '+91 9712810429',
  callPhoneHref: 'tel:+919712810429',
  email: 'hotel.aaram.kalupur@gmail.com',
  emailHref: 'mailto:hotel.aaram.kalupur@gmail.com',
  isPlaceholderContact: false,

  googleMapsUrl: 'https://maps.app.goo.gl/xVsByKXBV5ACQ2W16',
  instagramUrl: 'https://www.instagram.com/hotelaaramkalupur/',
  instagramHandle: '@hotelaaramkalupur',

  logoImage: '/assets/aistudio/image_4cbc0f7f.png',
  heroImage: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.52.10_PM_d059b06b.jpeg',
  aboutImage: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.47.46_PM_43851f5a.jpeg',

  rooms: [
    {
      id: 'standard-room',
      name: 'Standard Room',
      subtitle: 'Practical & Cozy Comfort',
      shortDescription:
        'A neat, quiet space designed for solo travelers and short city visits with restful bedding, flat-screen TV, and essential comforts.',
      fullDescription:
        'Designed for guests seeking a clean, peaceful base near Kalupur and Relief Road. Features fresh white linens, warm brown padded headboard, flat-screen TV, and marble flooring. Specific room configurations and seasonal tariffs can be confirmed directly with our reception desk.',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.52.10_PM_d059b06b.jpeg',
      highlights: [
        'Fresh linens & daily housekeeping care',
        'Flat-screen TV & wooden console shelf',
        '24-hour reception support for check-in',
        'Room specifications & tariff available on inquiry',
      ],
      iconKeys: ['bed', 'ac', 'wifi', 'housekeeping'],
    },
    {
      id: 'deluxe-room',
      name: 'Deluxe Room',
      subtitle: 'Quiet Guest Wing & Comfort',
      shortDescription:
        'Inviting private accommodation set along our well-lit marble corridors with custom architectural detailing and attentive service.',
      fullDescription:
        'Thoughtfully arranged for business visitors and leisure guests who appreciate a calm, welcoming atmosphere near the heart of Ahmedabad. Includes comfortable bedding, clean modern finishes, and attentive room service. Contact our desk for current availability and direct booking rates.',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.54.07_PM_9c22ddfc.jpeg',
      highlights: [
        'Well-lit, peaceful guest wing',
        'Warm wood finishes & marble flooring',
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
        'A welcoming family-friendly layout featuring a comfortable double bed alongside additional single beds, flat-screen TV, and generous marble floor space so parents and children can settle in easily. Reach out directly on WhatsApp or phone to confirm bed arrangements for your family.',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.53.00_PM_6e1ae38e.jpeg',
      highlights: [
        'Family-friendly multi-bed layout',
        'Flat-screen TV & spacious floor plan',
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
        'Tidy, well-maintained multi-bed accommodation suited for budget-conscious travelers, transit stops, and group journeys.',
      fullDescription:
        'Ideal for rail passengers, solo travelers, and group visits looking for a clean, dependable rest stop near Kalupur. Equipped with neat individual beds, fresh white sheets, quilted blankets, and convenient bedside power sockets. Contact us directly for bed availability and group bookings.',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.57.43_PM_2633efaf.jpeg',
      highlights: [
        'Clean, well-organized multi-bed layout',
        'Convenient bedside charging sockets',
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
      id: 'gal-double',
      title: 'Double Guest Room',
      caption: 'Crisp white cotton bedding, padded headboard, and flat-screen TV in a bright marble-floored room.',
      category: 'Rooms',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.52.10_PM_d059b06b.jpeg',
      aspect: 'landscape',
    },
    {
      id: 'gal-corridor',
      title: 'Guest Wing & Room 101',
      caption: 'Walnut-finished room doors paired with our custom backlit Hotel Aaram jaali panel.',
      category: 'Interiors',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.54.07_PM_9c22ddfc.jpeg',
      aspect: 'landscape',
    },
    {
      id: 'gal-exterior',
      title: 'Hotel Aaram Exterior',
      caption: 'Easy-to-spot street frontage and bold Hotel Aaram signage in the Kalupur area, Ahmedabad.',
      category: 'Interiors',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.47.46_PM_43851f5a.jpeg',
      aspect: 'portrait',
    },
    {
      id: 'gal-family',
      title: 'Spacious Family Room',
      caption: 'Combined double and single bed layout offering ample room for families and companions.',
      category: 'Rooms',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.53.00_PM_6e1ae38e.jpeg',
      aspect: 'landscape',
    },
    {
      id: 'gal-washrooms',
      title: 'Clean Washroom Facilities',
      caption: 'Well-maintained marble-tiled showers, Indian & Western toilets, and washbasin area.',
      category: 'Bath & Facilities',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.55.18_PM_1e812e15.jpeg',
      aspect: 'square',
    },
    {
      id: 'gal-dorm',
      title: 'Multi-Bed Dormitory Wing',
      caption: 'Neat single and shared beds with fresh linens, side tables, and bedside charging points.',
      category: 'Rooms',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-19_at_3.57.43_PM_2633efaf.jpeg',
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

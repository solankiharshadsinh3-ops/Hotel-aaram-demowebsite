import sabarLogo from '../assets/images/sabar_logo.webp';

export interface RoomCategory {
  id: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  highlights: string[];
  iconKeys: Array<'ac' | 'fan' | 'tv' | 'phone' | 'bed' | 'towels'>;
}

export interface AmenityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconKey:
    | 'ac'
    | 'nonAc'
    | 'tv'
    | 'phone'
    | 'bedding'
    | 'towels'
    | 'accommodation';
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Rooms' | 'Interiors & Exterior';
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
  objectPosition?: string;
}

export interface LandmarkPin {
  id: string;
  name: string;
  category: 'Guesthouse' | 'Highway & Transit' | 'Local Area';
  note: string;
  xPercent: number;
  yPercent: number;
}

/**
 * CENTRAL EDITABLE CONFIGURATION — SABAR GUESTHOUSE
 * Verified property, room categories, facilities, rating, and contact details for Sabar Guesthouse, Sarkhej, Ahmedabad.
 */
export const hotelConfig = {
  brandShort: 'SABAR',
  hotelName: 'SABAR GUESTHOUSE',
  brandSubline: 'AC & Non-AC Guest Rooms',
  cityLine: 'Milan Complex, NH 8C · Sarkhej, Ahmedabad',
  tagline: 'Simple, Comfortable Guest Stays on NH 8C, Sarkhej.',
  heroSubtitle:
    'Basic guest accommodation at Milan Complex, Sarkhej, Ahmedabad offering clean AC and Non-AC rooms with television, telephone, standard bedding, and towels.',

  addressLine1: 'Milan Complex, NH 8C, Sarkhej',
  addressLine2: 'Ahmedabad, Gujarat 382210, India',
  fullAddress: 'Milan Complex, NH 8C, Sarkhej, Ahmedabad, Gujarat 382210, India',

  /**
   * Verified Contact, Rating & Google Business Profile Details
   */
  whatsappNumber: '918401171148',
  displayMobile: '+91 84011 71148',
  callMobileHref: 'tel:+918401171148',
  googleMapsUrl: 'https://share.google/1jaEZpcI6atHmfNwA',
  googleRating: '4.1/5',
  googleReviewsCount: 204,

  logoImage: sabarLogo,
  heroImage: '/assets/aistudio/image_7439b2fa.webp',
  aboutImage: '/assets/aistudio/image_92073674.webp',

  rooms: [
    {
      id: 'ac-room',
      name: 'AC Room',
      subtitle: 'Air-Conditioned Comfort',
      shortDescription:
        'Clean air-conditioned guest room equipped with a television, telephone, standard bedding, and fresh towels for a restful stay in Sarkhej.',
      fullDescription:
        'Designed for travelers and visitors looking for cool, straightforward guest accommodation along NH 8C, Sarkhej. Each AC Room includes air conditioning, a television, an in-room telephone, standard bedding, and clean towels. Call or message us directly for room availability and tariffs.',
      image: '/assets/aistudio/image_f5fb0304.webp',
      highlights: [
        'Air-conditioned guest room',
        'Television & in-room telephone',
        'Standard bedding & fresh towels',
        'Availability & tariff confirmed on inquiry',
      ],
      iconKeys: ['ac', 'tv', 'phone', 'bed'],
    },
    {
      id: 'non-ac-room',
      name: 'Non-AC Room',
      subtitle: 'Simple & Practical Stay',
      shortDescription:
        'Neat, ventilated Non-AC guest accommodation featuring ceiling fan, television, telephone, standard bedding, and fresh towels.',
      fullDescription:
        'A practical option for guests seeking clean basic accommodation at Milan Complex, Sarkhej, Ahmedabad. Equipped with a ceiling fan, television, telephone, standard bedding, and towels. Contact Sabar Guesthouse directly on +91 84011 71148 for current availability.',
      image: '/assets/aistudio/image_1c577e79.webp',
      highlights: [
        'Clean Non-AC ventilated room with fan',
        'Television & in-room telephone',
        'Standard bedding & fresh towels',
        'Direct inquiry via phone or WhatsApp',
      ],
      iconKeys: ['fan', 'tv', 'phone', 'bed'],
    },
  ] as RoomCategory[],

  amenities: [
    {
      id: 'ac-rooms',
      index: '01',
      title: 'AC Rooms',
      description: 'Climate-controlled air-conditioned rooms for a cool and comfortable rest.',
      iconKey: 'ac',
    },
    {
      id: 'non-ac-rooms',
      index: '02',
      title: 'Non-AC Rooms',
      description: 'Clean, naturally ventilated Non-AC rooms suited for simple everyday stays.',
      iconKey: 'nonAc',
    },
    {
      id: 'television',
      index: '03',
      title: 'Television',
      description: 'In-room television sets provided across our guest accommodations.',
      iconKey: 'tv',
    },
    {
      id: 'telephone',
      index: '04',
      title: 'Telephone',
      description: 'In-room telephone facility for convenient communication during your stay.',
      iconKey: 'phone',
    },
    {
      id: 'standard-bedding',
      index: '05',
      title: 'Standard Bedding',
      description: 'Neat beds prepared with standard mattresses, sheets, and pillows.',
      iconKey: 'bedding',
    },
    {
      id: 'towels',
      index: '06',
      title: 'Towels',
      description: 'Clean towels provided in guest rooms for your everyday convenience.',
      iconKey: 'towels',
    },
    {
      id: 'basic-accommodation',
      index: '07',
      title: 'Basic Guest Accommodation',
      description:
        'Straightforward, welcoming overnight accommodation located at Milan Complex, NH 8C, Sarkhej.',
      iconKey: 'accommodation',
    },
  ] as AmenityItem[],

  gallery: [
    {
      id: 'gal-exterior',
      title: 'Sabar Guesthouse Exterior',
      caption: 'Illuminated Sabar Guesthouse signage at Milan Complex, NH 8C, Sarkhej, Ahmedabad.',
      category: 'Interiors & Exterior',
      image: '/assets/aistudio/image_7439b2fa.webp',
      aspect: 'portrait',
      objectPosition: 'object-[50%_22%]',
    },
    {
      id: 'gal-reception-lounge',
      title: 'Reception & Guest Lounge',
      caption: 'Welcoming Sabar Guesthouse reception desk and indoor lounge seating.',
      category: 'Interiors & Exterior',
      image: '/assets/aistudio/image_92073674.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-ac-double-room',
      title: 'AC Double Guest Room',
      caption: 'Air-conditioned double bed room with television, telephone, and standard bedding.',
      category: 'Rooms',
      image: '/assets/aistudio/image_f5fb0304.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-non-ac-twin',
      title: 'Twin-Bed Guest Room',
      caption: 'Clean twin-bed room prepared with crisp white sheets, pillows, and blankets.',
      category: 'Rooms',
      image: '/assets/aistudio/image_1c577e79.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-reception-desk',
      title: 'Front Reception Desk',
      caption: 'Main front desk and floral welcome area inside Sabar Guesthouse.',
      category: 'Interiors & Exterior',
      image: '/assets/aistudio/image_7c877b78.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-ac-twin-room',
      title: 'Air-Conditioned Twin Room',
      caption: 'Bright air-conditioned twin room with split AC and neat standard bedding.',
      category: 'Rooms',
      image: '/assets/aistudio/image_28f40cee.webp',
      aspect: 'portrait',
    },
    {
      id: 'gal-reception-welcome',
      title: 'Check-In & Reception Assistance',
      caption: 'Friendly front-desk staff ready to assist arriving guests at Sabar Guesthouse.',
      category: 'Interiors & Exterior',
      image: '/assets/aistudio/image_ef8e6af3.webp',
      aspect: 'landscape',
      objectPosition: 'object-top',
    },
    {
      id: 'gal-multi-bed-room',
      title: 'Triple-Bed Room with Telephone',
      caption: 'Spacious multi-bed guest accommodation equipped with bedside telephone and standard bedding.',
      category: 'Rooms',
      image: '/assets/aistudio/image_04cc8959.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-corridor',
      title: 'Guest Floor Corridor',
      caption: 'Clean marble-floored corridor leading to guest rooms.',
      category: 'Interiors & Exterior',
      image: '/assets/aistudio/image_2fc69f9e.webp',
      aspect: 'portrait',
    },
    {
      id: 'gal-ac-family-room',
      title: 'AC Multi-Bed Guest Room',
      caption: 'Air-conditioned family guest room with split AC, bedside telephone, and clean bedding.',
      category: 'Rooms',
      image: '/assets/aistudio/image_4f248bb8.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-reception-service',
      title: 'Front Desk Telephone Support',
      caption: 'Direct reception desk telephone assistance for guest inquiries.',
      category: 'Interiors & Exterior',
      image: '/assets/aistudio/image_7c07e0ec.webp',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
  ] as GalleryItem[],

  landmarks: [
    {
      id: 'sabar-guesthouse',
      name: 'Sabar Guesthouse',
      category: 'Guesthouse',
      note: 'Milan Complex, NH 8C, Sarkhej, Ahmedabad, Gujarat 382210.',
      xPercent: 50,
      yPercent: 48,
    },
    {
      id: 'nh8c-sarkhej',
      name: 'NH 8C (Sarkhej Highway)',
      category: 'Highway & Transit',
      note: 'Direct access right on National Highway 8C in Sarkhej.',
      xPercent: 64,
      yPercent: 34,
    },
    {
      id: 'milan-complex',
      name: 'Milan Complex, Sarkhej',
      category: 'Local Area',
      note: 'Commercial complex location in Sarkhej, Ahmedabad 382210.',
      xPercent: 28,
      yPercent: 56,
    },
    {
      id: 'sarkhej-junction',
      name: 'Sarkhej Highway Corridor (North)',
      category: 'Highway & Transit',
      note: 'Connects NH 8C toward SG Highway and western Ahmedabad.',
      xPercent: 72,
      yPercent: 20,
    },
    {
      id: 'ahmedabad-ring-road',
      name: 'Sarkhej – Sanand Approach (South)',
      category: 'Highway & Transit',
      note: 'Convenient road connectivity along NH 8C toward Sanand and South Ahmedabad.',
      xPercent: 30,
      yPercent: 77,
    },
  ] as LandmarkPin[],
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = hotelConfig.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

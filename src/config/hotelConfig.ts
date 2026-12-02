export interface RoomCategory {
  id: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  highlights: string[];
  iconKeys: Array<'bed' | 'ac' | 'wifi' | 'housekeeping' | 'family' | 'reception' | 'laundry' | 'parking'>;
}

export interface AmenityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconKey:
    | 'wifi'
    | 'parking'
    | 'roomService'
    | 'laundry'
    | 'ac'
    | 'dining'
    | 'banquet'
    | 'conference';
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Hotel & Rooms' | 'Dining & Cuisine' | 'Events & Garden';
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface LandmarkPin {
  id: string;
  name: string;
  category: 'Hotel' | 'Highway & Transit' | 'Regional Hub';
  note: string;
  xPercent: number;
  yPercent: number;
}

export interface CuisineHighlight {
  id: 'punjabi' | 'gujarati' | 'south-indian' | 'chinese' | 'jain';
  name: string;
  description: string;
}

export interface SignatureDishItem {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface EventSpaceItem {
  id: 'banquet' | 'celebration' | 'conference';
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
}

/**
 * CENTRAL EDITABLE CONFIGURATION — AMRIT HOTEL
 * Verified property, dining, banquet, celebration, conference, and contact details for Amrit Hotel, Chhatral.
 */
export const hotelConfig = {
  brandShort: 'AMRIT',
  hotelName: 'AMRIT HOTEL',
  brandSubline: 'Stay · Pure Veg Dining · Banquets',
  cityLine: 'Ahmedabad–Mehsana Highway · Chhatral, Gujarat',
  tagline: 'Warm Hospitality, Restful Stays & Celebrations on GJ SH 41.',
  heroSubtitle:
    'Comfortable accommodations, multi-cuisine vegetarian restaurant & garden dining, and grand banquet & conference venues in Chhatral, Gujarat.',

  addressLine1: 'Survey No. 788, Near Over Bridge, Ahmedabad–Mehsana Highway',
  addressLine2: 'GJ SH 41, Chhatral, Gujarat 382740, India',
  fullAddress:
    'Survey No. 788, Near Over Bridge, Ahmedabad–Mehsana Highway, GJ SH 41, Chhatral, Gujarat 382740, India',

  /**
   * Verified Contact & Location Details for Amrit Hotel
   */
  whatsappNumber: '919879300270',
  displayMobile: '+91 98793 00270',
  callMobileHref: 'tel:+919879300270',
  displayLandline: '02764 233844',
  callLandlineHref: 'tel:+912764233844',
  businessHours: '9:00 AM – 10:00 PM',
  googleMapsUrl: 'https://maps.app.goo.gl/EpmPp1Ni2KK99PGH8',

  logoImage: '/assets/aistudio/image_315166b5.webp',
  heroImage: '/assets/aistudio/image_91ca3abf.webp',
  aboutImage: '/assets/aistudio/image_2e372171.webp',
  restaurantImage: '/assets/aistudio/image_b67df38f.webp',
  gardenDiningImage: '/assets/aistudio/image_ba209e6e.webp',
  banquetImage: '/assets/aistudio/image_a1c19cc1.webp',
  conferenceImage: '/src/assets/images/amrit_conference_hall_1796138478742.webp',

  rooms: [
    {
      id: 'non-ac-room',
      name: 'Non-AC Room',
      subtitle: 'Airy & Practical Stay',
      shortDescription:
        'Clean, naturally ventilated guest rooms with fresh bedding, ceiling fan, Wi-Fi access, and attentive room service for highway and business travelers.',
      fullDescription:
        'Designed for guests looking for a neat, comfortable overnight rest along the Ahmedabad–Mehsana Highway. Features fresh linens, wide curtained windows, Wi-Fi, laundry support, and daily room care. Contact our reception desk for current availability and tariffs.',
      image: '/src/assets/images/amrit_non_ac_room.webp',
      highlights: [
        'Fresh linens & comfortable bedding',
        'Complimentary Wi-Fi access',
        'Room service & laundry assistance',
        'Availability & tariff confirmed on inquiry',
      ],
      iconKeys: ['bed', 'wifi', 'laundry', 'parking'],
    },
    {
      id: 'ac-room',
      name: 'AC Room',
      subtitle: 'Climate-Controlled Comfort',
      shortDescription:
        'Cool, peaceful air-conditioned rooms equipped with crisp bedding, wood-paneled TV wall, tea kettle, and convenient parking access.',
      fullDescription:
        'Well-appointed air-conditioned rooms at Amrit Hotel suited for solo business visitors, families, and travelers passing through GJ SH 41. Enjoy cool split air conditioning, decorative lighting, Wi-Fi, in-room tea kettle, and room service.',
      image: '/assets/aistudio/image_27207723.webp',
      highlights: [
        'Efficient split air conditioning',
        'Wood-paneled TV & tea kettle setup',
        'Free Wi-Fi & prompt room service',
        'On-site parking for guests',
      ],
      iconKeys: ['ac', 'bed', 'wifi', 'parking'],
    },
    {
      id: 'deluxe-room',
      name: 'Deluxe Room',
      subtitle: 'Refined Comfort & Lounge Seating',
      shortDescription:
        'Warmly lit deluxe rooms featuring a cushioned tufted headboard, sofa seating corner, work desk, and modern recessed ceiling lighting.',
      fullDescription:
        'Thoughtfully arranged for travelers who appreciate extra space, a dedicated study desk, and comfortable sofa seating after a day on the highway or business meetings in Chhatral. Includes double bedding, AC, Wi-Fi, laundry support, and room service.',
      image: '/assets/aistudio/image_f988bc23.webp',
      highlights: [
        'Tufted headboard & plush double bed',
        'Dedicated sofa seating & study desk',
        'Wi-Fi, laundry & room service',
        'Rates & availability on direct inquiry',
      ],
      iconKeys: ['bed', 'ac', 'wifi', 'housekeeping'],
    },
    {
      id: 'super-deluxe-room',
      name: 'Super Deluxe Room',
      subtitle: 'Elevated Living & Armchair Nook',
      shortDescription:
        'Upgraded interiors featuring rich wood floors, upholstered seating, reading nook, and serene views for longer or family stays.',
      fullDescription:
        'Crafted for guests seeking an elevated hospitality experience in Chhatral. Features warm wood textures, window seating with armchair, study console, AC, Wi-Fi, and dedicated room service. Contact Amrit Hotel directly to reserve your preferred room.',
      image: '/src/assets/images/room_deluxe_1795082165550.webp',
      highlights: [
        'Upgraded furnishings & armchair nook',
        'Air conditioning & dedicated work desk',
        'Room service, Wi-Fi & laundry support',
        'Direct reservation via phone or WhatsApp',
      ],
      iconKeys: ['bed', 'ac', 'wifi', 'laundry'],
    },
    {
      id: 'suite-room',
      name: 'Suite',
      subtitle: 'Signature Round-Bed Suite with Lounge',
      shortDescription:
        'Our signature luxury suite featuring a circular designer bed, starry dome ceiling, illuminated carved pillars, lounge sofa, and mini-refrigerator.',
      fullDescription:
        'Designed for wedding couples, families, and executive guests seeking an unforgettable stay at Amrit Hotel. Showcases a spacious circular bed on a carpeted dais, starry ambient dome ceiling, separate sofa lounge with coffee table, mini-fridge, tea kettle, AC, Wi-Fi, and room service.',
      image: '/assets/aistudio/image_27fd8837.webp',
      highlights: [
        'Designer round bed & starry dome ceiling',
        'Separate sofa lounge & coffee table',
        'AC, Wi-Fi, mini-fridge & room service',
        'Direct booking inquiry via phone or WhatsApp',
      ],
      iconKeys: ['family', 'ac', 'wifi', 'laundry'],
    },
  ] as RoomCategory[],

  cuisines: [
    {
      id: 'punjabi',
      name: 'Punjabi',
      description: 'Rich North Indian vegetarian curries, paneer specialties, dal preparations, and freshly baked tandoori breads.',
    },
    {
      id: 'gujarati',
      name: 'Gujarati',
      description: 'Wholesome, comforting Gujarati flavors prepared with traditional warmth and balanced spices.',
    },
    {
      id: 'south-indian',
      name: 'South Indian',
      description: 'Crisp dosas, uttapam, idli platters, aromatic sambar, and fresh coconut chutneys.',
    },
    {
      id: 'chinese',
      name: 'Chinese',
      description: 'Popular vegetarian Indo-Chinese favorites including fried rice, noodles, and crisp starters.',
    },
    {
      id: 'jain',
      name: 'Jain Vegetarian',
      description: 'Dedicated Jain-friendly vegetarian dishes thoughtfully prepared without onion or garlic upon request.',
    },
  ] as CuisineHighlight[],

  signatureDishes: [
    {
      id: 'dish-thali',
      title: 'Special Pure Veg Thali',
      caption: 'Wholesome platter with rotis, signature curries, dal, sweet, rice, papad, raita, salad, and buttermilk.',
      image: '/assets/aistudio/image_9aee2097.webp',
    },
    {
      id: 'dish-kulcha',
      title: 'Punjabi Kulcha & Paneer',
      caption: 'Crisp sesame tandoori kulcha paired with rich paneer curry, seasonal sabzi, and chilled chaas.',
      image: '/assets/aistudio/image_26d1d2cc.webp',
    },
    {
      id: 'dish-paneer',
      title: 'Signature Paneer Curry',
      caption: 'Aromatic North Indian paneer specialty finished with grated cottage cheese and fresh coriander.',
      image: '/assets/aistudio/image_58b89bcd.webp',
    },
    {
      id: 'dish-palak',
      title: 'Hara Bhara Palak Kadai',
      caption: 'Slow-simmered spinach and spiced vegetable curry served piping hot in a hammered kadai.',
      image: '/assets/aistudio/image_98bcce27.webp',
    },
    {
      id: 'dish-tiranga',
      title: 'Dual-Gravy Special Paneer',
      caption: 'Rich red and green signature gravies balanced with smooth cream in a festive platter.',
      image: '/assets/aistudio/image_6700b1b5.webp',
    },
    {
      id: 'dish-pulao',
      title: 'Aromatic Veg Pulao',
      caption: 'Fragrant spiced basmati rice tossed with garden vegetables, grated paneer, and herbs.',
      image: '/assets/aistudio/image_9f3b09b3.webp',
    },
    {
      id: 'dish-papad',
      title: 'Crispy Masala Papad',
      caption: 'Golden roasted papad topped with finely diced cucumber, tomato, onion, and tangy chaat spices.',
      image: '/assets/aistudio/image_6ecb36bb.webp',
    },
    {
      id: 'dish-sandwich',
      title: 'Grilled Veg Club Sandwich',
      caption: 'Crisply toasted layered vegetable sandwich served hot for light highway dining and snacks.',
      image: '/assets/aistudio/image_4c5d93f1.webp',
    },
    {
      id: 'dish-lassi',
      title: 'Dry-Fruit Rose Lassi',
      caption: 'Thick chilled yogurt lassi swirled with rose syrup and topped with roasted cashews and raisins.',
      image: '/assets/aistudio/image_d59659f9.webp',
    },
    {
      id: 'dish-mocktail',
      title: 'Blue Lagoon Mocktail',
      caption: 'Refreshing chilled citrus mocktail garnished with lime, whipped topping, and a cherry.',
      image: '/assets/aistudio/image_d59fb73e.webp',
    },
  ] as SignatureDishItem[],

  events: [
    {
      id: 'banquet',
      title: 'Banquet & Weddings',
      subtitle: 'Grand Wedding & Reception Hall',
      description:
        'Host unforgettable wedding ceremonies, receptions, engagements, and cultural festivities in our chandelier-lit banquet hall with stage, round-table seating, and pure veg catering.',
      image: '/assets/aistudio/image_a1c19cc1.webp',
      features: [
        'Grand stage & chandelier-lit banquet hall',
        'Multi-cuisine pure vegetarian catering arrangements',
        'Guest room stays available for outstation families',
        'Ample on-site parking right off GJ SH 41',
      ],
    },
    {
      id: 'celebration',
      title: 'Celebrations & Social Parties',
      subtitle: 'Birthdays, Anniversaries & Gatherings',
      description:
        'A warm, air-conditioned party hall tailored for milestone birthdays, family get-togethers, baby showers, and community feasts with flexible table layouts.',
      image: '/assets/aistudio/image_6ff58dc7.webp',
      features: [
        'Ideal for birthdays, anniversaries & family functions',
        'Customizable stage backdrop & balloon/floral decor',
        'Freshly prepared group dining & snack menus',
        'Dedicated hospitality team throughout your event',
      ],
    },
    {
      id: 'conference',
      title: 'Conference & Meetings',
      subtitle: 'Corporate Gatherings & Seminars',
      description:
        'Focused conference and meeting spaces suited for corporate reviews, industrial briefings near Chhatral, training sessions, and business lunches.',
      image: '/src/assets/images/amrit_conference_hall_1796138478742.webp',
      features: [
        'Conducive layout for corporate meetings & seminars',
        'High-speed Wi-Fi & presentation-ready setup',
        'Refreshment & working lunch arrangements',
        'Convenient highway access along GJ SH 41',
      ],
    },
  ] as EventSpaceItem[],

  amenities: [
    {
      id: 'free-wifi',
      index: '01',
      title: 'Free Wi-Fi',
      description: 'Reliable wireless internet connectivity across rooms, dining spaces, and conference areas.',
      iconKey: 'wifi',
    },
    {
      id: 'parking',
      index: '02',
      title: 'Spacious Parking',
      description: 'Dedicated on-site vehicle parking conveniently accessible right off Ahmedabad–Mehsana Highway.',
      iconKey: 'parking',
    },
    {
      id: 'room-service',
      index: '03',
      title: 'Room Service',
      description: 'Attentive in-room service delivering comfort and freshly prepared vegetarian meals to your door.',
      iconKey: 'roomService',
    },
    {
      id: 'laundry',
      index: '04',
      title: 'Laundry Service',
      description: 'Convenient laundry assistance to keep your attire fresh throughout multi-day business or family stays.',
      iconKey: 'laundry',
    },
    {
      id: 'air-conditioning',
      index: '05',
      title: 'AC & Non-AC Options',
      description: 'Flexible climate-controlled AC rooms, suites, and naturally ventilated Non-AC stays.',
      iconKey: 'ac',
    },
    {
      id: 'veg-dining',
      index: '06',
      title: 'Indoor & Garden Dining',
      description: 'Multi-cuisine pure vegetarian dining available in both air-conditioned indoor and open-air garden settings.',
      iconKey: 'dining',
    },
    {
      id: 'banquet-events',
      index: '07',
      title: 'Banquet & Celebrations',
      description: 'Dedicated banquet facilities tailored for weddings, family functions, and milestone celebrations.',
      iconKey: 'banquet',
    },
    {
      id: 'conference-meetings',
      index: '08',
      title: 'Conference Facilities',
      description: 'Focused spaces for business meetings, industrial conferences, and corporate seminars.',
      iconKey: 'conference',
    },
  ] as AmenityItem[],

  gallery: [
    {
      id: 'gal-main-exterior',
      title: 'Amrit Hotel Front Courtyard',
      caption: 'Main building facade with grand entrance portico, landscaped greens, and spacious paved parking.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_91ca3abf.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-grand-facade',
      title: 'The Grand Amrit Glass Facade',
      caption: 'Contemporary blue-glass architectural exterior and paved driveway welcoming highway guests.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_3ecf3505.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-night-facade',
      title: 'Illuminated Evening Exterior',
      caption: 'Amrit Hotel glowing at dusk with warm curtain lights and colorful garden illumination.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_987bfbf2.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-grand-entrance',
      title: 'The Grand Amrit Main Entrance',
      caption: 'Double-height glass reception atrium ready to welcome celebration and stay guests.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_aa0e343d.webp',
      aspect: 'portrait',
    },
    {
      id: 'gal-reception-lounge',
      title: 'Guest Reception Lounge',
      caption: 'Warm wood-slat ceiling lounge with crystal chandeliers and cushioned guest waiting sofas.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_2e372171.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-corridor',
      title: 'Starlit Guest Floor Corridor',
      caption: 'Polished marble hallway leading to private guest rooms beneath an illuminated ceiling.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_bc896d14.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-ac-room',
      title: 'AC Guest Room',
      caption: 'Air-conditioned room featuring geometric wood paneling, flat-screen TV, and in-room tea kettle.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_27207723.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-deluxe-room',
      title: 'Deluxe King Room',
      caption: 'Spacious guest room with tufted leather headboard, writing desk, and lounge sofa.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_f988bc23.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-suite-bright',
      title: 'Signature Round-Bed Suite',
      caption: 'Luxury circular-bed suite featuring a starry dome ceiling, backlit carved column, and lounge seating.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_27fd8837.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-suite-evening',
      title: 'Royal Suite — Evening Mood',
      caption: 'Warm ambient evening lighting inside the signature round-bed theme suite.',
      category: 'Hotel & Rooms',
      image: '/assets/aistudio/image_5c29c361.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-restaurant',
      title: 'Pure Veg Family Restaurant',
      caption: 'Spacious indoor dining hall serving freshly prepared Punjabi, Gujarati, South Indian, Chinese, and Jain cuisine.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_b67df38f.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-food-thali',
      title: 'Special Pure Veg Thali',
      caption: 'Traditional wholesome thali with hot rotis, rich curries, dal, sweet, rice, papad, raita, and chaas.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_9aee2097.webp',
      aspect: 'square',
    },
    {
      id: 'gal-food-kulcha',
      title: 'Punjabi Kulcha & Paneer',
      caption: 'Flaky sesame tandoori kulcha served with rich North Indian paneer gravy and chilled buttermilk.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_26d1d2cc.webp',
      aspect: 'square',
    },
    {
      id: 'gal-food-paneer',
      title: 'Signature Paneer Masala',
      caption: 'Slow-cooked paneer cubes in spiced tomato-cashew gravy finished with grated paneer.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_58b89bcd.webp',
      aspect: 'square',
    },
    {
      id: 'gal-food-palak',
      title: 'Hara Bhara Palak Kadai',
      caption: 'Vibrant green spinach and vegetable delicacy served hot in a classic kadai.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_98bcce27.webp',
      aspect: 'square',
    },
    {
      id: 'gal-food-tiranga',
      title: 'Dual-Gravy Special Paneer',
      caption: 'Two rich vegetarian gravies accented with velvety cream for family dinners.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_6700b1b5.webp',
      aspect: 'square',
    },
    {
      id: 'gal-food-pulao',
      title: 'Aromatic Veg Pulao',
      caption: 'Long-grain saffron-tinted basmati rice prepared with garden vegetables and paneer.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_9f3b09b3.webp',
      aspect: 'square',
    },
    {
      id: 'gal-food-papad',
      title: 'Crispy Masala Papad',
      caption: 'Crunchy roasted papad crowned with fresh garden salsa and chaat masala.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_6ecb36bb.webp',
      aspect: 'square',
    },
    {
      id: 'gal-food-sandwich',
      title: 'Grilled Veg Club Sandwich',
      caption: 'Golden toasted vegetable and cheese sandwich ideal for quick highway refreshments.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_4c5d93f1.webp',
      aspect: 'square',
    },
    {
      id: 'gal-food-lassi',
      title: 'Dry-Fruit Rose Lassi',
      caption: 'Creamy sweet lassi swirled with rose syrup and garnished with cashews and raisins.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_d59659f9.webp',
      aspect: 'square',
    },
    {
      id: 'gal-food-mocktail',
      title: 'Blue Lagoon Mocktail',
      caption: 'Cool citrus refresher topped with cream, lime wheel, and cherry.',
      category: 'Dining & Cuisine',
      image: '/assets/aistudio/image_d59fb73e.webp',
      aspect: 'portrait',
    },
    {
      id: 'gal-garden-sign',
      title: 'I ❤️ Gujarat Garden Lawn',
      caption: 'Signature illuminated garden landmark surrounded by manicured greenery for evening walks and dining.',
      category: 'Events & Garden',
      image: '/assets/aistudio/image_ba209e6e.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-wedding-entrance',
      title: 'Wedding & Mandap Entrance',
      caption: 'Grand floral arch with crimson drapes welcoming guests for weddings, mandap, and mehndi functions.',
      category: 'Events & Garden',
      image: '/assets/aistudio/image_c9097bc3.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-banquet',
      title: 'Grand Chandelier Banquet Hall',
      caption: 'Spacious banquet hall featuring crystal chandelier lighting, stage backdrop, and round-table arrangements.',
      category: 'Events & Garden',
      image: '/assets/aistudio/image_a1c19cc1.webp',
      aspect: 'landscape',
    },
    {
      id: 'gal-celebration-hall',
      title: 'Celebration & Party Hall',
      caption: 'Air-conditioned round-table party hall ideal for birthdays, anniversaries, and family gatherings.',
      category: 'Events & Garden',
      image: '/assets/aistudio/image_6ff58dc7.webp',
      aspect: 'landscape',
    },
  ] as GalleryItem[],

  landmarks: [
    {
      id: 'amrit-hotel',
      name: 'Amrit Hotel',
      category: 'Hotel',
      note: 'Survey No. 788, Near Over Bridge, Ahmedabad–Mehsana Highway, GJ SH 41, Chhatral.',
      xPercent: 50,
      yPercent: 48,
    },
    {
      id: 'over-bridge',
      name: 'Chhatral Over Bridge (GJ SH 41)',
      category: 'Highway & Transit',
      note: 'Direct highway landmark adjacent to Amrit Hotel for effortless arrivals.',
      xPercent: 64,
      yPercent: 34,
    },
    {
      id: 'chhatral-gidc',
      name: 'Chhatral Industrial & Business Zone',
      category: 'Regional Hub',
      note: 'Major industrial and commercial corridor serving corporate visitors.',
      xPercent: 26,
      yPercent: 56,
    },
    {
      id: 'mehsana-corridor',
      name: 'Mehsana Highway Corridor (North)',
      category: 'Highway & Transit',
      note: 'Smooth state highway connectivity toward Kalol, Mehsana, and North Gujarat.',
      xPercent: 74,
      yPercent: 20,
    },
    {
      id: 'ahmedabad-corridor',
      name: 'Ahmedabad Highway Approach (South)',
      category: 'Highway & Transit',
      note: 'Direct route connecting Chhatral south toward Adalaj and Ahmedabad.',
      xPercent: 30,
      yPercent: 78,
    },
  ] as LandmarkPin[],
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = hotelConfig.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

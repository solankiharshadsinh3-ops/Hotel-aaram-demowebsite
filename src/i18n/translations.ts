export type LanguageCode = 'en' | 'gu' | 'hi';

export const languageOptions: Array<{
  code: LanguageCode;
  nativeLabel: string;
  englishName: string;
  shortCode: string;
}> = [
  { code: 'en', nativeLabel: 'English', englishName: 'English', shortCode: 'EN' },
  { code: 'gu', nativeLabel: 'ગુજરાતી', englishName: 'Gujarati', shortCode: 'ગુ' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishName: 'Hindi', shortCode: 'हि' },
];

export interface TranslationSchema {
  nav: {
    home: string;
    rooms: string;
    dining: string;
    events: string;
    amenities: string;
    gallery: string;
    location: string;
    contact: string;
    brandSubline: string;
    whatsappShort: string;
    whatsappBooking: string;
    callMobile: string;
    callLandline: string;
    directions: string;
    selectLanguage: string;
    openMenu: string;
    closeMenu: string;
    primaryNavAria: string;
    mobileNavAria: string;
    switchToDark: string;
    switchToLight: string;
    darkMode: string;
    lightMode: string;
  };
  hero: {
    cityLine: string;
    tagline: string;
    subtitle: string;
    exploreRooms: string;
    contactBook: string;
    scroll: string;
    scrollAria: string;
    imageAlt: string;
    defaultWhatsAppMsg: string;
  };
  about: {
    kicker: string;
    heading: string;
    para1: string;
    para2: string;
    imageAlt: string;
    imageCaption: string;
    pillars: Array<{ title: string; text: string }>;
  };
  rooms: {
    kicker: string;
    heading: string;
    intro: string;
    viewRoom: string;
    contactForPrice: string;
    stayHighlights: string;
    enquireWhatsApp: string;
    fillInquiryForm: string;
    closeModalAria: string;
    viewDetailsAria: string;
    iconLabels: {
      bed: string;
      ac: string;
      wifi: string;
      housekeeping: string;
      family: string;
      reception: string;
      laundry: string;
      parking: string;
    };
    items: Record<
      string,
      {
        name: string;
        subtitle: string;
        shortDescription: string;
        fullDescription: string;
        highlights: string[];
      }
    >;
  };
  dining: {
    kicker: string;
    heading: string;
    intro: string;
    indoorTitle: string;
    indoorBadge: string;
    indoorDescription: string;
    pureVegLabel: string;
    gardenTitle: string;
    gardenBadge: string;
    gardenDescription: string;
    familyFriendlyLabel: string;
    cuisineKicker: string;
    cuisineHeading: string;
    kitchenShowcaseKicker: string;
    kitchenShowcaseHeading: string;
    reserveWhatsApp: string;
    tableInquiryBtn: string;
    whatsappMsg: string;
    cuisines: Record<string, { name: string; description: string }>;
  };
  events: {
    kicker: string;
    heading: string;
    intro: string;
    enquireWhatsApp: string;
    bookInquiryBtn: string;
    whatsappSuffix: string;
    spaces: Record<
      string,
      {
        title: string;
        subtitle: string;
        description: string;
        features: string[];
      }
    >;
  };
  amenities: {
    kicker: string;
    heading: string;
    subtitle: string;
    items: Record<string, { title: string; description: string }>;
  };
  gallery: {
    kicker: string;
    heading: string;
    filterAria: string;
    filters: {
      All: string;
      'Hotel & Rooms': string;
      'Dining & Cuisine': string;
      'Events & Garden': string;
    };
    openPhotoAria: string;
    prevPhoto: string;
    nextPhoto: string;
    prevShort: string;
    nextShort: string;
    closeLightboxAria: string;
    items: Record<string, { title: string; caption: string }>;
  };
  location: {
    kicker: string;
    heading: string;
    subtitle: string;
    mapBadge: string;
    zoomInAria: string;
    zoomOutAria: string;
    resetMapAria: string;
    interactivePinLabel: string;
    openMaps: string;
    nearbyTitle: string;
    getDirectionsMaps: string;
    hotelPinShort: string;
    categories: {
      Hotel: string;
      'Highway & Transit': string;
      'Regional Hub': string;
    };
    landmarks: Record<string, { name: string; note: string }>;
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    whatsappBookingBtn: string;
    callMobileBtn: string;
    callLandlineBtn: string;
    getDirectionsBtn: string;
    phoneWhatsappLabel: string;
    landlineLabel: string;
    frontDeskHoursLabel: string;
    frontDeskHoursValue: string;
    locationLabel: string;
    locationValue: string;
    formHeading: string;
    formSubtitle: string;
    guestNameLabel: string;
    guestNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    checkInLabel: string;
    checkOutLabel: string;
    guestsLabel: string;
    guestOptions: Array<{ value: string; label: string }>;
    roomPreferenceLabel: string;
    specialPreferences: {
      dining: string;
      banquet: string;
      conference: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    errors: {
      nameRequired: string;
      phoneInvalid: string;
      datesRequired: string;
      checkOutBeforeCheckIn: string;
    };
    inquiryReadyTitle: string;
    sendViaWhatsApp: string;
    copyText: string;
    copiedText: string;
    inquiryGreeting: string;
    inquiryIntro: string;
    inquiryFields: {
      guestName: string;
      phone: string;
      checkIn: string;
      checkOut: string;
      guests: string;
      roomPreference: string;
      message: string;
    };
    inquiryClosing: string;
    quickWhatsAppMsg: string;
  };
  footer: {
    tagline: string;
    address: string;
    quickLinksTitle: string;
    connectTitle: string;
    whatsappContact: string;
    callMobileAction: string;
    callLandlineAction: string;
    googleMapsLocation: string;
    rightsReserved: string;
    countryLine: string;
  };
  floatingWhatsApp: {
    label: string;
    ariaLabel: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subtitle: string;
    expandAll: string;
    collapseAll: string;
    quickNavLabel: string;
    stillHaveQuestions: string;
    chatWhatsAppBtn: string;
    items: Array<{
      id: string;
      question: string;
      answer: string;
    }>;
  };
}

export const translations: Record<LanguageCode, TranslationSchema> = {
  en: {
    nav: {
      home: 'Home',
      rooms: 'Rooms',
      dining: 'Dining',
      events: 'Events',
      amenities: 'Amenities',
      gallery: 'Gallery',
      location: 'Location',
      contact: 'Contact',
      brandSubline: 'Stay · Veg Dining · Banquets',
      whatsappShort: 'WhatsApp',
      whatsappBooking: 'WhatsApp for Booking',
      callMobile: 'Call Mobile',
      callLandline: 'Call Landline',
      directions: 'Directions on Maps',
      selectLanguage: 'Select language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      primaryNavAria: 'Primary Navigation',
      mobileNavAria: 'Mobile Navigation',
      switchToDark: 'Switch to Dark Mode',
      switchToLight: 'Switch to Light Mode',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
    },
    hero: {
      cityLine: 'Ahmedabad–Mehsana Highway · Chhatral, Gujarat',
      tagline: 'Warm Hospitality, Restful Stays & Celebrations on GJ SH 41.',
      subtitle:
        'Comfortable stays, pure vegetarian multi-cuisine dining, garden seating, wedding banquets, and corporate conference spaces in Chhatral.',
      exploreRooms: 'Explore Rooms & Stay',
      contactBook: 'Inquire & Book',
      scroll: 'Scroll',
      scrollAria: 'Scroll to About section',
      imageAlt: 'Amrit Hotel exterior building on Ahmedabad–Mehsana Highway in Chhatral, Gujarat',
      defaultWhatsAppMsg:
        'Hello Amrit Hotel, I would like to inquire about rooms, dining, or event availability.',
    },
    about: {
      kicker: 'About Amrit Hotel',
      heading: 'A Welcoming Destination on Ahmedabad–Mehsana Highway',
      para1:
        'Conveniently situated near the Over Bridge on GJ SH 41 in Chhatral, Amrit Hotel brings together restful accommodations, pure vegetarian multi-cuisine dining, open-air garden evenings, and spacious banquet and conference venues under one roof.',
      para2:
        'Whether you are traveling along the highway with family, visiting Chhatral’s business and industrial corridor, or hosting a celebration, our team focuses on warm, attentive hospitality every day.',
      imageAlt: 'Warm guest reception lounge with chandelier lighting and sofa seating at Amrit Hotel, Chhatral',
      imageCaption: 'Guest Reception Lounge · Survey No. 788, Chhatral',
      pillars: [
        {
          title: 'Warm Guest Hospitality',
          text: 'Thoughtful service designed for highway travelers, families, and business guests alike.',
        },
        {
          title: 'Prime GJ SH 41 Access',
          text: 'Positioned right near the Chhatral Over Bridge on the Ahmedabad–Mehsana Highway.',
        },
        {
          title: 'Pure Veg Indoor & Garden Dining',
          text: 'Enjoy Punjabi, Gujarati, South Indian, Chinese, and Jain vegetarian cuisine.',
        },
        {
          title: 'Banquets & Corporate Conferences',
          text: 'Dedicated event spaces for weddings, family celebrations, and business meetings.',
        },
      ],
    },
    rooms: {
      kicker: 'Rooms & Stay',
      heading: 'Comfortable Accommodations for Every Need',
      intro:
        'Choose from Non-AC, AC, Deluxe, Super Deluxe, and Suite categories. Reach out directly for current availability and tariffs.',
      viewRoom: 'View Room',
      contactForPrice: 'Inquire for Booking',
      stayHighlights: 'Stay Highlights',
      enquireWhatsApp: 'Enquire via WhatsApp',
      fillInquiryForm: 'Fill Inquiry Form',
      closeModalAria: 'Close room details',
      viewDetailsAria: 'View details for',
      iconLabels: {
        bed: 'Comfortable Bedding',
        ac: 'Air Conditioning',
        wifi: 'Free Wi-Fi',
        housekeeping: 'Room Care',
        family: 'Spacious Suite',
        reception: 'Guest Assistance',
        laundry: 'Laundry Support',
        parking: 'Guest Parking',
      },
      items: {
        'non-ac-room': {
          name: 'Non-AC Room',
          subtitle: 'Airy & Practical Stay',
          shortDescription:
            'Clean, naturally ventilated guest rooms with fresh bedding, ceiling fan, Wi-Fi access, and attentive room service for highway and business travelers.',
          fullDescription:
            'Designed for guests looking for a neat, comfortable overnight rest along the Ahmedabad–Mehsana Highway. Features fresh linens, wide curtained windows, Wi-Fi, laundry support, and daily room care. Contact our reception desk for current availability and tariffs.',
          highlights: [
            'Fresh linens & comfortable bedding',
            'Complimentary Wi-Fi access',
            'Room service & laundry assistance',
            'Availability & tariff confirmed on inquiry',
          ],
        },
        'ac-room': {
          name: 'AC Room',
          subtitle: 'Climate-Controlled Comfort',
          shortDescription:
            'Cool, peaceful air-conditioned rooms equipped with restful bedding, wardrobe space, flat-screen TV, and convenient parking access.',
          fullDescription:
            'Well-appointed air-conditioned rooms suited for solo business visitors, families, and travelers visiting Chhatral or passing through GJ SH 41. Enjoy cool climate control, Wi-Fi, room service, and clean interiors. Reach out directly for current booking rates.',
          highlights: [
            'Efficient split air conditioning',
            'Work desk, wardrobe & flat-screen TV',
            'Free Wi-Fi & room service',
            'On-site parking for guests',
          ],
        },
        'deluxe-room': {
          name: 'Deluxe Room',
          subtitle: 'Refined Everyday Hospitality',
          shortDescription:
            'Warmly lit deluxe rooms offering generous comfort, wooden furnishings, air conditioning, and easy access to our indoor & garden dining.',
          fullDescription:
            'Thoughtfully arranged for travelers who appreciate extra space and quiet warmth after a day on the highway or business meetings nearby. Includes plush double bedding, AC, Wi-Fi, laundry service, and prompt room service. Inquire directly for seasonal rates.',
          highlights: [
            'Spacious queen/double bed comfort',
            'Air conditioning & ambient bedside lighting',
            'Wi-Fi, laundry & room service',
            'Rates & availability on direct inquiry',
          ],
        },
        'super-deluxe-room': {
          name: 'Super Deluxe Room',
          subtitle: 'Elevated Living & Lounge Comfort',
          shortDescription:
            'Upgraded interiors featuring upholstered seating, warm wood floors, curated lighting, and serene views for longer or family stays.',
          fullDescription:
            'Crafted for guests seeking an elevated hospitality experience in Chhatral. Features an upholstered headboard, window reading nook with armchair, study console, AC, Wi-Fi, and dedicated room service. Contact Amrit Hotel directly to reserve your preferred room.',
          highlights: [
            'Upgraded furnishings & armchair nook',
            'Air conditioning & dedicated work desk',
            'Room service, Wi-Fi & laundry support',
            'Direct reservation via phone or WhatsApp',
          ],
        },
        'suite-room': {
          name: 'Suite',
          subtitle: 'Signature Suite with Lounge Area',
          shortDescription:
            'Our most spacious accommodation combining a plush king bedroom, separate sofa lounge seating, refined walnut paneling, and complete guest amenities.',
          fullDescription:
            'Designed for families, wedding hosts, and corporate executives desiring generous space and comfort at Amrit Hotel. Features a king bed, dedicated lounge sofa and coffee table, ambient wood paneling, air conditioning, Wi-Fi, laundry, and attentive room service.',
          highlights: [
            'King bedroom with separate sofa lounge',
            'Ideal for wedding hosts & executive stays',
            'AC, Wi-Fi, room service & laundry',
            'Direct booking inquiry via phone or WhatsApp',
          ],
        },
      },
    },
    dining: {
      kicker: 'Restaurant & Dining Experience',
      heading: 'Pure Vegetarian Multi-Cuisine Dining',
      intro:
        'Dine indoors in relaxed comfort or gather beneath the open sky in our garden dining lawn — serving freshly prepared vegetarian flavors for families and travelers.',
      indoorTitle: 'Indoor Family Restaurant',
      indoorBadge: 'Indoor Dining',
      indoorDescription:
        'A warm, welcoming indoor dining room tailored for relaxed family lunches, corporate meals, and unhurried dinners with attentive table service.',
      pureVegLabel: '100% Vegetarian Kitchen',
      gardenTitle: 'Open-Air Garden Dining',
      gardenBadge: 'Garden Dining',
      gardenDescription:
        'Surrounded by manicured greenery and soft evening lights, our open-air garden dining space offers a refreshing setting for families and group dinners.',
      familyFriendlyLabel: 'Serene Evening Atmosphere',
      cuisineKicker: 'Culinary Variety',
      cuisineHeading: 'Five Beloved Vegetarian Cuisines',
      kitchenShowcaseKicker: 'From Our Pure Veg Kitchen',
      kitchenShowcaseHeading: 'Signature Dishes, Thalis & Refreshments',
      reserveWhatsApp: 'WhatsApp for Dining',
      tableInquiryBtn: 'Inquire Table / Group Meal',
      whatsappMsg: 'Hello Amrit Hotel, I would like to inquire about restaurant dining / table reservation.',
      cuisines: {
        punjabi: {
          name: 'Punjabi',
          description: 'Rich North Indian vegetarian curries, paneer dishes, dal, and freshly baked tandoori breads.',
        },
        gujarati: {
          name: 'Gujarati',
          description: 'Wholesome, comforting Gujarati flavors prepared with traditional warmth and care.',
        },
        'south-indian': {
          name: 'South Indian',
          description: 'Crisp dosas, uttapam, idli platters, aromatic sambar, and fresh chutneys.',
        },
        chinese: {
          name: 'Chinese',
          description: 'Popular vegetarian Indo-Chinese favorites including noodles, fried rice, and savory starters.',
        },
        jain: {
          name: 'Jain Vegetarian',
          description: 'Dedicated Jain-friendly vegetarian dishes thoughtfully prepared without onion or garlic.',
        },
      },
    },
    events: {
      kicker: 'Banquet, Events & Conferences',
      heading: 'Memorable Celebrations & Productive Meetings',
      intro:
        'From joyful wedding ceremonies and family receptions to focused corporate conferences in the Chhatral corridor, Amrit Hotel offers dedicated venues with supportive hospitality.',
      enquireWhatsApp: 'Enquire on WhatsApp',
      bookInquiryBtn: 'Request Event Details',
      whatsappSuffix: 'I would like to inquire about venue availability and arrangements.',
      spaces: {
        banquet: {
          title: 'Banquet & Events',
          subtitle: 'Weddings & Celebrations',
          description:
            'Host wedding functions, engagements, receptions, birthdays, and social celebrations in our elegant banquet space supported by pure vegetarian catering and comfortable guest accommodations.',
          features: [
            'Wedding functions, receptions & family celebrations',
            'Multi-cuisine pure vegetarian catering arrangements',
            'Comfortable stay rooms available for visiting guests',
            'Convenient highway access and on-site parking',
          ],
        },
        celebration: {
          title: 'Celebrations & Social Parties',
          subtitle: 'Birthdays, Anniversaries & Gatherings',
          description:
            'A warm, air-conditioned party hall tailored for milestone birthdays, family get-togethers, baby showers, and community feasts with flexible round-table layouts.',
          features: [
            'Ideal for birthdays, anniversaries & family functions',
            'Customizable stage backdrop & balloon/floral decor',
            'Freshly prepared group dining & snack menus',
            'Dedicated hospitality team throughout your event',
          ],
        },
        conference: {
          title: 'Conference & Meetings',
          subtitle: 'Corporate & Business Gatherings',
          description:
            'Equipped for corporate meetings, business briefings, seminars, and team gatherings serving the Chhatral and Mehsana highway business community.',
          features: [
            'Structured seating for corporate meetings & seminars',
            'Wi-Fi connectivity & presentation-ready setup',
            'Refreshment breaks & vegetarian business lunches',
            'Easy highway arrival near Chhatral Over Bridge',
          ],
        },
      },
    },
    amenities: {
      kicker: 'Hotel Amenities',
      heading: 'Practical Comforts for Every Guest',
      subtitle:
        'Every stay, meal, and gathering at Amrit Hotel is supported by essential amenities crafted for convenience and peace of mind.',
      items: {
        'free-wifi': {
          title: 'Free Wi-Fi',
          description: 'Wireless internet connectivity across guest rooms, dining rooms, and conference areas.',
        },
        parking: {
          title: 'Spacious Parking',
          description: 'On-site vehicle parking conveniently accessible right off Ahmedabad–Mehsana Highway.',
        },
        'room-service': {
          title: 'Room Service',
          description: 'Courteous in-room assistance and freshly prepared vegetarian meals served to your room.',
        },
        laundry: {
          title: 'Laundry Service',
          description: 'Reliable laundry care to keep garments crisp throughout business or family stays.',
        },
        'air-conditioning': {
          title: 'AC & Non-AC Rooms',
          description: 'Choice of climate-controlled AC rooms, suites, and naturally ventilated Non-AC stays.',
        },
        'veg-dining': {
          title: 'Indoor & Garden Dining',
          description: 'Multi-cuisine vegetarian dining available indoors and in our open-air garden courtyard.',
        },
        'banquet-events': {
          title: 'Banquet & Events',
          description: 'Spacious celebration hall tailored for weddings, receptions, and family gatherings.',
        },
        'conference-meetings': {
          title: 'Conference Facilities',
          description: 'Focused spaces equipped for corporate meetings, training sessions, and business conferences.',
        },
      },
    },
    gallery: {
      kicker: 'Photo Gallery',
      heading: 'Inside Amrit Hotel',
      filterAria: 'Filter photo gallery',
      filters: {
        All: 'All',
        'Hotel & Rooms': 'Hotel & Rooms',
        'Dining & Cuisine': 'Dining & Cuisine',
        'Events & Garden': 'Events & Garden',
      },
      openPhotoAria: 'Open in fullscreen gallery:',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      prevShort: 'Prev',
      nextShort: 'Next',
      closeLightboxAria: 'Close photo lightbox',
      items: {
        'gal-main-exterior': {
          title: 'Amrit Hotel Front Courtyard',
          caption: 'Main building facade with grand entrance portico, landscaped greens, and spacious paved parking.',
        },
        'gal-grand-facade': {
          title: 'The Grand Amrit Glass Facade',
          caption: 'Contemporary blue-glass architectural exterior and paved driveway welcoming highway guests.',
        },
        'gal-night-facade': {
          title: 'Illuminated Evening Exterior',
          caption: 'Amrit Hotel glowing at dusk with warm curtain lights and colorful garden illumination.',
        },
        'gal-grand-entrance': {
          title: 'The Grand Amrit Main Entrance',
          caption: 'Double-height glass reception atrium ready to welcome celebration and stay guests.',
        },
        'gal-reception-lounge': {
          title: 'Guest Reception Lounge',
          caption: 'Warm wood-slat ceiling lounge with crystal chandeliers and cushioned guest waiting sofas.',
        },
        'gal-corridor': {
          title: 'Starlit Guest Floor Corridor',
          caption: 'Polished marble hallway leading to private guest rooms beneath an illuminated ceiling.',
        },
        'gal-ac-room': {
          title: 'AC Guest Room',
          caption: 'Air-conditioned room featuring geometric wood paneling, flat-screen TV, and in-room tea kettle.',
        },
        'gal-deluxe-room': {
          title: 'Deluxe King Room',
          caption: 'Spacious guest room with tufted leather headboard, writing desk, and lounge sofa.',
        },
        'gal-suite-bright': {
          title: 'Signature Round-Bed Suite',
          caption: 'Luxury circular-bed suite featuring a starry dome ceiling, backlit carved column, and lounge seating.',
        },
        'gal-suite-evening': {
          title: 'Royal Suite — Evening Mood',
          caption: 'Warm ambient evening lighting inside the signature round-bed theme suite.',
        },
        'gal-restaurant': {
          title: 'Pure Veg Family Restaurant',
          caption: 'Spacious indoor dining hall serving freshly prepared Punjabi, Gujarati, South Indian, Chinese, and Jain cuisine.',
        },
        'gal-food-thali': {
          title: 'Special Pure Veg Thali',
          caption: 'Traditional wholesome thali with hot rotis, rich curries, dal, sweet, rice, papad, raita, and chaas.',
        },
        'gal-food-kulcha': {
          title: 'Punjabi Kulcha & Paneer',
          caption: 'Flaky sesame tandoori kulcha served with rich North Indian paneer gravy and chilled buttermilk.',
        },
        'gal-food-paneer': {
          title: 'Signature Paneer Masala',
          caption: 'Slow-cooked paneer cubes in spiced tomato-cashew gravy finished with grated paneer.',
        },
        'gal-food-palak': {
          title: 'Hara Bhara Palak Kadai',
          caption: 'Vibrant green spinach and vegetable delicacy served hot in a classic kadai.',
        },
        'gal-food-tiranga': {
          title: 'Dual-Gravy Special Paneer',
          caption: 'Two rich vegetarian gravies accented with velvety cream for family dinners.',
        },
        'gal-food-pulao': {
          title: 'Aromatic Veg Pulao',
          caption: 'Long-grain saffron-tinted basmati rice prepared with garden vegetables and paneer.',
        },
        'gal-food-papad': {
          title: 'Crispy Masala Papad',
          caption: 'Crunchy roasted papad crowned with fresh garden salsa and chaat masala.',
        },
        'gal-food-sandwich': {
          title: 'Grilled Veg Club Sandwich',
          caption: 'Golden toasted vegetable and cheese sandwich ideal for quick highway refreshments.',
        },
        'gal-food-lassi': {
          title: 'Dry-Fruit Rose Lassi',
          caption: 'Creamy sweet lassi swirled with rose syrup and garnished with cashews and raisins.',
        },
        'gal-food-mocktail': {
          title: 'Blue Lagoon Mocktail',
          caption: 'Cool citrus refresher topped with cream, lime wheel, and cherry.',
        },
        'gal-garden-sign': {
          title: 'I ❤️ Gujarat Garden Lawn',
          caption: 'Signature illuminated garden landmark surrounded by manicured greenery for evening walks and dining.',
        },
        'gal-wedding-entrance': {
          title: 'Wedding & Mandap Entrance',
          caption: 'Grand floral arch with crimson drapes welcoming guests for weddings, mandap, and mehndi functions.',
        },
        'gal-banquet': {
          title: 'Grand Chandelier Banquet Hall',
          caption: 'Spacious banquet hall featuring crystal chandelier lighting, stage backdrop, and round-table arrangements.',
        },
        'gal-celebration-hall': {
          title: 'Celebration & Party Hall',
          caption: 'Air-conditioned round-table party hall ideal for birthdays, anniversaries, and family gatherings.',
        },
      },
    },
    location: {
      kicker: 'Location & Connectivity',
      heading: 'Conveniently Located on GJ SH 41, Chhatral',
      subtitle:
        'Survey No. 788, Near Over Bridge on Ahmedabad–Mehsana Highway (GJ SH 41) — offering effortless arrival for highway travelers, corporate guests, and wedding families.',
      mapBadge: 'Survey No. 788 · GJ SH 41, Chhatral',
      zoomInAria: 'Zoom in map',
      zoomOutAria: 'Zoom out map',
      resetMapAria: 'Reset map focus',
      interactivePinLabel: 'Highway Corridor Pin',
      openMaps: 'Open Maps',
      nearbyTitle: 'Highway & Regional Landmarks',
      getDirectionsMaps: 'Get Directions on Google Maps',
      hotelPinShort: 'Amrit Hotel',
      categories: {
        Hotel: 'Hotel',
        'Highway & Transit': 'Highway & Transit',
        'Regional Hub': 'Regional Hub',
      },
      landmarks: {
        'amrit-hotel': {
          name: 'Amrit Hotel',
          note: 'Survey No. 788, Near Over Bridge, Ahmedabad–Mehsana Highway, GJ SH 41, Chhatral 382740.',
        },
        'over-bridge': {
          name: 'Chhatral Over Bridge (GJ SH 41)',
          note: 'Immediate landmark alongside the Ahmedabad–Mehsana State Highway.',
        },
        'chhatral-gidc': {
          name: 'Chhatral Industrial & Business Zone',
          note: 'Surrounding industrial and corporate hub serving visiting executives.',
        },
        'mehsana-corridor': {
          name: 'Mehsana Highway Corridor (North)',
          note: 'Direct highway route northward toward Kalol, Mehsana, and North Gujarat.',
        },
        'ahmedabad-corridor': {
          name: 'Ahmedabad Highway Approach (South)',
          note: 'Smooth connectivity southward toward Adalaj and Ahmedabad.',
        },
      },
    },
    contact: {
      kicker: 'Location & Contact',
      heading: 'Plan Your Stay, Meal or Celebration',
      subtitle:
        'Reach Amrit Hotel directly via Mobile, Landline, or WhatsApp for room bookings, restaurant reservations, banquet weddings, and conference inquiries.',
      whatsappBookingBtn: 'WhatsApp +91 98793 00270',
      callMobileBtn: 'Mobile: +91 98793 00270',
      callLandlineBtn: 'Landline: 02764 233844',
      getDirectionsBtn: 'Get Directions on Google Maps',
      phoneWhatsappLabel: 'Mobile & WhatsApp',
      landlineLabel: 'Landline',
      frontDeskHoursLabel: 'Business Hours',
      frontDeskHoursValue: '9:00 AM – 10:00 PM',
      locationLabel: 'Address',
      locationValue: 'Survey No. 788, Near Over Bridge, GJ SH 41, Chhatral, Gujarat 382740',
      formHeading: 'Send an Inquiry',
      formSubtitle:
        'Share your dates and preference below to prepare a formatted WhatsApp inquiry for Amrit Hotel.',
      guestNameLabel: 'Guest / Organizer Name *',
      guestNamePlaceholder: 'Your full name',
      phoneLabel: 'Phone Number *',
      phonePlaceholder: '+91 98XXX XXXXX',
      checkInLabel: 'Check-in / Event Date *',
      checkOutLabel: 'Check-out / End Date *',
      guestsLabel: 'Number of Guests',
      guestOptions: [
        { value: '1 Guest', label: '1 Guest' },
        { value: '2 Guests', label: '2 Guests' },
        { value: '3–4 Guests (Family)', label: '3–4 Guests (Family)' },
        { value: '5–10 Guests (Group / Dining)', label: '5–10 Guests (Group / Dining)' },
        { value: 'Banquet / Conference Event', label: 'Banquet / Conference Event' },
      ],
      roomPreferenceLabel: 'Stay / Venue Preference',
      specialPreferences: {
        dining: 'Restaurant / Garden Dining Table',
        banquet: 'Banquet & Wedding Event',
        conference: 'Conference & Corporate Meeting',
      },
      messageLabel: 'Message / Details',
      messagePlaceholder: 'Mention room preference, dining cuisine, or event details...',
      submitBtn: 'Prepare WhatsApp Inquiry',
      errors: {
        nameRequired: 'Please enter your full name.',
        phoneInvalid: 'Please enter a valid contact phone number.',
        datesRequired: 'Please select both start/check-in and end/check-out dates.',
        checkOutBeforeCheckIn: 'End/check-out date cannot be earlier than start/check-in date.',
      },
      inquiryReadyTitle: 'Your Amrit Hotel WhatsApp Inquiry is Ready',
      sendViaWhatsApp: 'Send via WhatsApp',
      copyText: 'Copy Text',
      copiedText: 'Copied',
      inquiryGreeting: 'Hello Amrit Hotel (Chhatral),',
      inquiryIntro: 'I would like to make an inquiry:',
      inquiryFields: {
        guestName: 'Name',
        phone: 'Phone Number',
        checkIn: 'Start / Check-in Date',
        checkOut: 'End / Check-out Date',
        guests: 'Guests',
        roomPreference: 'Preference',
        message: 'Details',
      },
      inquiryClosing: 'Please confirm availability and details. Thank you.',
      quickWhatsAppMsg:
        'Hello Amrit Hotel, I would like to inquire about rooms, dining, or event availability.',
    },
    footer: {
      tagline:
        'Comfortable stays, multi-cuisine pure vegetarian dining, garden evenings, and banquet & conference venues on Ahmedabad–Mehsana Highway.',
      address:
        'Survey No. 788, Near Over Bridge, Ahmedabad–Mehsana Highway, GJ SH 41, Chhatral, Gujarat 382740, India',
      quickLinksTitle: 'Quick Links',
      connectTitle: 'Connect & Visit',
      whatsappContact: 'WhatsApp +91 98793 00270',
      callMobileAction: 'Call Mobile',
      callLandlineAction: 'Call Landline',
      googleMapsLocation: 'Google Maps Location',
      rightsReserved: 'All rights reserved.',
      countryLine: 'Chhatral, Gujarat 382740, India',
    },
    floatingWhatsApp: {
      label: 'WhatsApp Us',
      ariaLabel: 'Chat with Amrit Hotel on WhatsApp',
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      heading: 'Helpful Answers Before You Visit',
      subtitle:
        'Quick details about Amrit Hotel’s highway location, room types, pure vegetarian dining, banquet & conference spaces, and direct contact numbers.',
      expandAll: 'Expand all',
      collapseAll: 'Collapse all',
      quickNavLabel: 'FAQ',
      stillHaveQuestions: 'Planning a stay, dinner, or event at Amrit Hotel?',
      chatWhatsAppBtn: 'Ask on WhatsApp',
      items: [
        {
          id: 'faq-location',
          question: 'Where is Amrit Hotel located?',
          answer:
            'Amrit Hotel is located at Survey No. 788, Near Over Bridge, Ahmedabad–Mehsana Highway, GJ SH 41, Chhatral, Gujarat 382740, India. You can open direct Google Maps navigation from our Location or Contact sections.',
        },
        {
          id: 'faq-rooms',
          question: 'What room categories are available at Amrit Hotel?',
          answer:
            'We offer five room categories: Non-AC Room, AC Room, Deluxe Room, Super Deluxe Room, and Suite. Contact our desk on +91 98793 00270 or 02764 233844 for current availability and tariffs.',
        },
        {
          id: 'faq-dining',
          question: 'What cuisines and dining experiences are offered?',
          answer:
            'Our pure vegetarian restaurant serves Punjabi, Gujarati, South Indian, Chinese, and Jain vegetarian cuisine, available across both our Indoor Family Restaurant and Open-Air Garden Dining lawn.',
        },
        {
          id: 'faq-events',
          question: 'Can we host weddings, banquets, or corporate conferences here?',
          answer:
            'Yes, Amrit Hotel features both Banquet & Events facilities for weddings and family celebrations, as well as Conference & Meetings spaces for corporate gatherings.',
        },
        {
          id: 'faq-amenities',
          question: 'Which core guest amenities are provided?',
          answer:
            'Available guest amenities include Free Wi-Fi, on-site Parking, Room Service, Laundry Service, AC & Non-AC room options, Indoor & Garden Dining, Banquet hall, and Conference facilities.',
        },
        {
          id: 'faq-contact',
          question: 'What are the business hours and direct phone numbers?',
          answer:
            'Listed business hours are 9:00 AM – 10:00 PM. You can reach us on Mobile / WhatsApp at +91 98793 00270 or via Landline at 02764 233844.',
        },
      ],
    },
  },

  gu: {
    nav: {
      home: 'હોમ',
      rooms: 'રૂમ્સ',
      dining: 'ડાઇનિંગ',
      events: 'ઇવેન્ટ્સ',
      amenities: 'સુવિધાઓ',
      gallery: 'ગેલેરી',
      location: 'લોકેશન',
      contact: 'સંપર્ક',
      brandSubline: 'સ્ટે · વેજ ડાઇનિંગ · બેન્ક્વેટ',
      whatsappShort: 'WhatsApp',
      whatsappBooking: 'બુકિંગ માટે WhatsApp',
      callMobile: 'મોબાઇલ કૉલ',
      callLandline: 'લેન્ડલાઇન કૉલ',
      directions: 'Google Maps દિશા',
      selectLanguage: 'ભાષા પસંદ કરો',
      openMenu: 'મેનૂ ખોલો',
      closeMenu: 'મેનૂ બંધ કરો',
      primaryNavAria: 'મુખ્ય નેવિગેશન',
      mobileNavAria: 'મોબાઇલ નેવિગેશન',
      switchToDark: 'ડાર્ક મોડ ચાલુ કરો',
      switchToLight: 'લાઇટ મોડ ચાલુ કરો',
      darkMode: 'ડાર્ક મોડ',
      lightMode: 'લાઇટ મોડ',
    },
    hero: {
      cityLine: 'અમદાવાદ–મહેસાણા હાઇવે · છત્રાલ, ગુજરાત',
      tagline: 'GJ SH 41 પર હૂંફાળું આતિથ્ય, આરામદાયક રોકાણ અને શુભ પ્રસંગો.',
      subtitle:
        'છત્રાલમાં આરામદાયક રૂમ્સ, મલ્ટી-ક્યુઝિન શુદ્ધ શાકાહારી રેસ્ટોરન્ટ, ગાર્ડન ડાઇનિંગ, વેડિંગ બેન્ક્વેટ અને કોર્પોરેટ કોન્ફરન્સ સુવિધાઓ.',
      exploreRooms: 'રૂમ્સ અને સ્ટે જુઓ',
      contactBook: 'પૂછપરછ અને બુકિંગ',
      scroll: 'નીચે જુઓ',
      scrollAria: 'હોટેલ વિશે વિભાગ પર જાઓ',
      imageAlt: 'છત્રાલ, ગુજરાતમાં અમદાવાદ–મહેસાણા હાઇવે પર અમૃત હોટેલનું બાહ્ય દૃશ્ય',
      defaultWhatsAppMsg:
        'નમસ્તે Amrit Hotel, હું રૂમ, ડાઇનિંગ અથવા ઇવેન્ટ ઉપલબ્ધતા વિશે પૂછપરછ કરવા માંગુ છું.',
    },
    about: {
      kicker: 'અમૃત હોટેલ વિશે',
      heading: 'અમદાવાદ–મહેસાણા હાઇવે પર આવકારદાયક સરનામું',
      para1:
        'છત્રાલમાં GJ SH 41 પર ઓવર બ્રિજ પાસે સર્વે નં. 788 ખાતે આવેલી AMRIT HOTEL એક જ છત નીચે આરામદાયક રોકાણ, શુદ્ધ શાકાહારી મલ્ટી-ક્યુઝિન રેસ્ટોરન્ટ, ખુલ્લા ગાર્ડન ડાઇનિંગ અને વિશાળ બેન્ક્વેટ તથા કોન્ફરન્સ સુવિધાઓ પ્રદાન કરે છે.',
      para2:
        'તમે પરિવાર સાથે હાઇવે પર મુસાફરી કરી રહ્યા હો, છત્રાલના બિઝનેસ વિસ્તારમાં આવ્યા હો કે કોઈ શુભ પ્રસંગનું આયોજન કરતા હો — અમારી ટીમ હૂંફાળા આતિથ્ય સાથે તમારી સેવામાં તત્પર છે.',
      imageAlt: 'અમૃત હોટેલ, છત્રાલનું શાંત અને સુઘડ રિસેપ્શન લાઉન્જ',
      imageCaption: 'ગેસ્ટ રિસેપ્શન લાઉન્જ · સર્વે નં. 788, છત્રાલ',
      pillars: [
        {
          title: 'હૂંફાળું અતિથિ આતિથ્ય',
          text: 'હાઇવે પ્રવાસીઓ, પરિવારો અને બિઝનેસ મહેમાનો માટે વિનમ્ર અને સતર્ક સેવા.',
        },
        {
          title: 'GJ SH 41 પર સરળ પહોંચ',
          text: 'અમદાવાદ–મહેસાણા હાઇવે પર છત્રાલ ઓવર બ્રિજ પાસે સુવિધાજનક સ્થાન.',
        },
        {
          title: 'ઇનડોર અને ગાર્ડન વેજ ડાઇનિંગ',
          text: 'પંજાબી, ગુજરાતી, સાઉથ ઇન્ડિયન, ચાઇનીઝ અને જૈન શાકાહારી ભોજનનો સ્વાદ.',
        },
        {
          title: 'બેન્ક્વેટ અને કોર્પોરેટ મીટિંગ્સ',
          text: 'લગ્ન પ્રસંગો, પારિવારિક ઉજવણી અને બિઝનેસ કોન્ફરન્સ માટે સમર્પિત હોલ.',
        },
      ],
    },
    rooms: {
      kicker: 'રૂમ્સ અને રોકાણ',
      heading: 'દરેક જરૂરિયાત મુજબ આરામદાયક રૂમ્સ',
      intro:
        'Non-AC, AC, Deluxe, Super Deluxe અને Suite રૂમ શ્રેણીઓ પસંદ કરો. ઉપલબ્ધતા અને દરો માટે સીધો સંપર્ક કરો.',
      viewRoom: 'રૂમ જુઓ',
      contactForPrice: 'બુકિંગ પૂછપરછ',
      stayHighlights: 'રોકાણની વિશેષતાઓ',
      enquireWhatsApp: 'WhatsApp પર પૂછપરછ',
      fillInquiryForm: 'પૂછપરછ ફોર્મ ભરો',
      closeModalAria: 'રૂમની વિગત બંધ કરો',
      viewDetailsAria: 'વિગતો જુઓ:',
      iconLabels: {
        bed: 'આરામદાયક બેડ',
        ac: 'એર કન્ડીશનીંગ',
        wifi: 'ફ્રી Wi-Fi',
        housekeeping: 'રૂમ કેર',
        family: 'વિશાળ સ્યુટ',
        reception: 'અતિથિ સહાય',
        laundry: 'લોન્ડ્રી સુવિધા',
        parking: 'પાર્કિંગ',
      },
      items: {
        'non-ac-room': {
          name: 'Non-AC રૂમ',
          subtitle: 'હવા-ઉજાસવાળું અને સરળ રોકાણ',
          shortDescription:
            'તાજી ચાદરો, સીલિંગ ફેન, Wi-Fi અને રૂમ સર્વિસ સાથે હાઇવે અને બિઝનેસ મુસાફરો માટે સ્વચ્છ, હવા-ઉજાસવાળો રૂમ.',
          fullDescription:
            'અમદાવાદ–મહેસાણા હાઇવે પર સ્વચ્છ અને આરામદાયક રાત્રિ વિશ્રામ માટે ઉત્તમ વિકલ્પ. તાજી ચાદરો, Wi-Fi, લોન્ડ્રી સહાય અને દૈનિક દેખભાળની સુવિધા. ઉપલબ્ધતા અને દર માટે સીધો સંપર્ક કરો.',
          highlights: [
            'તાજી ચાદરો અને આરામદાયક બેડિંગ',
            'ફ્રી Wi-Fi કનેક્ટિવિટી',
            'રૂમ સર્વિસ અને લોન્ડ્રી સહાય',
            'ઉપલબ્ધતા અને ભાડું પૂછપરછ પર નિશ્ચિત',
          ],
        },
        'ac-room': {
          name: 'AC રૂમ',
          subtitle: 'ઠંડું અને શાંત વાતાવરણ',
          shortDescription:
            'એર કન્ડીશનીંગ, ફ્લેટ-સ્ક્રીન ટીવી, વોર્ડરોબ અને પાર્કિંગ સુવિધા સાથે સુસજ્જ AC રૂમ.',
          fullDescription:
            'છત્રાલ મુલાકાતે આવતા બિઝનેસ મહેમાનો અને પરિવારો માટે સુવિધાજનક એર-કન્ડીશન્ડ રૂમ. Wi-Fi, રૂમ સર્વિસ અને સ્વચ્છ ઇન્ટિરિયર સાથે આરામદાયક રોકાણ.',
          highlights: [
            'કાર્યક્ષમ સ્પ્લિટ એર કન્ડીશનીંગ',
            'વર્ક ડેસ્ક, વોર્ડરોબ અને ટીવી',
            'ફ્રી Wi-Fi અને રૂમ સર્વિસ',
            'મહેમાનો માટે ઓન-સાઇટ પાર્કિંગ',
          ],
        },
        'deluxe-room': {
          name: 'ડીલક્સ રૂમ',
          subtitle: 'હૂંફાળું અને સુઘડ આતિથ્ય',
          shortDescription:
            'વુડન ફર્નિશિંગ, AC અને ઇનડોર તથા ગાર્ડન ડાઇનિંગની સરળ પહોંચ સાથે હૂંફાળો ડીલક્સ રૂમ.',
          fullDescription:
            'લાંબી મુસાફરી કે બિઝનેસ મીટિંગ પછી શાંત આરામ ઇચ્છતા મહેમાનો માટે સુવિધાજનક ડીલક્સ રૂમ. ડબલ બેડ, AC, Wi-Fi, લોન્ડ્રી અને ત્વરિત રૂમ સર્વિસ ઉપલબ્ધ છે.',
          highlights: [
            'આરામદાયક ડબલ બેડ વ્યવસ્થા',
            'AC અને હૂંફાળી બેડસાઇડ લાઇટિંગ',
            'Wi-Fi, લોન્ડ્રી અને રૂમ સર્વિસ',
            'દર અને ઉપલબ્ધતા માટે સીધો સંપર્ક',
          ],
        },
        'super-deluxe-room': {
          name: 'સુપર ડીલક્સ રૂમ',
          subtitle: 'વિશેષ સુવિધા અને આરામ',
          shortDescription:
            'પ્રીમિયમ ફર્નિશિંગ, આરામદાયક સીટિંગ કોર્નર અને વોર્મ લાઇટિંગ સાથે લાંબા અથવા પારિવારિક રોકાણ માટે ઉત્તમ.',
          fullDescription:
            'છત્રાલમાં ઉચ્ચ સ્તરના આતિથ્ય અનુભવ માટે તૈયાર સુપર ડીલક્સ રૂમ. આર્મચેર રીડિંગ નૂક, સ્ટડી કન્સોલ, AC, Wi-Fi અને સમર્પિત રૂમ સર્વિસ.',
          highlights: [
            'અપગ્રેડેડ ફર્નિશિંગ અને સીટિંગ કોર્નર',
            'AC અને સમર્પિત વર્ક ડેસ્ક',
            'રૂમ સર્વિસ, Wi-Fi અને લોન્ડ્રી સહાય',
            'ફોન કે WhatsApp દ્વારા સીધું રિઝર્વેશન',
          ],
        },
        'suite-room': {
          name: 'સ્યુટ (Suite)',
          subtitle: 'અલગ લાઉન્જ સાથે સિગ્નેચર સ્યુટ',
          shortDescription:
            'કિંગ બેડરૂમ અને અલગ સોફા લાઉન્જ સીટિંગ સાથે અમૃત હોટેલનો સૌથી વિશાળ અને આરામદાયક વિકલ્પ.',
          fullDescription:
            'પરિવારો, લગ્નના યજમાનો અને કોર્પોરેટ એક્ઝિક્યુટિવ્સ માટે વિશાળ જગ્યા અને શ્રેષ્ઠ આરામ આપતો સ્યુટ. કિંગ બેડ, અલગ સોફા લાઉન્જ, AC, Wi-Fi, લોન્ડ્રી અને રૂમ સર્વિસ સાથે.',
          highlights: [
            'અલગ સોફા લાઉન્જ સાથે કિંગ બેડરૂમ',
            'લગ્નના મહેમાનો અને એક્ઝિક્યુટિવ સ્ટે માટે આદર્શ',
            'AC, Wi-Fi, રૂમ સર્વિસ અને લોન્ડ્રી',
            'ફોન કે WhatsApp પર સીધી બુકિંગ પૂછપરછ',
          ],
        },
      },
    },
    dining: {
      kicker: 'રેસ્ટોરન્ટ અને ડાઇનિંગ અનુભવ',
      heading: 'શુદ્ધ શાકાહારી મલ્ટી-ક્યુઝિન ડાઇનિંગ',
      intro:
        'ઇનડોર રેસ્ટોરન્ટના આરામદાયક વાતાવરણમાં અથવા ખુલ્લા ગાર્ડન ડાઇનિંગ લૉનમાં પરિવાર સાથે તાજા શાકાહારી ભોજનનો આનંદ માણો.',
      indoorTitle: 'ઇનડોર ફેમિલી રેસ્ટોરન્ટ',
      indoorBadge: 'ઇનડોર ડાઇનિંગ',
      indoorDescription:
        'પારિવારિક લંચ, કોર્પોરેટ મીલ્સ અને આરામદાયક ડિનર માટે સુઘડ ઇનડોર ડાઇનિંગ હોલ અને વિનમ્ર ટેબલ સર્વિસ.',
      pureVegLabel: '100% શુદ્ધ શાકાહારી કિચન',
      gardenTitle: 'ઓપન-એર ગાર્ડન ડાઇનિંગ',
      gardenBadge: 'ગાર્ડન ડાઇનિંગ',
      gardenDescription:
        'લીલીછમ હરિયાળી અને સાંજની હૂંફાળી રોશની વચ્ચે પરિવારો અને ગ્રુપ ડિનર માટે તાજગીભર્યું ખુલ્લું ગાર્ડન ડાઇનિંગ.',
      familyFriendlyLabel: 'શાંત સાંજનું વાતાવરણ',
      cuisineKicker: 'વિવિધ વાનગીઓ',
      cuisineHeading: 'પાંચ પ્રિય શાકાહારી ક્યુઝિન્સ',
      kitchenShowcaseKicker: 'અમારા શુદ્ધ શાકાહારી કિચનમાંથી',
      kitchenShowcaseHeading: 'સિગ્નેચર વાનગીઓ, થાળી અને પીણાં',
      reserveWhatsApp: 'ડાઇનિંગ માટે WhatsApp',
      tableInquiryBtn: 'ટેબલ / ગ્રુપ મીલ પૂછપરછ',
      whatsappMsg: 'નમસ્તે Amrit Hotel, હું રેસ્ટોરન્ટ ડાઇનિંગ / ટેબલ બુકિંગ વિશે પૂછપરછ કરવા માંગુ છું.',
      cuisines: {
        punjabi: {
          name: 'પંજાબી',
          description: 'સ્વાદિષ્ટ પનીર વાનગીઓ, દાળ અને તાજા તંદૂરી રોટી-નાન સાથે ઉત્તર ભારતીય શાકાહારી ભોજન.',
        },
        gujarati: {
          name: 'ગુજરાતી',
          description: 'પરંપરાગત સ્વાદ અને ઘર જેવી મીઠાશ સાથે તૈયાર થતું સંપૂર્ણ ગુજરાતી ભોજન.',
        },
        'south-indian': {
          name: 'સાઉથ ઇન્ડિયન',
          description: 'ક્રિસ્પી ઢોસા, ઉત્તપમ, ઈડલી, ગરમાગરમ સંભાર અને તાજી ચટણીઓ.',
        },
        chinese: {
          name: 'ચાઇનીઝ',
          description: 'નૂડલ્સ, ફ્રાઇડ રાઇસ અને મંચુરિયન જેવી લોકપ્રિય શાકાહારી ઇન્ડો-ચાઇનીઝ વાનગીઓ.',
        },
        jain: {
          name: 'જૈન શાકાહારી',
          description: 'ડુંગળી-લસણ વિના ખાસ તૈયાર થતા શુદ્ધ જૈન શાકાહારી વિકલ્પો.',
        },
      },
    },
    events: {
      kicker: 'બેન્ક્વેટ, ઇવેન્ટ્સ અને કોન્ફરન્સ',
      heading: 'યાદગાર ઉજવણીઓ અને બિઝનેસ મીટિંગ્સ',
      intro:
        'લગ્ન પ્રસંગો અને પારિવારિક ઉજવણીથી લઈને છત્રાલ વિસ્તારની કોર્પોરેટ કોન્ફરન્સ સુધી — અમૃત હોટેલ દરેક આયોજન માટે સમર્પિત જગ્યા અને આતિથ્ય પૂરું પાડે છે.',
      enquireWhatsApp: 'WhatsApp પર પૂછપરછ',
      bookInquiryBtn: 'ઇવેન્ટ વિગતો મેળવો',
      whatsappSuffix: 'હું હોલની ઉપલબ્ધતા અને વ્યવસ્થા વિશે પૂછપરછ કરવા માંગુ છું.',
      spaces: {
        banquet: {
          title: 'બેન્ક્વેટ અને ઇવેન્ટ્સ',
          subtitle: 'લગ્ન અને શુભ પ્રસંગો',
          description:
            'લગ્ન સમારોહ, સગાઈ, રિસેપ્શન, જન્મદિવસ અને પારિવારિક ઉજવણીઓ માટે શુદ્ધ શાકાહારી કેટરિંગ અને અતિથિ રૂમ્સના સહયોગ સાથે સુંદર બેન્ક્વેટ હોલ.',
          features: [
            'લગ્ન પ્રસંગો, રિસેપ્શન અને પારિવારિક ઉજવણી',
            'મલ્ટી-ક્યુઝિન શુદ્ધ શાકાહારી કેટરિંગ વ્યવસ્થા',
            'બહારગામથી આવતા મહેમાનો માટે આરામદાયક રૂમ્સ',
            'હાઇવે પર સરળ પહોંચ અને વિશાળ પાર્કિંગ',
          ],
        },
        celebration: {
          title: 'સેલિબ્રેશન અને પાર્ટી હોલ',
          subtitle: 'જન્મદિવસ, એનિવર્સરી અને પારિવારિક ઉજવણી',
          description:
            'જન્મદિવસની પાર્ટી, એનિવર્સરી, બેબી શાવર અને પારિવારિક મિલન-સમારોહ માટે અનુકૂળ રાઉન્ડ-ટેબલ વ્યવસ્થા ધરાવતો એર-કન્ડીશન્ડ પાર્ટી હોલ.',
          features: [
            'જન્મદિવસ, એનિવર્સરી અને પારિવારિક ઉજવણી માટે ઉત્તમ',
            'પસંદગી મુજબ સ્ટેજ બેકડ્રોપ અને બલૂન/ફ્લાવર ડેકોર',
            'ગ્રુપ ડાઇનિંગ અને નાસ્તાના તાજા મેનૂ',
            'સંપૂર્ણ પ્રસંગ દરમિયાન સમર્પિત હોસ્પિટાલિટી ટીમ',
          ],
        },
        conference: {
          title: 'કોન્ફરન્સ અને મીટિંગ્સ',
          subtitle: 'કોર્પોરેટ અને બિઝનેસ આયોજન',
          description:
            'છત્રાલ અને મહેસાણા હાઇવેના ઉદ્યોગ અને બિઝનેસ જગત માટે કોર્પોરેટ મીટિંગ્સ, સેમિનાર અને ટ્રેનિંગ સેશન્સ માટે સુસજ્જ કોન્ફરન્સ હોલ.',
          features: [
            'કોર્પોરેટ મીટિંગ્સ અને સેમિનાર માટે સુવ્યવસ્થિત બેઠક',
            'Wi-Fi કનેક્ટિવિટી અને પ્રેઝન્ટેશન સેટઅપ',
            'રિફ્રેશમેન્ટ અને વર્કિંગ લંચની સુવિધા',
            'છત્રાલ ઓવર બ્રિજ પાસે સરળ આગમન',
          ],
        },
      },
    },
    amenities: {
      kicker: 'હોટેલ સુવિધાઓ',
      heading: 'દરેક મહેમાન માટે વ્યવહારુ સુવિધાઓ',
      subtitle:
        'અમૃત હોટેલમાં દરેક રોકાણ, ભોજન અને પ્રસંગને સુવિધાજનક બનાવવા માટે જરૂરી સેવાઓ ઉપલબ્ધ છે.',
      items: {
        'free-wifi': {
          title: 'ફ્રી Wi-Fi',
          description: 'રૂમ્સ, ડાઇનિંગ વિસ્તાર અને કોન્ફરન્સ હોલમાં વાયરલેસ ઇન્ટરનેટ કનેક્ટિવિટી.',
        },
        parking: {
          title: 'વિશાળ પાર્કિંગ',
          description: 'અમદાવાદ–મહેસાણા હાઇવે પર હોટેલ પરિસરમાં સુવિધાજનક વાહન પાર્કિંગ.',
        },
        'room-service': {
          title: 'રૂમ સર્વિસ',
          description: 'રૂમમાં જ વિનમ્ર સહાય અને તાજું શાકાહારી ભોજન પહોંચાડવાની સેવા.',
        },
        laundry: {
          title: 'લોન્ડ્રી સેવા',
          description: 'બિઝનેસ કે પારિવારિક રોકાણ દરમિયાન કપડાંની સ્વચ્છતા માટે લોન્ડ્રી સહાય.',
        },
        'air-conditioning': {
          title: 'AC અને Non-AC રૂમ્સ',
          description: 'તમારી જરૂરિયાત મુજબ AC રૂમ્સ, સ્યુટ અને Non-AC રૂમ્સના વિકલ્પો.',
        },
        'veg-dining': {
          title: 'ઇનડોર અને ગાર્ડન ડાઇનિંગ',
          description: 'ઇનડોર રેસ્ટોરન્ટ અને ખુલ્લા ગાર્ડન લૉનમાં શુદ્ધ શાકાહારી ભોજન.',
        },
        'banquet-events': {
          title: 'બેન્ક્વેટ અને ઇવેન્ટ્સ',
          description: 'લગ્ન પ્રસંગો, રિસેપ્શન અને ઉજવણી માટે વિશાળ બેન્ક્વેટ સુવિધા.',
        },
        'conference-meetings': {
          title: 'કોન્ફરન્સ સુવિધા',
          description: 'કોર્પોરેટ મીટિંગ્સ, સેમિનાર અને બિઝનેસ ચર્ચા માટે સમર્પિત હોલ.',
        },
      },
    },
    gallery: {
      kicker: 'ફોટો ગેલેરી',
      heading: 'અમૃત હોટેલની ઝલક',
      filterAria: 'ફોટો ગેલેરી ફિલ્ટર કરો',
      filters: {
        All: 'બધા',
        'Hotel & Rooms': 'હોટેલ અને રૂમ્સ',
        'Dining & Cuisine': 'ડાઇનિંગ અને ભોજન',
        'Events & Garden': 'ઇવેન્ટ્સ અને ગાર્ડન',
      },
      openPhotoAria: 'ફુલસ્ક્રીન ગેલેરીમાં ખોલો:',
      prevPhoto: 'પાછળનો ફોટો',
      nextPhoto: 'આગળનો ફોટો',
      prevShort: 'પાછળ',
      nextShort: 'આગળ',
      closeLightboxAria: 'ફોટો ગેલેરી બંધ કરો',
      items: {
        'gal-main-exterior': {
          title: 'અમૃત હોટેલ મુખ્ય પ્રાંગણ',
          caption: 'પ્રવેશ પોર્ટિકો, હરિયાળી અને વિશાળ પાર્કિંગ સાથે અમૃત હોટેલનું બાહ્ય દૃશ્ય.',
        },
        'gal-grand-facade': {
          title: 'ધ ગ્રાન્ડ અમૃત ગ્લાસ ફસાડ',
          caption: 'બ્લુ-ગ્લાસ આર્કિટેક્ચર અને આવકારદાયક ડ્રાઇવ-વે.',
        },
        'gal-night-facade': {
          title: 'રાત્રિ રોશનીથી સજેલું બાહ્ય દૃશ્ય',
          caption: 'સાંજે રોશનીથી ઝળહળતું અમૃત હોટેલનું ભવ્ય દૃશ્ય.',
        },
        'gal-grand-entrance': {
          title: 'ધ ગ્રાન્ડ અમૃત મુખ્ય પ્રવેશદ્વાર',
          caption: 'મહેમાનો અને પ્રસંગો માટે ભવ્ય ગ્લાસ રિસેપ્શન પ્રવેશ.',
        },
        'gal-reception-lounge': {
          title: 'ગેસ્ટ રિસેપ્શન લાઉન્જ',
          caption: 'ક્રિસ્ટલ ઝુમ્મર અને આરામદાયક સોફા સાથે હૂંફાળું વેઇટિંગ લાઉન્જ.',
        },
        'gal-corridor': {
          title: 'સ્ટારલાઇટ ગેસ્ટ કોરિડોર',
          caption: 'પોલિશ્ડ માર્બલ અને રોશનીયુક્ત સિલિંગ સાથે રૂમ ફ્લોર કોરિડોર.',
        },
        'gal-ac-room': {
          title: 'AC ગેસ્ટ રૂમ',
          caption: 'વુડન ટીવી વોલ, સ્પ્લિટ AC અને ટી-કેટલ સુવિધા સાથે આરામદાયક રૂમ.',
        },
        'gal-deluxe-room': {
          title: 'ડીલક્સ કિંગ રૂમ',
          caption: 'સોફા સીટિંગ, વર્ક ડેસ્ક અને ક્લાસિક હેડબોર્ડ સાથે વિશાળ ડીલક્સ રૂમ.',
        },
        'gal-suite-bright': {
          title: 'સિગ્નેચર રાઉન્ડ-બેડ સ્યુટ',
          caption: 'સ્ટારી ડોમ સિલિંગ અને અલગ લાઉન્જ સોફા સાથે લક્ઝરી સ્યુટ.',
        },
        'gal-suite-evening': {
          title: 'રોયલ સ્યુટ — ઇવનિંગ મૂડ',
          caption: 'રાઉન્ડ-બેડ થીમ સ્યુટમાં સાંજની હૂંફાળી લાઇટિંગ.',
        },
        'gal-restaurant': {
          title: 'શુદ્ધ શાકાહારી ફેમિલી રેસ્ટોરન્ટ',
          caption: 'પંજાબી, ગુજરાતી, સાઉથ ઇન્ડિયન, ચાઇનીઝ અને જૈન ભોજન પીરસતો વિશાળ ડાઇનિંગ હોલ.',
        },
        'gal-food-thali': {
          title: 'સ્પેશિયલ પ્યોર વેજ થાળી',
          caption: 'રોટલી, શાક, દાળ, મીઠાઈ, ભાત, પાપડ, રાયતું અને છાશ સાથે સંપૂર્ણ થાળી.',
        },
        'gal-food-kulcha': {
          title: 'પંજાબી કુલ્ચા અને પનીર',
          caption: 'તંદૂરી તલ કુલ્ચા, સ્વાદિષ્ટ પનીર સબ્જી અને ઠંડી છાશ.',
        },
        'gal-food-paneer': {
          title: 'સિગ્નેચર પનીર મસાલા',
          caption: 'ગ્રેટેડ પનીર અને તાજા ધાણાથી સજાવેલી સમૃદ્ધ પનીર વાનગી.',
        },
        'gal-food-palak': {
          title: 'હરા ભરા પાલક કડાઈ',
          caption: 'ગરમાગરમ કડાઈમાં પીરસાતું સ્વાદિષ્ટ પાલક અને શાકભાજીનું શાક.',
        },
        'gal-food-tiranga': {
          title: 'ડ્યુઅલ-ગ્રેવી સ્પેશિયલ પનીર',
          caption: 'લાલ અને લીલી ગ્રેવી સાથે ખાસ ફેમિલી સ્પેશિયલ પનીર પ્લેટર.',
        },
        'gal-food-pulao': {
          title: 'સુગંધિત વેજ પુલાવ',
          caption: 'લીલા શાકભાજી અને પનીર સાથે તૈયાર તાજો બાસમતી વેજ પુલાવ.',
        },
        'gal-food-papad': {
          title: 'ક્રિસ્પી મસાલા પાપડ',
          caption: 'તાજા ટામેટા, કાકડી અને ડુંગળી સાથે ચટપટો મસાલા પાપડ.',
        },
        'gal-food-sandwich': {
          title: 'ગ્રિલ્ડ વેજ ક્લબ સેન્ડવિચ',
          caption: 'ક્રિસ્પી ટોસ્ટેડ વેજિટેબલ અને ચીઝ ગ્રિલ્ડ સેન્ડવિચ.',
        },
        'gal-food-lassi': {
          title: 'ડ્રાય-ફ્રૂટ રોઝ લસ્સી',
          caption: 'કાજુ, કિસમિસ અને ગુલાબની પાંદડીઓથી સજાવેલી મીઠી લસ્સી.',
        },
        'gal-food-mocktail': {
          title: 'બ્લુ લગૂન મોકટેલ',
          caption: 'લીંબુ અને ચેરી સાથે ઠંડુ તાજગીભર્યું બ્લુ લગૂન પીણું.',
        },
        'gal-garden-sign': {
          title: 'I ❤️ Gujarat ગાર્ડન લૉન',
          caption: 'સાંજની રોશની અને ફૂલોથી સજેલું અમૃત હોટેલનું ગાર્ડન લૉન.',
        },
        'gal-wedding-entrance': {
          title: 'લગ્ન અને મંડપ પ્રવેશ દ્વાર',
          caption: 'લગ્ન, મંડપ અને મહેંદી પ્રસંગ માટે ફૂલો અને વેલ્વેટ પડદાથી સજાવેલ પ્રવેશ.',
        },
        'gal-banquet': {
          title: 'ગ્રાન્ડ બેન્ક્વેટ અને વેડિંગ હોલ',
          caption: 'ઝુમ્મર લાઇટિંગ, સ્ટેજ અને રાઉન્ડ-ટેબલ સાથે વિશાળ બેન્ક્વેટ હોલ.',
        },
        'gal-celebration-hall': {
          title: 'સેલિબ્રેશન અને પાર્ટી હોલ',
          caption: 'જન્મદિવસ, એનિવર્સરી અને પારિવારિક ઉજવણીઓ માટે એર-કન્ડીશન્ડ હોલ.',
        },
      },
    },
    location: {
      kicker: 'સ્થાન અને કનેક્ટિવિટી',
      heading: 'GJ SH 41, છત્રાલ પર સરળ સ્થાન',
      subtitle:
        'સર્વે નં. 788, ઓવર બ્રિજ પાસે, અમદાવાદ–મહેસાણા હાઇવે (GJ SH 41) — હાઇવે પ્રવાસીઓ, કોર્પોરેટ મહેમાનો અને પ્રસંગો માટે સરળ પહોંચ.',
      mapBadge: 'સર્વે નં. 788 · GJ SH 41, છત્રાલ',
      zoomInAria: 'નકશો ઝૂમ ઇન કરો',
      zoomOutAria: 'નકશો ઝૂમ આઉટ કરો',
      resetMapAria: 'નકશો રીસેટ કરો',
      interactivePinLabel: 'હાઇવે કોરિડોર પિન',
      openMaps: 'Maps ખોલો',
      nearbyTitle: 'હાઇવે અને મુખ્ય સ્થળો',
      getDirectionsMaps: 'Google Maps પર દિશા મેળવો',
      hotelPinShort: 'અમૃત હોટેલ',
      categories: {
        Hotel: 'હોટેલ',
        'Highway & Transit': 'હાઇવે અને માર્ગ',
        'Regional Hub': 'ઔદ્યોગિક વિસ્તાર',
      },
      landmarks: {
        'amrit-hotel': {
          name: 'અમૃત હોટેલ (Amrit Hotel)',
          note: 'સર્વે નં. 788, ઓવર બ્રિજ પાસે, અમદાવાદ–મહેસાણા હાઇવે, GJ SH 41, છત્રાલ 382740.',
        },
        'over-bridge': {
          name: 'છત્રાલ ઓવર બ્રિજ (GJ SH 41)',
          note: 'અમદાવાદ–મહેસાણા સ્ટેટ હાઇવે પર હોટેલની નજીકનું મુખ્ય લેન્ડમાર્ક.',
        },
        'chhatral-gidc': {
          name: 'છત્રાલ ઔદ્યોગિક અને બિઝનેસ ઝોન',
          note: 'મુલાકાતી કોર્પોરેટ અને ઉદ્યોગ મહેમાનો માટે નજીકનો વ્યાપારિક વિસ્તાર.',
        },
        'mehsana-corridor': {
          name: 'મહેસાણા હાઇવે કોરિડોર (ઉત્તર)',
          note: 'કલોલ, મહેસાણા અને ઉત્તર ગુજરાત તરફ સીધો હાઇવે માર્ગ.',
        },
        'ahmedabad-corridor': {
          name: 'અમદાવાદ હાઇવે માર્ગ (દક્ષિણ)',
          note: 'અડાલજ અને અમદાવાદ તરફ દક્ષિણ દિશામાં સરળ જોડાણ.',
        },
      },
    },
    contact: {
      kicker: 'સ્થાન અને સંપર્ક',
      heading: 'તમારા રોકાણ, ભોજન કે પ્રસંગનું આયોજન કરો',
      subtitle:
        'રૂમ બુકિંગ, રેસ્ટોરન્ટ ટેબલ, લગ્ન બેન્ક્વેટ અથવા કોન્ફરન્સ પૂછપરછ માટે મોબાઇલ, લેન્ડલાઇન કે WhatsApp પર સીધો સંપર્ક કરો.',
      whatsappBookingBtn: 'WhatsApp +91 98793 00270',
      callMobileBtn: 'મોબાઇલ: +91 98793 00270',
      callLandlineBtn: 'લેન્ડલાઇન: 02764 233844',
      getDirectionsBtn: 'Google Maps પર દિશા મેળવો',
      phoneWhatsappLabel: 'મોબાઇલ અને WhatsApp',
      landlineLabel: 'લેન્ડલાઇન',
      frontDeskHoursLabel: 'વ્યવસાય સમય',
      frontDeskHoursValue: '9:00 AM – 10:00 PM',
      locationLabel: 'સરનામું',
      locationValue: 'સર્વે નં. 788, ઓવર બ્રિજ પાસે, GJ SH 41, છત્રાલ, ગુજરાત 382740',
      formHeading: 'પૂછપરછ મોકલો',
      formSubtitle:
        'અમૃત હોટેલ માટે ફોર્મેટ કરેલો WhatsApp સંદેશ તૈયાર કરવા નીચે વિગતો ભરો.',
      guestNameLabel: 'મહેમાન / આયોજકનું નામ *',
      guestNamePlaceholder: 'તમારું પૂરું નામ',
      phoneLabel: 'ફોન નંબર *',
      phonePlaceholder: '+91 98XXX XXXXX',
      checkInLabel: 'ચેક-ઇન / પ્રસંગ તારીખ *',
      checkOutLabel: 'ચેક-આઉટ / સમાપ્તિ તારીખ *',
      guestsLabel: 'મહેમાનોની સંખ્યા',
      guestOptions: [
        { value: '1 મહેમાન', label: '1 મહેમાન' },
        { value: '2 મહેમાનો', label: '2 મહેમાનો' },
        { value: '3–4 મહેમાનો (પરિવાર)', label: '3–4 મહેમાનો (પરિવાર)' },
        { value: '5–10 મહેમાનો (ગ્રુપ / ડાઇનિંગ)', label: '5–10 મહેમાનો (ગ્રુપ / ડાઇનિંગ)' },
        { value: 'બેન્ક્વેટ / કોન્ફરન્સ ઇવેન્ટ', label: 'બેન્ક્વેટ / કોન્ફરન્સ ઇવેન્ટ' },
      ],
      roomPreferenceLabel: 'રૂમ / સ્થળની પસંદગી',
      specialPreferences: {
        dining: 'રેસ્ટોરન્ટ / ગાર્ડન ડાઇનિંગ ટેબલ',
        banquet: 'બેન્ક્વેટ અને લગ્ન પ્રસંગ',
        conference: 'કોન્ફરન્સ અને કોર્પોરેટ મીટિંગ',
      },
      messageLabel: 'સંદેશ / વિગતો',
      messagePlaceholder: 'રૂમની પસંદગી, ભોજન કે ઇવેન્ટ વિશે લખો...',
      submitBtn: 'WhatsApp પૂછપરછ તૈયાર કરો',
      errors: {
        nameRequired: 'કૃપા કરીને તમારું પૂરું નામ દાખલ કરો.',
        phoneInvalid: 'કૃપા કરીને માન્ય સંપર્ક ફોન નંબર દાખલ કરો.',
        datesRequired: 'કૃપા કરીને શરૂઆત અને સમાપ્તિ બંને તારીખો પસંદ કરો.',
        checkOutBeforeCheckIn: 'સમાપ્તિ તારીખ શરૂઆતની તારીખથી પહેલાંની ન હોઈ શકે.',
      },
      inquiryReadyTitle: 'તમારો Amrit Hotel WhatsApp સંદેશ તૈયાર છે',
      sendViaWhatsApp: 'WhatsApp દ્વારા મોકલો',
      copyText: 'ટેક્સ્ટ કૉપિ કરો',
      copiedText: 'કૉપિ થઈ ગયું',
      inquiryGreeting: 'નમસ્તે Amrit Hotel (છત્રાલ),',
      inquiryIntro: 'હું નીચેની વિગતો માટે પૂછપરછ કરવા માંગુ છું:',
      inquiryFields: {
        guestName: 'નામ',
        phone: 'ફોન નંબર',
        checkIn: 'શરૂઆત / ચેક-ઇન તારીખ',
        checkOut: 'સમાપ્તિ / ચેક-આઉટ તારીખ',
        guests: 'મહેમાનો',
        roomPreference: 'પસંદગી',
        message: 'વિગતો',
      },
      inquiryClosing: 'કૃપા કરીને ઉપલબ્ધતા અને વિગતો જણાવશો. આભાર.',
      quickWhatsAppMsg:
        'નમસ્તે Amrit Hotel, હું રૂમ, ડાઇનિંગ અથવા ઇવેન્ટ ઉપલબ્ધતા વિશે પૂછપરછ કરવા માંગુ છું.',
    },
    footer: {
      tagline:
        'અમદાવાદ–મહેસાણા હાઇવે પર આરામદાયક રોકાણ, મલ્ટી-ક્યુઝિન શુદ્ધ શાકાહારી ડાઇનિંગ, ગાર્ડન ઇવનિંગ્સ તથા બેન્ક્વેટ અને કોન્ફરન્સ સુવિધાઓ.',
      address:
        'સર્વે નં. 788, ઓવર બ્રિજ પાસે, અમદાવાદ–મહેસાણા હાઇવે, GJ SH 41, છત્રાલ, ગુજરાત 382740, ભારત',
      quickLinksTitle: 'ઝડપી લિંક્સ',
      connectTitle: 'સંપર્ક અને મુલાકાત',
      whatsappContact: 'WhatsApp +91 98793 00270',
      callMobileAction: 'મોબાઇલ કૉલ',
      callLandlineAction: 'લેન્ડલાઇન કૉલ',
      googleMapsLocation: 'Google Maps લોકેશન',
      rightsReserved: 'સર્વ હકો સુરક્ષિત.',
      countryLine: 'છત્રાલ, ગુજરાત 382740, ભારત',
    },
    floatingWhatsApp: {
      label: 'WhatsApp કરો',
      ariaLabel: 'Amrit Hotel સાથે WhatsApp પર વાત કરો',
    },
    faq: {
      kicker: 'વારંવાર પૂછાતા પ્રશ્નો',
      heading: 'મુલાકાત પહેલાં ઉપયોગી માહિતી',
      subtitle:
        'અમૃત હોટેલનું સરનામું, રૂમ વિકલ્પો, શાકાહારી ભોજન, બેન્ક્વેટ તથા કોન્ફરન્સ સુવિધાઓ અને સંપર્ક નંબરો વિશે ઝડપી માહિતી.',
      expandAll: 'બધા ખોલો',
      collapseAll: 'બધા બંધ કરો',
      quickNavLabel: 'પ્રશ્નો (FAQ)',
      stillHaveQuestions: 'રોકાણ, ભોજન કે પ્રસંગ માટે વધુ માહિતી જોઈએ છે?',
      chatWhatsAppBtn: 'WhatsApp પર પૂછો',
      items: [
        {
          id: 'faq-location',
          question: 'અમૃત હોટેલ ક્યાં આવેલી છે?',
          answer:
            'અમૃત હોટેલ સર્વે નં. 788, ઓવર બ્રિજ પાસે, અમદાવાદ–મહેસાણા હાઇવે, GJ SH 41, છત્રાલ, ગુજરાત 382740 ખાતે આવેલી છે. લોકેશન કે સંપર્ક વિભાગમાંથી Google Maps દિશા ખોલી શકાય છે.',
        },
        {
          id: 'faq-rooms',
          question: 'અહીં કયા પ્રકારના રૂમ્સ ઉપલબ્ધ છે?',
          answer:
            'અમૃત હોટેલમાં પાંચ રૂમ શ્રેણીઓ છે: Non-AC રૂમ, AC રૂમ, ડીલક્સ રૂમ, સુપર ડીલક્સ રૂમ અને સ્યુટ. ઉપલબ્ધતા અને દરો માટે +91 98793 00270 અથવા 02764 233844 પર સંપર્ક કરો.',
        },
        {
          id: 'faq-dining',
          question: 'રેસ્ટોરન્ટમાં કયા પ્રકારનું ભોજન મળે છે?',
          answer:
            'અમારું શુદ્ધ શાકાહારી રેસ્ટોરન્ટ પંજાબી, ગુજરાતી, સાઉથ ઇન્ડિયન, ચાઇનીઝ અને જૈન વાનગીઓ પીરસે છે, જે ઇનડોર ફેમિલી રેસ્ટોરન્ટ અને ઓપન-એર ગાર્ડન ડાઇનિંગ બંનેમાં ઉપલબ્ધ છે.',
        },
        {
          id: 'faq-events',
          question: 'શું અહીં લગ્ન, બેન્ક્વેટ અથવા કોર્પોરેટ મીટિંગનું આયોજન થઈ શકે છે?',
          answer:
            'હા, અમૃત હોટેલમાં લગ્ન અને પારિવારિક ઉજવણીઓ માટે બેન્ક્વેટ સુવિધા તેમજ બિઝનેસ મીટિંગ્સ માટે કોન્ફરન્સ હોલ ઉપલબ્ધ છે.',
        },
        {
          id: 'faq-amenities',
          question: 'મહેમાનો માટે કઈ મુખ્ય સુવિધાઓ ઉપલબ્ધ છે?',
          answer:
            'મહેમાનો માટે Wi-Fi, પાર્કિંગ, રૂમ સર્વિસ, લોન્ડ્રી સેવા, AC/Non-AC રૂમ્સ, ઇનડોર અને ગાર્ડન ડાઇનિંગ, બેન્ક્વેટ અને કોન્ફરન્સ સુવિધાઓ ઉપલબ્ધ છે.',
        },
        {
          id: 'faq-contact',
          question: 'વ્યવસાયનો સમય અને સીધા ફોન નંબરો શું છે?',
          answer:
            'વ્યવસાયનો સમય 9:00 AM – 10:00 PM છે. તમે મોબાઇલ / WhatsApp +91 98793 00270 અથવા લેન્ડલાઇન 02764 233844 પર સંપર્ક કરી શકો છો.',
        },
      ],
    },
  },

  hi: {
    nav: {
      home: 'होम',
      rooms: 'रूम्स',
      dining: 'डाइनिंग',
      events: 'इवेंट्स',
      amenities: 'सुविधाएँ',
      gallery: 'गैलरी',
      location: 'लोकेशन',
      contact: 'संपर्क',
      brandSubline: 'स्टे · वेज डाइनिंग · बैंक्वेट',
      whatsappShort: 'WhatsApp',
      whatsappBooking: 'बुकिंग के लिए WhatsApp',
      callMobile: 'मोबाइल कॉल',
      callLandline: 'लैंडलाइन कॉल',
      directions: 'Google Maps दिशा',
      selectLanguage: 'भाषा चुनें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      primaryNavAria: 'मुख्य नेविगेशन',
      mobileNavAria: 'मोबाइल नेविगेशन',
      switchToDark: 'डार्क मोड चालू करें',
      switchToLight: 'लाइट मोड चालू करें',
      darkMode: 'डार्क मोड',
      lightMode: 'लाइट मोड',
    },
    hero: {
      cityLine: 'अहमदाबाद–मेहसाणा हाईवे · छत्राल, गुजरात',
      tagline: 'GJ SH 41 पर आत्मीय आतिथ्य, आरामदायक ठहराव और शुभ आयोजन।',
      subtitle:
        'छत्राल में आरामदायक कमरे, शुद्ध शाकाहारी मल्टी-क्विज़ीन रेस्टोरेंट, गार्डन डाइनिंग, वेडिंग बैंक्वेट और कॉर्पोरेट कॉन्फ्रेंस सुविधाएँ।',
      exploreRooms: 'कमरे और ठहराव देखें',
      contactBook: 'पूछताछ और बुकिंग',
      scroll: 'नीचे स्क्रॉल करें',
      scrollAria: 'होटल के बारे में अनुभाग पर जाएँ',
      imageAlt: 'छत्राल, गुजरात में अहमदाबाद–मेहसाणा हाईवे पर अमृत होटल का बाहरी दृश्य',
      defaultWhatsAppMsg:
        'नमस्ते Amrit Hotel, मैं कमरे, डाइनिंग या इवेंट उपलब्धता के बारे में जानकारी लेना चाहता/चाहती हूँ।',
    },
    about: {
      kicker: 'अमृत होटल के बारे में',
      heading: 'अहमदाबाद–मेहसाणा हाईवे पर स्वागतपूर्ण गंतव्य',
      para1:
        'छत्राल में GJ SH 41 पर ओवर ब्रिज के पास सर्वे नं. 788 स्थित AMRIT HOTEL एक ही छत के नीचे आरामदायक आवास, शुद्ध शाकाहारी मल्टी-क्विज़ीन रेस्टोरेंट, खुले गार्डन डाइनिंग और विशाल बैंक्वेट व कॉन्फ्रेंस सुविधाएँ प्रदान करता है।',
      para2:
        'चाहे आप परिवार के साथ हाईवे यात्रा पर हों, छत्राल के व्यावसायिक क्षेत्र में आए हों या किसी समारोह का आयोजन कर रहे हों — हमारी टीम विनम्र और तत्पर सेवा के साथ आपका स्वागत करती है।',
      imageAlt: 'अमृत होटल, छत्राल का शांत और सुंदर रिसेप्शन लाउंज',
      imageCaption: 'गेस्ट रिसेप्शन लाउंज · सर्वे नं. 788, छत्राल',
      pillars: [
        {
          title: 'आत्मीय अतिथि सत्कार',
          text: 'हाईवे यात्रियों, परिवारों और कॉर्पोरेट मेहमानों के लिए सहज और विनम्र सेवा।',
        },
        {
          title: 'GJ SH 41 पर प्रमुख स्थान',
          text: 'अहमदाबाद–मेहसाणा हाईवे पर छत्राल ओवर ब्रिज के बिल्कुल पास आसान पहुँच।',
        },
        {
          title: 'इनडोर और गार्डन वेज डाइनिंग',
          text: 'पंजाबी, गुजराती, साउथ इंडियन, चाइनीज़ और जैन शाकाहारी व्यंजनों का स्वाद।',
        },
        {
          title: 'बैंक्वेट और बिज़नेस कॉन्फ्रेंस',
          text: 'शादियों, पारिवारिक समारोहों और कॉर्पोरेट बैठकों के लिए समर्पित हॉल।',
        },
      ],
    },
    rooms: {
      kicker: 'कमरे और ठहराव',
      heading: 'हर आवश्यकता के लिए आरामदायक कमरे',
      intro:
        'Non-AC, AC, Deluxe, Super Deluxe और Suite श्रेणियों में से चुनें। वर्तमान उपलब्धता और दरों के लिए सीधे संपर्क करें।',
      viewRoom: 'कमरा देखें',
      contactForPrice: 'बुकिंग पूछताछ',
      stayHighlights: 'ठहराव की विशेषताएँ',
      enquireWhatsApp: 'WhatsApp पर पूछताछ',
      fillInquiryForm: 'पूछताछ फ़ॉर्म भरें',
      closeModalAria: 'कमरे का विवरण बंद करें',
      viewDetailsAria: 'विवरण देखें:',
      iconLabels: {
        bed: 'आरामदायक बिस्तर',
        ac: 'एयर कंडीशनिंग',
        wifi: 'मुफ़्त Wi-Fi',
        housekeeping: 'रूम केयर',
        family: 'विशाल सुइट',
        reception: 'अतिथि सहायता',
        laundry: 'लॉन्ड्री सुविधा',
        parking: 'पार्किंग',
      },
      items: {
        'non-ac-room': {
          name: 'Non-AC रूम',
          subtitle: 'हवादार और व्यावहारिक ठहराव',
          shortDescription:
            'ताज़ा बिस्तर, सीलिंग फैन, Wi-Fi और रूम सर्विस के साथ हाईवे और बिज़नेस यात्रियों के लिए स्वच्छ, हवादार कमरा।',
          fullDescription:
            'अहमदाबाद–मेहसाणा हाईवे पर स्वच्छ और आरामदायक विश्राम चाहने वाले मेहमानों के लिए उपयुक्त। ताज़ा लिनन, Wi-Fi, लॉन्ड्री सहायता और नियमित देखभाल की सुविधा। उपलब्धता के लिए सीधे संपर्क करें।',
          highlights: [
            'ताज़ा लिनन और आरामदायक बिस्तर',
            'मुफ़्त Wi-Fi कनेक्टिविटी',
            'रूम सर्विस और लॉन्ड्री सहायता',
            'उपलब्धता और दर पूछताछ पर निश्चित',
          ],
        },
        'ac-room': {
          name: 'AC रूम',
          subtitle: 'शीतल और शांत आराम',
          shortDescription:
            'एयर कंडीशनिंग, फ्लैट-स्क्रीन टीवी, वॉर्डरोब और पार्किंग सुविधा से सुसज्जित AC कमरा।',
          fullDescription:
            'छत्राल आने वाले बिज़नेस यात्रियों और परिवारों के लिए अनुकूल एयर-कंडीशन्ड कमरा। Wi-Fi, रूम सर्विस और स्वच्छ आंतरिक सज्जा के साथ सुकूनभरा ठहराव।',
          highlights: [
            'प्रभावी स्प्लिट एयर कंडीशनिंग',
            'वर्क डेस्क, वॉर्डरोब और टीवी',
            'मुफ़्त Wi-Fi और रूम सर्विस',
            'मेहमानों के लिए ऑन-साइट पार्किंग',
          ],
        },
        'deluxe-room': {
          name: 'डीलक्स रूम',
          subtitle: 'परिष्कृत और आत्मीय ठहराव',
          shortDescription:
            'वुडन फ़र्निशिंग, AC और इनडोर व गार्डन डाइनिंग की आसान पहुँच के साथ आरामदायक डीलक्स रूम।',
          fullDescription:
            'हाईवे यात्रा या बिज़नेस मीटिंग्स के बाद अतिरिक्त स्थान और शांत आराम चाहने वाले मेहमानों के लिए सुविचारित डीलक्स कमरा। डबल बेड, AC, Wi-Fi, लॉन्ड्री और रूम सर्विस सहित।',
          highlights: [
            'आरामदायक डबल बेड व्यवस्था',
            'AC और सॉफ्ट बेडसाइड लाइटिंग',
            'Wi-Fi, लॉन्ड्री और रूम सर्विस',
            'दरों और उपलब्धता के लिए सीधा संपर्क',
          ],
        },
        'super-deluxe-room': {
          name: 'सुपर डीलक्स रूम',
          subtitle: 'उन्नत सज्जा और विशेष आराम',
          shortDescription:
            'अपग्रेडेड इंटीरियर, आरामदायक सीटिंग कॉर्नर और वॉर्म लाइटिंग के साथ लंबे या पारिवारिक ठहराव के लिए उपयुक्त।',
          fullDescription:
            'छत्राल में बेहतर आतिथ्य अनुभव के लिए तैयार सुपर डीलक्स रूम। आर्मचेयर सीटिंग नूक, स्टडी कंसोल, AC, Wi-Fi और समर्पित रूम सर्विस से सुसज्जित।',
          highlights: [
            'उन्नत फ़र्निशिंग और सीटिंग कॉर्नर',
            'AC और समर्पित वर्क डेस्क',
            'रूम सर्विस, Wi-Fi और लॉन्ड्री सहायता',
            'फ़ोन या WhatsApp से सीधा आरक्षण',
          ],
        },
        'suite-room': {
          name: 'सुइट (Suite)',
          subtitle: 'अलग लाउंज सहित सिग्नेचर सुइट',
          shortDescription:
            'किंग बेडरूम और अलग सोफा लाउंज सीटिंग के साथ अमृत होटल का सबसे विशाल और आरामदायक आवास।',
          fullDescription:
            'परिवारों, विवाह आयोजकों और कॉर्पोरेट अधिकारियों के लिए पर्याप्त स्थान और आराम प्रदान करने वाला सुइट। किंग बेड, अलग सोफा लाउंज, AC, Wi-Fi, लॉन्ड्री और रूम सर्विस के साथ।',
          highlights: [
            'अलग सोफा लाउंज के साथ किंग बेडरूम',
            'विवाह मेहमानों और एग्ज़ीक्यूटिव स्टे के लिए आदर्श',
            'AC, Wi-Fi, रूम सर्विस और लॉन्ड्री',
            'फ़ोन या WhatsApp द्वारा सीधी पूछताछ',
          ],
        },
      },
    },
    dining: {
      kicker: 'रेस्टोरेंट और डाइनिंग अनुभव',
      heading: 'शुद्ध शाकाहारी मल्टी-क्विज़ीन डाइनिंग',
      intro:
        'हमारे इनडोर फैमिली रेस्टोरेंट में आराम से बैठकर या खुले गार्डन डाइनिंग लॉन में परिवार के साथ ताज़ा शाकाहारी व्यंजनों का आनंद लें।',
      indoorTitle: 'इनडोर फैमिली रेस्टोरेंट',
      indoorBadge: 'इनडोर डाइनिंग',
      indoorDescription:
        'पारिवारिक लंच, कॉर्पोरेट भोजन और सुकूनभरे डिनर के लिए विनम्र टेबल सर्विस वाला आरामदायक इनडोर डाइनिंग हॉल।',
      pureVegLabel: '100% शुद्ध शाकाहारी रसोई',
      gardenTitle: 'ओपन-एयर गार्डन डाइनिंग',
      gardenBadge: 'गार्डन डाइनिंग',
      gardenDescription:
        'हरी-भरी लॉन और शाम की मधुर रोशनी के बीच परिवारों और समूहों के रात्रिभोज के लिए ताज़गीभरा खुला गार्डन डाइनिंग वातावरण।',
      familyFriendlyLabel: 'शांत संध्या वातावरण',
      cuisineKicker: 'व्यंजन विविधता',
      cuisineHeading: 'पाँच लोकप्रिय शाकाहारी व्यंजन शैलियाँ',
      kitchenShowcaseKicker: 'हमारी शुद्ध शाकाहारी रसोई से',
      kitchenShowcaseHeading: 'सिग्नेचर व्यंजन, थाली और रिफ्रेशमेंट्स',
      reserveWhatsApp: 'डाइनिंग के लिए WhatsApp',
      tableInquiryBtn: 'टेबल / ग्रुप डिनर पूछताछ',
      whatsappMsg: 'नमस्ते Amrit Hotel, मैं रेस्टोरेंट डाइनिंग / टेबल बुकिंग के बारे में पूछताछ करना चाहता/चाहती हूँ।',
      cuisines: {
        punjabi: {
          name: 'पंजाबी',
          description: 'पनीर विशेष व्यंजन, दाल और ताज़ा तंदूरी रोटी-नान के साथ स्वादिष्ट उत्तर भारतीय शाकाहारी भोजन।',
        },
        gujarati: {
          name: 'गुजराती',
          description: 'पारंपरिक स्वाद और घर जैसे संतुलन के साथ तैयार संपूर्ण गुजराती भोजन।',
        },
        'south-indian': {
          name: 'साउथ इंडियन',
          description: 'कुरकुरे डोसा, उत्तपम, इडली, सुगंधित सांभर और ताज़ी चटनियाँ।',
        },
        chinese: {
          name: 'चाइनीज़',
          description: 'नूडल्स, फ्राइड राइस और मंचूरियन जैसे लोकप्रिय शाकाहारी इंडो-चाइनीज़ व्यंजन।',
        },
        jain: {
          name: 'जैन शाकाहारी',
          description: 'प्याज़ और लहसुन के बिना विशेष रूप से तैयार शुद्ध जैन शाकाहारी व्यंजन।',
        },
      },
    },
    events: {
      kicker: 'बैंक्वेट, इवेंट्स और कॉन्फ्रेंस',
      heading: 'यादगार समारोह और व्यावसायिक बैठकें',
      intro:
        'विवाह समारोह और पारिवारिक उत्सवों से लेकर छत्राल क्षेत्र की कॉर्पोरेट बैठकों तक — अमृत होटल हर आयोजन के लिए समर्पित स्थल और सेवाएँ प्रदान करता है।',
      enquireWhatsApp: 'WhatsApp पर पूछताछ',
      bookInquiryBtn: 'इवेंट विवरण पूछें',
      whatsappSuffix: 'मैं हॉल की उपलब्धता और व्यवस्था के बारे में जानकारी लेना चाहता/चाहती हूँ।',
      spaces: {
        banquet: {
          title: 'बैंक्वेट और इवेंट्स',
          subtitle: 'विवाह और शुभ समारोह',
          description:
            'विवाह कार्यक्रम, सगाई, रिसेप्शन और पारिवारिक समारोहों के लिए शुद्ध शाकाहारी कैटरिंग और अतिथि कमरों के सहयोग सहित सुंदर बैंक्वेट हॉल।',
          features: [
            'विवाह समारोह, रिसेप्शन और पारिवारिक उत्सव',
            'मल्टी-क्विज़ीन शुद्ध शाकाहारी कैटरिंग व्यवस्था',
            'बाहरी मेहमानों के लिए आरामदायक ठहराव कमरे',
            'हाईवे पर आसान पहुँच और ऑन-साइट पार्किंग',
          ],
        },
        celebration: {
          title: 'सेलिब्रेशन और पार्टी हॉल',
          subtitle: 'जन्मदिन, सालगिरह और पारिवारिक उत्सव',
          description:
            'जन्मदिन, सालगिरह, बेबी शॉवर और पारिवारिक मिलन समारोहों के लिए आरामदायक राउंड-टेबल व्यवस्था वाला वातानुकूलित पार्टी हॉल।',
          features: [
            'जन्मदिन, सालगिरह और पारिवारिक समारोहों के लिए उपयुक्त',
            'अनुकूलित स्टेज बैकड्रॉप व सजावट सुविधा',
            'समूह भोजन और स्नैक्स के ताज़ा मेनू',
            'पूरे कार्यक्रम के दौरान समर्पित सेवा टीम',
          ],
        },
        conference: {
          title: 'कॉन्फ्रेंस और मीटिंग्स',
          subtitle: 'कॉर्पोरेट और बिज़नेस आयोजन',
          description:
            'छत्राल और मेहसाणा हाईवे के औद्योगिक व कॉर्पोरेट समुदाय की बैठकों, सेमिनारों और बिज़नेस लंच के लिए उपयुक्त कॉन्फ्रेंस हॉल।',
          features: [
            'कॉर्पोरेट मीटिंग्स और सेमिनार के लिए व्यवस्थित बैठक',
            'Wi-Fi कनेक्टिविटी और प्रेजेंटेशन सेटअप',
            'जलपान और वर्किंग लंच की व्यवस्था',
            'छत्राल ओवर ब्रिज के पास सुगम आगमन',
          ],
        },
      },
    },
    amenities: {
      kicker: 'होटल सुविधाएँ',
      heading: 'हर अतिथि के लिए व्यावहारिक सुविधाएँ',
      subtitle:
        'अमृत होटल में हर ठहराव, भोजन और आयोजन को सुविधाजनक बनाने के लिए आवश्यक सेवाएँ उपलब्ध हैं।',
      items: {
        'free-wifi': {
          title: 'मुफ़्त Wi-Fi',
          description: 'कमरों, डाइनिंग हॉल और कॉन्फ्रेंस क्षेत्र में वायरलेस इंटरनेट कनेक्टिविटी।',
        },
        parking: {
          title: 'विशाल पार्किंग',
          description: 'अहमदाबाद–मेहसाणा हाईवे से सीधे जुड़ी सुविधाजनक ऑन-साइट वाहन पार्किंग।',
        },
        'room-service': {
          title: 'रूम सर्विस',
          description: 'कमरे में विनम्र सहायता और ताज़ा शाकाहारी भोजन सेवा।',
        },
        laundry: {
          title: 'लॉन्ड्री सेवा',
          description: 'व्यावसायिक या पारिवारिक ठहराव के दौरान कपड़ों की देखभाल के लिए लॉन्ड्री सहायता।',
        },
        'air-conditioning': {
          title: 'AC और Non-AC कमरे',
          description: 'आपकी आवश्यकता के अनुसार AC कमरे, सुइट और Non-AC आवास विकल्प।',
        },
        'veg-dining': {
          title: 'इनडोर और गार्डन डाइनिंग',
          description: 'इनडोर रेस्टोरेंट और खुले गार्डन लॉन में शुद्ध शाकाहारी भोजन।',
        },
        'banquet-events': {
          title: 'बैंक्वेट और इवेंट्स',
          description: 'विवाह, रिसेप्शन और पारिवारिक समारोहों के लिए विशाल बैंक्वेट सुविधा।',
        },
        'conference-meetings': {
          title: 'कॉन्फ्रेंस सुविधाएँ',
          description: 'कॉर्पोरेट मीटिंग्स, प्रशिक्षण सत्र और बिज़नेस कॉन्फ्रेंस के लिए समर्पित स्थल।',
        },
      },
    },
    gallery: {
      kicker: 'फ़ोटो गैलरी',
      heading: 'अमृत होटल की झलक',
      filterAria: 'फ़ोटो गैलरी फ़िल्टर करें',
      filters: {
        All: 'सभी',
        'Hotel & Rooms': 'होटल और कमरे',
        'Dining & Cuisine': 'डाइनिंग और भोजन',
        'Events & Garden': 'इवेंट्स और गार्डन',
      },
      openPhotoAria: 'फ़ुलस्क्रीन गैलरी में खोलें:',
      prevPhoto: 'पिछली तस्वीर',
      nextPhoto: 'अगली तस्वीर',
      prevShort: 'पिछला',
      nextShort: 'अगला',
      closeLightboxAria: 'फ़ोटो गैलरी बंद करें',
      items: {
        'gal-main-exterior': {
          title: 'अमृत होटल मुख्य प्रांगण',
          caption: 'प्रवेश पोर्टिको, हरियाली और विशाल पार्किंग सहित अमृत होटल का बाहरी दृश्य।',
        },
        'gal-grand-facade': {
          title: 'द ग्रैंड अमृत ग्लास फ़साड',
          caption: 'आधुनिक ब्लू-ग्लास बाहरी वास्तुकला और स्वागतपूर्ण ड्राइव-वे।',
        },
        'gal-night-facade': {
          title: 'रात्रि रोशनी में होटल दृश्य',
          caption: 'शाम की सजावटी रोशनी में चमकता अमृत होटल का बाहरी स्वरूप।',
        },
        'gal-grand-entrance': {
          title: 'द ग्रैंड अमृत मुख्य प्रवेश',
          caption: 'समारोहों और अतिथियों के स्वागत के लिए भव्य ग्लास प्रवेश द्वार।',
        },
        'gal-reception-lounge': {
          title: 'गेस्ट रिसेप्शन लाउंज',
          caption: 'क्रिस्टल झूमर और आरामदायक सोफा सीटिंग वाला स्वागत लाउंज।',
        },
        'gal-corridor': {
          title: 'स्टारलाइट गेस्ट कॉरिडोर',
          caption: 'पॉलिश किए गए मार्बल और रोशनीयुक्त छत वाला अतिथि तल गलियारा।',
        },
        'gal-ac-room': {
          title: 'AC गेस्ट रूम',
          caption: 'वुडन टीवी पैनल, स्प्लिट AC और टी-केटल सुविधा वाला आरामदायक कमरा।',
        },
        'gal-deluxe-room': {
          title: 'डीलक्स किंग रूम',
          caption: 'सोफा सीटिंग, वर्क डेस्क और पैडेड हेडबोर्ड के साथ विशाल कमरा।',
        },
        'gal-suite-bright': {
          title: 'सिग्नेचर राउंड-बेड सुइट',
          caption: 'स्टारी डोम सीलिंग और अलग लाउंज सोफा वाला लक्ज़री सुइट।',
        },
        'gal-suite-evening': {
          title: 'रॉयल सुइट — संध्या सज्जा',
          caption: 'राउंड-बेड थीम सुइट में मधुर संध्याकालीन प्रकाश व्यवस्था।',
        },
        'gal-restaurant': {
          title: 'शुद्ध शाकाहारी फैमिली रेस्टोरेंट',
          caption: 'पंजाबी, गुजराती, साउथ इंडियन, चाइनीज़ और जैन भोजन परोसने वाला विशाल डाइनिंग हॉल।',
        },
        'gal-food-thali': {
          title: 'स्पेशल प्योर वेज थाली',
          caption: 'रोटी, सब्ज़ी, दाल, मिठाई, चावल, पापड़, रायता और छाछ से सजी संपूर्ण थाली।',
        },
        'gal-food-kulcha': {
          title: 'पंजाबी कुल्चा और पनीर',
          caption: 'तंदूरी तिल कुल्चा, स्वादिष्ट पनीर ग्रेवी और ठंडी छाछ।',
        },
        'gal-food-paneer': {
          title: 'सिग्नेचर पनीर मसाला',
          caption: 'कद्दूकस किए पनीर और ताज़ा धनिये से सजा स्वादिष्ट पनीर व्यंजन।',
        },
        'gal-food-palak': {
          title: 'हरा भरा पालक कड़ाही',
          caption: 'गरमागरम कड़ाही में परोसा गया मसालेदार पालक और सब्ज़ी व्यंजन।',
        },
        'gal-food-tiranga': {
          title: 'ड्युअल-ग्रेवी स्पेशल पनीर',
          caption: 'क्रीमी टच के साथ लाल और हरी दो ग्रेवी वाली खास पनीर डिश।',
        },
        'gal-food-pulao': {
          title: 'सुगंधित वेज पुलाव',
          caption: 'ताज़ी सब्ज़ियों और पनीर से सजा खिले हुए बासमती चावल का पुलाव।',
        },
        'gal-food-papad': {
          title: 'क्रिस्पी मसाला पापड़',
          caption: 'ताज़ा कटे टमाटर, खीरा और प्याज़ से सजा चटपटा मसाला पापड़।',
        },
        'gal-food-sandwich': {
          title: 'ग्रिल्ड वेज क्लब सैंडविच',
          caption: 'सुनहरा टोस्टेड वेजिटेबल और चीज़ ग्रिल्ड सैंडविच।',
        },
        'gal-food-lassi': {
          title: 'ड्राई-फ्रूट रोज़ लस्सी',
          caption: 'काजू, किशमिश और गुलाब सिरप से सजी मलाईदार मीठी लस्सी।',
        },
        'gal-food-mocktail': {
          title: 'ब्लू लगून मॉकटेल',
          caption: 'नींबू और चेरी गार्निश के साथ ताज़गीभरा ठंडा ब्लू लगून पेय।',
        },
        'gal-garden-sign': {
          title: 'I ❤️ Gujarat गार्डन लॉन',
          caption: 'शाम की रोशनी और फूलों से सजी हरियाली वाला खूबसूरत गार्डन लॉन।',
        },
        'gal-wedding-entrance': {
          title: 'विवाह एवं मंडप प्रवेश द्वार',
          caption: 'विवाह, मंडप और मेहंदी समारोहों के लिए फूलों व लाल पर्दों से सजा भव्य द्वार।',
        },
        'gal-banquet': {
          title: 'ग्रैंड बैंक्वेट और वेडिंग हॉल',
          caption: 'झूमर प्रकाश, मंच और राउंड-टेबल व्यवस्था वाला विशाल बैंक्वेट हॉल।',
        },
        'gal-celebration-hall': {
          title: 'सेलिब्रेशन और पार्टी हॉल',
          caption: 'जन्मदिन, सालगिरह और पारिवारिक समारोहों के लिए सुसज्जित पार्टी हॉल।',
        },
      },
    },
    location: {
      kicker: 'लोकेशन और कनेक्टिविटी',
      heading: 'GJ SH 41, छत्राल पर सुविधाजनक स्थान',
      subtitle:
        'सर्वे नं. 788, ओवर ब्रिज के पास, अहमदाबाद–मेहसाणा हाईवे (GJ SH 41) — हाईवे यात्रियों, कॉर्पोरेट मेहमानों और समारोहों के लिए आसान पहुँच।',
      mapBadge: 'सर्वे नं. 788 · GJ SH 41, छत्राल',
      zoomInAria: 'मैप ज़ूम इन करें',
      zoomOutAria: 'मैप ज़ूम आउट करें',
      resetMapAria: 'मैप रीसेट करें',
      interactivePinLabel: 'हाईवे कॉरिडोर पिन',
      openMaps: 'Maps खोलें',
      nearbyTitle: 'हाईवे और प्रमुख स्थल',
      getDirectionsMaps: 'Google Maps पर दिशा पाएँ',
      hotelPinShort: 'अमृत होटल',
      categories: {
        Hotel: 'होटल',
        'Highway & Transit': 'हाईवे और मार्ग',
        'Regional Hub': 'औद्योगिक क्षेत्र',
      },
      landmarks: {
        'amrit-hotel': {
          name: 'अमृत होटल (Amrit Hotel)',
          note: 'सर्वे नं. 788, ओवर ब्रिज के पास, अहमदाबाद–मेहसाणा हाईवे, GJ SH 41, छत्राल 382740।',
        },
        'over-bridge': {
          name: 'छत्राल ओवर ब्रिज (GJ SH 41)',
          note: 'अहमदाबाद–मेहसाणा स्टेट हाईवे पर होटल के ठीक पास स्थित प्रमुख लैंडमार्क।',
        },
        'chhatral-gidc': {
          name: 'छत्राल औद्योगिक एवं व्यावसायिक क्षेत्र',
          note: 'कॉर्पोरेट और व्यापारिक आगंतुकों के लिए प्रमुख क्षेत्रीय केंद्र।',
        },
        'mehsana-corridor': {
          name: 'मेहसाणा हाईवे कॉरिडोर (उत्तर)',
          note: 'कलोल, मेहसाणा और उत्तर गुजरात की ओर सीधा राज्य मार्ग।',
        },
        'ahmedabad-corridor': {
          name: 'अहमदाबाद हाईवे मार्ग (दक्षिण)',
          note: 'अडालज और अहमदाबाद की ओर दक्षिण दिशा में सुगम संपर्क।',
        },
      },
    },
    contact: {
      kicker: 'लोकेशन और संपर्क',
      heading: 'अपने ठहराव, भोजन या समारोह की योजना बनाएँ',
      subtitle:
        'कमरा बुकिंग, रेस्टोरेंट टेबल, विवाह बैंक्वेट या कॉन्फ्रेंस पूछताछ के लिए मोबाइल, लैंडलाइन या WhatsApp द्वारा सीधे अमृत होटल से जुड़ें।',
      whatsappBookingBtn: 'WhatsApp +91 98793 00270',
      callMobileBtn: 'मोबाइल: +91 98793 00270',
      callLandlineBtn: 'लैंडलाइन: 02764 233844',
      getDirectionsBtn: 'Google Maps पर दिशा पाएँ',
      phoneWhatsappLabel: 'मोबाइल और WhatsApp',
      landlineLabel: 'लैंडलाइन',
      frontDeskHoursLabel: 'कार्य समय',
      frontDeskHoursValue: '9:00 AM – 10:00 PM',
      locationLabel: 'पता',
      locationValue: 'सर्वे नं. 788, ओवर ब्रिज के पास, GJ SH 41, छत्राल, गुजरात 382740',
      formHeading: 'पूछताछ भेजें',
      formSubtitle:
        'अमृत होटल के लिए फ़ॉर्मेट किया गया WhatsApp संदेश तैयार करने हेतु नीचे विवरण भरें।',
      guestNameLabel: 'अतिथि / आयोजक का नाम *',
      guestNamePlaceholder: 'आपका पूरा नाम',
      phoneLabel: 'फ़ोन नंबर *',
      phonePlaceholder: '+91 98XXX XXXXX',
      checkInLabel: 'चेक-इन / कार्यक्रम तिथि *',
      checkOutLabel: 'चेक-आउट / समाप्ति तिथि *',
      guestsLabel: 'अतिथियों की संख्या',
      guestOptions: [
        { value: '1 अतिथि', label: '1 अतिथि' },
        { value: '2 अतिथि', label: '2 अतिथि' },
        { value: '3–4 अतिथि (परिवार)', label: '3–4 अतिथि (परिवार)' },
        { value: '5–10 अतिथि (समूह / डाइनिंग)', label: '5–10 अतिथि (समूह / डाइनिंग)' },
        { value: 'बैंक्वेट / कॉन्फ्रेंस इवेंट', label: 'बैंक्वेट / कॉन्फ्रेंस इवेंट' },
      ],
      roomPreferenceLabel: 'कमरा / स्थल की पसंद',
      specialPreferences: {
        dining: 'रेस्टोरेंट / गार्डन डाइनिंग टेबल',
        banquet: 'बैंक्वेट और विवाह समारोह',
        conference: 'कॉन्फ्रेंस और कॉर्पोरेट मीटिंग',
      },
      messageLabel: 'संदेश / विवरण',
      messagePlaceholder: 'कमरे की पसंद, भोजन या कार्यक्रम का विवरण लिखें...',
      submitBtn: 'WhatsApp पूछताछ तैयार करें',
      errors: {
        nameRequired: 'कृपया अपना पूरा नाम दर्ज करें।',
        phoneInvalid: 'कृपया एक मान्य संपर्क फ़ोन नंबर दर्ज करें।',
        datesRequired: 'कृपया प्रारंभ और समाप्ति दोनों तिथियाँ चुनें।',
        checkOutBeforeCheckIn: 'समाप्ति तिथि प्रारंभ तिथि से पहले नहीं हो सकती।',
      },
      inquiryReadyTitle: 'आपका Amrit Hotel WhatsApp संदेश तैयार है',
      sendViaWhatsApp: 'WhatsApp से भेजें',
      copyText: 'टेक्स्ट कॉपी करें',
      copiedText: 'कॉपी हो गया',
      inquiryGreeting: 'नमस्ते Amrit Hotel (छत्राल),',
      inquiryIntro: 'मैं निम्नलिखित विषय में पूछताछ करना चाहता/चाहती हूँ:',
      inquiryFields: {
        guestName: 'नाम',
        phone: 'फ़ोन नंबर',
        checkIn: 'प्रारंभ / चेक-इन तिथि',
        checkOut: 'समाप्ति / चेक-आउट तिथि',
        guests: 'अतिथि',
        roomPreference: 'पसंद',
        message: 'विवरण',
      },
      inquiryClosing: 'कृपया उपलब्धता और विवरण की पुष्टि करें। धन्यवाद।',
      quickWhatsAppMsg:
        'नमस्ते Amrit Hotel, मैं कमरे, डाइनिंग या इवेंट उपलब्धता के बारे में जानकारी लेना चाहता/चाहती हूँ।',
    },
    footer: {
      tagline:
        'अहमदाबाद–मेहसाणा हाईवे पर आरामदायक ठहराव, शुद्ध शाकाहारी मल्टी-क्विज़ीन डाइनिंग, गार्डन संध्या और बैंक्वेट व कॉन्फ्रेंस सुविधाएँ।',
      address:
        'सर्वे नं. 788, ओवर ब्रिज के पास, अहमदाबाद–मेहसाणा हाईवे, GJ SH 41, छत्राल, गुजरात 382740, भारत',
      quickLinksTitle: 'त्वरित लिंक',
      connectTitle: 'संपर्क और पता',
      whatsappContact: 'WhatsApp +91 98793 00270',
      callMobileAction: 'मोबाइल कॉल',
      callLandlineAction: 'लैंडलाइन कॉल',
      googleMapsLocation: 'Google Maps लोकेशन',
      rightsReserved: 'सर्वाधिकार सुरक्षित।',
      countryLine: 'छत्राल, गुजरात 382740, भारत',
    },
    floatingWhatsApp: {
      label: 'WhatsApp करें',
      ariaLabel: 'Amrit Hotel से WhatsApp पर चैट करें',
    },
    faq: {
      kicker: 'अक्सर पूछे जाने वाले प्रश्न',
      heading: 'आगमन से पहले उपयोगी जानकारी',
      subtitle:
        'अमृत होटल का स्थान, कमरों के प्रकार, शुद्ध शाकाहारी भोजन, बैंक्वेट व कॉन्फ्रेंस सुविधाएँ और संपर्क नंबरों से जुड़े त्वरित उत्तर।',
      expandAll: 'सभी खोलें',
      collapseAll: 'सभी बंद करें',
      quickNavLabel: 'सवाल-जवाब (FAQ)',
      stillHaveQuestions: 'ठहराव, भोजन या समारोह के बारे में कुछ पूछना चाहते हैं?',
      chatWhatsAppBtn: 'WhatsApp पर पूछें',
      items: [
        {
          id: 'faq-location',
          question: 'अमृत होटल कहाँ स्थित है?',
          answer:
            'अमृत होटल सर्वे नं. 788, ओवर ब्रिज के पास, अहमदाबाद–मेहसाणा हाईवे, GJ SH 41, छत्राल, गुजरात 382740, भारत में स्थित है। आप लोकेशन या संपर्क अनुभाग से सीधे Google Maps दिशा देख सकते हैं।',
        },
        {
          id: 'faq-rooms',
          question: 'अमृत होटल में कौन-कौन से कमरे उपलब्ध हैं?',
          answer:
            'होटल में पाँच श्रेणियाँ उपलब्ध हैं: Non-AC रूम, AC रूम, डीलक्स रूम, सुपर डीलक्स रूम और सुइट। उपलब्धता और दरों के लिए +91 98793 00270 या 02764 233844 पर संपर्क करें।',
        },
        {
          id: 'faq-dining',
          question: 'रेस्टोरेंट में किस प्रकार का भोजन उपलब्ध है?',
          answer:
            'हमारा शुद्ध शाकाहारी रेस्टोरेंट पंजाबी, गुजराती, साउथ इंडियन, चाइनीज़ और जैन शाकाहारी भोजन परोसता है, जो इनडोर फैमिली रेस्टोरेंट और ओपन-एयर गार्डन डाइनिंग दोनों में उपलब्ध है।',
        },
        {
          id: 'faq-events',
          question: 'क्या यहाँ विवाह, बैंक्वेट या कॉर्पोरेट मीटिंग का आयोजन किया जा सकता है?',
          answer:
            'जी हाँ, अमृत होटल में शादियों और उत्सवों के लिए बैंक्वेट एवं इवेंट्स हॉल तथा व्यावसायिक बैठकों के लिए कॉन्फ्रेंस सुविधा उपलब्ध है।',
        },
        {
          id: 'faq-amenities',
          question: 'अतिथियों के लिए कौन-सी मुख्य सुविधाएँ मिलती हैं?',
          answer:
            'अमृत होटल में मुफ़्त Wi-Fi, पार्किंग, रूम सर्विस, लॉन्ड्री सेवा, AC/Non-AC कमरे, इनडोर व गार्डन डाइनिंग, बैंक्वेट और कॉन्फ्रेंस सुविधाएँ उपलब्ध हैं।',
        },
        {
          id: 'faq-contact',
          question: 'व्यावसायिक समय और सीधे संपर्क नंबर क्या हैं?',
          answer:
            'कार्य समय 9:00 AM – 10:00 PM है। आप मोबाइल / WhatsApp +91 98793 00270 या लैंडलाइन 02764 233844 पर संपर्क कर सकते हैं।',
        },
      ],
    },
  },
};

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
    about: string;
    rooms: string;
    amenities: string;
    gallery: string;
    location: string;
    contact: string;
    brandSubline: string;
    whatsappShort: string;
    whatsappBooking: string;
    callNow: string;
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
    ratingBadge: string;
    exploreRooms: string;
    callNowBtn: string;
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
    callNowBtn: string;
    fillInquiryForm: string;
    closeModalAria: string;
    viewDetailsAria: string;
    iconLabels: {
      ac: string;
      fan: string;
      tv: string;
      phone: string;
      bed: string;
      towels: string;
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
      Rooms: string;
      'Interiors & Exterior': string;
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
    googleRatingLabel: string;
    hotelPinShort: string;
    categories: {
      Guesthouse: string;
      'Highway & Transit': string;
      'Local Area': string;
    };
    landmarks: Record<string, { name: string; note: string }>;
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    whatsappBookingBtn: string;
    callNowBtn: string;
    getDirectionsBtn: string;
    phoneWhatsappLabel: string;
    googleRatingLabel: string;
    googleRatingValue: string;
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
    callNowAction: string;
    googleMapsLocation: string;
    ratingSummary: string;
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
      about: 'About',
      rooms: 'Rooms',
      amenities: 'Facilities',
      gallery: 'Gallery',
      location: 'Location',
      contact: 'Contact',
      brandSubline: 'AC & Non-AC Guest Rooms',
      whatsappShort: 'WhatsApp',
      whatsappBooking: 'WhatsApp for Booking',
      callNow: 'Call Now',
      directions: 'Google Maps Profile',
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
      cityLine: 'Milan Complex, NH 8C · Sarkhej, Ahmedabad',
      tagline: 'Simple, Comfortable Guest Stays on NH 8C, Sarkhej.',
      subtitle:
        'Basic guest accommodation at Milan Complex, Sarkhej, Ahmedabad offering clean AC and Non-AC rooms with television, telephone, standard bedding, and towels.',
      ratingBadge: '4.1 / 5 Google Rating · 204 Reviews',
      exploreRooms: 'View AC & Non-AC Rooms',
      callNowBtn: 'Call +91 84011 71148',
      contactBook: 'Inquire & Book',
      scroll: 'Scroll',
      scrollAria: 'Scroll to About section',
      imageAlt: 'Sabar Guesthouse exterior building at Milan Complex, NH 8C, Sarkhej, Ahmedabad',
      defaultWhatsAppMsg:
        'Hello Sabar Guesthouse, I would like to inquire about AC or Non-AC room availability.',
    },
    about: {
      kicker: 'About Sabar Guesthouse',
      heading: 'Straightforward Guest Accommodation in Sarkhej, Ahmedabad',
      para1:
        'Located at Milan Complex along NH 8C in Sarkhej, Ahmedabad, Sabar Guesthouse provides practical, clean overnight accommodation for travelers, highway commuters, and visitors in Gujarat.',
      para2:
        'Guests can choose between AC and Non-AC rooms furnished with standard bedding, towels, television, and telephone — supported by our 4.1/5 Google rating across 204 reviews.',
      imageAlt: 'Welcoming guest reception lounge at Sabar Guesthouse, Sarkhej, Ahmedabad',
      imageCaption: 'Reception Lounge · Milan Complex, NH 8C, Sarkhej',
      pillars: [
        {
          title: 'AC & Non-AC Rooms',
          text: 'Choose climate-controlled AC rooms or practical ventilated Non-AC guest rooms.',
        },
        {
          title: 'NH 8C Sarkhej Access',
          text: 'Located at Milan Complex, NH 8C, Sarkhej, Ahmedabad, Gujarat 382210.',
        },
        {
          title: 'Essential In-Room Comforts',
          text: 'Every stay includes television, telephone, standard bedding, and towels.',
        },
        {
          title: '4.1 / 5 Google Rating',
          text: 'Rated 4.1 out of 5 across 204 verified reviews on Google Business Profile.',
        },
      ],
    },
    rooms: {
      kicker: 'Rooms & Stay',
      heading: 'AC & Non-AC Guest Rooms',
      intro:
        'Select between AC and Non-AC guest accommodation at Sabar Guesthouse. Call +91 84011 71148 or message us on WhatsApp for availability and tariffs.',
      viewRoom: 'View Details',
      contactForPrice: 'Inquire Now',
      stayHighlights: 'Room Features',
      enquireWhatsApp: 'WhatsApp Inquiry',
      callNowBtn: 'Call Now: +91 84011 71148',
      fillInquiryForm: 'Fill Inquiry Form',
      closeModalAria: 'Close room details',
      viewDetailsAria: 'View details for',
      iconLabels: {
        ac: 'Air Conditioning',
        fan: 'Non-AC Ventilation',
        tv: 'Television',
        phone: 'Telephone',
        bed: 'Standard Bedding',
        towels: 'Towels',
      },
      items: {
        'ac-room': {
          name: 'AC Room',
          subtitle: 'Air-Conditioned Comfort',
          shortDescription:
            'Clean air-conditioned guest room equipped with a television, telephone, standard bedding, and fresh towels for a restful stay in Sarkhej.',
          fullDescription:
            'Designed for travelers and visitors looking for cool, straightforward guest accommodation along NH 8C, Sarkhej. Each AC Room includes air conditioning, a television, an in-room telephone, standard bedding, and clean towels. Call or message us directly for room availability and tariffs.',
          highlights: [
            'Air-conditioned guest room',
            'Television & in-room telephone',
            'Standard bedding & fresh towels',
            'Availability & tariff confirmed on inquiry',
          ],
        },
        'non-ac-room': {
          name: 'Non-AC Room',
          subtitle: 'Simple & Practical Stay',
          shortDescription:
            'Neat, ventilated Non-AC guest accommodation featuring ceiling fan, television, telephone, standard bedding, and fresh towels.',
          fullDescription:
            'A practical option for guests seeking clean basic accommodation at Milan Complex, Sarkhej, Ahmedabad. Equipped with a ceiling fan, television, telephone, standard bedding, and towels. Contact Sabar Guesthouse directly on +91 84011 71148 for current availability.',
          highlights: [
            'Clean Non-AC ventilated room with fan',
            'Television & in-room telephone',
            'Standard bedding & fresh towels',
            'Direct inquiry via phone or WhatsApp',
          ],
        },
      },
    },
    amenities: {
      kicker: 'Verified Facilities',
      heading: 'Essential Guest Facilities',
      subtitle:
        'Sabar Guesthouse focuses on clean, practical essentials so you have a comfortable basic stay in Sarkhej, Ahmedabad.',
      items: {
        'ac-rooms': {
          title: 'AC Rooms',
          description: 'Climate-controlled air-conditioned rooms for a cool and comfortable rest.',
        },
        'non-ac-rooms': {
          title: 'Non-AC Rooms',
          description: 'Clean, naturally ventilated Non-AC rooms suited for simple everyday stays.',
        },
        television: {
          title: 'Television',
          description: 'In-room television sets provided across our guest accommodations.',
        },
        telephone: {
          title: 'Telephone',
          description: 'In-room telephone facility for convenient communication during your stay.',
        },
        'standard-bedding': {
          title: 'Standard Bedding',
          description: 'Neat beds prepared with standard mattresses, sheets, and pillows.',
        },
        towels: {
          title: 'Towels',
          description: 'Clean towels provided in guest rooms for your everyday convenience.',
        },
        'basic-accommodation': {
          title: 'Basic Guest Accommodation',
          description:
            'Straightforward, welcoming overnight accommodation located at Milan Complex, NH 8C, Sarkhej.',
        },
      },
    },
    gallery: {
      kicker: 'Photo Gallery',
      heading: 'Inside Sabar Guesthouse',
      filterAria: 'Filter photo gallery',
      filters: {
        All: 'All',
        Rooms: 'Rooms',
        'Interiors & Exterior': 'Interiors & Exterior',
      },
      openPhotoAria: 'Open in fullscreen gallery:',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      prevShort: 'Prev',
      nextShort: 'Next',
      closeLightboxAria: 'Close photo lightbox',
      items: {
        'gal-exterior': {
          title: 'Sabar Guesthouse Exterior',
          caption: 'Illuminated Sabar Guesthouse signage at Milan Complex, NH 8C, Sarkhej, Ahmedabad.',
        },
        'gal-reception-lounge': {
          title: 'Reception & Guest Lounge',
          caption: 'Welcoming Sabar Guesthouse reception desk and indoor lounge seating.',
        },
        'gal-ac-double-room': {
          title: 'AC Double Guest Room',
          caption: 'Air-conditioned double bed room with television, telephone, and standard bedding.',
        },
        'gal-non-ac-twin': {
          title: 'Twin-Bed Guest Room',
          caption: 'Clean twin-bed room prepared with crisp white sheets, pillows, and blankets.',
        },
        'gal-reception-desk': {
          title: 'Front Reception Desk',
          caption: 'Main front desk and floral welcome area inside Sabar Guesthouse.',
        },
        'gal-ac-twin-room': {
          title: 'Air-Conditioned Twin Room',
          caption: 'Bright air-conditioned twin room with split AC and neat standard bedding.',
        },
        'gal-reception-welcome': {
          title: 'Check-In & Reception Assistance',
          caption: 'Friendly front-desk staff ready to assist arriving guests at Sabar Guesthouse.',
        },
        'gal-multi-bed-room': {
          title: 'Triple-Bed Room with Telephone',
          caption: 'Spacious multi-bed guest accommodation equipped with bedside telephone and standard bedding.',
        },
        'gal-corridor': {
          title: 'Guest Floor Corridor',
          caption: 'Clean marble-floored corridor leading to guest rooms.',
        },
        'gal-ac-family-room': {
          title: 'AC Multi-Bed Guest Room',
          caption: 'Air-conditioned family guest room with split AC, bedside telephone, and clean bedding.',
        },
        'gal-reception-service': {
          title: 'Front Desk Telephone Support',
          caption: 'Direct reception desk telephone assistance for guest inquiries.',
        },
      },
    },
    location: {
      kicker: 'Location & Google Maps',
      heading: 'Conveniently Located at Milan Complex, NH 8C, Sarkhej',
      subtitle:
        'Find Sabar Guesthouse at Milan Complex, NH 8C, Sarkhej, Ahmedabad, Gujarat 382210 — rated 4.1/5 from 204 reviews on Google.',
      mapBadge: 'Milan Complex · NH 8C, Sarkhej',
      zoomInAria: 'Zoom in map',
      zoomOutAria: 'Zoom out map',
      resetMapAria: 'Reset map focus',
      interactivePinLabel: 'Sarkhej Highway Pin',
      openMaps: 'Open Google Profile',
      nearbyTitle: 'Sarkhej & NH 8C Landmarks',
      getDirectionsMaps: 'Open Google Maps Location',
      googleRatingLabel: '4.1/5 (204 Google Reviews)',
      hotelPinShort: 'Sabar Guesthouse',
      categories: {
        Guesthouse: 'Guesthouse',
        'Highway & Transit': 'Highway & Transit',
        'Local Area': 'Local Area',
      },
      landmarks: {
        'sabar-guesthouse': {
          name: 'Sabar Guesthouse',
          note: 'Milan Complex, NH 8C, Sarkhej, Ahmedabad, Gujarat 382210.',
        },
        'nh8c-sarkhej': {
          name: 'NH 8C (Sarkhej Highway)',
          note: 'Direct access along National Highway 8C in Sarkhej.',
        },
        'milan-complex': {
          name: 'Milan Complex, Sarkhej',
          note: 'Commercial complex address in Sarkhej, Ahmedabad 382210.',
        },
        'sarkhej-junction': {
          name: 'Sarkhej Highway Corridor (North)',
          note: 'Connects NH 8C toward SG Highway and western Ahmedabad.',
        },
        'ahmedabad-ring-road': {
          name: 'Sarkhej – Sanand Approach (South)',
          note: 'Road connectivity along NH 8C toward Sanand and South Ahmedabad.',
        },
      },
    },
    contact: {
      kicker: 'Contact & Inquiries',
      heading: 'Check Room Availability Directly',
      subtitle:
        'Call Sabar Guesthouse at +91 84011 71148 or message us on WhatsApp to confirm AC or Non-AC room availability.',
      whatsappBookingBtn: 'WhatsApp +91 84011 71148',
      callNowBtn: 'Call Now: +91 84011 71148',
      getDirectionsBtn: 'Open Google Maps & Reviews',
      phoneWhatsappLabel: 'Mobile & WhatsApp',
      googleRatingLabel: 'Google Rating',
      googleRatingValue: '4.1/5 (204 Reviews)',
      locationLabel: 'Address',
      locationValue: 'Milan Complex, NH 8C, Sarkhej, Ahmedabad, Gujarat 382210, India',
      formHeading: 'Send a Room Inquiry',
      formSubtitle:
        'Share your stay dates and room choice below to prepare a WhatsApp message for Sabar Guesthouse.',
      guestNameLabel: 'Guest Name *',
      guestNamePlaceholder: 'Your full name',
      phoneLabel: 'Mobile Number *',
      phonePlaceholder: '+91 84XXX XXXXX',
      checkInLabel: 'Check-in Date *',
      checkOutLabel: 'Check-out Date *',
      guestsLabel: 'Number of Guests',
      guestOptions: [
        { value: '1 Guest', label: '1 Guest' },
        { value: '2 Guests', label: '2 Guests' },
        { value: '3–4 Guests', label: '3–4 Guests' },
        { value: 'Group Inquiry', label: 'Group Inquiry' },
      ],
      roomPreferenceLabel: 'Room Category',
      messageLabel: 'Message / Details',
      messagePlaceholder: 'Mention AC or Non-AC preference or expected arrival time...',
      submitBtn: 'Prepare WhatsApp Inquiry',
      errors: {
        nameRequired: 'Please enter your full name.',
        phoneInvalid: 'Please enter a valid contact phone number.',
        datesRequired: 'Please select both check-in and check-out dates.',
        checkOutBeforeCheckIn: 'Check-out date cannot be earlier than check-in date.',
      },
      inquiryReadyTitle: 'Your Sabar Guesthouse WhatsApp Inquiry is Ready',
      sendViaWhatsApp: 'Send via WhatsApp',
      copyText: 'Copy Text',
      copiedText: 'Copied',
      inquiryGreeting: 'Hello Sabar Guesthouse (Sarkhej, Ahmedabad),',
      inquiryIntro: 'I would like to inquire about room availability:',
      inquiryFields: {
        guestName: 'Name',
        phone: 'Phone Number',
        checkIn: 'Check-in Date',
        checkOut: 'Check-out Date',
        guests: 'Guests',
        roomPreference: 'Room Type',
        message: 'Details',
      },
      inquiryClosing: 'Please confirm room availability and tariff. Thank you.',
      quickWhatsAppMsg:
        'Hello Sabar Guesthouse, I would like to inquire about AC or Non-AC room availability.',
    },
    footer: {
      tagline:
        'Basic guest accommodation at Milan Complex, NH 8C, Sarkhej, Ahmedabad with AC and Non-AC rooms, television, telephone, standard bedding, and towels.',
      address: 'Milan Complex, NH 8C, Sarkhej, Ahmedabad, Gujarat 382210, India',
      quickLinksTitle: 'Quick Links',
      connectTitle: 'Connect & Visit',
      whatsappContact: 'WhatsApp +91 84011 71148',
      callNowAction: 'Call Now',
      googleMapsLocation: 'Google Maps Profile',
      ratingSummary: 'Google Rating: 4.1/5 (204 Reviews)',
      rightsReserved: 'All rights reserved.',
      countryLine: 'Sarkhej, Ahmedabad, Gujarat 382210, India',
    },
    floatingWhatsApp: {
      label: 'WhatsApp Us',
      ariaLabel: 'Chat with Sabar Guesthouse on WhatsApp',
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      heading: 'Helpful Information Before Your Stay',
      subtitle:
        'Quick answers about Sabar Guesthouse’s location in Sarkhej, room options, verified facilities, and direct booking contact.',
      expandAll: 'Expand all',
      collapseAll: 'Collapse all',
      quickNavLabel: 'FAQ',
      stillHaveQuestions: 'Need room availability or directions to Sabar Guesthouse?',
      chatWhatsAppBtn: 'Ask on WhatsApp',
      items: [
        {
          id: 'faq-location',
          question: 'Where is Sabar Guesthouse located?',
          answer:
            'Sabar Guesthouse is located at Milan Complex, NH 8C, Sarkhej, Ahmedabad, Gujarat 382210, India. You can open our verified Google Business Profile and map location from the Location or Contact section.',
        },
        {
          id: 'faq-rooms',
          question: 'What room types are available at Sabar Guesthouse?',
          answer:
            'Sabar Guesthouse offers both AC Rooms and Non-AC Rooms. Please call +91 84011 71148 or message us on WhatsApp to confirm availability and current room rates.',
        },
        {
          id: 'faq-facilities',
          question: 'Which facilities are included in the rooms?',
          answer:
            'Verified guest facilities include AC and Non-AC rooms, Television, Telephone, Standard Bedding, Towels, and Basic Guest Accommodation.',
        },
        {
          id: 'faq-rating',
          question: 'What is Sabar Guesthouse’s Google rating?',
          answer:
            'Sabar Guesthouse holds a 4.1 out of 5 rating across 204 reviews on Google Business Profile.',
        },
        {
          id: 'faq-contact',
          question: 'How can I contact Sabar Guesthouse directly?',
          answer:
            'You can call or WhatsApp us directly on +91 84011 71148 for room inquiries and stay assistance.',
        },
      ],
    },
  },

  gu: {
    nav: {
      home: 'હોમ',
      about: 'વિશે',
      rooms: 'રૂમ્સ',
      amenities: 'સુવિધાઓ',
      gallery: 'ગેલેરી',
      location: 'લોકેશન',
      contact: 'સંપર્ક',
      brandSubline: 'AC અને Non-AC ગેસ્ટ રૂમ્સ',
      whatsappShort: 'WhatsApp',
      whatsappBooking: 'બુકિંગ માટે WhatsApp',
      callNow: 'હમણાં કૉલ કરો',
      directions: 'Google Maps પ્રોફાઇલ',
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
      cityLine: 'મિલન કોમ્પ્લેક્સ, NH 8C · સરખેજ, અમદાવાદ',
      tagline: 'NH 8C, સરખેજ પર સરળ અને આરામદાયક રોકાણ.',
      subtitle:
        'મિલન કોમ્પ્લેક્સ, સરખેજ, અમદાવાદ ખાતે AC અને Non-AC ગેસ્ટ રૂમ્સ — ટેલિવિઝન, ટેલિફોન, સ્ટાન્ડર્ડ બેડિંગ અને ટુવાલની સુવિધા સાથે.',
      ratingBadge: '4.1 / 5 Google રેટિંગ · 204 રિવ્યુ',
      exploreRooms: 'AC અને Non-AC રૂમ્સ જુઓ',
      callNowBtn: 'કૉલ કરો: +91 84011 71148',
      contactBook: 'પૂછપરછ અને બુકિંગ',
      scroll: 'નીચે જુઓ',
      scrollAria: 'ગેસ્ટહાઉસ વિશે વિભાગ પર જાઓ',
      imageAlt: 'મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ, અમદાવાદ ખાતે સાબર ગેસ્ટહાઉસનું બાહ્ય દૃશ્ય',
      defaultWhatsAppMsg:
        'નમસ્તે Sabar Guesthouse, હું AC અથવા Non-AC રૂમની ઉપલબ્ધતા વિશે પૂછપરછ કરવા માંગુ છું.',
    },
    about: {
      kicker: 'સાબર ગેસ્ટહાઉસ વિશે',
      heading: 'સરખેજ, અમદાવાદમાં સરળ અને સ્વચ્છ અતિથિ નિવાસ',
      para1:
        'અમદાવાદના સરખેજ વિસ્તારમાં NH 8C પર મિલન કોમ્પ્લેક્સ ખાતે આવેલું SABAR GUESTHOUSE પ્રવાસીઓ અને મુલાકાતીઓ માટે સ્વચ્છ અને વ્યવહારુ રોકાણ પૂરું પાડે છે.',
      para2:
        'અહીં મહેમાનો AC અને Non-AC રૂમ્સમાંથી પસંદગી કરી શકે છે, જેમાં સ્ટાન્ડર્ડ બેડિંગ, ટુવાલ, ટેલિવિઝન અને ટેલિફોન સુવિધા ઉપલબ્ધ છે — અને Google પર 204 રિવ્યુ સાથે 4.1/5 રેટિંગ ધરાવે છે.',
      imageAlt: 'સાબર ગેસ્ટહાઉસ, સરખેજ, અમદાવાદનું સ્વાગત રિસેપ્શન લાઉન્જ',
      imageCaption: 'રિસેપ્શન લાઉન્જ · મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ',
      pillars: [
        {
          title: 'AC અને Non-AC રૂમ્સ',
          text: 'તમારી જરૂરિયાત મુજબ AC અને Non-AC રૂમ્સનો વિકલ્પ ઉપલબ્ધ છે.',
        },
        {
          title: 'NH 8C સરખેજ લોકેશન',
          text: 'મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ, અમદાવાદ, ગુજરાત 382210.',
        },
        {
          title: 'જરૂરી રૂમ સુવિધાઓ',
          text: 'દરેક રૂમમાં ટેલિવિઝન, ટેલિફોન, સ્ટાન્ડર્ડ બેડિંગ અને ટુવાલની સુવિધા.',
        },
        {
          title: '4.1 / 5 Google રેટિંગ',
          text: 'Google બિઝનેસ પ્રોફાઇલ પર 204 રિવ્યુ દ્વારા 4.1/5 રેટિંગ.',
        },
      ],
    },
    rooms: {
      kicker: 'રૂમ્સ અને રોકાણ',
      heading: 'AC અને Non-AC ગેસ્ટ રૂમ્સ',
      intro:
        'સાબર ગેસ્ટહાઉસમાં AC અથવા Non-AC રૂમ પસંદ કરો. ઉપલબ્ધતા અને દરો માટે +91 84011 71148 પર કૉલ અથવા WhatsApp કરો.',
      viewRoom: 'વિગતો જુઓ',
      contactForPrice: 'પૂછપરછ કરો',
      stayHighlights: 'રૂમની સુવિધાઓ',
      enquireWhatsApp: 'WhatsApp પૂછપરછ',
      callNowBtn: 'હમણાં કૉલ કરો: +91 84011 71148',
      fillInquiryForm: 'પૂછપરછ ફોર્મ ભરો',
      closeModalAria: 'રૂમની વિગત બંધ કરો',
      viewDetailsAria: 'વિગતો જુઓ:',
      iconLabels: {
        ac: 'એર કન્ડીશનીંગ',
        fan: 'Non-AC વેન્ટિલેશન',
        tv: 'ટેલિવિઝન',
        phone: 'ટેલિફોન',
        bed: 'સ્ટાન્ડર્ડ બેડિંગ',
        towels: 'ટુવાલ',
      },
      items: {
        'ac-room': {
          name: 'AC રૂમ',
          subtitle: 'એર-કન્ડીશન્ડ આરામ',
          shortDescription:
            'સરખેજમાં શાંત રોકાણ માટે ટેલિવિઝન, ટેલિફોન, સ્ટાન્ડર્ડ બેડિંગ અને સ્વચ્છ ટુવાલ સાથેનો એર-કન્ડીશન્ડ રૂમ.',
          fullDescription:
            'NH 8C સરખેજ ખાતે ઠંડું અને સરળ અતિથિ રોકાણ ઇચ્છતા મુલાકાતીઓ માટે સુઘડ AC રૂમ. જેમાં એર કન્ડીશનર, ટેલિવિઝન, ટેલિફોન, સ્ટાન્ડર્ડ બેડિંગ અને સ્વચ્છ ટુવાલ સામેલ છે.',
          highlights: [
            'એર-કન્ડીશન્ડ ગેસ્ટ રૂમ',
            'ટેલિવિઝન અને ઇન-રૂમ ટેલિફોન',
            'સ્ટાન્ડર્ડ બેડિંગ અને સ્વચ્છ ટુવાલ',
            'ઉપલબ્ધતા અને દર માટે સીધો સંપર્ક',
          ],
        },
        'non-ac-room': {
          name: 'Non-AC રૂમ',
          subtitle: 'સરળ અને વ્યવહારુ રોકાણ',
          shortDescription:
            'સીલિંગ ફેન, ટેલિવિઝન, ટેલિફોન, સ્ટાન્ડર્ડ બેડિંગ અને ટુવાલ સાથે સ્વચ્છ અને હવા-ઉજાસવાળો Non-AC રૂમ.',
          fullDescription:
            'મિલન કોમ્પ્લેક્સ, સરખેજમાં સરળ અને સ્વચ્છ આવાસ માટે ઉપયોગી Non-AC રૂમ. સીલિંગ ફેન, ટેલિવિઝન, ટેલિફોન, સ્ટાન્ડર્ડ બેડિંગ અને ટુવાલ સાથે ઉપલબ્ધ.',
          highlights: [
            'ફેન સાથે સ્વચ્છ Non-AC રૂમ',
            'ટેલિવિઝન અને ઇન-રૂમ ટેલિફોન',
            'સ્ટાન્ડર્ડ બેડિંગ અને સ્વચ્છ ટુવાલ',
            'ફોન કે WhatsApp દ્વારા સીધી પૂછપરછ',
          ],
        },
      },
    },
    amenities: {
      kicker: 'ચકાસાયેલ સુવિધાઓ',
      heading: 'મહેમાનો માટે ઉપલબ્ધ સુવિધાઓ',
      subtitle:
        'સાબર ગેસ્ટહાઉસમાં સરખેજ, અમદાવાદ ખાતે સરળ અને આરામદાયક રોકાણ માટેની તમામ મૂળભૂત સુવિધાઓ ઉપલબ્ધ છે.',
      items: {
        'ac-rooms': {
          title: 'AC રૂમ્સ',
          description: 'ઠંડા અને આરામદાયક વિશ્રામ માટે એર-કન્ડીશન્ડ રૂમ્સ.',
        },
        'non-ac-rooms': {
          title: 'Non-AC રૂમ્સ',
          description: 'સાદા અને વ્યવહારુ રોકાણ માટે સ્વચ્છ અને હવા-ઉજાસવાળા Non-AC રૂમ્સ.',
        },
        television: {
          title: 'ટેલિવિઝન',
          description: 'મહેમાનોની સુવિધા માટે રૂમમાં ટેલિવિઝન ઉપલબ્ધ છે.',
        },
        telephone: {
          title: 'ટેલિફોન',
          description: 'રોકાણ દરમિયાન સરળ સંપર્ક માટે રૂમમાં ટેલિફોન સુવિધા.',
        },
        'standard-bedding': {
          title: 'સ્ટાન્ડર્ડ બેડિંગ',
          description: 'સ્વચ્છ ચાદરો અને તકિયા સાથે સુઘડ સ્ટાન્ડર્ડ બેડિંગ.',
        },
        towels: {
          title: 'ટુવાલ',
          description: 'મહેમાનોની દૈનિક સગવડ માટે સ્વચ્છ ટુવાલ આપવામાં આવે છે.',
        },
        'basic-accommodation': {
          title: 'મૂળભૂત અતિથિ નિવાસ',
          description:
            'મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ ખાતે સરળ અને આવકારદાયક રાત્રિ નિવાસ.',
        },
      },
    },
    gallery: {
      kicker: 'ફોટો ગેલેરી',
      heading: 'સાબર ગેસ્ટહાઉસની ઝલક',
      filterAria: 'ફોટો ગેલેરી ફિલ્ટર કરો',
      filters: {
        All: 'બધા',
        Rooms: 'રૂમ્સ',
        'Interiors & Exterior': 'ઇન્ટિરિયર અને બાહ્ય દૃશ્ય',
      },
      openPhotoAria: 'ફુલસ્ક્રીન ગેલેરીમાં ખોલો:',
      prevPhoto: 'પાછળનો ફોટો',
      nextPhoto: 'આગળનો ફોટો',
      prevShort: 'પાછળ',
      nextShort: 'આગળ',
      closeLightboxAria: 'ફોટો ગેલેરી બંધ કરો',
      items: {
        'gal-exterior': {
          title: 'સાબર ગેસ્ટહાઉસ બાહ્ય દૃશ્ય',
          caption: 'મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ, અમદાવાદ ખાતે સાબર ગેસ્ટહાઉસ.',
        },
        'gal-reception-lounge': {
          title: 'રિસેપ્શન અને ગેસ્ટ લાઉન્જ',
          caption: 'આવકારદાયક રિસેપ્શન ડેસ્ક અને ઇનડોર બેઠક વિસ્તાર.',
        },
        'gal-ac-double-room': {
          title: 'AC ડબલ ગેસ્ટ રૂમ',
          caption: 'ટેલિવિઝન, ટેલિફોન અને સ્ટાન્ડર્ડ બેડિંગ સાથે એર-કન્ડીશન્ડ ડબલ બેડ રૂમ.',
        },
        'gal-non-ac-twin': {
          title: 'ટ્વિન-બેડ ગેસ્ટ રૂમ',
          caption: 'સ્વચ્છ સફેદ ચાદરો, તકિયા અને ધાબળા સાથે સુઘડ ટ્વિન બેડ રૂમ.',
        },
        'gal-reception-desk': {
          title: 'ફ્રન્ટ રિસેપ્શન ડેસ્ક',
          caption: 'સાબર ગેસ્ટહાઉસનું મુખ્ય રિસેપ્શન ડેસ્ક અને સ્વાગત વિસ્તાર.',
        },
        'gal-ac-twin-room': {
          title: 'એર-કન્ડીશન્ડ ટ્વિન રૂમ',
          caption: 'સ્પ્લિટ AC અને સુઘડ સ્ટાન્ડર્ડ બેડિંગ સાથે ટ્વિન બેડ રૂમ.',
        },
        'gal-reception-welcome': {
          title: 'ચેક-ઇન અને રિસેપ્શન સહાય',
          caption: 'આવતા મહેમાનોની સહાય માટે તૈયાર ફ્રન્ટ-ડેસ્ક સ્ટાફ.',
        },
        'gal-multi-bed-room': {
          title: 'ટેલિફોન સાથે મલ્ટી-બેડ રૂમ',
          caption: 'બેડસાઇડ ટેલિફોન અને સ્ટાન્ડર્ડ બેડિંગ સાથે વિશાળ ત્રણ બેડનો રૂમ.',
        },
        'gal-corridor': {
          title: 'ગેસ્ટ ફ્લોર કોરિડોર',
          caption: 'ગેસ્ટ રૂમ્સ તરફ જતો સ્વચ્છ માર્બલ ફ્લોર કોરિડોર.',
        },
        'gal-ac-family-room': {
          title: 'AC ફેમિલી ગેસ્ટ રૂમ',
          caption: 'સ્પ્લિટ AC, બેડસાઇડ ટેલિફોન અને સ્વચ્છ બેડિંગ સાથે ફેમિલી રૂમ.',
        },
        'gal-reception-service': {
          title: 'ફ્રન્ટ ડેસ્ક ટેલિફોન સહાય',
          caption: 'મહેમાનોની પૂછપરછ માટે સીધી રિસેપ્શન ટેલિફોન સુવિધા.',
        },
      },
    },
    location: {
      kicker: 'લોકેશન અને Google Maps',
      heading: 'મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ ખાતે સરળ સ્થાન',
      subtitle:
        'સાબર ગેસ્ટહાઉસ મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ, અમદાવાદ, ગુજરાત 382210 ખાતે આવેલું છે — Google પર 204 રિવ્યુમાં 4.1/5 રેટિંગ.',
      mapBadge: 'મિલન કોમ્પ્લેક્સ · NH 8C, સરખેજ',
      zoomInAria: 'નકશો ઝૂમ ઇન કરો',
      zoomOutAria: 'નકશો ઝૂમ આઉટ કરો',
      resetMapAria: 'નકશો રીસેટ કરો',
      interactivePinLabel: 'સરખેજ હાઇવે પિન',
      openMaps: 'Google પ્રોફાઇલ ખોલો',
      nearbyTitle: 'સરખેજ અને NH 8C લેન્ડમાર્ક્સ',
      getDirectionsMaps: 'Google Maps લોકેશન ખોલો',
      googleRatingLabel: '4.1/5 (204 Google રિવ્યુ)',
      hotelPinShort: 'સાબર ગેસ્ટહાઉસ',
      categories: {
        Guesthouse: 'ગેસ્ટહાઉસ',
        'Highway & Transit': 'હાઇવે અને માર્ગ',
        'Local Area': 'વિસ્તાર',
      },
      landmarks: {
        'sabar-guesthouse': {
          name: 'સાબર ગેસ્ટહાઉસ',
          note: 'મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ, અમદાવાદ, ગુજરાત 382210.',
        },
        'nh8c-sarkhej': {
          name: 'NH 8C (સરખેજ હાઇવે)',
          note: 'સરખેજમાં નેશનલ હાઇવે 8C પર સીધી પહોંચ.',
        },
        'milan-complex': {
          name: 'મિલન કોમ્પ્લેક્સ, સરખેજ',
          note: 'સરખેજ, અમદાવાદ 382210 માં કોમર્શિયલ કોમ્પ્લેક્સ સરનામું.',
        },
        'sarkhej-junction': {
          name: 'સરખેજ હાઇવે કોરિડોર (ઉત્તર)',
          note: 'NH 8C થી SG હાઇવે અને પશ્ચિમ અમદાવાદ તરફ જોડાણ.',
        },
        'ahmedabad-ring-road': {
          name: 'સરખેજ – સાણંદ માર્ગ (દક્ષિણ)',
          note: 'NH 8C દ્વારા સાણંદ અને દક્ષિણ અમદાવાદ તરફ સરળ રસ્તો.',
        },
      },
    },
    contact: {
      kicker: 'સંપર્ક અને પૂછપરછ',
      heading: 'રૂમની ઉપલબ્ધતા સીધી તપાસો',
      subtitle:
        'AC અથવા Non-AC રૂમની ઉપલબ્ધતા માટે સાબર ગેસ્ટહાઉસને +91 84011 71148 પર કૉલ અથવા WhatsApp કરો.',
      whatsappBookingBtn: 'WhatsApp +91 84011 71148',
      callNowBtn: 'હમણાં કૉલ કરો: +91 84011 71148',
      getDirectionsBtn: 'Google Maps અને રિવ્યુ ખોલો',
      phoneWhatsappLabel: 'મોબાઇલ અને WhatsApp',
      googleRatingLabel: 'Google રેટિંગ',
      googleRatingValue: '4.1/5 (204 રિવ્યુ)',
      locationLabel: 'સરનામું',
      locationValue: 'મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ, અમદાવાદ, ગુજરાત 382210, ભારત',
      formHeading: 'રૂમ પૂછપરછ મોકલો',
      formSubtitle:
        'સાબર ગેસ્ટહાઉસ માટે WhatsApp સંદેશ તૈયાર કરવા નીચે તમારી તારીખ અને રૂમની પસંદગી ભરો.',
      guestNameLabel: 'મહેમાનનું નામ *',
      guestNamePlaceholder: 'તમારું પૂરું નામ',
      phoneLabel: 'મોબાઇલ નંબર *',
      phonePlaceholder: '+91 84XXX XXXXX',
      checkInLabel: 'ચેક-ઇન તારીખ *',
      checkOutLabel: 'ચેક-આઉટ તારીખ *',
      guestsLabel: 'મહેમાનોની સંખ્યા',
      guestOptions: [
        { value: '1 મહેમાન', label: '1 મહેમાન' },
        { value: '2 મહેમાનો', label: '2 મહેમાનો' },
        { value: '3–4 મહેમાનો', label: '3–4 મહેમાનો' },
        { value: 'ગ્રુપ પૂછપરછ', label: 'ગ્રુપ પૂછપરછ' },
      ],
      roomPreferenceLabel: 'રૂમનો પ્રકાર',
      messageLabel: 'સંદેશ / વિગતો',
      messagePlaceholder: 'AC કે Non-AC રૂમની પસંદગી અથવા આગમન સમય લખો...',
      submitBtn: 'WhatsApp પૂછપરછ તૈયાર કરો',
      errors: {
        nameRequired: 'કૃપા કરીને તમારું પૂરું નામ દાખલ કરો.',
        phoneInvalid: 'કૃપા કરીને માન્ય સંપર્ક ફોન નંબર દાખલ કરો.',
        datesRequired: 'કૃપા કરીને ચેક-ઇન અને ચેક-આઉટ બંને તારીખો પસંદ કરો.',
        checkOutBeforeCheckIn: 'ચેક-આઉટ તારીખ ચેક-ઇન તારીખથી પહેલાંની ન હોઈ શકે.',
      },
      inquiryReadyTitle: 'તમારો Sabar Guesthouse WhatsApp સંદેશ તૈયાર છે',
      sendViaWhatsApp: 'WhatsApp દ્વારા મોકલો',
      copyText: 'ટેક્સ્ટ કૉપિ કરો',
      copiedText: 'કૉપિ થઈ ગયું',
      inquiryGreeting: 'નમસ્તે Sabar Guesthouse (સરખેજ, અમદાવાદ),',
      inquiryIntro: 'હું રૂમની ઉપલબ્ધતા વિશે પૂછપરછ કરવા માંગુ છું:',
      inquiryFields: {
        guestName: 'નામ',
        phone: 'ફોન નંબર',
        checkIn: 'ચેક-ઇન તારીખ',
        checkOut: 'ચેક-આઉટ તારીખ',
        guests: 'મહેમાનો',
        roomPreference: 'રૂમ પ્રકાર',
        message: 'વિગતો',
      },
      inquiryClosing: 'કૃપા કરીને રૂમ ઉપલબ્ધતા અને ભાડાની વિગત જણાવશો. આભાર.',
      quickWhatsAppMsg:
        'નમસ્તે Sabar Guesthouse, હું AC અથવા Non-AC રૂમની ઉપલબ્ધતા વિશે પૂછપરછ કરવા માંગુ છું.',
    },
    footer: {
      tagline:
        'મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ, અમદાવાદ ખાતે AC અને Non-AC રૂમ્સ, ટેલિવિઝન, ટેલિફોન, સ્ટાન્ડર્ડ બેડિંગ અને ટુવાલ સાથે મૂળભૂત અતિથિ નિવાસ.',
      address: 'મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ, અમદાવાદ, ગુજરાત 382210, ભારત',
      quickLinksTitle: 'ઝડપી લિંક્સ',
      connectTitle: 'સંપર્ક અને મુલાકાત',
      whatsappContact: 'WhatsApp +91 84011 71148',
      callNowAction: 'હમણાં કૉલ કરો',
      googleMapsLocation: 'Google Maps પ્રોફાઇલ',
      ratingSummary: 'Google રેટિંગ: 4.1/5 (204 રિવ્યુ)',
      rightsReserved: 'સર્વ હકો સુરક્ષિત.',
      countryLine: 'સરખેજ, અમદાવાદ, ગુજરાત 382210, ભારત',
    },
    floatingWhatsApp: {
      label: 'WhatsApp કરો',
      ariaLabel: 'Sabar Guesthouse સાથે WhatsApp પર વાત કરો',
    },
    faq: {
      kicker: 'વારંવાર પૂછાતા પ્રશ્નો',
      heading: 'રોકાણ પહેલાં ઉપયોગી માહિતી',
      subtitle:
        'સાબર ગેસ્ટહાઉસનું સરનામું, AC/Non-AC રૂમ વિકલ્પો, સુવિધાઓ અને સીધા સંપર્ક નંબર વિશે માહિતી.',
      expandAll: 'બધા ખોલો',
      collapseAll: 'બધા બંધ કરો',
      quickNavLabel: 'પ્રશ્નો (FAQ)',
      stillHaveQuestions: 'રૂમ ઉપલબ્ધતા કે રસ્તાની માહિતી જોઈએ છે?',
      chatWhatsAppBtn: 'WhatsApp પર પૂછો',
      items: [
        {
          id: 'faq-location',
          question: 'સાબર ગેસ્ટહાઉસ ક્યાં આવેલું છે?',
          answer:
            'સાબર ગેસ્ટહાઉસ મિલન કોમ્પ્લેક્સ, NH 8C, સરખેજ, અમદાવાદ, ગુજરાત 382210 ખાતે આવેલું છે. લોકેશન અથવા સંપર્ક વિભાગમાંથી Google Maps દિશા જોઈ શકાય છે.',
        },
        {
          id: 'faq-rooms',
          question: 'સાબર ગેસ્ટહાઉસમાં કયા પ્રકારના રૂમ્સ ઉપલબ્ધ છે?',
          answer:
            'અહીં AC રૂમ્સ અને Non-AC રૂમ્સ બંને ઉપલબ્ધ છે. ઉપલબ્ધતા અને દરો માટે +91 84011 71148 પર કૉલ અથવા WhatsApp કરો.',
        },
        {
          id: 'faq-facilities',
          question: 'રૂમમાં કઈ કઈ સુવિધાઓ ઉપલબ્ધ છે?',
          answer:
            'ચકાસાયેલ સુવિધાઓમાં AC રૂમ્સ, Non-AC રૂમ્સ, ટેલિવિઝન, ટેલિફોન, સ્ટાન્ડર્ડ બેડિંગ, ટુવાલ અને મૂળભૂત અતિથિ નિવાસ સામેલ છે.',
        },
        {
          id: 'faq-rating',
          question: 'સાબર ગેસ્ટહાઉસનું Google રેટિંગ શું છે?',
          answer:
            'સાબર ગેસ્ટહાઉસ Google બિઝનેસ પ્રોફાઇલ પર 204 રિવ્યુમાં 4.1/5 રેટિંગ ધરાવે છે.',
        },
        {
          id: 'faq-contact',
          question: 'સીધો સંપર્ક કેવી રીતે કરી શકાય?',
          answer:
            'રૂમ પૂછપરછ અને સહાય માટે તમે +91 84011 71148 પર સીધો કૉલ અથવા WhatsApp કરી શકો છો.',
        },
      ],
    },
  },

  hi: {
    nav: {
      home: 'होम',
      about: 'परिचय',
      rooms: 'रूम्स',
      amenities: 'सुविधाएँ',
      gallery: 'गैलरी',
      location: 'लोकेशन',
      contact: 'संपर्क',
      brandSubline: 'AC और Non-AC गेस्ट रूम्स',
      whatsappShort: 'WhatsApp',
      whatsappBooking: 'बुकिंग के लिए WhatsApp',
      callNow: 'अभी कॉल करें',
      directions: 'Google Maps प्रोफ़ाइल',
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
      cityLine: 'मिलन कॉम्प्लेक्स, NH 8C · सरखेज, अहमदाबाद',
      tagline: 'NH 8C, सरखेज पर सरल और आरामदायक ठहराव।',
      subtitle:
        'मिलन कॉम्प्लेक्स, सरखेज, अहमदाबाद में AC और Non-AC कमरे — टेलीविज़न, टेलीफ़ोन, स्टैंडर्ड बेडिंग और तौलिये की सुविधा के साथ।',
      ratingBadge: '4.1 / 5 Google रेटिंग · 204 समीक्षाएँ',
      exploreRooms: 'AC और Non-AC कमरे देखें',
      callNowBtn: 'कॉल करें: +91 84011 71148',
      contactBook: 'पूछताछ और बुकिंग',
      scroll: 'नीचे स्क्रॉल करें',
      scrollAria: 'गेस्टहाउस परिचय अनुभाग पर जाएँ',
      imageAlt: 'मिलन कॉम्प्लेक्स, NH 8C, सरखेज, अहमदाबाद में साबर गेस्टहाउस का बाहरी दृश्य',
      defaultWhatsAppMsg:
        'नमस्ते Sabar Guesthouse, मैं AC या Non-AC कमरे की उपलब्धता के बारे में जानकारी लेना चाहता/चाहती हूँ।',
    },
    about: {
      kicker: 'साबर गेस्टहाउस के बारे में',
      heading: 'सरखेज, अहमदाबाद में सरल और स्वच्छ अतिथि आवास',
      para1:
        'अहमदाबाद के सरखेज क्षेत्र में NH 8C पर मिलन कॉम्प्लेक्स स्थित SABAR GUESTHOUSE यात्रियों और आगंतुकों के लिए स्वच्छ, व्यावहारिक और आरामदायक ठहराव प्रदान करता है।',
      para2:
        'अतिथि अपनी आवश्यकता अनुसार AC या Non-AC कमरे चुन सकते हैं, जिनमें स्टैंडर्ड बेडिंग, तौलिये, टेलीविज़न और टेलीफ़ोन की सुविधा शामिल है — और Google पर 204 समीक्षाओं के साथ 4.1/5 की रेटिंग प्राप्त है।',
      imageAlt: 'साबर गेस्टहाउस, सरखेज, अहमदाबाद का स्वागत रिसेप्शन लाउंज',
      imageCaption: 'रिसेप्शन लाउंज · मिलन कॉम्प्लेक्स, NH 8C, सरखेज',
      pillars: [
        {
          title: 'AC और Non-AC कमरे',
          text: 'अपनी आवश्यकता अनुसार AC और Non-AC कमरों का चयन करें।',
        },
        {
          title: 'NH 8C सरखेज लोकेशन',
          text: 'मिलन कॉम्प्लेक्स, NH 8C, सरखेज, अहमदाबाद, गुजरात 382210।',
        },
        {
          title: 'आवश्यक कक्ष सुविधाएँ',
          text: 'कमरों में टेलीविज़न, टेलीफ़ोन, स्टैंडर्ड बेडिंग और तौलिये उपलब्ध हैं।',
        },
        {
          title: '4.1 / 5 Google रेटिंग',
          text: 'Google बिज़नेस प्रोफ़ाइल पर 204 समीक्षाओं में 4.1/5 की रेटिंग।',
        },
      ],
    },
    rooms: {
      kicker: 'कमरे और ठहराव',
      heading: 'AC और Non-AC गेस्ट रूम्स',
      intro:
        'साबर गेस्टहाउस में AC या Non-AC कमरे चुनें। उपलब्धता और दरों के लिए +91 84011 71148 पर कॉल या WhatsApp करें।',
      viewRoom: 'विवरण देखें',
      contactForPrice: 'पूछताछ करें',
      stayHighlights: 'कमरे की विशेषताएँ',
      enquireWhatsApp: 'WhatsApp पूछताछ',
      callNowBtn: 'अभी कॉल करें: +91 84011 71148',
      fillInquiryForm: 'पूछताछ फ़ॉर्म भरें',
      closeModalAria: 'कमरे का विवरण बंद करें',
      viewDetailsAria: 'विवरण देखें:',
      iconLabels: {
        ac: 'एयर कंडीशनिंग',
        fan: 'Non-AC वेंटिलेशन',
        tv: 'टेलीविज़न',
        phone: 'टेलीफ़ोन',
        bed: 'स्टैंडर्ड बेडिंग',
        towels: 'तौलिये',
      },
      items: {
        'ac-room': {
          name: 'AC रूम',
          subtitle: 'एयर-कंडीशन्ड आराम',
          shortDescription:
            'सरखेज में शांत ठहराव के लिए टेलीविज़न, टेलीफ़ोन, स्टैंडर्ड बेडिंग और स्वच्छ तौलिये सहित एयर-कंडीशन्ड कमरा।',
          fullDescription:
            'NH 8C सरखेज पर ठंडा और सरल ठहराव चाहने वाले यात्रियों के लिए स्वच्छ AC कमरा। इसमें एयर कंडीशनिंग, टेलीविज़न, टेलीफ़ोन, स्टैंडर्ड बेडिंग और तौलिये उपलब्ध हैं।',
          highlights: [
            'एयर-कंडीशन्ड गेस्ट रूम',
            'टेलीविज़न और इन-रूम टेलीफ़ोन',
            'स्टैंडर्ड बेडिंग और स्वच्छ तौलिये',
            'उपलब्धता और दर के लिए सीधा संपर्क',
          ],
        },
        'non-ac-room': {
          name: 'Non-AC रूम',
          subtitle: 'सरल और व्यावहारिक ठहराव',
          shortDescription:
            'सीलिंग फैन, टेलीविज़न, टेलीफ़ोन, स्टैंडर्ड बेडिंग और तौलिये के साथ स्वच्छ और हवादार Non-AC कमरा।',
          fullDescription:
            'मिलन कॉम्प्लेक्स, सरखेज में सरल और स्वच्छ आवास चाहने वाले मेहमानों के लिए व्यावहारिक Non-AC कमरा। सीलिंग फैन, टेलीविज़न, टेलीफ़ोन, स्टैंडर्ड बेडिंग और तौलिये उपलब्ध।',
          highlights: [
            'फैन सहित स्वच्छ Non-AC कमरा',
            'टेलीविज़न और इन-रूम टेलीफ़ोन',
            'स्टैंडर्ड बेडिंग और स्वच्छ तौलिये',
            'फ़ोन या WhatsApp द्वारा सीधी पूछताछ',
          ],
        },
      },
    },
    amenities: {
      kicker: 'सत्यापित सुविधाएँ',
      heading: 'अतिथियों के लिए आवश्यक सुविधाएँ',
      subtitle:
        'साबर गेस्टहाउस सरखेज, अहमदाबाद में स्वच्छ और व्यावहारिक ठहराव के लिए आवश्यक सुविधाएँ प्रदान करता है।',
      items: {
        'ac-rooms': {
          title: 'AC कमरे',
          description: 'ठंडे और आरामदायक विश्राम के लिए एयर-कंडीशन्ड कमरे।',
        },
        'non-ac-rooms': {
          title: 'Non-AC कमरे',
          description: 'सरल दैनिक ठहराव के लिए स्वच्छ और हवादार Non-AC कमरे।',
        },
        television: {
          title: 'टेलीविज़न',
          description: 'अतिथियों के कमरों में टेलीविज़न की सुविधा उपलब्ध है।',
        },
        telephone: {
          title: 'टेलीफ़ोन',
          description: 'ठहराव के दौरान सुगम संवाद के लिए इन-रूम टेलीफ़ोन सुविधा।',
        },
        'standard-bedding': {
          title: 'स्टैंडर्ड बेडिंग',
          description: 'स्वच्छ चादरों और तकियों के साथ व्यवस्थित स्टैंडर्ड बेडिंग।',
        },
        towels: {
          title: 'तौलिये',
          description: 'अतिथियों की दैनिक सुविधा के लिए कमरों में स्वच्छ तौलिये।',
        },
        'basic-accommodation': {
          title: 'बुनियादी अतिथि आवास',
          description:
            'मिलन कॉम्प्लेक्स, NH 8C, सरखेज में सरल और स्वागतपूर्ण रात्रि ठहराव।',
        },
      },
    },
    gallery: {
      kicker: 'फ़ोटो गैलरी',
      heading: 'साबर गेस्टहाउस की झलक',
      filterAria: 'फ़ोटो गैलरी फ़िल्टर करें',
      filters: {
        All: 'सभी',
        Rooms: 'कमरे',
        'Interiors & Exterior': 'इंटीरियर और बाहरी दृश्य',
      },
      openPhotoAria: 'फ़ुलस्क्रीन गैलरी में खोलें:',
      prevPhoto: 'पिछली तस्वीर',
      nextPhoto: 'अगली तस्वीर',
      prevShort: 'पिछला',
      nextShort: 'अगला',
      closeLightboxAria: 'फ़ोटो गैलरी बंद करें',
      items: {
        'gal-exterior': {
          title: 'साबर गेस्टहाउस बाहरी दृश्य',
          caption: 'मिलन कॉम्प्लेक्स, NH 8C, सरखेज, अहमदाबाद स्थित साबर गेस्टहाउस।',
        },
        'gal-reception-lounge': {
          title: 'रिसेप्शन और गेस्ट लाउंज',
          caption: 'स्वागतपूर्ण रिसेप्शन डेस्क और इनडोर बैठक क्षेत्र।',
        },
        'gal-ac-double-room': {
          title: 'AC डबल गेस्ट रूम',
          caption: 'टेलीविज़न, टेलीफ़ोन और स्टैंडर्ड बेडिंग सहित एयर-कंडीशन्ड डबल बेड कमरा।',
        },
        'gal-non-ac-twin': {
          title: 'ट्विन-बेड गेस्ट रूम',
          caption: 'साफ़ सफ़ेद चादरों, तकियों और कंबल के साथ सुव्यवस्थित ट्विन बेड कमरा।',
        },
        'gal-reception-desk': {
          title: 'फ़्रंट रिसेप्शन डेस्क',
          caption: 'साबर गेस्टहाउस का मुख्य रिसेप्शन डेस्क और स्वागत क्षेत्र।',
        },
        'gal-ac-twin-room': {
          title: 'एयर-कंडीशन्ड ट्विन रूम',
          caption: 'स्प्लिट AC और स्वच्छ स्टैंडर्ड बेडिंग वाला ट्विन-बेड कमरा।',
        },
        'gal-reception-welcome': {
          title: 'चेक-इन एवं रिसेप्शन सहायता',
          caption: 'आने वाले अतिथियों की सहायता के लिए तत्पर फ़्रंट-डेस्क स्टाफ़।',
        },
        'gal-multi-bed-room': {
          title: 'टेलीफ़ोन सहित मल्टी-बेड रूम',
          caption: 'बेडसाइड टेलीफ़ोन और स्टैंडर्ड बेडिंग वाला विशाल तीन-बेड कमरा।',
        },
        'gal-corridor': {
          title: 'गेस्ट फ़्लोर कॉरिडोर',
          caption: 'अतिथि कमरों की ओर जाने वाला स्वच्छ मार्बल गलियारा।',
        },
        'gal-ac-family-room': {
          title: 'AC फ़ैमिली गेस्ट रूम',
          caption: 'स्प्लिट AC, बेडसाइड टेलीफ़ोन और साफ़ बेडिंग सहित फ़ैमिली कमरा।',
        },
        'gal-reception-service': {
          title: 'फ़्रंट डेस्क टेलीफ़ोन सहायता',
          caption: 'अतिथियों की पूछताछ के लिए रिसेप्शन डेस्क टेलीफ़ोन सेवा।',
        },
      },
    },
    location: {
      kicker: 'लोकेशन और Google Maps',
      heading: 'मिलन कॉम्प्लेक्स, NH 8C, सरखेज पर सुविधाजनक स्थान',
      subtitle:
        'साबर गेस्टहाउस मिलन कॉम्प्लेक्स, NH 8C, सरखेज, अहमदाबाद, गुजरात 382210 में स्थित है — Google पर 204 समीक्षाओं में 4.1/5 रेटिंग।',
      mapBadge: 'मिलन कॉम्प्लेक्स · NH 8C, सरखेज',
      zoomInAria: 'मैप ज़ूम इन करें',
      zoomOutAria: 'मैप ज़ूम आउट करें',
      resetMapAria: 'मैप रीसेट करें',
      interactivePinLabel: 'सरखेज हाईवे पिन',
      openMaps: 'Google प्रोफ़ाइल खोलें',
      nearbyTitle: 'सरखेज और NH 8C प्रमुख बिंदु',
      getDirectionsMaps: 'Google Maps लोकेशन खोलें',
      googleRatingLabel: '4.1/5 (204 Google समीक्षाएँ)',
      hotelPinShort: 'साबर गेस्टहाउस',
      categories: {
        Guesthouse: 'गेस्टहाउस',
        'Highway & Transit': 'हाईवे और मार्ग',
        'Local Area': 'स्थानीय क्षेत्र',
      },
      landmarks: {
        'sabar-guesthouse': {
          name: 'साबर गेस्टहाउस',
          note: 'मिलन कॉम्प्लेक्स, NH 8C, सरखेज, अहमदाबाद, गुजरात 382210।',
        },
        'nh8c-sarkhej': {
          name: 'NH 8C (सरखेज हाईवे)',
          note: 'सरखेज में नेशनल हाईवे 8C से सीधी पहुँच।',
        },
        'milan-complex': {
          name: 'मिलन कॉम्प्लेक्स, सरखेज',
          note: 'सरखेज, अहमदाबाद 382210 में व्यावसायिक कॉम्प्लेक्स।',
        },
        'sarkhej-junction': {
          name: 'सरखेज हाईवे कॉरिडोर (उत्तर)',
          note: 'NH 8C से SG हाईवे और पश्चिमी अहमदाबाद की ओर संपर्क।',
        },
        'ahmedabad-ring-road': {
          name: 'सरखेज – साणंद मार्ग (दक्षिण)',
          note: 'NH 8C से साणंद और दक्षिण अहमदाबाद की ओर आसान मार्ग।',
        },
      },
    },
    contact: {
      kicker: 'संपर्क और पूछताछ',
      heading: 'कमरे की उपलब्धता सीधे जानें',
      subtitle:
        'AC या Non-AC कमरे की उपलब्धता की पुष्टि के लिए साबर गेस्टहाउस को +91 84011 71148 पर कॉल या WhatsApp करें।',
      whatsappBookingBtn: 'WhatsApp +91 84011 71148',
      callNowBtn: 'अभी कॉल करें: +91 84011 71148',
      getDirectionsBtn: 'Google Maps और समीक्षाएँ खोलें',
      phoneWhatsappLabel: 'मोबाइल और WhatsApp',
      googleRatingLabel: 'Google रेटिंग',
      googleRatingValue: '4.1/5 (204 समीक्षाएँ)',
      locationLabel: 'पता',
      locationValue: 'मिलन कॉम्प्लेक्स, NH 8C, सरखेज, अहमदाबाद, गुजरात 382210, भारत',
      formHeading: 'कमरे की पूछताछ भेजें',
      formSubtitle:
        'साबर गेस्टहाउस के लिए फ़ॉर्मेट किया गया WhatsApp संदेश तैयार करने हेतु नीचे विवरण भरें।',
      guestNameLabel: 'अतिथि का नाम *',
      guestNamePlaceholder: 'आपका पूरा नाम',
      phoneLabel: 'मोबाइल नंबर *',
      phonePlaceholder: '+91 84XXX XXXXX',
      checkInLabel: 'चेक-इन तिथि *',
      checkOutLabel: 'चेक-आउट तिथि *',
      guestsLabel: 'अतिथियों की संख्या',
      guestOptions: [
        { value: '1 अतिथि', label: '1 अतिथि' },
        { value: '2 अतिथि', label: '2 अतिथि' },
        { value: '3–4 अतिथि', label: '3–4 अतिथि' },
        { value: 'ग्रुप पूछताछ', label: 'ग्रुप पूछताछ' },
      ],
      roomPreferenceLabel: 'कमरे का प्रकार',
      messageLabel: 'संदेश / विवरण',
      messagePlaceholder: 'AC या Non-AC कमरे की पसंद या आगमन समय लिखें...',
      submitBtn: 'WhatsApp पूछताछ तैयार करें',
      errors: {
        nameRequired: 'कृपया अपना पूरा नाम दर्ज करें।',
        phoneInvalid: 'कृपया एक मान्य संपर्क फ़ोन नंबर दर्ज करें।',
        datesRequired: 'कृपया चेक-इन और चेक-आउट दोनों तिथियाँ चुनें।',
        checkOutBeforeCheckIn: 'चेक-आउट तिथि चेक-इन तिथि से पहले नहीं हो सकती।',
      },
      inquiryReadyTitle: 'आपका Sabar Guesthouse WhatsApp संदेश तैयार है',
      sendViaWhatsApp: 'WhatsApp से भेजें',
      copyText: 'टेक्स्ट कॉपी करें',
      copiedText: 'कॉपी हो गया',
      inquiryGreeting: 'नमस्ते Sabar Guesthouse (सरखेज, अहमदाबाद),',
      inquiryIntro: 'मैं कमरे की उपलब्धता के बारे में पूछताछ करना चाहता/चाहती हूँ:',
      inquiryFields: {
        guestName: 'नाम',
        phone: 'फ़ोन नंबर',
        checkIn: 'चेक-इन तिथि',
        checkOut: 'चेक-आउट तिथि',
        guests: 'अतिथि',
        roomPreference: 'कमरा प्रकार',
        message: 'विवरण',
      },
      inquiryClosing: 'कृपया कमरे की उपलब्धता और दर की पुष्टि करें। धन्यवाद।',
      quickWhatsAppMsg:
        'नमस्ते Sabar Guesthouse, मैं AC या Non-AC कमरे की उपलब्धता के बारे में जानकारी लेना चाहता/चाहती हूँ।',
    },
    footer: {
      tagline:
        'मिलन कॉम्प्लेक्स, NH 8C, सरखेज, अहमदाबाद में AC और Non-AC कमरे, टेलीविज़न, टेलीफ़ोन, स्टैंडर्ड बेडिंग और तौलिये सहित सरल अतिथि आवास।',
      address: 'मिलन कॉम्प्लेक्स, NH 8C, सरखेज, अहमदाबाद, गुजरात 382210, भारत',
      quickLinksTitle: 'त्वरित लिंक',
      connectTitle: 'संपर्क और पता',
      whatsappContact: 'WhatsApp +91 84011 71148',
      callNowAction: 'अभी कॉल करें',
      googleMapsLocation: 'Google Maps प्रोफ़ाइल',
      ratingSummary: 'Google रेटिंग: 4.1/5 (204 समीक्षाएँ)',
      rightsReserved: 'सर्वाधिकार सुरक्षित।',
      countryLine: 'सरखेज, अहमदाबाद, गुजरात 382210, भारत',
    },
    floatingWhatsApp: {
      label: 'WhatsApp करें',
      ariaLabel: 'Sabar Guesthouse से WhatsApp पर चैट करें',
    },
    faq: {
      kicker: 'अक्सर पूछे जाने वाले प्रश्न',
      heading: 'आगमन से पहले उपयोगी जानकारी',
      subtitle:
        'साबर गेस्टहाउस का पता, AC/Non-AC कमरे, सत्यापित सुविधाएँ और सीधे संपर्क नंबर से जुड़े त्वरित उत्तर।',
      expandAll: 'सभी खोलें',
      collapseAll: 'सभी बंद करें',
      quickNavLabel: 'सवाल-जवाब (FAQ)',
      stillHaveQuestions: 'कमरे की उपलब्धता या लोकेशन के बारे में पूछना चाहते हैं?',
      chatWhatsAppBtn: 'WhatsApp पर पूछें',
      items: [
        {
          id: 'faq-location',
          question: 'साबर गेस्टहाउस कहाँ स्थित है?',
          answer:
            'साबर गेस्टहाउस मिलन कॉम्प्लेक्स, NH 8C, सरखेज, अहमदाबाद, गुजरात 382210, भारत में स्थित है। आप लोकेशन या संपर्क अनुभाग से Google Maps देख सकते हैं।',
        },
        {
          id: 'faq-rooms',
          question: 'साबर गेस्टहाउस में कौन-से कमरे उपलब्ध हैं?',
          answer:
            'यहाँ AC रूम और Non-AC रूम दोनों उपलब्ध हैं। वर्तमान उपलब्धता और दरों के लिए +91 84011 71148 पर कॉल या WhatsApp करें।',
        },
        {
          id: 'faq-facilities',
          question: 'अतिथियों के लिए कौन-सी सुविधाएँ उपलब्ध हैं?',
          answer:
            'सत्यापित सुविधाओं में AC रूम, Non-AC रूम, टेलीविज़न, टेलीफ़ोन, स्टैंडर्ड बेडिंग, तौलिये और बुनियादी अतिथि आवास शामिल हैं।',
        },
        {
          id: 'faq-rating',
          question: 'साबर गेस्टहाउस की Google रेटिंग क्या है?',
          answer:
            'साबर गेस्टहाउस को Google बिज़नेस प्रोफ़ाइल पर 204 समीक्षाओं में 4.1/5 की रेटिंग प्राप्त है।',
        },
        {
          id: 'faq-contact',
          question: 'सीधा संपर्क कैसे करें?',
          answer:
            'कमरे की पूछताछ के लिए आप सीधे +91 84011 71148 पर कॉल या WhatsApp कर सकते हैं।',
        },
      ],
    },
  },
};

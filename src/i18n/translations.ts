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
    amenities: string;
    gallery: string;
    location: string;
    contact: string;
    whatsappShort: string;
    whatsappBooking: string;
    callHotel: string;
    emailUs: string;
    directions: string;
    instagram: string;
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
      Interiors: string;
      'Bath & Facilities': string;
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
      Transit: string;
      'Heritage & Market': string;
    };
    landmarks: Record<string, { name: string; note: string }>;
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    whatsappBookingBtn: string;
    callHotelBtn: string;
    emailHotelBtn: string;
    getDirectionsBtn: string;
    instagramBtn: string;
    phoneWhatsappLabel: string;
    emailLabel: string;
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
    sendViaEmail: string;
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
    emailSubjectPrefix: string;
    quickWhatsAppMsg: string;
  };
  footer: {
    tagline: string;
    address: string;
    quickLinksTitle: string;
    connectTitle: string;
    whatsappContact: string;
    callAction: string;
    emailAction: string;
    googleMapsLocation: string;
    instagramLabel: string;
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
      amenities: 'Amenities',
      gallery: 'Gallery',
      location: 'Location',
      contact: 'Contact',
      whatsappShort: 'WhatsApp',
      whatsappBooking: 'WhatsApp for Booking',
      callHotel: 'Call Hotel',
      emailUs: 'Email Us',
      directions: 'Directions',
      instagram: 'Instagram',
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
      cityLine: 'Kalupur · Ahmedabad, Gujarat',
      tagline: 'Comfortable Stays. Warm Hospitality. A Place to Relax.',
      subtitle: 'Experience a convenient and comfortable stay in the heart of Ahmedabad.',
      exploreRooms: 'Explore Our Rooms',
      contactBook: 'Contact & Book',
      scroll: 'Scroll',
      scrollAria: 'Scroll to About section',
      imageAlt: 'Clean double guest bedroom at Hotel Aaram Kalupur in Ahmedabad',
      defaultWhatsAppMsg:
        'Hello Hotel Aaram Kalupur, I would like to inquire about room availability and booking.',
    },
    about: {
      kicker: 'About Hotel Aaram',
      heading: 'Your Comfortable Stay in Ahmedabad',
      para1:
        'Whether you are arriving by train for a family celebration, visiting Ahmedabad on business, or stopping over between journeys, Hotel Aaram Kalupur offers a clean, dependable, and welcoming stay in the centre of the city.',
      para2:
        'Positioned close to Kalupur Railway Station, Relief Road markets, and Ahmedabad’s historic quarters, our property balances everyday convenience with calm hospitality so every guest feels genuinely looked after.',
      imageAlt: 'Hotel Aaram Kalupur exterior building facade in Ahmedabad',
      imageCaption: 'Kalupur & Relief Road · Heart of Ahmedabad',
      pillars: [
        {
          title: 'Warm, Friendly Hospitality',
          text: 'Attentive 24-hour reception focused on making your arrival and stay effortless.',
        },
        {
          title: 'Railway Station & City Access',
          text: 'Conveniently situated near Kalupur & Relief Road for seamless transit and local sightseeing.',
        },
        {
          title: 'For Families, Solo Guests & Groups',
          text: 'Versatile room options suited for family visits, business errands, and short stays.',
        },
        {
          title: 'Peaceful Base in Old Ahmedabad',
          text: 'Return to quiet, clean interiors after exploring vibrant local markets and heritage lanes.',
        },
      ],
    },
    rooms: {
      kicker: 'Accommodations',
      heading: 'Thoughtful Rooms for Every Journey',
      intro:
        'Explore our accommodation categories below. Contact our reception directly for current rates, seasonal availability, and preferred bed arrangements.',
      viewRoom: 'View Room',
      contactForPrice: 'Contact for Price',
      stayHighlights: 'Stay Highlights',
      enquireWhatsApp: 'Enquire via WhatsApp',
      fillInquiryForm: 'Fill Inquiry Form',
      closeModalAria: 'Close room details',
      viewDetailsAria: 'View details for',
      iconLabels: {
        bed: 'Comfortable Bedding',
        ac: 'Air Conditioning',
        wifi: 'Free Wi-Fi',
        housekeeping: 'Daily Housekeeping',
        family: 'Family Friendly',
        reception: '24-Hour Reception',
      },
      items: {
        'standard-room': {
          name: 'Standard Room',
          subtitle: 'Practical & Cozy Comfort',
          shortDescription:
            'A neat, quiet space designed for solo travelers and short city visits with restful bedding, flat-screen TV, and essential comforts.',
          fullDescription:
            'Designed for guests seeking a clean, peaceful base near Kalupur and Relief Road. Features fresh white linens, warm brown padded headboard, flat-screen TV, and marble flooring. Specific room configurations and seasonal tariffs can be confirmed directly with our reception desk.',
          highlights: [
            'Fresh linens & daily housekeeping care',
            'Flat-screen TV & wooden console shelf',
            '24-hour reception support for check-in',
            'Room specifications & tariff available on inquiry',
          ],
        },
        'deluxe-room': {
          name: 'Deluxe Room',
          subtitle: 'Quiet Guest Wing & Comfort',
          shortDescription:
            'Inviting private accommodation set along our well-lit marble corridors with custom architectural detailing and attentive service.',
          fullDescription:
            'Thoughtfully arranged for business visitors and leisure guests who appreciate a calm, welcoming atmosphere near the heart of Ahmedabad. Includes comfortable bedding, clean modern finishes, and attentive room service. Contact our desk for current availability and direct booking rates.',
          highlights: [
            'Well-lit, peaceful guest wing',
            'Warm wood finishes & marble flooring',
            'Direct room service & Wi-Fi access',
            'Room specifications & tariff available on inquiry',
          ],
        },
        'family-room': {
          name: 'Family Room',
          subtitle: 'Together Under One Roof',
          shortDescription:
            'Spacious accommodation tailored for families and small groups visiting Ahmedabad, keeping everyone comfortable together.',
          fullDescription:
            'A welcoming family-friendly layout featuring a comfortable double bed alongside additional single beds, flat-screen TV, and generous marble floor space so parents and children can settle in easily. Reach out directly on WhatsApp or phone to confirm bed arrangements for your family.',
          highlights: [
            'Family-friendly multi-bed layout',
            'Flat-screen TV & spacious floor plan',
            'Daily housekeeping & attentive reception',
            'Bed setup & tariff confirmed upon inquiry',
          ],
        },
        dormitory: {
          name: 'Dormitory',
          subtitle: 'Clean & Organized Shared Stay',
          shortDescription:
            'Tidy, well-maintained multi-bed accommodation suited for budget-conscious travelers, transit stops, and group journeys.',
          fullDescription:
            'Ideal for rail passengers, solo travelers, and group visits looking for a clean, dependable rest stop near Kalupur. Equipped with neat individual beds, fresh white sheets, quilted blankets, and convenient bedside power sockets. Contact us directly for bed availability and group bookings.',
          highlights: [
            'Clean, well-organized multi-bed layout',
            'Convenient bedside charging sockets',
            '24-hour front desk assistance',
            'Availability & bed tariff on direct inquiry',
          ],
        },
      },
    },
    amenities: {
      kicker: 'Hotel Amenities',
      heading: 'Essential Comforts, Thoughtfully Provided',
      subtitle:
        'Every stay at Hotel Aaram Kalupur is supported by practical facilities designed for rest, connectivity, and peace of mind.',
      items: {
        'air-conditioning': {
          title: 'Air Conditioning',
          description:
            'Cool, climate-controlled interiors to help you rest comfortably through Ahmedabad’s warm days.',
        },
        'free-wifi': {
          title: 'Free Wi-Fi',
          description:
            'Complimentary wireless internet access so you can stay connected with family and travel plans.',
        },
        'room-service': {
          title: 'Room Service',
          description:
            'Courteous in-room assistance available to support a convenient and unhurried stay.',
        },
        'reception-24h': {
          title: '24-Hour Reception',
          description:
            'Round-the-clock front desk hospitality ready to welcome early trains and late arrivals.',
        },
        'family-rooms': {
          title: 'Family Rooms',
          description:
            'Thoughtful accommodation options suited for families traveling together with comfort.',
        },
        'daily-housekeeping': {
          title: 'Daily Housekeeping',
          description:
            'Consistent daily care to keep your room fresh, neat, and welcoming throughout your stay.',
        },
        terrace: {
          title: 'Terrace',
          description:
            'An open-air terrace space to enjoy evening breeze and quiet moments above the bustling city.',
        },
      },
    },
    gallery: {
      kicker: 'Photo Gallery',
      heading: 'Inside Hotel Aaram Kalupur',
      filterAria: 'Filter photo gallery',
      filters: {
        All: 'All',
        Rooms: 'Rooms',
        Interiors: 'Interiors',
        'Bath & Facilities': 'Bath & Facilities',
      },
      openPhotoAria: 'Open in fullscreen gallery',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      prevShort: 'Prev',
      nextShort: 'Next',
      closeLightboxAria: 'Close photo lightbox',
      items: {
        'gal-double': {
          title: 'Double Guest Room',
          caption:
            'Crisp white cotton bedding, padded headboard, and flat-screen TV in a bright marble-floored room.',
        },
        'gal-corridor': {
          title: 'Guest Wing & Room 101',
          caption:
            'Walnut-finished room doors paired with our custom backlit Hotel Aaram jaali panel.',
        },
        'gal-exterior': {
          title: 'Hotel Aaram Exterior',
          caption:
            'Easy-to-spot street frontage and bold Hotel Aaram signage in the Kalupur area, Ahmedabad.',
        },
        'gal-family': {
          title: 'Spacious Family Room',
          caption:
            'Combined double and single bed layout offering ample room for families and companions.',
        },
        'gal-washrooms': {
          title: 'Clean Washroom Facilities',
          caption:
            'Well-maintained marble-tiled showers, Indian & Western toilets, and washbasin area.',
        },
        'gal-dorm': {
          title: 'Multi-Bed Dormitory Wing',
          caption:
            'Neat single and shared beds with fresh linens, side tables, and bedside charging points.',
        },
      },
    },
    location: {
      kicker: 'Location & Connectivity',
      heading: 'Stay Close to the City',
      subtitle:
        'Situated in the well-connected Kalupur and Relief Road precinct, Hotel Aaram Kalupur keeps Ahmedabad’s main railway gateway and historic city centres conveniently within reach.',
      mapBadge: 'Kalupur · Relief Road Precinct, Ahmedabad',
      zoomInAria: 'Zoom in map',
      zoomOutAria: 'Zoom out map',
      resetMapAria: 'Reset map focus',
      interactivePinLabel: 'Interactive Locality Pin',
      openMaps: 'Open Maps',
      nearbyTitle: 'Nearby Transit & City Attractions',
      getDirectionsMaps: 'Get Directions on Google Maps',
      hotelPinShort: 'Hotel Aaram',
      categories: {
        Hotel: 'Hotel',
        Transit: 'Transit',
        'Heritage & Market': 'Heritage & Market',
      },
      landmarks: {
        'hotel-aaram': {
          name: 'Hotel Aaram Kalupur',
          note: 'Located in the Kalupur / Relief Road hospitality district, Ahmedabad.',
        },
        'kalupur-station': {
          name: 'Ahmedabad Junction (Kalupur Railway Station)',
          note: 'Primary rail gateway connecting Ahmedabad across Gujarat and India.',
        },
        'relief-road': {
          name: 'Relief Road Commercial Corridor',
          note: 'Bustling shopping, electronics, and local dining street nearby.',
        },
        'jhulta-minar': {
          name: 'Sidi Bashir Mosque (Jhulta Minar)',
          note: 'Historic architectural landmark in the Kalupur precinct.',
        },
        'teen-darwaza': {
          name: 'Teen Darwaza & Manek Chowk',
          note: 'Iconic Old City gateway and renowned evening street food square.',
        },
        sabarmati: {
          name: 'Sabarmati Riverfront',
          note: 'Scenic promenade and central city leisure stretch.',
        },
      },
    },
    contact: {
      kicker: 'Contact & Direct Booking',
      heading: 'Your Stay Starts Here',
      subtitle:
        'Reach our front desk directly for room availability, family bookings, or travel directions. Send your inquiry straight to WhatsApp with no middleman fees.',
      whatsappBookingBtn: 'WhatsApp for Booking',
      callHotelBtn: 'Call the Hotel',
      emailHotelBtn: 'Email the Hotel',
      getDirectionsBtn: 'Get Directions',
      instagramBtn: 'Instagram',
      phoneWhatsappLabel: 'Phone & WhatsApp',
      emailLabel: 'Email',
      frontDeskHoursLabel: 'Front Desk Hours',
      frontDeskHoursValue: '24 Hours Open',
      locationLabel: 'Location',
      locationValue: 'Kalupur / Relief Road, Ahmedabad',
      formHeading: 'Send a Booking Inquiry',
      formSubtitle:
        'Fill in your stay details below to prepare a formatted WhatsApp booking message.',
      guestNameLabel: 'Guest Name *',
      guestNamePlaceholder: 'Your full name',
      phoneLabel: 'Phone Number *',
      phonePlaceholder: '+91 98XXX XXXXX',
      checkInLabel: 'Check-in Date *',
      checkOutLabel: 'Check-out Date *',
      guestsLabel: 'Number of Guests',
      guestOptions: [
        { value: '1 Guest', label: '1 Guest' },
        { value: '2 Guests', label: '2 Guests' },
        { value: '3 Guests', label: '3 Guests' },
        { value: '4 Guests', label: '4 Guests' },
        { value: '5+ Guests (Family / Group)', label: '5+ Guests (Family / Group)' },
      ],
      roomPreferenceLabel: 'Room Preference',
      messageLabel: 'Message / Special Requests',
      messagePlaceholder: 'Arrival timing, extra bed request, or questions...',
      submitBtn: 'Prepare WhatsApp Inquiry',
      errors: {
        nameRequired: 'Please enter your full name.',
        phoneInvalid: 'Please enter a valid contact phone number.',
        datesRequired: 'Please select both check-in and check-out dates.',
        checkOutBeforeCheckIn: 'Check-out date cannot be earlier than check-in date.',
      },
      inquiryReadyTitle: 'Your WhatsApp Booking Inquiry is Ready',
      sendViaWhatsApp: 'Send via WhatsApp',
      sendViaEmail: 'Send via Email',
      copyText: 'Copy Text',
      copiedText: 'Copied',
      inquiryGreeting: 'Hello Hotel Aaram Kalupur,',
      inquiryIntro: 'I would like to make a room booking inquiry:',
      inquiryFields: {
        guestName: 'Guest Name',
        phone: 'Phone Number',
        checkIn: 'Check-in Date',
        checkOut: 'Check-out Date',
        guests: 'Number of Guests',
        roomPreference: 'Room Preference',
        message: 'Message',
      },
      inquiryClosing: 'Please confirm availability and room tariff. Thank you.',
      emailSubjectPrefix: 'Room Booking Inquiry',
      quickWhatsAppMsg:
        'Hello Hotel Aaram Kalupur, I would like to inquire about booking a room.',
    },
    footer: {
      tagline:
        'Comfortable Stays. Warm Hospitality. A Place to Relax in the heart of Kalupur, Ahmedabad.',
      address: 'Near Kalupur / Relief Road Area · Kalupur, Ahmedabad, Gujarat, India',
      quickLinksTitle: 'Quick Links',
      connectTitle: 'Connect & Visit',
      whatsappContact: 'WhatsApp Contact',
      callAction: 'Call',
      emailAction: 'Email',
      googleMapsLocation: 'Google Maps Location',
      instagramLabel: 'Instagram',
      rightsReserved: 'All rights reserved.',
      countryLine: 'Ahmedabad, Gujarat, India',
    },
    floatingWhatsApp: {
      label: 'WhatsApp Us',
      ariaLabel: 'Chat with Hotel Aaram Kalupur on WhatsApp',
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      heading: 'Helpful Answers Before Your Stay',
      subtitle:
        'Find quick answers about our location in Kalupur, room categories, amenities, and how to connect directly with our front desk.',
      expandAll: 'Expand all',
      collapseAll: 'Collapse all',
      quickNavLabel: 'FAQ',
      stillHaveQuestions: 'Need more details for your trip?',
      chatWhatsAppBtn: 'Ask on WhatsApp',
      items: [
        {
          id: 'faq-location',
          question: 'Where is Hotel Aaram Kalupur located in Ahmedabad?',
          answer:
            'Hotel Aaram Kalupur is located in the Kalupur / Relief Road area of Ahmedabad, Gujarat, close to Ahmedabad Junction (Kalupur Railway Station) and nearby local markets and heritage landmarks. You can open exact turn-by-turn directions from our Location section using Google Maps.',
        },
        {
          id: 'faq-rooms',
          question: 'What room categories are available at Hotel Aaram Kalupur?',
          answer:
            'We offer four accommodation categories: Standard Room, Deluxe Room, Family Room, and Dormitory. Whether you are traveling solo, visiting on business, or staying with family or a group, you can contact our reception to confirm the most suitable option.',
        },
        {
          id: 'faq-amenities',
          question: 'Which amenities are included during a stay?',
          answer:
            'Supported hotel amenities include Air Conditioning, Free Wi-Fi, Room Service, 24-Hour Reception, Family Rooms, Daily Housekeeping, and access to our open-air Terrace.',
        },
        {
          id: 'faq-booking',
          question: 'How can I inquire about room tariffs, availability, or direct booking?',
          answer:
            'You can reach our front desk directly by WhatsApp or phone at +91 9712810429, send an email to hotel.aaram.kalupur@gmail.com, or fill out the booking inquiry form on this page to send your travel dates and room preference straight to WhatsApp.',
        },
        {
          id: 'faq-reception',
          question: 'Is the reception open for late-night or early-morning arrivals?',
          answer:
            'Yes, Hotel Aaram Kalupur operates a 24-Hour Reception desk. If you have an early train arrival or late check-in plan, please share your arrival timing when messaging or calling our desk so our team can assist you smoothly.',
        },
        {
          id: 'faq-family-group',
          question: 'Do you have accommodations suitable for families and group travelers?',
          answer:
            'Yes, our Family Rooms and organized Dormitory options are specifically suited for families and group stays. Please reach out directly via WhatsApp or phone to confirm bed arrangements and current availability for your group.',
        },
      ],
    },
  },

  gu: {
    nav: {
      home: 'હોમ',
      rooms: 'રૂમ્સ',
      amenities: 'સુવિધાઓ',
      gallery: 'ગેલેરી',
      location: 'લોકેશન',
      contact: 'સંપર્ક',
      whatsappShort: 'WhatsApp',
      whatsappBooking: 'બુકિંગ માટે WhatsApp',
      callHotel: 'હોટેલને કૉલ કરો',
      emailUs: 'ઇમેઇલ કરો',
      directions: 'દિશા નિર્દેશ',
      instagram: 'Instagram',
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
      cityLine: 'કાલુપુર · અમદાવાદ, ગુજરાત',
      tagline: 'આરામદાયક રોકાણ. હૂંફાળું આતિથ્ય. શાંતિથી વિશ્રામ કરવાનું સ્થળ.',
      subtitle: 'અમદાવાદના હૃદયમાં સુવિધાજનક અને આરામદાયક રોકાણનો અનુભવ કરો.',
      exploreRooms: 'અમારા રૂમ્સ જુઓ',
      contactBook: 'સંપર્ક અને બુકિંગ',
      scroll: 'નીચે જુઓ',
      scrollAria: 'હોટેલ વિશે વિભાગ પર જાઓ',
      imageAlt: 'Hotel Aaram Kalupur, અમદાવાદમાં સ્વચ્છ ડબલ ગેસ્ટ બેડરૂમ',
      defaultWhatsAppMsg:
        'નમસ્તે Hotel Aaram Kalupur, હું રૂમની ઉપલબ્ધતા અને બુકિંગ વિશે પૂછપરછ કરવા માંગુ છું.',
    },
    about: {
      kicker: 'Hotel Aaram વિશે',
      heading: 'અમદાવાદમાં તમારું આરામદાયક રોકાણ',
      para1:
        'તમે પારિવારિક પ્રસંગ માટે ટ્રેન દ્વારા આવી રહ્યા હો, વ્યવસાયિક કામ માટે અમદાવાદ આવ્યા હો કે મુસાફરી દરમિયાન ટૂંકા રોકાણ માટે આવ્યા હો — Hotel Aaram Kalupur શહેરની મધ્યમાં સ્વચ્છ, વિશ્વસનીય અને આવકારદાયક રોકાણ આપે છે.',
      para2:
        'કાલુપુર રેલવે સ્ટેશન, રિલીફ રોડ બજાર અને અમદાવાદના ઐતિહાસિક વિસ્તારની નજીક આવેલી અમારી હોટેલ રોજિંદી સુવિધા અને શાંત આતિથ્યનો સુંદર સમન્વય આપે છે.',
      imageAlt: 'અમદાવાદમાં Hotel Aaram Kalupur ની ઇમારતનો બાહ્ય દેખાવ',
      imageCaption: 'કાલુપુર અને રિલીફ રોડ · અમદાવાદનું કેન્દ્ર',
      pillars: [
        {
          title: 'હૂંફાળું અને મૈત્રીપૂર્ણ આતિથ્ય',
          text: 'તમારું આગમન અને રોકાણ સરળ રહે તે માટે સતર્ક 24-કલાક રિસેપ્શન સેવા.',
        },
        {
          title: 'રેલવે સ્ટેશન અને શહેરની સરળ પહોંચ',
          text: 'મુસાફરી અને શહેર દર્શન માટે કાલુપુર અને રિલીફ રોડ પાસે સુવિધાજનક સ્થાન.',
        },
        {
          title: 'પરિવાર, એકલા મુસાફરો અને ગ્રુપ માટે',
          text: 'પરિવારની મુલાકાત, બિઝનેસ ટ્રિપ અને ટૂંકા રોકાણ માટે યોગ્ય રૂમ વિકલ્પો.',
        },
        {
          title: 'જૂના અમદાવાદમાં શાંતિપૂર્ણ સ્થળ',
          text: 'જીવંત બજારો અને હેરિટેજ વિસ્તારની મુલાકાત બાદ શાંત, સ્વચ્છ વાતાવરણમાં વિશ્રામ કરો.',
        },
      ],
    },
    rooms: {
      kicker: 'આવાસ વિકલ્પો',
      heading: 'દરેક મુસાફરી માટે યોગ્ય રૂમ્સ',
      intro:
        'નીચે અમારી રૂમ શ્રેણીઓ જુઓ. વર્તમાન ભાડા, ઉપલબ્ધતા અને પસંદગીની બેડ વ્યવસ્થા માટે સીધો રિસેપ્શનનો સંપર્ક કરો.',
      viewRoom: 'રૂમ જુઓ',
      contactForPrice: 'ભાવ માટે સંપર્ક કરો',
      stayHighlights: 'રોકાણની વિશેષતાઓ',
      enquireWhatsApp: 'WhatsApp પર પૂછપરછ કરો',
      fillInquiryForm: 'પૂછપરછ ફોર્મ ભરો',
      closeModalAria: 'રૂમની વિગત બંધ કરો',
      viewDetailsAria: 'વિગતો જુઓ:',
      iconLabels: {
        bed: 'આરામદાયક બેડિંગ',
        ac: 'એર કન્ડીશનીંગ',
        wifi: 'ફ્રી Wi-Fi',
        housekeeping: 'દૈનિક હાઉસકીપિંગ',
        family: 'પરિવાર માટે અનુકૂળ',
        reception: '24-કલાક રિસેપ્શન',
      },
      items: {
        'standard-room': {
          name: 'સ્ટાન્ડર્ડ રૂમ',
          subtitle: 'સરળ અને હૂંફાળો આરામ',
          shortDescription:
            'એકલા મુસાફરો અને ટૂંકી શહેર મુલાકાત માટે આરામદાયક બેડ, ફ્લેટ-સ્ક્રીન ટીવી અને જરૂરી સુવિધાઓ સાથે સ્વચ્છ, શાંત રૂમ.',
          fullDescription:
            'કાલુપુર અને રિલીફ રોડ નજીક સ્વચ્છ અને શાંતિપૂર્ણ રોકાણ શોધતા મહેમાનો માટે ઉત્તમ. તાજી સફેદ ચાદરો, ગાદીવાળો હેડબોર્ડ, ફ્લેટ-સ્ક્રીન ટીવી અને માર્બલ ફ્લોરિંગની સુવિધા. ચોક્કસ રૂમ વિગતો અને ભાડા માટે અમારા રિસેપ્શન ડેસ્ક પર સંપર્ક કરો.',
          highlights: [
            'તાજી ચાદરો અને દૈનિક હાઉસકીપિંગ',
            'ફ્લેટ-સ્ક્રીન ટીવી અને વુડન કન્સોલ શેલ્ફ',
            'ચેક-ઇન માટે 24-કલાક રિસેપ્શન સહાય',
            'રૂમ વિગતો અને ભાડું પૂછપરછ પર ઉપલબ્ધ',
          ],
        },
        'deluxe-room': {
          name: 'ડીલક્સ રૂમ',
          subtitle: 'શાંત ગેસ્ટ વિંગ અને આરામ',
          shortDescription:
            'સુંદર પ્રકાશિત માર્બલ કોરિડોર અને વિશિષ્ટ આંતરિક સજાવટ સાથે સુઘડ અને ખાનગી આવાસ.',
          fullDescription:
            'અમદાવાદના મધ્ય વિસ્તારમાં શાંત અને આવકારદાયક વાતાવરણ પસંદ કરતા બિઝનેસ અને પ્રવાસી મહેમાનો માટે ખાસ વ્યવસ્થા. આરામદાયક બેડ, સ્વચ્છ આધુનિક ફિનિશિંગ અને સતર્ક રૂમ સર્વિસ. ઉપલબ્ધતા અને ડાયરેક્ટ બુકિંગ દર માટે સંપર્ક કરો.',
          highlights: [
            'પ્રકાશિત અને શાંત ગેસ્ટ વિંગ',
            'વોર્મ વુડ ફિનિશ અને માર્બલ ફ્લોરિંગ',
            'ડાયરેક્ટ રૂમ સર્વિસ અને Wi-Fi સુવિધા',
            'રૂમ વિગતો અને ભાડું પૂછપરછ પર ઉપલબ્ધ',
          ],
        },
        'family-room': {
          name: 'ફેમિલી રૂમ',
          subtitle: 'પરિવાર સાથે એક છત નીચે આરામ',
          shortDescription:
            'અમદાવાદની મુલાકાતે આવતા પરિવારો અને નાના ગ્રુપ્સ માટે બધા સાથે રહી શકે તેવી વિશાળ જગ્યા.',
          fullDescription:
            'ડબલ બેડ સાથે વધારાના સિંગલ બેડ, ફ્લેટ-સ્ક્રીન ટીવી અને વિશાળ માર્બલ ફ્લોર સ્પેસ ધરાવતો ફેમિલી રૂમ જેથી માતા-પિતા અને બાળકો આરામથી રહી શકે. તમારા પરિવાર માટે બેડ વ્યવસ્થાની ખાતરી કરવા WhatsApp અથવા ફોન પર સંપર્ક કરો.',
          highlights: [
            'પરિવાર માટે અનુકૂળ મલ્ટી-બેડ લેઆઉટ',
            'ફ્લેટ-સ્ક્રીન ટીવી અને વિશાળ જગ્યા',
            'દૈનિક હાઉસકીપિંગ અને સતર્ક રિસેપ્શન',
            'બેડ વ્યવસ્થા અને ભાડું પૂછપરછ પર નિશ્ચિત',
          ],
        },
        dormitory: {
          name: 'ડોર્મિટરી',
          subtitle: 'સ્વચ્છ અને સુવ્યવસ્થિત શેર્ડ રોકાણ',
          shortDescription:
            'બજેટ મુસાફરો, ટ્રાન્ઝિટ સ્ટોપ અને ગ્રુપ પ્રવાસ માટે સ્વચ્છ અને સુવ્યવસ્થિત મલ્ટી-બેડ આવાસ.',
          fullDescription:
            'કાલુપુર પાસે સ્વચ્છ અને વિશ્વસનીય વિશ્રામ સ્થળ શોધતા રેલ મુસાફરો, સોલો ટ્રાવેલર્સ અને ગ્રુપ માટે આદર્શ. અલગ બેડ, તાજી સફેદ ચાદરો, રજાઈ અને બેડ પાસે ચાર્જિંગ સોકેટની સુવિધા. બેડ ઉપલબ્ધતા અને ગ્રુપ બુકિંગ માટે સીધો સંપર્ક કરો.',
          highlights: [
            'સ્વચ્છ અને સુવ્યવસ્થિત મલ્ટી-બેડ વ્યવસ્થા',
            'બેડ પાસે સુવિધાજનક ચાર્જિંગ સોકેટ્સ',
            '24-કલાક ફ્રન્ટ ડેસ્ક સહાય',
            'ઉપલબ્ધતા અને બેડ ભાડું સીધી પૂછપરછ પર',
          ],
        },
      },
    },
    amenities: {
      kicker: 'હોટેલ સુવિધાઓ',
      heading: 'વિચારપૂર્વક પૂરી પાડવામાં આવતી જરૂરી સુવિધાઓ',
      subtitle:
        'Hotel Aaram Kalupur ખાતે દરેક રોકાણને આરામ, કનેક્ટિવિટી અને માનસિક શાંતિ માટે વ્યવહારુ સુવિધાઓનો સહયોગ મળે છે.',
      items: {
        'air-conditioning': {
          title: 'એર કન્ડીશનીંગ',
          description:
            'અમદાવાદના ગરમ દિવસોમાં પણ આરામદાયક વિશ્રામ માટે ઠંડું અને અનુકૂળ વાતાવરણ.',
        },
        'free-wifi': {
          title: 'ફ્રી Wi-Fi',
          description:
            'પરિવાર અને મુસાફરીના આયોજન સાથે જોડાયેલા રહેવા માટે નિઃશુલ્ક વાયરલેસ ઇન્ટરનેટ સુવિધા.',
        },
        'room-service': {
          title: 'રૂમ સર્વિસ',
          description:
            'સરળ અને ચિંતામુક્ત રોકાણ માટે રૂમમાં વિનમ્ર અને ઝડપી સહાય ઉપલબ્ધ છે.',
        },
        'reception-24h': {
          title: '24-કલાક રિસેપ્શન',
          description:
            'વહેલી સવારની ટ્રેન હોય કે મોડી રાત્રે આગમન — 24 કલાક સ્વાગત માટે તૈયાર ફ્રન્ટ ડેસ્ક.',
        },
        'family-rooms': {
          title: 'ફેમિલી રૂમ્સ',
          description:
            'સાથે મુસાફરી કરતા પરિવારો માટે આરામદાયક અને સુવિધાજનક આવાસ વિકલ્પો.',
        },
        'daily-housekeeping': {
          title: 'દૈનિક હાઉસકીપિંગ',
          description:
            'તમારા સમગ્ર રોકાણ દરમિયાન રૂમને તાજો, સુઘડ અને સ્વચ્છ રાખવા માટે નિયમિત સંભાળ.',
        },
        terrace: {
          title: 'ટેરેસ',
          description:
            'ધમધમતા શહેરની ઉપર સાંજની ઠંડી હવા અને શાંત પળો માણવા માટે ખુલ્લી ટેરેસ જગ્યા.',
        },
      },
    },
    gallery: {
      kicker: 'ફોટો ગેલેરી',
      heading: 'Hotel Aaram Kalupur ની ઝલક',
      filterAria: 'ફોટો ગેલેરી ફિલ્ટર કરો',
      filters: {
        All: 'બધા',
        Rooms: 'રૂમ્સ',
        Interiors: 'આંતરિક દેખાવ',
        'Bath & Facilities': 'બાથરૂમ અને સુવિધાઓ',
      },
      openPhotoAria: 'ફુલસ્ક્રીન ગેલેરીમાં ખોલો:',
      prevPhoto: 'પાછળનો ફોટો',
      nextPhoto: 'આગળનો ફોટો',
      prevShort: 'પાછળ',
      nextShort: 'આગળ',
      closeLightboxAria: 'ફોટો ગેલેરી બંધ કરો',
      items: {
        'gal-double': {
          title: 'ડબલ ગેસ્ટ રૂમ',
          caption:
            'ચમકતા માર્બલ ફ્લોરવાળા રૂમમાં સ્વચ્છ સફેદ કોટન ચાદરો, ગાદીવાળો હેડબોર્ડ અને ફ્લેટ-સ્ક્રીન ટીવી.',
        },
        'gal-corridor': {
          title: 'ગેસ્ટ વિંગ અને રૂમ 101',
          caption:
            'વોલનટ-ફિનિશ રૂમના દરવાજા અને બેકલિટ Hotel Aaram જાળી પેનલ.',
        },
        'gal-exterior': {
          title: 'Hotel Aaram બાહ્ય દેખાવ',
          caption:
            'અમદાવાદના કાલુપુર વિસ્તારમાં મુખ્ય રસ્તા પર સરળતાથી ઓળખાતું Hotel Aaram સાઇનેજ.',
        },
        'gal-family': {
          title: 'વિશાળ ફેમિલી રૂમ',
          caption:
            'પરિવાર અને સાથી મુસાફરો માટે ડબલ અને સિંગલ બેડની પૂરતી જગ્યા સાથેની વ્યવસ્થા.',
        },
        'gal-washrooms': {
          title: 'સ્વચ્છ વોશરૂમ સુવિધાઓ',
          caption:
            'સારી રીતે જાળવેલા માર્બલ-ટાઇલ શાવર, ઇન્ડિયન અને વેસ્ટર્ન ટોઇલેટ તથા વોશબેસિન વિસ્તાર.',
        },
        'gal-dorm': {
          title: 'મલ્ટી-બેડ ડોર્મિટરી વિંગ',
          caption:
            'તાજી ચાદરો, સાઇડ ટેબલ અને બેડ પાસે ચાર્જિંગ પોઇન્ટ્સ સાથે સુઘડ સિંગલ અને શેર્ડ બેડ્સ.',
        },
      },
    },
    location: {
      kicker: 'સ્થાન અને કનેક્ટિવિટી',
      heading: 'શહેરની નજીક રહો',
      subtitle:
        'કાલુપુર અને રિલીફ રોડના સુવિધાજનક વિસ્તારમાં આવેલી Hotel Aaram Kalupur અમદાવાદના મુખ્ય રેલવે સ્ટેશન અને ઐતિહાસિક બજારોની એકદમ નજીક છે.',
      mapBadge: 'કાલુપુર · રિલીફ રોડ વિસ્તાર, અમદાવાદ',
      zoomInAria: 'નકશો ઝૂમ ઇન કરો',
      zoomOutAria: 'નકશો ઝૂમ આઉટ કરો',
      resetMapAria: 'નકશો રીસેટ કરો',
      interactivePinLabel: 'ઇન્ટરેક્ટિવ લોકેલિટી પિન',
      openMaps: 'Maps ખોલો',
      nearbyTitle: 'નજીકનું ટ્રાન્ઝિટ અને શહેરના આકર્ષણો',
      getDirectionsMaps: 'Google Maps પર દિશા મેળવો',
      hotelPinShort: 'Hotel Aaram',
      categories: {
        Hotel: 'હોટેલ',
        Transit: 'ટ્રાન્ઝિટ',
        'Heritage & Market': 'હેરિટેજ અને બજાર',
      },
      landmarks: {
        'hotel-aaram': {
          name: 'Hotel Aaram Kalupur',
          note: 'કાલુપુર / રિલીફ રોડ હોસ્પિટાલિટી વિસ્તાર, અમદાવાદમાં આવેલ છે.',
        },
        'kalupur-station': {
          name: 'અમદાવાદ જંક્શન (કાલુપુર રેલવે સ્ટેશન)',
          note: 'અમદાવાદને ગુજરાત અને સમગ્ર ભારત સાથે જોડતું મુખ્ય રેલવે જંક્શન.',
        },
        'relief-road': {
          name: 'રિલીફ રોડ કોમર્શિયલ વિસ્તાર',
          note: 'નજીકમાં જ ધમધમતું શોપિંગ, ઇલેક્ટ્રોનિક્સ અને સ્થાનિક ભોજન બજાર.',
        },
        'jhulta-minar': {
          name: 'સીદી બશીર મસ્જિદ (ઝૂલતા મિનારા)',
          note: 'કાલુપુર વિસ્તારનું ઐતિહાસિક સ્થાપત્ય આકર્ષણ.',
        },
        'teen-darwaza': {
          name: 'તીન દરવાજા અને માણેક ચોક',
          note: 'જૂના શહેરનો પ્રખ્યાત દરવાજો અને સાંજના સ્ટ્રીટ ફૂડ માટે જાણીતું સ્થળ.',
        },
        sabarmati: {
          name: 'સાબરમતી રિવરફ્રન્ટ',
          note: 'શહેરના મધ્યમાં આવેલું સુંદર વોકવે અને વિહાર સ્થળ.',
        },
      },
    },
    contact: {
      kicker: 'સંપર્ક અને ડાયરેક્ટ બુકિંગ',
      heading: 'તમારું રોકાણ અહીંથી શરૂ થાય છે',
      subtitle:
        'રૂમની ઉપલબ્ધતા, ફેમિલી બુકિંગ અથવા દિશા નિર્દેશ માટે સીધો અમારા ફ્રન્ટ ડેસ્કનો સંપર્ક કરો. કોઈપણ વધારાના ચાર્જ વિના સીધું WhatsApp પર બુકિંગ પૂછપરછ મોકલો.',
      whatsappBookingBtn: 'બુકિંગ માટે WhatsApp કરો',
      callHotelBtn: 'હોટેલને કૉલ કરો',
      emailHotelBtn: 'હોટેલને ઇમેઇલ કરો',
      getDirectionsBtn: 'દિશા મેળવો',
      instagramBtn: 'Instagram',
      phoneWhatsappLabel: 'ફોન અને WhatsApp',
      emailLabel: 'ઇમેઇલ',
      frontDeskHoursLabel: 'ફ્રન્ટ ડેસ્ક સમય',
      frontDeskHoursValue: '24 કલાક ખુલ્લું',
      locationLabel: 'સરનામું',
      locationValue: 'કાલુપુર / રિલીફ રોડ, અમદાવાદ',
      formHeading: 'બુકિંગ પૂછપરછ મોકલો',
      formSubtitle:
        'ફોર્મેટ કરેલો WhatsApp બુકિંગ મેસેજ તૈયાર કરવા નીચે તમારા રોકાણની વિગતો ભરો.',
      guestNameLabel: 'મહેમાનનું નામ *',
      guestNamePlaceholder: 'તમારું પૂરું નામ',
      phoneLabel: 'ફોન નંબર *',
      phonePlaceholder: '+91 98XXX XXXXX',
      checkInLabel: 'ચેક-ઇન તારીખ *',
      checkOutLabel: 'ચેક-આઉટ તારીખ *',
      guestsLabel: 'મહેમાનોની સંખ્યા',
      guestOptions: [
        { value: '1 મહેમાન', label: '1 મહેમાન' },
        { value: '2 મહેમાનો', label: '2 મહેમાનો' },
        { value: '3 મહેમાનો', label: '3 મહેમાનો' },
        { value: '4 મહેમાનો', label: '4 મહેમાનો' },
        { value: '5+ મહેમાનો (પરિવાર / ગ્રુપ)', label: '5+ મહેમાનો (પરિવાર / ગ્રુપ)' },
      ],
      roomPreferenceLabel: 'રૂમની પસંદગી',
      messageLabel: 'સંદેશ / ખાસ વિનંતી',
      messagePlaceholder: 'આગમનનો સમય, વધારાના બેડની જરૂરિયાત અથવા અન્ય પ્રશ્નો...',
      submitBtn: 'WhatsApp પૂછપરછ તૈયાર કરો',
      errors: {
        nameRequired: 'કૃપા કરીને તમારું પૂરું નામ દાખલ કરો.',
        phoneInvalid: 'કૃપા કરીને માન્ય સંપર્ક ફોન નંબર દાખલ કરો.',
        datesRequired: 'કૃપા કરીને ચેક-ઇન અને ચેક-આઉટ બંને તારીખો પસંદ કરો.',
        checkOutBeforeCheckIn: 'ચેક-આઉટ તારીખ ચેક-ઇન તારીખથી પહેલાંની ન હોઈ શકે.',
      },
      inquiryReadyTitle: 'તમારો WhatsApp બુકિંગ સંદેશ તૈયાર છે',
      sendViaWhatsApp: 'WhatsApp દ્વારા મોકલો',
      sendViaEmail: 'ઇમેઇલ દ્વારા મોકલો',
      copyText: 'ટેક્સ્ટ કૉપિ કરો',
      copiedText: 'કૉપિ થઈ ગયું',
      inquiryGreeting: 'નમસ્તે Hotel Aaram Kalupur,',
      inquiryIntro: 'હું રૂમ બુકિંગ માટે પૂછપરછ કરવા માંગુ છું:',
      inquiryFields: {
        guestName: 'મહેમાનનું નામ',
        phone: 'ફોન નંબર',
        checkIn: 'ચેક-ઇન તારીખ',
        checkOut: 'ચેક-આઉટ તારીખ',
        guests: 'મહેમાનોની સંખ્યા',
        roomPreference: 'રૂમની પસંદગી',
        message: 'સંદેશ',
      },
      inquiryClosing: 'કૃપા કરીને ઉપલબ્ધતા અને રૂમનું ભાડું જણાવશો. આભાર.',
      emailSubjectPrefix: 'રૂમ બુકિંગ પૂછપરછ',
      quickWhatsAppMsg:
        'નમસ્તે Hotel Aaram Kalupur, હું રૂમ બુક કરવા વિશે પૂછપરછ કરવા માંગુ છું.',
    },
    footer: {
      tagline:
        'આરામદાયક રોકાણ. હૂંફાળું આતિથ્ય. અમદાવાદના કાલુપુરમાં શાંતિથી વિશ્રામ કરવાનું સ્થળ.',
      address: 'કાલુપુર / રિલીફ રોડ વિસ્તાર પાસે · કાલુપુર, અમદાવાદ, ગુજરાત, ભારત',
      quickLinksTitle: 'ઝડપી લિંક્સ',
      connectTitle: 'સંપર્ક અને મુલાકાત',
      whatsappContact: 'WhatsApp સંપર્ક',
      callAction: 'કૉલ',
      emailAction: 'ઇમેઇલ',
      googleMapsLocation: 'Google Maps લોકેશન',
      instagramLabel: 'Instagram',
      rightsReserved: 'સર્વ હકો સુરક્ષિત.',
      countryLine: 'અમદાવાદ, ગુજરાત, ભારત',
    },
    floatingWhatsApp: {
      label: 'WhatsApp કરો',
      ariaLabel: 'Hotel Aaram Kalupur સાથે WhatsApp પર વાત કરો',
    },
    faq: {
      kicker: 'વારંવાર પૂછાતા પ્રશ્નો',
      heading: 'તમારા રોકાણ પહેલાં ઉપયોગી માહિતી',
      subtitle:
        'કાલુપુરમાં અમારું સ્થાન, રૂમ શ્રેણીઓ, સુવિધાઓ અને સીધા ફ્રન્ટ ડેસ્ક સંપર્ક વિશે ઝડપી જવાબો અહીં મેળવો.',
      expandAll: 'બધા ખોલો',
      collapseAll: 'બધા બંધ કરો',
      quickNavLabel: 'પ્રશ્નો (FAQ)',
      stillHaveQuestions: 'તમારી મુસાફરી માટે વધુ વિગતો જોઈએ છે?',
      chatWhatsAppBtn: 'WhatsApp પર પૂછો',
      items: [
        {
          id: 'faq-location',
          question: 'અમદાવાદમાં Hotel Aaram Kalupur ક્યાં આવેલ છે?',
          answer:
            'Hotel Aaram Kalupur ગુજરાતના અમદાવાદ શહેરમાં કાલુપુર / રિલીફ રોડ વિસ્તારમાં આવેલ છે, જે અમદાવાદ જંક્શન (કાલુપુર રેલવે સ્ટેશન), સ્થાનિક બજારો અને ઐતિહાસિક સ્થળોની નજીક છે. તમે લોકેશન વિભાગમાંથી Google Maps દ્વારા સીધા દિશા-નિર્દેશ મેળવી શકો છો.',
        },
        {
          id: 'faq-rooms',
          question: 'Hotel Aaram Kalupur માં કયા પ્રકારના રૂમ્સ ઉપલબ્ધ છે?',
          answer:
            'અહીં ચાર આવાસ વિકલ્પો ઉપલબ્ધ છે: સ્ટાન્ડર્ડ રૂમ, ડીલક્સ રૂમ, ફેમિલી રૂમ અને ડોર્મિટરી. તમે એકલા મુસાફરી કરતા હો, બિઝનેસ માટે આવ્યા હો કે પરિવાર અથવા ગ્રુપ સાથે રોકાતા હો, યોગ્ય વિકલ્પ માટે રિસેપ્શનનો સંપર્ક કરી શકો છો.',
        },
        {
          id: 'faq-amenities',
          question: 'રોકાણ દરમિયાન કઈ સુવિધાઓ ઉપલબ્ધ રહે છે?',
          answer:
            'હોટેલમાં એર કન્ડીશનીંગ, ફ્રી Wi-Fi, રૂમ સર્વિસ, 24-કલાક રિસેપ્શન, ફેમિલી રૂમ્સ, દૈનિક હાઉસકીપિંગ અને ખુલ્લા ટેરેસની સુવિધા ઉપલબ્ધ છે.',
        },
        {
          id: 'faq-booking',
          question: 'રૂમનું ભાડું, ઉપલબ્ધતા અથવા ડાયરેક્ટ બુકિંગ વિશે કેવી રીતે પૂછપરછ કરવી?',
          answer:
            'તમે અમારા ફ્રન્ટ ડેસ્કને +91 9712810429 પર સીધું WhatsApp કે કૉલ કરી શકો છો, hotel.aaram.kalupur@gmail.com પર ઇમેઇલ મોકલી શકો છો અથવા આ પેજ પરનું બુકિંગ ફોર્મ ભરીને તમારી તારીખો અને રૂમની પસંદગી WhatsApp પર મોકલી શકો છો.',
        },
        {
          id: 'faq-reception',
          question: 'શું મોડી રાત્રે કે વહેલી સવારે આગમન માટે રિસેપ્શન ખુલ્લું રહે છે?',
          answer:
            'હા, Hotel Aaram Kalupur માં 24-કલાક રિસેપ્શન સેવા ઉપલબ્ધ છે. જો તમારી ટ્રેન વહેલી સવારે કે મોડી રાત્રે આવતી હોય, તો કૃપા કરીને મેસેજ કે કૉલ કરતી વખતે તમારા આગમનનો સમય જણાવો જેથી અમારી ટીમ તમને સહાય કરી શકે.',
        },
        {
          id: 'faq-family-group',
          question: 'શું પરિવારો અને ગ્રુપ મુસાફરો માટે યોગ્ય વ્યવસ્થા ઉપલબ્ધ છે?',
          answer:
            'હા, અમારા ફેમિલી રૂમ્સ અને સુવ્યવસ્થિત ડોર્મિટરી ખાસ પરિવારો અને ગ્રુપ રોકાણ માટે અનુકૂળ છે. તમારા ગ્રુપ મુજબ બેડ વ્યવસ્થા અને ઉપલબ્ધતા જાણવા માટે WhatsApp અથવા ફોન દ્વારા સીધો સંપર્ક કરો.',
        },
      ],
    },
  },

  hi: {
    nav: {
      home: 'होम',
      rooms: 'रूम्स',
      amenities: 'सुविधाएँ',
      gallery: 'गैलरी',
      location: 'लोकेशन',
      contact: 'संपर्क',
      whatsappShort: 'WhatsApp',
      whatsappBooking: 'बुकिंग के लिए WhatsApp',
      callHotel: 'होटल को कॉल करें',
      emailUs: 'ईमेल करें',
      directions: 'दिशा-निर्देश',
      instagram: 'Instagram',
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
      cityLine: 'कालूपुर · अहमदाबाद, गुजरात',
      tagline: 'आरामदायक ठहराव. आत्मीय आतिथ्य. सुकून से विश्राम करने की जगह.',
      subtitle: 'अहमदाबाद के केंद्र में सुविधाजनक और आरामदायक ठहराव का अनुभव करें।',
      exploreRooms: 'हमारे कमरे देखें',
      contactBook: 'संपर्क और बुकिंग',
      scroll: 'नीचे स्क्रॉल करें',
      scrollAria: 'होटल के बारे में अनुभाग पर जाएँ',
      imageAlt: 'Hotel Aaram Kalupur, अहमदाबाद में स्वच्छ डबल गेस्ट बेडरूम',
      defaultWhatsAppMsg:
        'नमस्ते Hotel Aaram Kalupur, मैं कमरे की उपलब्धता और बुकिंग के बारे में जानकारी लेना चाहता/चाहती हूँ।',
    },
    about: {
      kicker: 'Hotel Aaram के बारे में',
      heading: 'अहमदाबाद में आपका आरामदायक ठहराव',
      para1:
        'चाहे आप पारिवारिक समारोह के लिए ट्रेन से आ रहे हों, व्यापारिक कार्य से अहमदाबाद आए हों, या यात्रा के बीच थोड़े समय के लिए ठहरना चाहते हों — Hotel Aaram Kalupur शहर के केंद्र में स्वच्छ, भरोसेमंद और स्वागतपूर्ण ठहराव प्रदान करता है।',
      para2:
        'कालूपुर रेलवे स्टेशन, रिलीफ रोड बाज़ार और अहमदाबाद के ऐतिहासिक क्षेत्रों के निकट स्थित हमारा होटल दैनिक सुविधा और शांत आतिथ्य का संतुलन बनाए रखता है ताकि हर अतिथि को अपनापन महसूस हो।',
      imageAlt: 'अहमदाबाद में Hotel Aaram Kalupur भवन का बाहरी दृश्य',
      imageCaption: 'कालूपुर और रिलीफ रोड · अहमदाबाद का केंद्र',
      pillars: [
        {
          title: 'आत्मीय और विनम्र आतिथ्य',
          text: 'आपके आगमन और ठहराव को सहज बनाने के लिए तत्पर 24-घंटे रिसेप्शन सेवा।',
        },
        {
          title: 'रेलवे स्टेशन और शहर की आसान पहुँच',
          text: 'यात्रा और दर्शनीय स्थलों के लिए कालूपुर और रिलीफ रोड के पास सुविधाजनक स्थान।',
        },
        {
          title: 'परिवार, एकल यात्रियों और समूहों के लिए',
          text: 'पारिवारिक यात्राओं, व्यावसायिक कार्यों और छोटे ठहराव के लिए उपयुक्त कमरे।',
        },
        {
          title: 'पुराने अहमदाबाद में शांत विश्राम स्थल',
          text: 'जीवंत बाज़ारों और विरासत गलियों की सैर के बाद शांत, स्वच्छ कमरों में आराम करें।',
        },
      ],
    },
    rooms: {
      kicker: 'आवास विकल्प',
      heading: 'हर यात्रा के लिए सुविचारित कमरे',
      intro:
        'नीचे हमारी आवास श्रेणियाँ देखें। वर्तमान दरों, उपलब्धता और पसंदीदा बेड व्यवस्था के लिए सीधे हमारे रिसेप्शन से संपर्क करें।',
      viewRoom: 'कमरा देखें',
      contactForPrice: 'दरों के लिए संपर्क करें',
      stayHighlights: 'ठहराव की विशेषताएँ',
      enquireWhatsApp: 'WhatsApp पर पूछताछ करें',
      fillInquiryForm: 'पूछताछ फ़ॉर्म भरें',
      closeModalAria: 'कमरे का विवरण बंद करें',
      viewDetailsAria: 'विवरण देखें:',
      iconLabels: {
        bed: 'आरामदायक बिस्तर',
        ac: 'एयर कंडीशनिंग',
        wifi: 'मुफ़्त Wi-Fi',
        housekeeping: 'दैनिक हाउसकीपिंग',
        family: 'परिवार के अनुकूल',
        reception: '24-घंटे रिसेप्शन',
      },
      items: {
        'standard-room': {
          name: 'स्टैंडर्ड रूम',
          subtitle: 'व्यावहारिक और आरामदायक ठहराव',
          shortDescription:
            'एकल यात्रियों और संक्षिप्त शहर यात्राओं के लिए आरामदायक बिस्तर, फ्लैट-स्क्रीन टीवी और आवश्यक सुविधाओं वाला स्वच्छ, शांत कमरा।',
          fullDescription:
            'कालूपुर और रिलीफ रोड के पास स्वच्छ और शांत ठहराव चाहने वाले मेहमानों के लिए उपयुक्त। ताज़ा सफ़ेद लिनन, पैडेड हेडबोर्ड, फ्लैट-स्क्रीन टीवी और मार्बल फ्लोरिंग की सुविधा। कमरों की विस्तृत जानकारी और दरों की पुष्टि हमारे रिसेप्शन डेस्क से की जा सकती है।',
          highlights: [
            'ताज़ा लिनन और दैनिक हाउसकीपिंग सेवा',
            'फ्लैट-स्क्रीन टीवी और वुडन कंसोल शेल्फ़',
            'चेक-इन के लिए 24-घंटे रिसेप्शन सहायता',
            'कमरे के विवरण और दरें पूछताछ पर उपलब्ध',
          ],
        },
        'deluxe-room': {
          name: 'डीलक्स रूम',
          subtitle: 'शांत गेस्ट विंग और सुकून',
          shortDescription:
            'रोशन मार्बल कॉरिडोर, आकर्षक आंतरिक सज्जा और समर्पित सेवा के साथ आरामदायक निजी कमरा।',
          fullDescription:
            'अहमदाबाद के केंद्र में शांत और स्वागतपूर्ण वातावरण पसंद करने वाले व्यावसायिक और अवकाश यात्रियों के लिए सुविचारित व्यवस्था। आरामदायक बिस्तर, स्वच्छ आधुनिक फ़िनिश और तत्पर रूम सर्विस। उपलब्धता और सीधी बुकिंग दरों के लिए संपर्क करें।',
          highlights: [
            'सुंदर रोशनी वाला शांत गेस्ट विंग',
            'वॉर्म वुड फ़िनिश और मार्बल फ्लोरिंग',
            'रूम सर्विस और Wi-Fi सुविधा',
            'कमरे के विवरण और दरें पूछताछ पर उपलब्ध',
          ],
        },
        'family-room': {
          name: 'फैमिली रूम',
          subtitle: 'परिवार के साथ एक छत के नीचे',
          shortDescription:
            'अहमदाबाद आने वाले परिवारों और छोटे समूहों के लिए पर्याप्त जगह वाला कमरा, जहाँ सब साथ आराम से रह सकें।',
          fullDescription:
            'आरामदायक डबल बेड के साथ अतिरिक्त सिंगल बेड, फ्लैट-स्क्रीन टीवी और विशाल मार्बल फ्लोर स्पेस वाला फैमिली रूम ताकि माता-पिता और बच्चे सहजता से ठहर सकें। अपने परिवार के लिए बेड व्यवस्था की पुष्टि हेतु WhatsApp या फ़ोन पर संपर्क करें।',
          highlights: [
            'परिवार के अनुकूल मल्टी-बेड लेआउट',
            'फ्लैट-स्क्रीन टीवी और विशाल कमरा',
            'दैनिक हाउसकीपिंग और विनम्र रिसेप्शन',
            'बेड व्यवस्था और दर पूछताछ पर निश्चित',
          ],
        },
        dormitory: {
          name: 'डॉर्मिटरी',
          subtitle: 'स्वच्छ और सुव्यवस्थित साझा ठहराव',
          shortDescription:
            'बजट यात्रियों, ट्रांज़िट स्टॉप और समूह यात्राओं के लिए स्वच्छ एवं व्यवस्थित मल्टी-बेड आवास।',
          fullDescription:
            'कालूपुर के पास स्वच्छ और भरोसेमंद विश्राम स्थल की तलाश कर रहे रेल यात्रियों, एकल यात्रियों और समूहों के लिए आदर्श। व्यवस्थित व्यक्तिगत बेड, ताज़ा सफ़ेद चादरें, रज़ाई और बेड के पास चार्जिंग सॉकेट से सुसज्जित। उपलब्धता और समूह बुकिंग के लिए सीधे संपर्क करें।',
          highlights: [
            'स्वच्छ और सुव्यवस्थित मल्टी-बेड व्यवस्था',
            'बेड के पास सुविधाजनक चार्जिंग सॉकेट',
            '24-घंटे फ्रंट डेस्क सहायता',
            'उपलब्धता और बेड दर सीधी पूछताछ पर',
          ],
        },
      },
    },
    amenities: {
      kicker: 'होटल सुविधाएँ',
      heading: 'आवश्यक सुविधाएँ, सुविचारित व्यवस्था',
      subtitle:
        'Hotel Aaram Kalupur में हर ठहराव को विश्राम, कनेक्टिविटी और निश्चिंतता के लिए व्यावहारिक सुविधाओं का सहयोग मिलता है।',
      items: {
        'air-conditioning': {
          title: 'एयर कंडीशनिंग',
          description:
            'अहमदाबाद के गर्म दिनों में भी आरामदायक विश्राम के लिए ठंडा और नियंत्रित वातावरण।',
        },
        'free-wifi': {
          title: 'मुफ़्त Wi-Fi',
          description:
            'परिवार और यात्रा योजनाओं से जुड़े रहने के लिए निःशुल्क वायरलेस इंटरनेट सुविधा।',
        },
        'room-service': {
          title: 'रूम सर्विस',
          description:
            'सुविधाजनक और सहज ठहराव के लिए कमरे में विनम्र और त्वरित सहायता उपलब्ध है।',
        },
        'reception-24h': {
          title: '24-घंटे रिसेप्शन',
          description:
            'सुबह की शुरुआती ट्रेन हो या देर रात का आगमन — 24 घंटे स्वागत के लिए तत्पर फ्रंट डेस्क।',
        },
        'family-rooms': {
          title: 'फैमिली रूम्स',
          description:
            'साथ यात्रा करने वाले परिवारों के आराम के लिए उपयुक्त और विशाल आवास विकल्प।',
        },
        'daily-housekeeping': {
          title: 'दैनिक हाउसकीपिंग',
          description:
            'आपके पूरे ठहराव के दौरान कमरे को ताज़ा, स्वच्छ और सुव्यवस्थित रखने के लिए नियमित देखभाल।',
        },
        terrace: {
          title: 'टेरेस',
          description:
            'जीवंत शहर के ऊपर शाम की ताज़ी हवा और शांत पलों का आनंद लेने के लिए खुली छत।',
        },
      },
    },
    gallery: {
      kicker: 'फ़ोटो गैलरी',
      heading: 'Hotel Aaram Kalupur की झलक',
      filterAria: 'फ़ोटो गैलरी फ़िल्टर करें',
      filters: {
        All: 'सभी',
        Rooms: 'रूम्स',
        Interiors: 'आंतरिक दृश्य',
        'Bath & Facilities': 'वॉशरूम और सुविधाएँ',
      },
      openPhotoAria: 'फ़ुलस्क्रीन गैलरी में खोलें:',
      prevPhoto: 'पिछली तस्वीर',
      nextPhoto: 'अगली तस्वीर',
      prevShort: 'पिछला',
      nextShort: 'अगला',
      closeLightboxAria: 'फ़ोटो गैलरी बंद करें',
      items: {
        'gal-double': {
          title: 'डबल गेस्ट रूम',
          caption:
            'उज्ज्वल मार्बल फ्लोर वाले कमरे में ताज़ा सफ़ेद कॉटन बिस्तर, पैडेड हेडबोर्ड और फ्लैट-स्क्रीन टीवी।',
        },
        'gal-corridor': {
          title: 'गेस्ट विंग और रूम 101',
          caption:
            'वॉलनट-फ़िनिश कमरे के दरवाज़े और बैकलिट Hotel Aaram जाली पैनल।',
        },
        'gal-exterior': {
          title: 'Hotel Aaram बाहरी दृश्य',
          caption:
            'अहमदाबाद के कालूपुर क्षेत्र में मुख्य सड़क पर स्पष्ट दिखाई देने वाला Hotel Aaram साइनबोर्ड।',
        },
        'gal-family': {
          title: 'विशाल फैमिली रूम',
          caption:
            'परिवारों और साथियों के लिए डबल और सिंगल बेड की पर्याप्त जगह वाली व्यवस्था।',
        },
        'gal-washrooms': {
          title: 'स्वच्छ वॉशरूम सुविधाएँ',
          caption:
            'सुव्यवस्थित मार्बल-टाइल शॉवर, इंडियन और वेस्टर्न टॉयलेट तथा वॉशबेसिन क्षेत्र।',
        },
        'gal-dorm': {
          title: 'मल्टी-बेड डॉर्मिटरी विंग',
          caption:
            'ताज़ा चादरों, साइड टेबल और बेड के पास चार्जिंग पॉइंट्स के साथ सुव्यवस्थित सिंगल एवं साझा बेड।',
        },
      },
    },
    location: {
      kicker: 'लोकेशन और कनेक्टिविटी',
      heading: 'शहर के क़रीब ठहरें',
      subtitle:
        'कालूपुर और रिलीफ रोड के सुगम क्षेत्र में स्थित Hotel Aaram Kalupur अहमदाबाद के मुख्य रेलवे स्टेशन और ऐतिहासिक केंद्रों के बेहद क़रीब है।',
      mapBadge: 'कालूपुर · रिलीफ रोड क्षेत्र, अहमदाबाद',
      zoomInAria: 'मैप ज़ूम इन करें',
      zoomOutAria: 'मैप ज़ूम आउट करें',
      resetMapAria: 'मैप रीसेट करें',
      interactivePinLabel: 'इंटरैक्टिव स्थान पिन',
      openMaps: 'Maps खोलें',
      nearbyTitle: 'नज़दीकी स्टेशन और शहर के आकर्षण',
      getDirectionsMaps: 'Google Maps पर दिशा पाएँ',
      hotelPinShort: 'Hotel Aaram',
      categories: {
        Hotel: 'होटल',
        Transit: 'यातायात',
        'Heritage & Market': 'विरासत और बाज़ार',
      },
      landmarks: {
        'hotel-aaram': {
          name: 'Hotel Aaram Kalupur',
          note: 'कालूपुर / रिलीफ रोड क्षेत्र, अहमदाबाद में स्थित।',
        },
        'kalupur-station': {
          name: 'अहमदाबाद जंक्शन (कालूपुर रेलवे स्टेशन)',
          note: 'अहमदाबाद को गुजरात और पूरे भारत से जोड़ने वाला प्रमुख रेलवे जंक्शन।',
        },
        'relief-road': {
          name: 'रिलीफ रोड कमर्शियल कॉरिडोर',
          note: 'पास ही स्थित प्रसिद्ध शॉपिंग, इलेक्ट्रॉनिक्स और स्थानीय खान-पान का बाज़ार।',
        },
        'jhulta-minar': {
          name: 'सीदी बशीर मस्जिद (झूलता मीनार)',
          note: 'कालूपुर क्षेत्र की ऐतिहासिक स्थापत्य धरोहर।',
        },
        'teen-darwaza': {
          name: 'तीन दरवाज़ा और मानेक चौक',
          note: 'पुराने शहर का ऐतिहासिक प्रवेश द्वार और शाम के स्ट्रीट फूड के लिए प्रसिद्ध चौक।',
        },
        sabarmati: {
          name: 'साबरमती रिवरफ्रंट',
          note: 'शहर के मध्य में स्थित सुंदर सैरगाह और दर्शनीय स्थल।',
        },
      },
    },
    contact: {
      kicker: 'संपर्क और सीधी बुकिंग',
      heading: 'आपका ठहराव यहीं से शुरू होता है',
      subtitle:
        'कमरे की उपलब्धता, पारिवारिक बुकिंग या मार्ग की जानकारी के लिए सीधे हमारे फ्रंट डेस्क से जुड़ें। बिना किसी अतिरिक्त शुल्क के सीधे WhatsApp पर अपनी पूछताछ भेजें।',
      whatsappBookingBtn: 'बुकिंग के लिए WhatsApp करें',
      callHotelBtn: 'होटल को कॉल करें',
      emailHotelBtn: 'होटल को ईमेल करें',
      getDirectionsBtn: 'दिशा-निर्देश पाएँ',
      instagramBtn: 'Instagram',
      phoneWhatsappLabel: 'फ़ोन और WhatsApp',
      emailLabel: 'ईमेल',
      frontDeskHoursLabel: 'फ्रंट डेस्क समय',
      frontDeskHoursValue: '24 घंटे खुला',
      locationLabel: 'स्थान',
      locationValue: 'कालूपुर / रिलीफ रोड, अहमदाबाद',
      formHeading: 'बुकिंग पूछताछ भेजें',
      formSubtitle:
        'फ़ॉर्मेट किया गया WhatsApp बुकिंग संदेश तैयार करने के लिए नीचे अपने ठहराव का विवरण भरें।',
      guestNameLabel: 'अतिथि का नाम *',
      guestNamePlaceholder: 'आपका पूरा नाम',
      phoneLabel: 'फ़ोन नंबर *',
      phonePlaceholder: '+91 98XXX XXXXX',
      checkInLabel: 'चेक-इन तिथि *',
      checkOutLabel: 'चेक-आउट तिथि *',
      guestsLabel: 'अतिथियों की संख्या',
      guestOptions: [
        { value: '1 अतिथि', label: '1 अतिथि' },
        { value: '2 अतिथि', label: '2 अतिथि' },
        { value: '3 अतिथि', label: '3 अतिथि' },
        { value: '4 अतिथि', label: '4 अतिथि' },
        { value: '5+ अतिथि (परिवार / समूह)', label: '5+ अतिथि (परिवार / समूह)' },
      ],
      roomPreferenceLabel: 'कमरे की पसंद',
      messageLabel: 'संदेश / विशेष अनुरोध',
      messagePlaceholder: 'आगमन का समय, अतिरिक्त बेड की आवश्यकता या अन्य प्रश्न...',
      submitBtn: 'WhatsApp पूछताछ तैयार करें',
      errors: {
        nameRequired: 'कृपया अपना पूरा नाम दर्ज करें।',
        phoneInvalid: 'कृपया एक मान्य संपर्क फ़ोन नंबर दर्ज करें।',
        datesRequired: 'कृपया चेक-इन और चेक-आउट दोनों तिथियाँ चुनें।',
        checkOutBeforeCheckIn: 'चेक-आउट तिथि चेक-इन तिथि से पहले नहीं हो सकती।',
      },
      inquiryReadyTitle: 'आपका WhatsApp बुकिंग संदेश तैयार है',
      sendViaWhatsApp: 'WhatsApp से भेजें',
      sendViaEmail: 'ईमेल से भेजें',
      copyText: 'टेक्स्ट कॉपी करें',
      copiedText: 'कॉपी हो गया',
      inquiryGreeting: 'नमस्ते Hotel Aaram Kalupur,',
      inquiryIntro: 'मैं कमरा बुकिंग के बारे में पूछताछ करना चाहता/चाहती हूँ:',
      inquiryFields: {
        guestName: 'अतिथि का नाम',
        phone: 'फ़ोन नंबर',
        checkIn: 'चेक-इन तिथि',
        checkOut: 'चेक-आउट तिथि',
        guests: 'अतिथियों की संख्या',
        roomPreference: 'कमरे की पसंद',
        message: 'संदेश',
      },
      inquiryClosing: 'कृपया उपलब्धता और कमरे की दर की पुष्टि करें। धन्यवाद।',
      emailSubjectPrefix: 'कमरा बुकिंग पूछताछ',
      quickWhatsAppMsg:
        'नमस्ते Hotel Aaram Kalupur, मैं कमरा बुक करने के बारे में पूछताछ करना चाहता/चाहती हूँ।',
    },
    footer: {
      tagline:
        'आरामदायक ठहराव. आत्मीय आतिथ्य. अहमदाबाद के कालूपुर में सुकून से विश्राम करने की जगह।',
      address: 'कालूपुर / रिलीफ रोड क्षेत्र के पास · कालूपुर, अहमदाबाद, गुजरात, भारत',
      quickLinksTitle: 'त्वरित लिंक',
      connectTitle: 'संपर्क और पता',
      whatsappContact: 'WhatsApp संपर्क',
      callAction: 'कॉल',
      emailAction: 'ईमेल',
      googleMapsLocation: 'Google Maps लोकेशन',
      instagramLabel: 'Instagram',
      rightsReserved: 'सर्वाधिकार सुरक्षित।',
      countryLine: 'अहमदाबाद, गुजरात, भारत',
    },
    floatingWhatsApp: {
      label: 'WhatsApp करें',
      ariaLabel: 'Hotel Aaram Kalupur से WhatsApp पर चैट करें',
    },
    faq: {
      kicker: 'अक्सर पूछे जाने वाले प्रश्न',
      heading: 'ठहराव से पहले उपयोगी जानकारी',
      subtitle:
        'कालूपुर में हमारे स्थान, कमरे की श्रेणियों, सुविधाओं और फ्रंट डेस्क से सीधे संपर्क करने से जुड़े सामान्य प्रश्नों के उत्तर यहाँ देखें।',
      expandAll: 'सभी खोलें',
      collapseAll: 'सभी बंद करें',
      quickNavLabel: 'सवाल-जवाब (FAQ)',
      stillHaveQuestions: 'यात्रा से जुड़ा कोई अन्य प्रश्न है?',
      chatWhatsAppBtn: 'WhatsApp पर पूछें',
      items: [
        {
          id: 'faq-location',
          question: 'अहमदाबाद में Hotel Aaram Kalupur कहाँ स्थित है?',
          answer:
            'Hotel Aaram Kalupur गुजरात के अहमदाबाद में कालूपुर / रिलीफ रोड क्षेत्र में स्थित है, जो अहमदाबाद जंक्शन (कालूपुर रेलवे स्टेशन), स्थानीय बाज़ारों और ऐतिहासिक स्थलों के निकट है। आप लोकेशन अनुभाग से Google Maps के माध्यम से सटीक दिशा-निर्देश देख सकते हैं।',
        },
        {
          id: 'faq-rooms',
          question: 'Hotel Aaram Kalupur में किस प्रकार के कमरे उपलब्ध हैं?',
          answer:
            'यहाँ चार आवास श्रेणियाँ उपलब्ध हैं: स्टैंडर्ड रूम, डीलक्स रूम, फैमिली रूम और डॉर्मिटरी। आप अकेले यात्रा कर रहे हों, व्यावसायिक दौरे पर हों, या परिवार व समूह के साथ ठहरना चाहते हों — उपयुक्त विकल्प की पुष्टि के लिए रिसेप्शन से संपर्क कर सकते हैं।',
        },
        {
          id: 'faq-amenities',
          question: 'ठहराव के दौरान कौन-सी सुविधाएँ मिलती हैं?',
          answer:
            'होटल में एयर कंडीशनिंग, मुफ़्त Wi-Fi, रूम सर्विस, 24-घंटे रिसेप्शन, फैमिली रूम्स, दैनिक हाउसकीपिंग और खुली टेरेस की सुविधा उपलब्ध है।',
        },
        {
          id: 'faq-booking',
          question: 'कमरे की दर, उपलब्धता या सीधी बुकिंग के लिए संपर्क कैसे करें?',
          answer:
            'आप हमारे फ्रंट डेस्क से सीधे +91 9712810429 पर WhatsApp या फ़ोन कॉल द्वारा संपर्क कर सकते हैं, hotel.aaram.kalupur@gmail.com पर ईमेल भेज सकते हैं, या इसी पेज पर दिया गया बुकिंग पूछताछ फ़ॉर्म भरकर अपनी तिथियाँ सीधे WhatsApp पर भेज सकते हैं।',
        },
        {
          id: 'faq-reception',
          question: 'क्या देर रात या सुबह जल्दी आने पर रिसेप्शन उपलब्ध रहता है?',
          answer:
            'जी हाँ, Hotel Aaram Kalupur में 24-घंटे रिसेप्शन सेवा संचालित होती है। यदि आपकी ट्रेन सुबह जल्दी या देर रात पहुँचती है, तो कृपया संदेश या कॉल करते समय अपना संभावित आगमन समय साझा करें ताकि हमारी टीम आपकी सहायता कर सके।',
        },
        {
          id: 'faq-family-group',
          question: 'क्या परिवारों और समूह यात्रियों के लिए उपयुक्त कमरे उपलब्ध हैं?',
          answer:
            'जी हाँ, हमारे फैमिली रूम्स और सुव्यवस्थित डॉर्मिटरी विकल्प परिवारों और समूह ठहराव के लिए उपयुक्त हैं। अपने समूह के अनुसार बेड व्यवस्था और वर्तमान उपलब्धता की पुष्टि करने के लिए कृपया WhatsApp या फ़ोन पर सीधे संपर्क करें।',
        },
      ],
    },
  },
};

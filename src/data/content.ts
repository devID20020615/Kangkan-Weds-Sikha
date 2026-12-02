export type Lang = 'as' | 'en';

export interface BlessingItem {
  id: string;
  authorName: string;
  relation: 'family' | 'friends';
  city: string;
  message: string;
  createdAt: string;
}

export interface RsvpSummary {
  totalResponses: number;
  attendingResponses: number;
  totalAttendingGuests: number;
  weddingGuests: number;
  receptionGuests: number;
}

export interface RsvpReceipt {
  id: string;
  guestName: string;
  attendance: 'attending' | 'unable';
  events: 'both' | 'wedding' | 'reception';
  guestCount: number;
  createdAt: string;
}

const ASSAMESE_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function formatNumber(value: number | string, lang: Lang): string {
  const str = String(value);
  if (lang !== 'as') return str;
  return str.replace(/\d/g, (digit) => ASSAMESE_DIGITS[Number(digit)] ?? digit);
}

export function padTwoDigits(value: number, lang: Lang): string {
  const padded = String(Math.max(0, Math.floor(value))).padStart(2, '0');
  return formatNumber(padded, lang);
}

export const WEDDING_DATE_ISO = '2026-12-11T00:00:00+05:30';

export const EXTERNAL_LINKS = {
  weddingCalendar:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+of+Kangkan+and+Sikha&dates=20261211/20261212&location=Own+Residence,+Matia,+near+AGVB,+Dist.+Goalpara,+Assam',
  receptionCalendar:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Reception+of+Kangkan+and+Sikha&dates=20261213/20261214&location=Own+Residence,+Matia,+near+AGVB,+Dist.+Goalpara,+Assam',
  googleMaps: 'https://maps.app.goo.gl/TE8uYhvAwBt1phY49',
};

export const CONTENT = {
  as: {
    invocation: '॥ শ্ৰীগণেশায় নমঃ ॥',
    brandWordmark: 'কংকন আৰু শিখা',
    groomName: 'কংকন',
    brideName: 'শিখা',
    ampersand: 'আৰু',
    fullHostName: 'কংকন ৰয়',
    weddingDatesShort: '১১ আৰু ১৩ ডিচেম্বৰ, ২০২৬',
    locationShort: 'মাটিয়া, গোৱালপাৰা, অসম',
    nav: {
      story: 'আমাৰ কথা',
      events: 'অনুষ্ঠান',
      venue: 'স্থান',
      blessings: 'আশীৰ্বাদ',
      rsvp: 'উপস্থিতি জনাওক',
      menuOpen: 'মেনু খোলক',
      menuClose: 'মেনু বন্ধ কৰক',
    },
    curtain: {
      eyebrow: 'শুভ বিবাহৰ সাদৰ আমন্ত্ৰণ',
      subtitle: 'মাটিয়া, গোৱালপাৰা · ১১ আৰু ১৩ ডিচেম্বৰ, ২০২৬',
      openWithAudio: 'সংগীতসহ আমন্ত্ৰণ খোলক',
      openSilent: 'নীৰৱে প্ৰৱেশ কৰক',
      openMain: 'আমন্ত্ৰণ খোলক',
      audioChoiceLabel: 'মৃদু বাঁহীৰ সুৰসহ প্ৰৱেশ কৰক',
    },
    utility: {
      audioOn: 'সুৰ চলি আছে',
      audioOff: 'মৃদু সুৰ',
      switchToOther: 'English',
    },
    hero: {
      kicker: 'শুভ বিবাহৰ আমন্ত্ৰণ',
      lead: 'আমাৰ বিবাহৰ শুভ উপলক্ষে আপোনাক সপৰিয়ালে উপস্থিত থাকি আশীৰ্বাদ প্ৰদান কৰিবলৈ সাদৰে আমন্ত্ৰণ জনালোঁ।',
      ctaPrimary: 'উপস্থিতি নিশ্চিত কৰক',
      ctaSecondary: 'অনুষ্ঠানসমূহ চাওক',
      countdownLabel: 'শুভ লগ্নলৈ বাকী',
      countdownCelebrated: 'শুভ বিবাহ সম্পন্ন — সকলোৰে আশীৰ্বাদ কামনা',
      days: 'দিন',
      hours: 'ঘণ্টা',
      minutes: 'মিনিট',
      seconds: 'চেকেণ্ড',
      portraitCaption: 'কংকন আৰু শিখা · মাটিয়া, গোৱালপাৰা, অসম',
    },
    story: {
      eyebrow: 'আমাৰ আমন্ত্ৰণ',
      headlineOne: 'দুটা হৃদয়। এটা শুভ দিন।',
      headlineTwo: 'আনন্দৰে আপোনাক আমন্ত্ৰণ',
      bodyLead:
        'অসমীয়া পৰম্পৰা, পৰিয়ালৰ স্নেহ আৰু আপোনজনৰ আশীৰ্বাদৰ মাজেৰে আমাৰ নতুন জীৱনৰ যাত্ৰা আৰম্ভ হ’বলৈ গৈ আছে।',
      bodySecond:
        'আমাৰ বিবাহৰ শুভ উপলক্ষে আপোনাক সপৰিয়ালে উপস্থিত থাকি আশীৰ্বাদ প্ৰদান কৰিবলৈ সাদৰে আমন্ত্ৰণ জনালোঁ। আপোনাৰ উপস্থিতিয়ে আমাৰ আনন্দ দুগুণে বৃদ্ধি কৰিব।',
      pullQuote: '“যেতিয়া দুটি পৰিয়াল এক হয়, আশীৰ্বাদেই আটাইতকৈ মূল্যৱান উপহাৰ।”',
      heritageEyebrow: 'অসমীয়া সংস্কৃতিৰ ঐতিহ্য',
      heritageTitle: 'পৰম্পৰাৰ মাঙ্গলিক প্ৰতীক',
      heritageSubtitle:
        'আমাৰ বিবাহৰ প্ৰতিটো সজ্জা আৰু ৰং অসমৰ চহকী তাঁতশাল, আতিথ্য আৰু মাঙ্গলিক ঐতিহ্যৰ পৰা অনুপ্ৰাণিত।',
      motifs: [
        {
          id: 'gamosa',
          index: '০১',
          title: 'ফুলাম গামোচা',
          subtitle: 'আদৰ আৰু সন্মানৰ প্ৰতীক',
          description:
            'শুভ্ৰ পাট-সূতা আৰু ৰঙা ফুলাম বুটাৰে বোৱা গামোচা অসমীয়া বিবাহত বয়োজ্যেষ্ঠসকলক সন্মান আৰু অতিথিক আন্তৰিক আদৰণি জনোৱাৰ চিৰন্তন প্ৰতীক।',
        },
        {
          id: 'jaapi',
          index: '০২',
          title: 'ফুলাম জাপি',
          subtitle: 'মঙ্গল আৰু আতিথ্যৰ চিহ্ন',
          description:
            'টকৌপাত আৰু বাঁহৰ সূক্ষ্ম কাৰুকাৰ্যৰে সজোৱা ফুলাম জাপি অসমৰ গৌৰৱ, শুভ কামনা আৰু উষ্ম আতিথ্যৰ ঐতিহ্যবাহী নিদৰ্শন।',
        },
        {
          id: 'xorai',
          index: '০৩',
          title: 'সঁফুৰা শৰাই',
          subtitle: 'পৱিত্ৰ অৰ্ঘ্য আৰু তামোল-পাণ',
          description:
            'কাঁহৰ ঢাকনিযুক্ত শৰাইত তামোল-পাণ আৰু গামোচা আগবঢ়াই অতিথি আৰু বয়োজ্যেষ্ঠসকলক শ্ৰদ্ধা নিবেদন কৰা অসমীয়া সমাজৰ অনুপম ৰীতি।',
        },
        {
          id: 'muga',
          index: '০৪',
          title: 'সোণালী মুগা আৰু গছ-বুটা',
          subtitle: 'চিৰস্থায়ী সমৃদ্ধিৰ বোৱনি',
          description:
            'অসমৰ প্ৰাকৃতিক সোণালী মুগা পাট আৰু মেখেলা-চাদৰৰ গছ-বুটা নক্সাই জীৱনৰ উজ্জ্বলতা, সম্প্ৰীতি আৰু অটুট বান্ধোনৰ প্ৰতীক বহন কৰে।',
        },
      ],
    },
    events: {
      eyebrow: 'শুভ কাৰ্যসূচী',
      title: 'বিবাহ আৰু ৰিছেপচন',
      subtitle: 'আমাৰ দুয়োটা শুভ অনুষ্ঠানতে আপোনাৰ সপৰিয়াল উপস্থিতি আৰু আশীৰ্বাদ কামনা কৰিলোঁ।',
      addToCalendar: 'কেলেণ্ডাৰত যোগ কৰক',
      venueLabel: 'স্থান',
      items: [
        {
          id: 'wedding',
          index: '০১',
          dayNumber: '১১',
          monthYear: 'ডিচেম্বৰ ২০২৬',
          weekday: 'শুক্ৰবাৰ',
          title: 'শুভ বিবাহ',
          venueNote: 'নিজা বাসগৃহত অনুষ্ঠিত হ’ব',
          addressLine: 'মাটিয়া, AGVB ৰ ওচৰত, গোৱালপাৰা, অসম',
          description:
            'মাঙ্গলিক উৰুলি, বৰমালা আৰু বৈদিক বিবাহ ৰীতি-নীতিৰে কংকন আৰু শিখাৰ শুভ পৰিণয় সম্পন্ন হ’ব।',
          calendarUrl: EXTERNAL_LINKS.weddingCalendar,
        },
        {
          id: 'reception',
          index: '০২',
          dayNumber: '১৩',
          monthYear: 'ডিচেম্বৰ ২০২৬',
          weekday: 'দেওবাৰ',
          title: 'ৰিছেপচন',
          venueNote: 'সপৰিয়ালে আপোনাৰ আশীৰ্বাদ কামনা',
          addressLine: 'নিজা বাসগৃহ, মাটিয়া, গোৱালপাৰা, অসম',
          description:
            'নৱদম্পতীক আশীৰ্বাদ জনাবলৈ আৰু পৰিয়াল-বন্ধুবৰ্গৰ সৈতে আনন্দৰ ভোজত অংশ ল’বলৈ আন্তৰিক আমন্ত্ৰণ।',
          calendarUrl: EXTERNAL_LINKS.receptionCalendar,
        },
      ],
    },
    venue: {
      eyebrow: 'অনুষ্ঠানৰ স্থান আৰু যাতায়াত',
      title: 'মাটিয়া, গোৱালপাৰা',
      addressHeading: 'ঠিকনা',
      addressLine1: 'নিজা বাসগৃহ, মাটিয়া, AGVB ৰ ওচৰত',
      addressLine2: 'মাটিয়া, জিলা গোৱালপাৰা, অসম',
      addressFullCopy: 'Own Residence, Matia, near AGVB, Matia, Dist. Goalpara, Assam',
      openMaps: 'গুগুল মেপত চাওক',
      copyAddress: 'ঠিকনা কপি কৰক',
      copiedAddress: 'ঠিকনা কপি কৰা হ’ল',
      travelHeading: 'পৌঁছোৱাৰ সুবিধাজনক পথ',
      tabs: {
        road: 'পথেৰে',
        rail: 'ৰে’লেৰে',
        air: 'বিমানেৰে',
      },
      travelDetails: {
        road: {
          title: 'ৰাষ্ট্ৰীয় ঘাইপথ ১৭ (NH-17) পথেৰে',
          distance: 'গোৱালপাৰা চহৰৰ পৰা প্ৰায় ১২ কিঃমিঃ · ২০ মিনিট',
          body: 'গোৱালপাৰা চহৰ বা কৃষ্ণাইৰ পৰা NH-17 পথেৰে সহজে মাটিয়া বজাৰ আৰু AGVB বেংকৰ ওচৰৰ নিজা বাসগৃহলৈ আহিব পাৰিব।',
        },
        rail: {
          title: 'গোৱালপাৰা টাউন ৰে’লৱে ষ্টেচন (GLPT)',
          distance: 'মাটিয়াৰ পৰা প্ৰায় ১৪ কিঃমিঃ · ২৫ মিনিট',
          body: 'গুৱাহাটী, নতুন বঙাইগাঁও আৰু ধুবুৰীৰ পৰা নিয়মীয়া ৰে’ল সেৱা উপলব্ধ। ষ্টেচনৰ পৰা মাটিয়ালৈ সহজতে টেক্সি বা অ’টো পোৱা যায়।',
        },
        air: {
          title: 'লোকপ্ৰিয় গোপীনাথ বৰদলৈ আন্তঃৰাষ্ট্ৰীয় বিমানবন্দৰ (GAU)',
          distance: 'গুৱাহাটী বিমানবন্দৰৰ পৰা প্ৰায় ১১৫ কিঃমিঃ · ৩ ঘণ্টা',
          body: 'গুৱাহাটী বিমানবন্দৰৰ পৰা ব্ৰহ্মপুত্ৰ উপত্যকাৰ মনোমোহা NH-17 পথেৰে দুধনৈ আৰু কৃষ্ণাই হৈ পোনে পোনে মাটিয়ালৈ আহিব পাৰিব।',
        },
      },
      mapCardTitle: 'ব্ৰহ্মপুত্ৰ উপত্যকা পথ-নিৰ্দেশনা',
      mapCardCaption: 'গুৱাহাটী · কৃষ্ণাই · মাটিয়া (AGVB ৰ ওচৰত) · গোৱালপাৰা',
    },
    hospitality: {
      eyebrow: 'আপোনাৰ সঁহাৰি আৰু শুভেচ্ছা',
      title: 'উপস্থিতি জনাওক আৰু আশীৰ্বাদ লিখক',
      subtitle:
        'আপোনাৰ আগমনৰ খবৰ জনালে আতিথ্যৰ আয়োজন সুন্দৰকৈ কৰাত সহায় হ’ব, লগতে নৱদম্পতীৰ বাবে আপোনাৰ আশীৰ্বাদ লিখি থ’ব পাৰিব।',
      summaryLabel: 'ইতিমধ্যে নিশ্চিত অতিথি',
      summaryGuests: 'জন অতিথি',
      summaryWedding: 'বিবাহত',
      summaryReception: 'ৰিছেপচনত',
      rsvp: {
        heading: 'উপস্থিতি নিশ্চিত কৰক (RSVP)',
        subheading: 'আপোনাৰ ব্যক্তিগত ফোন নম্বৰ আৰু বাৰ্তা কেৱল পৰিয়ালৰ বাবে গোপনীয় হৈ থাকিব।',
        nameLabel: 'আপোনাৰ সম্পূৰ্ণ নাম',
        namePlaceholder: 'উদাহৰণঃ ড° মনোজ শৰ্মা',
        attendanceLabel: 'আপুনি উপস্থিত থাকিব পাৰিবনে?',
        attendingYes: 'নিশ্চয় উপস্থিত থাকিম',
        attendingNo: 'ক্ষমা কৰিব, উপস্থিত থাকিব নোৱাৰিম',
        eventsLabel: 'কোনটো অনুষ্ঠানত যোগদান কৰিব?',
        eventBoth: 'দুয়োটা অনুষ্ঠান (১১ আৰু ১৩ ডিচেম্বৰ)',
        eventWedding: 'শুভ বিবাহ (১১ ডিচেম্বৰ)',
        eventReception: 'ৰিছেপচন (১৩ ডিচেম্বৰ)',
        guestsLabel: 'পৰিয়ালৰ মুঠ সদস্য সংখ্যা',
        phoneLabel: 'ফোন নম্বৰ (ঐচ্ছিক)',
        phonePlaceholder: 'যেনেঃ ৯৮৬৪০ XXXXX',
        noteLabel: 'পৰিয়ালৰ বাবে কোনো বিশেষ বাৰ্তা (ঐচ্ছিক)',
        notePlaceholder: 'আগমনৰ সময় বা অন্য কোনো তথ্য...',
        submit: 'উপস্থিতি পঞ্জীয়ন কৰক',
        submitting: 'সংৰক্ষণ হৈ আছে...',
        receiptTitle: 'আপোনাৰ সঁহাৰি গ্ৰহণ কৰা হ’ল',
        receiptThanksAttending: 'আপোনাক সপৰিয়ালে আদৰণি জনাবলৈ আমি আগ্ৰহেৰে অপেক্ষা কৰি আছোঁ।',
        receiptThanksUnable: 'আপোনাৰ সঁহাৰিৰ বাবে ধন্যবাদ। দূৰৰ পৰাই আপোনাৰ আশীৰ্বাদ কামনা কৰিলোঁ।',
        receiptName: 'অতিথি',
        receiptEvents: 'অনুষ্ঠান',
        receiptCount: 'সদস্য সংখ্যা',
        submitAnother: 'আন এগৰাকী অতিথিৰ তথ্য দিয়ক',
      },
      blessings: {
        heading: 'আশীৰ্বাদ আৰু শুভেচ্ছা বেৰ',
        subheading: 'অসমীয়া বা ইংৰাজীত কংকন আৰু শিখালৈ আপোনাৰ হিয়াভৰা আশীৰ্বাদ লিখক।',
        nameLabel: 'আপোনাৰ নাম',
        namePlaceholder: 'আপোনাৰ নাম লিখক',
        relationLabel: 'সম্বন্ধ',
        relationFamily: 'পৰিয়াল',
        relationFriends: 'বন্ধু-বান্ধৱ',
        cityLabel: 'চহৰ / ঠাই (ঐচ্ছিক)',
        cityPlaceholder: 'যেনেঃ গোৱালপাৰা, গুৱাহাটী',
        messageLabel: 'আপোনাৰ আশীৰ্বাদ বা শুভেচ্ছা',
        messagePlaceholder: 'কংকন আৰু শিখাৰ নতুন জীৱনৰ বাবে আপোনাৰ আশীৰ্বাদ লিখক...',
        submit: 'আশীৰ্বাদ প্ৰেৰণ কৰক',
        submitting: 'প্ৰেৰণ হৈ আছে...',
        filterAll: 'সকলো',
        filterFamily: 'পৰিয়াল',
        filterFriends: 'বন্ধু-বান্ধৱ',
        loading: 'আশীৰ্বাদসমূহ লোড হৈ আছে...',
        error: 'আশীৰ্বাদসমূহ লোড কৰিব পৰা নগ’ল।',
        retry: 'পুনৰ চেষ্টা কৰক',
        empty: 'এই শাখাত এতিয়ালৈ কোনো আশীৰ্বাদ নাই। প্ৰথম আশীৰ্বাদ লিখক।',
        toastSuccess: 'আপোনাৰ আশীৰ্বাদ শুভেচ্ছা বেৰত যোগ কৰা হ’ল।',
      },
    },
    footer: {
      warmRegards: 'শুভেচ্ছাসহ',
      hostName: 'কংকন ৰয়',
      familyLine: 'মাটিয়া, গোৱালপাৰা, অসম',
      metaLine: 'কংকন আৰু শিখা · ১১ আৰু ১৩ ডিচেম্বৰ, ২০২৬',
      replayCurtain: 'আমন্ত্ৰণ পত্ৰ পুনৰ চাওক',
      creditLabel: 'Designed & Developed by:',
      creditName: 'Devid Saud',
    },
  },
  en: {
    invocation: '॥ শ্ৰীগণেশায় নমঃ ॥',
    brandWordmark: 'Kangkan & Sikha',
    groomName: 'Kangkan',
    brideName: 'Sikha',
    ampersand: '&',
    fullHostName: 'Kangkan Roy',
    weddingDatesShort: '11 & 13 December 2026',
    locationShort: 'Matia, Goalpara, Assam',
    nav: {
      story: 'Story',
      events: 'Events',
      venue: 'Venue',
      blessings: 'Blessings',
      rsvp: 'RSVP',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    curtain: {
      eyebrow: 'Assamese Wedding Invitation',
      subtitle: 'Matia, Goalpara · 11 & 13 December 2026',
      openWithAudio: 'Open with Ceremonial Flute',
      openSilent: 'Enter Silently',
      openMain: 'Open Invitation',
      audioChoiceLabel: 'Play gentle Assamese bamboo flute ambiance',
    },
    utility: {
      audioOn: 'Sound On',
      audioOff: 'Sound Off',
      switchToOther: 'অসমীয়া',
    },
    hero: {
      kicker: 'Wedding Invitation',
      lead: 'We cordially request the pleasure of your gracious presence and blessings, along with your family, on the auspicious occasion of our marriage.',
      ctaPrimary: 'Confirm Attendance',
      ctaSecondary: 'View Celebrations',
      countdownLabel: 'Counting down to the wedding day',
      countdownCelebrated: 'Celebrating the union of Kangkan & Sikha',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      portraitCaption: 'Kangkan & Sikha — Matia, Goalpara, Assam',
    },
    story: {
      eyebrow: 'With Joy, We Invite You',
      headlineOne: 'Two hearts. One auspicious day.',
      headlineTwo: 'Woven in Assamese tradition',
      bodyLead:
        'Rooted in the warmth of Assam’s handloom heritage, family elders’ blessings, and timeless hospitality, we gather our dearest ones to mark the beginning of our life together.',
      bodySecond:
        'We cordially request the pleasure of your gracious presence and blessings, along with your family, on the auspicious occasion of our marriage in Matia, Goalpara.',
      pullQuote: '“When two families unite, your presence and blessings are our most cherished heirloom.”',
      heritageEyebrow: 'Assamese Cultural Motifs',
      heritageTitle: 'Symbols woven into our celebration',
      heritageSubtitle:
        'Every pattern, border, and hue across this invitation honours the sacred craft traditions of Assam.',
      motifs: [
        {
          id: 'gamosa',
          index: '01',
          title: 'Phulam Gamosa',
          subtitle: 'Emblem of honour and welcome',
          description:
            'Handwoven in ivory cotton and sindoor-red floral motifs, the Gamosa is presented to elders and guests as Assam’s deepest gesture of respect and warmth.',
        },
        {
          id: 'jaapi',
          index: '02',
          title: 'Fulam Jaapi',
          subtitle: 'Crown of auspicious hospitality',
          description:
            'Crafted from tightly woven bamboo and tokou-pat with crimson arches and golden motifs, the ornamental Jaapi greets honoured guests at joyful celebrations.',
        },
        {
          id: 'xorai',
          index: '03',
          title: 'Bell-Metal Xorai',
          subtitle: 'Sacred offering of tamul-paan',
          description:
            'An heirloom bell-metal tray crowned with a domed lid, traditionally used to offer betel nut and leaf as a mark of reverence and familial grace.',
        },
        {
          id: 'muga',
          index: '04',
          title: 'Golden Muga & Gach-Buta',
          subtitle: 'Loom motifs of enduring union',
          description:
            'Inspired by Assam’s luminous golden Muga silk and the Gach-Buta tree-and-birds motif, symbolizing harmony, prosperity, and a lifelong bond.',
        },
      ],
    },
    events: {
      eyebrow: 'Wedding Celebrations',
      title: 'Two Days of Joy & Blessings',
      subtitle: 'We look forward to celebrating both the Wedding and the Reception with you and your family.',
      addToCalendar: 'Add to Calendar',
      venueLabel: 'Venue',
      items: [
        {
          id: 'wedding',
          index: '01',
          dayNumber: '11',
          monthYear: 'December 2026',
          weekday: 'Friday',
          title: 'The Wedding',
          venueNote: 'Solemnised at the family residence',
          addressLine: 'Own Residence, Matia, near AGVB, Goalpara, Assam',
          description:
            'Join us for the sacred wedding ceremonies accompanied by traditional Assamese blessings, uruli, and familial warmth.',
          calendarUrl: EXTERNAL_LINKS.weddingCalendar,
        },
        {
          id: 'reception',
          index: '02',
          dayNumber: '13',
          monthYear: 'December 2026',
          weekday: 'Sunday',
          title: 'The Reception',
          venueNote: 'Your blessings, with your family',
          addressLine: 'Own Residence, Matia, near AGVB, Goalpara, Assam',
          description:
            'An evening of warm hospitality, traditional cuisine, and joyful fellowship as we celebrate the newlyweds with relatives and friends.',
          calendarUrl: EXTERNAL_LINKS.receptionCalendar,
        },
      ],
    },
    venue: {
      eyebrow: 'Venue & Travel Guide',
      title: 'Matia, Goalpara, Assam',
      addressHeading: 'Residence Address',
      addressLine1: 'Own Residence, Matia, near AGVB, Matia',
      addressLine2: 'District Goalpara, Assam',
      addressFullCopy: 'Own Residence, Matia, near AGVB, Matia, Dist. Goalpara, Assam',
      openMaps: 'Open in Google Maps',
      copyAddress: 'Copy Address',
      copiedAddress: 'Address Copied',
      travelHeading: 'Reaching the Residence',
      tabs: {
        road: 'By Road',
        rail: 'By Rail',
        air: 'By Air',
      },
      travelDetails: {
        road: {
          title: 'Via National Highway 17 (NH-17)',
          distance: 'Approx. 12 km from Goalpara Town · 20 min drive',
          body: 'Smooth highway access from both Goalpara Town and Krishnai. The residence is located right in Matia near the Assam Gramin Vikash Bank (AGVB) branch.',
        },
        rail: {
          title: 'Goalpara Town Railway Station (GLPT)',
          distance: 'Approx. 14 km from Matia · 25 min drive',
          body: 'Well connected by regular trains from Guwahati, New Bongaigaon, and Dhubri. Local cabs and auto-rickshaws are readily available outside the station.',
        },
        air: {
          title: 'Lokpriya Gopinath Bordoloi International Airport (GAU)',
          distance: 'Approx. 115 km from Guwahati · 3 hr scenic drive',
          body: 'Direct flights connect Guwahati to major Indian cities. Take NH-17 west along the Brahmaputra valley via Dudhnoi and Krishnai straight to Matia.',
        },
      },
      mapCardTitle: 'Brahmaputra Valley Route Overview',
      mapCardCaption: 'Guwahati · Krishnai · Matia (near AGVB) · Goalpara Town',
    },
    hospitality: {
      eyebrow: 'RSVP & Blessings',
      title: 'Confirm Attendance & Leave a Blessing',
      subtitle:
        'Let us know if you will be joining us in Matia so we can welcome your family warmly, and share your wishes on our guest blessings wall.',
      summaryLabel: 'Confirmed so far',
      summaryGuests: 'guests attending',
      summaryWedding: 'Wedding',
      summaryReception: 'Reception',
      rsvp: {
        heading: 'Respond to Invitation (RSVP)',
        subheading: 'Your phone number and personal notes are kept private for the host family.',
        nameLabel: 'Full Name',
        namePlaceholder: 'e.g. Dr. Manoj Sharma',
        attendanceLabel: 'Will you be joining us?',
        attendingYes: 'Joyfully Attending',
        attendingNo: 'Regretfully Unable to Attend',
        eventsLabel: 'Which celebrations will you attend?',
        eventBoth: 'Both Events (11 & 13 December)',
        eventWedding: 'The Wedding (11 December)',
        eventReception: 'The Reception (13 December)',
        guestsLabel: 'Number of Family Members',
        phoneLabel: 'Phone Number (Optional)',
        phonePlaceholder: 'e.g. +91 98640 XXXXX',
        noteLabel: 'Note for the Family (Optional)',
        notePlaceholder: 'Expected arrival time or hospitality note...',
        submit: 'Confirm RSVP',
        submitting: 'Saving response...',
        receiptTitle: 'Your RSVP Has Been Recorded',
        receiptThanksAttending: 'We look forward to welcoming you and your family to Matia with warmth.',
        receiptThanksUnable: 'Thank you for letting us know. We will carry your blessings in our hearts.',
        receiptName: 'Guest',
        receiptEvents: 'Celebrations',
        receiptCount: 'Guests',
        submitAnother: 'Submit Another Response',
      },
      blessings: {
        heading: 'Guest Blessings Wall',
        subheading: 'Write a note of warmth and blessings for Kangkan & Sikha in Assamese or English.',
        nameLabel: 'Your Name',
        namePlaceholder: 'Enter your name',
        relationLabel: 'Joining as',
        relationFamily: 'Family',
        relationFriends: 'Friends',
        cityLabel: 'Town / City (Optional)',
        cityPlaceholder: 'e.g. Goalpara, Guwahati',
        messageLabel: 'Your Blessing',
        messagePlaceholder: 'Share your wishes and blessings for Kangkan & Sikha...',
        submit: 'Post Blessing',
        submitting: 'Posting...',
        filterAll: 'All',
        filterFamily: 'Family',
        filterFriends: 'Friends',
        loading: 'Loading blessings...',
        error: 'Could not load guest blessings.',
        retry: 'Try Again',
        empty: 'No blessings in this view yet. Be the first to share your wishes.',
        toastSuccess: 'Your blessing has been added to the wall.',
      },
    },
    footer: {
      warmRegards: 'With warm regards',
      hostName: 'Kangkan Roy',
      familyLine: 'Matia, Goalpara, Assam',
      metaLine: 'Kangkan & Sikha · 11 & 13 December 2026',
      replayCurtain: 'Replay Invitation Reveal',
      creditLabel: 'Designed & Developed by:',
      creditName: 'Devid Saud',
    },
  },
} as const;

/**
 * Wedding Invitation Configuration
 * --------------------------------
 * Update couple details, event schedule, venue info, and couple photos here.
 * All pages and scrolling cards automatically read from this single source of truth.
 */
const WEDDING_CONFIG = {
  pageTitle: "Althaj Ummar & Fathima Masood — Save the Date",

  introVideo: {
    enabled: true,
    posterSrc: "assets/media/envelope-cover.webp",
    src: "assets/media/opening-reveal.mp4",
    openLabel: "Tap to Open Invitation",
    fadeBeforeEndSeconds: 1.15,
  },

  audio: {
    enabled: true,
    src: "assets/media/background-music.mp3",
    loop: true,
  },

  couple: {
    monogram: "A&F",
    groomNames: ["Althaj Ummar"],
    brideNames: ["Fathima Masood"],
    pairs: [
      {
        groom: "Althaj Ummar",
        bride: "Fathima Masood",
        groomParents: "S/o Mr. Ummar C.M & Mrs. Nejiya",
        groomHouse: "Chamakkalayil House, Adimaly",
        brideParents: "D/o Mr. Masood M.U & Mrs. Alima",
        brideHouse: "Myladiyil House, Adimaly",
      },
    ],
    sharingHappiness: "Beloved Family",
  },

  event: {
    coverHeading: "WEDDING",
    leadLine1: "together with our families",
    leadLine2: "joyfully invite you to celebrate",
    dateFull: "Sunday, 17 January 2027",
    dateUppercase: "SUNDAY, 17 JANUARY 2027",
    hijriDate: "9 Sha'ban 1448 AH",
    hijriDateUpper: "9 SHA'BAN 1448 AH",
    day: "Sunday",
    date: "17 January 2027",
    time: "11:00 AM",
    receptionTime: "5:00 PM to 9:00 PM",
    receptionStartTime: "5:00 PM",
    dateDots: "17 · 01 · 2027",
    isoDateTime: "2027-01-17T11:00:00+05:30",
    durationHours: 3,
    receptionIsoDateTime: "2027-01-17T17:00:00+05:30",
    receptionDurationHours: 4,
  },

  venue: {
    name: "Adimaly Gramapanchayath Town Hall",
    address: "Adimaly, Kerala",
    mapsUrl: "https://maps.app.goo.gl/7xdaP54HF8ZoP2LR6?g_st=aw",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=2X55%2BJFX+Adimali+Grama+Panchayath,+Adimali,+Kerala+685561&output=embed",
    mapsLabel: "Open in Google Maps",
  },

  receptionVenue: {
    name: "St. George Cathedral Parish Hall",
    address: "Adimaly, Kerala",
    mapsUrl: "https://maps.app.goo.gl/MmG9kJnvBKaV1jha8?g_st=aw",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=2X64%2BGFF+St.George+Cathedral+Parish+Hall,+Adimali,+Kerala+685561&output=embed",
    mapsLabel: "Open in Google Maps",
  },

  pages: {
    page2: {
      heading: "WEDDING CEREMONY",
    },
    page3: {
      heading: "WEDDING RECEPTION",
      subLabel: "Join us to celebrate on",
      dateShort: "Sunday, 17th Jan 2027",
      scheduleNote: "",
    },
  },

  /**
   * Floral Corner Assets
   * --------------------
   * Exact cropped corners from the supplied transparent floral PNG for crisp,
   * lightweight GPU rendering without stretching or re-decoding oversized textures.
   */
  florals: {
    asset: "assets/media/florals/top-left.webp",
    cornerAssets: {
      "top-left": "assets/media/florals/top-left.webp",
      "top-right": "assets/media/florals/top-right.webp",
      "bottom-left": "assets/media/florals/bottom-left.webp",
      "bottom-right": "assets/media/florals/bottom-right.webp",
    },
    corners: ["top-left", "top-right", "bottom-left", "bottom-right"],
  },

  /**
   * Couple Photos
   * -------------
   * To replace a placeholder with a real photo:
   * 1. Place the image file in assets/photos/ (e.g., couple-page1.png)
   * 2. Set the path string below (e.g., "assets/photos/couple-page1.png")
   * 3. Set mode to "cutout" for transparent PNGs or "framed" for rectangular/portrait photos
   */
  photos: {
    mode: "cutout", // "cutout" | "framed"
    page1: {
      src: "assets/media/couple-cutout.webp",
      alt: "Wedding couple illustration",
      placeholderLabel: "Couple Photo 1",
      placeholderHint: "Add image in config.js",
    },
    page2: {
      src: "assets/media/couple-cutout.webp",
      alt: "Wedding couple illustration",
      placeholderLabel: "Couple Photo 2",
      placeholderHint: "Add image in config.js",
    },
    page3: {
      src: "assets/media/couple-cutout.webp",
      alt: "Wedding couple illustration",
      placeholderLabel: "Couple Photo 3",
      placeholderHint: "Add image in config.js",
    },
  },

  /**
   * Page 4 Onward — Scrolling Editorial Cards
   * -----------------------------------------
   * Reuses the couple, event, and venue data above.
   */
  cards: {
    cordial: {
      bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      heading: "CORDIAL INVITATION",
      intro: "IN THE NAME OF ALLAH, THE MOST GRACIOUS, THE MOST MERCIFUL",
      occasion: "TOGETHER WITH OUR FAMILIES, WE CORDIALLY INVITE YOU TO SHARE IN OUR SPECIAL DAY",
      sharingLabel: "SHARING HAPPINESS",
    },
    childhood: {
      eyebrow: "A GLIMPSE INTO THE PAST",
      heading: "Before We Met...",
      subtitle: "Two little lives, two different stories, and a beautiful future that neither could have imagined.",
      bride: {
        src: "assets/media/childhood-bride.webp",
        alt: "Childhood photograph of the bride, Fathima Masood",
        caption: "The little girl who would one day become a beautiful bride.",
      },
      groom: {
        src: "assets/media/childhood-groom.webp",
        alt: "Childhood photograph of the groom, Althaj Ummar",
        caption: "The little boy whose story was waiting for hers.",
      },
    },
    scratch: {
      heading: "A SECRET FOR YOU",
      buttonLabel: "SCRATCH TO REVEAL",
      caption: "✦ SCRATCH TO REVEAL OUR WEDDING DATE ✦",
    },
    countdown: {
      heading: "COUNTING DOWN",
      caption: "...until the celebration begins",
    },
    portrait: {
      eventType: "Nikkah & Reception",
      dateLine: "Sunday, 17 January 2027",
      hijriLine: "9 Sha'ban 1448 AH",
      src: "assets/media/couple-portrait.webp",
      alt: "Portrait of Althaj Ummar and Fathima Masood",
    },
    note: {
      heading: "A NOTE FOR YOU",
      body: "May Allah bless their union with love, mercy and barakah. With hearts full of joy, we invite you to share in the celebration of our marriage and the beginning of our forever.",
      bgSrc: "assets/media/couple-note-bg.webp",
      bgAlt: "Althaj Ummar and Fathima Masood portrait",
    },
    blessing: {
      heading: "A BLESSING",
      arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
      translation: "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.",
      reference: "SURAH AR-RUM · 30:21",
    },
    findUs: {
      heading: "FIND US · WEDDING",
      openMapLabel: "Open in Maps",
      directionsLabel: "DIRECTIONS →",
      calendarLabel: "ADD TO CALENDAR",
    },
    findUsReception: {
      heading: "FIND US · RECEPTION",
      subLabel: "Join us to celebrate on Sunday, 17th Jan 2027, 5:00 PM to 9:00 PM",
      openMapLabel: "Open in Maps",
      directionsLabel: "DIRECTIONS →",
      calendarLabel: "ADD TO CALENDAR",
    },
    contact: {
      heading: "CONTACT",
      phones: [],
      whatsapp: {
        title: "WhatsApp",
        subtitle: "SEND YOUR WISHES & DUAS",
        number: "",
        buttonLabel: "MESSAGE →",
      },
    },
    closing: {
      duaHeading: "A DUA FOR THE NEWLYWEDS",
      arabicDua: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      translation: "“May Allah bless you both, shower His blessings upon you, and unite you in goodness.”",
      closingNote: "Kindly remember us in your duas",
      shareLabel: "SHARE THE INVITATION",
      footer: "CREATED WITH LOVE",
    },
  },
};

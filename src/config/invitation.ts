/**
 * ============================================================
 *  SANGEETHA NILAYAM — CENTRAL INVITATION CONFIGURATION
 * ============================================================
 *  Every name, date, time, link, image and audio path used on the
 *  website lives here. Edit this file only; components read from it.
 *
 *  • Names are shown exactly as written below, in both languages.
 *  • Dates use ISO format with the India offset (+05:30) so the
 *    countdown is correct for guests in any time zone.
 *  • Image and audio paths point inside /public. See README.md for
 *    how to replace them.
 */

export type Bilingual = { en: string; ta: string };

export interface Person {
  name: string;
}

export interface ScheduleItem {
  title: Bilingual;
  /** Leave undefined when no time has been announced — nothing is invented. */
  time?: Bilingual;
  /** optional decorative photo shown beside the item (see decor below) */
  image?: 'feast';
}

export interface EventDay {
  id: string;
  dayLabel: Bilingual;
  date: Bilingual;
  /** ISO date (India time) of the day, used for calendar maths. */
  isoDate: string;
  heading: Bilingual;
  items: ScheduleItem[];
  visual: 'homam' | 'pooja';
}

export interface Photo {
  src: string;
  /** smaller version for phones / thumbnails */
  srcSmall?: string;
  alt: Bilingual;
  caption?: Bilingual;
  width: number;
  height: number;
}

const img = (name: string) => `/assets/images/${name}.webp`;
const imgSm = (name: string) => `/assets/images/${name}-sm.webp`;

export const invitation = {
  houseName: { en: 'Sangeetha Nilayam', ta: 'சங்கீதா நிலையம்' } as Bilingual,
  divineBlessing: { en: 'Sri Saptakanigal Thunai', ta: 'ஸ்ரீ சப்த கன்னிகள் துணை' } as Bilingual,

  /* ---------------- Family ---------------- */
  family: {
    parents: [{ name: 'Kumar V' }, { name: 'Bhagyalakshmi K' }] as Person[],
    members: [{ name: 'Sureshkumar K (Sunil)' }, { name: 'Sangeetha D (Gowthami)' }] as Person[],
    children: [{ name: 'Akilesh S' }, { name: 'K S Pranav Adhithya' }, { name: 'KS Rhithvik Nilan' }] as Person[],
    /** 'Best Wishes' from — names exactly as supplied */
    bestWishes: [{ name: 'Santhosh Kumar k' }, { name: 'Pavithra s' }, { name: 'Harshath S' }, { name: 'Mithun raj S' }] as Person[],
  },

  /* ---------------- Ceremony schedule ----------------
     Only the times supplied by the family are listed. */
  events: [
    {
      id: 'day-1',
      dayLabel: { en: 'Day 01', ta: 'முதல் நாள்' },
      date: { en: '19 January 2027 · Tuesday', ta: '19 ஜனவரி 2027 · செவ்வாய்க்கிழமை' },
      isoDate: '2027-01-19',
      heading: { en: 'Ganapathi Homam', ta: 'விநாயகர் ஹோமம்' },
      items: [{ title: { en: 'Ganapathi Homam', ta: 'விநாயகர் ஹோமம்' }, time: { en: '7:00 PM', ta: 'மாலை 7:00 மணி' } }],
      visual: 'homam',
    },
    {
      id: 'day-2',
      dayLabel: { en: 'Day 02', ta: 'இரண்டாம் நாள்' },
      date: { en: '20 January 2027 · Wednesday', ta: '20 ஜனவரி 2027 · புதன்கிழமை' },
      isoDate: '2027-01-20',
      heading: { en: 'Housewarming Ceremony', ta: 'சுப கிரகப்பிரவேச விழா' },
      items: [
        { title: { en: 'Satyanarayana Pooja', ta: 'சத்யநாராயண பூஜை' } },
        { title: { en: 'Lunch', ta: 'மதிய விருந்து' }, time: { en: '1:00 PM', ta: 'மதியம் 1:00 மணி' }, image: 'feast' },
      ],
      visual: 'pooja',
    },
  ] as EventDay[],

  /* ---------------- Countdown ----------------
     target       – the moment the countdown runs to (India time).
                    Switch to '2027-01-19T19:00:00+05:30' to count down
                    to the Ganapathi Homam instead.
     celebrationStart – when the first ceremony begins.
     celebrationEnd   – after this a warm “thank you” message is shown. */
  countdown: {
    target: '2027-01-20T00:00:00+05:30',
    targetLabel: { en: 'Housewarming Day · 20 January 2027', ta: 'கிரகப்பிரவேச நாள் · 20 ஜனவரி 2027' } as Bilingual,
    celebrationStart: '2027-01-19T19:00:00+05:30',
    celebrationEnd: '2027-01-21T00:00:00+05:30',
  },

  /* ---------------- Location ----------------
     address: set to null until the family confirms the written address.
     The map link is used exactly as supplied. */
  location: {
    mapsUrl: 'https://maps.app.goo.gl/SJbdYzFSDGgs5zJY8',
    address: null as Bilingual | null,
  },

  /* ---------------- Sharing ----------------
     The public URL of the deployed website. Set VITE_SITE_URL in
     .env.production (or Netlify → Site settings → Environment variables).
     When the site is opened from its real domain, that domain is used. */
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://sangeetha-nilayam.pages.dev',

  /* ---------------- Audio ---------------- */
  audio: {
    // The family's chosen song (supplied by them). To switch back to the
    // original copyright-free mangala isai, use '/assets/audio/background-music.mp3'.
    backgroundMusic: '/assets/audio/housewarming-song.mp3',
    doorOpen: '/assets/audio/door-open.mp3',
    templeBell: '/assets/audio/temple-bell.mp3',
    volume: 0.45,
  },

  /* ---------------- Images ---------------- */
  images: {
    villaHero: {
      src: img('villa-exterior'),
      srcSmall: imgSm('villa-exterior'),
      alt: { en: 'Front view of Sangeetha Nilayam', ta: 'சங்கீதா நிலையத்தின் முன் தோற்றம்' },
      width: 484,
      height: 612,
    } as Photo,
    villaGallery: [
      {
        src: img('villa-exterior'),
        srcSmall: imgSm('villa-exterior'),
        alt: { en: 'Front elevation of Sangeetha Nilayam', ta: 'சங்கீதா நிலையத்தின் முகப்பு' },
        caption: { en: 'The front elevation', ta: 'இல்லத்தின் முகப்பு' },
        width: 484,
        height: 612,
      },
      {
        src: img('villa-view-02'),
        srcSmall: imgSm('villa-view-02'),
        alt: { en: 'Side view with the staircase and balconies', ta: 'படிக்கட்டு மற்றும் மாடங்களுடன் பக்கவாட்டுத் தோற்றம்' },
        caption: { en: 'Balconies and the open staircase', ta: 'மாடங்களும் திறந்த படிக்கட்டும்' },
        width: 648,
        height: 872,
      },
    ] as Photo[],
    familyPhoto: {
      src: img('family-photo'),
      srcSmall: imgSm('family-photo'),
      alt: { en: 'Our family portrait', ta: 'எங்கள் குடும்பப் புகைப்படம்' },
      width: 1400,
      height: 931,
    } as Photo,
    parentsPhoto: {
      src: img('parents-photo'),
      srcSmall: imgSm('parents-photo'),
      alt: { en: 'Our parents, Kumar V and Bhagyalakshmi K', ta: 'எங்கள் பெற்றோர், Kumar V மற்றும் Bhagyalakshmi K' },
      width: 1086,
      height: 1448,
    } as Photo,
    /** the family's glowing nameboard, shown above the door in the intro */
    nameboard: { src: img('nameboard'), srcSmall: imgSm('nameboard'), width: 1400, height: 445 },
    shrine: {
      src: img('divine-shrine'),
      srcSmall: imgSm('divine-shrine'),
      alt: {
        en: 'Our family shrine decorated with marigold and jasmine garlands',
        ta: 'சாமந்தி, மல்லிகை மாலைகளால் அலங்கரிக்கப்பட்ட எங்கள் குலதெய்வ சன்னதி',
      },
      width: 960,
      height: 1280,
    } as Photo,
    familyGallery: [
      {
        src: img('family-gallery-01'),
        srcSmall: imgSm('family-gallery-01'),
        alt: { en: 'Family together at the temple steps', ta: 'கோயில் படிகளில் குடும்பத்தினர்' },
        caption: { en: 'Together at the temple', ta: 'கோயிலில் ஒன்றாக' },
        width: 960,
        height: 880,
      },
      {
        src: img('family-gallery-02'),
        srcSmall: imgSm('family-gallery-02'),
        alt: { en: 'Family pilgrimage photograph at dusk', ta: 'மாலை நேர புனித யாத்திரைப் புகைப்படம்' },
        caption: { en: 'A blessed pilgrimage', ta: 'புனித யாத்திரை' },
        width: 725,
        height: 1080,
      },
      {
        src: img('family-gallery-03'),
        srcSmall: imgSm('family-gallery-03'),
        alt: { en: 'The children smiling together', ta: 'புன்னகையுடன் குழந்தைகள்' },
        caption: { en: 'Our little joys', ta: 'எங்கள் செல்வங்கள்' },
        width: 1200,
        height: 1160,
      },
      {
        src: img('family-gallery-04'),
        srcSmall: imgSm('family-gallery-04'),
        alt: { en: 'The family at the new home’s decorated doorway', ta: 'புதிய இல்லத்தின் அலங்கரிக்கப்பட்ட வாசலில் குடும்பத்தினர்' },
        caption: { en: 'At our new doorway', ta: 'புதிய வாசலில்' },
        width: 1280,
        height: 860,
      },
      {
        src: img('family-gallery-05'),
        srcSmall: imgSm('family-gallery-05'),
        alt: { en: 'Elders performing pooja at the new door frame', ta: 'புதிய வாசல் நிலைக்குப் பெரியோர்கள் பூஜை செய்தல்' },
        caption: { en: 'The first pooja at the door', ta: 'வாசல் நிலைப் பூஜை' },
        width: 720,
        height: 1280,
      },
    ] as Photo[],
    ogImage: '/assets/images/og-image.jpg',
  },

  /* ---------------- Footer credit ---------------- */
  credit: { name: 'mkzora', phone: '8838935124' },

  /* ---------------- Decor photographs ----------------
     Free photos (Unsplash License) used only as festive backgrounds:
     lamps, garlands, the homam fire, the kalasam and the feast.
     They are decoration, never shown as the family's own home. */
  decor: {
    garlands: { src: img('decor-garlands'), srcSmall: imgSm('decor-garlands'), credit: 'Sangram Rakate', url: 'https://unsplash.com/photos/EEeGY0XgNSw' },
    lampRows: { src: img('decor-lamp-rows'), srcSmall: imgSm('decor-lamp-rows'), credit: 'Sushanta Rokka', url: 'https://unsplash.com/photos/NxeVDXF8FXc' },
    lampsNight: { src: img('decor-lamps-night'), srcSmall: imgSm('decor-lamps-night'), credit: 'Thilina Alagiyawanna', url: 'https://unsplash.com/photos/SC5gagv4gaA' },
    homam: { src: img('decor-homam'), srcSmall: imgSm('decor-homam'), credit: 'Rajesh Mishra', url: 'https://unsplash.com/photos/MeOiwmZwG_k' },
    kalasam: { src: img('decor-kalasam'), srcSmall: imgSm('decor-kalasam'), credit: 'Thilina Alagiyawanna', url: 'https://unsplash.com/photos/gc-JtFntUSU' },
    feast: { src: img('decor-feast'), srcSmall: imgSm('decor-feast'), credit: 'Zoshua Colah', url: 'https://unsplash.com/photos/immhX6W34h0' },
    diyas: { src: img('decor-diyas'), srcSmall: imgSm('decor-diyas'), credit: 'Alessandro Sacchi', url: 'https://unsplash.com/photos/HS-WvOePTws' },
  },
} as const;

export type Invitation = typeof invitation;

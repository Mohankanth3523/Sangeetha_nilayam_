# Sangeetha Nilayam — Cinematic Housewarming Invitation

ஸ்ரீ சப்த கன்னிகள் துணை · Sri Saptakanigal Thunai

A bilingual (English / தமிழ்) housewarming invitation website for **Sangeetha Nilayam**,
built with React, TypeScript, Vite, Tailwind CSS v4 and Framer Motion.

Guests arrive at a closed carved door, tap to open it, and walk through the divine
blessing, the family, the villa, the invitation card, the two-day schedule, a live
countdown, the map link and a final welcome with WhatsApp sharing.

---

## 1. Run it on your computer

You need **Node.js 20 or newer** (`node -v` to check).

```powershell
npm install
npm run dev
```

Open <http://localhost:5173>. Edits to files in `src/` appear instantly.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with live reload |
| `npm run typecheck` | TypeScript check only |
| `npm run build` | Type-check and create the production site in `dist/` |
| `npm run preview` | Serve the built `dist/` folder at <http://localhost:4173> |
| `npm run assets:images` | Re-create the optimised photos from `source-photos/` |
| `npm run assets:audio` | Re-compose the original music and sound effects (needs ffmpeg) |

---

## 2. Edit names, dates, links — one file

Everything guests read that is specific to this family lives in
**`src/config/invitation.ts`**:

- house name and divine blessing (English + Tamil)
- parents, family members and children (shown exactly as typed)
- the two ceremony days, their titles and times (only the times you list are shown)
- countdown target (`countdown.target`, India time `+05:30`) — currently
  **20 January 2027, 00:00 IST**. To count down to the Ganapathi Homam instead,
  set it to `2027-01-19T19:00:00+05:30`.
- Google Maps link (`location.mapsUrl`) and an optional written address
  (`location.address`, leave `null` until confirmed)
- photo paths, captions and alt text
- music and sound-effect paths

Interface wording (buttons, headings, paragraphs) is in
`src/translations/en.ts` and `src/translations/ta.ts`. Both files have the same
keys, so every English line has its Tamil partner.

---

## 3. Photos

Original photos are kept in **`source-photos/`**. The script
`scripts/optimize-images.mjs` crops them (removing phone screenshots' edges and
camera watermarks), converts them to WebP in two sizes and writes them to
`public/assets/images/`.

| File in `public/assets/images/` | Used for | Made from |
| --- | --- | --- |
| `house-front.webp` | The new home (only building picture) | `source-photos/house-front.png` |
| `og-image.jpg` | WhatsApp / social preview (family's design) | `source-photos/og-image.png` |
| `family-photo.webp` | Main family photo (pooja room), final section | `source-photos/family-pooja-room.png` |
| `divine-shrine.webp` | Divine blessings section | `God.jpeg` |
| `family-gallery-01, 04, 05.webp` | “Moments We Treasure” gallery | the other WhatsApp photos |
| `og-image.jpg` (1200×630) | WhatsApp / social link preview | villa photo + title |

> **Note:** the two villa pictures (“Demo house”) are screenshots of
> AI-edited images from a phone. Replace them with real photographs of the
> finished house when available (see below).

### Replacing or adding a photo

1. Put the new photo in `source-photos/`.
2. Add or change its line in the `jobs` list at the top of
   `scripts/optimize-images.mjs` (choose an output name, and a `crop` only if needed).
3. Run `npm run assets:images`.
4. In `src/config/invitation.ts`, point the matching entry to the new name and
   update its `width` / `height` (the size printed for the large WebP) and captions.

Optional slots from the original plan that are not used yet:
`villa-interior.webp`, `entrance-door.webp`, `kolam-decoration.webp`,
`floral-decoration.webp`, `homam.webp`, `divine-lamp.webp`.
The door, lamps, kolam, toran, jasmine strings and homam/pooja visuals are drawn
in code as crisp SVG (`src/components/Ornaments.tsx`), so no image files are
needed for them. To change the house picture, replace `source-photos/house-front.png` and run `npm run assets:images`.

If a photo file is missing, the site shows a neat “Photo coming soon” frame with
the file name instead of a broken image.

### Decorative festival photos (free licence)

The lamps, garlands, homam fire, kalasam and banana-leaf feast behind some
sections are free photos from Unsplash, used under the
[Unsplash License](https://unsplash.com/license) (free for personal and
commercial use, no permission needed). They are decoration only and are never
shown as the family's own home. The originals are in `stock-photos/` and the
footer credits the photographers.

| File | Used for | Photographer |
| --- | --- | --- |
| `decor-garlands` | Invitation backdrop | [Sangram Rakate](https://unsplash.com/photos/EEeGY0XgNSw) |
| `decor-lamp-rows` | Countdown backdrop | [Sushanta Rokka](https://unsplash.com/photos/NxeVDXF8FXc) |
| `decor-lamps-night` | Door intro and closing section | [Thilina Alagiyawanna](https://unsplash.com/photos/SC5gagv4gaA) |
| `decor-homam` | Day 1 card (Ganapathi Homam) | [Rajesh Mishra](https://unsplash.com/photos/MeOiwmZwG_k) |
| `decor-kalasam` | Day 2 card (Housewarming Ceremony) | [Thilina Alagiyawanna](https://unsplash.com/photos/gc-JtFntUSU) |
| `decor-feast` | Lunch thumbnail | [Zoshua Colah](https://unsplash.com/photos/immhX6W34h0) |
| `decor-diyas` | “A home aglow with lamps” banner | [Alessandro Sacchi](https://unsplash.com/photos/HS-WvOePTws) |

To swap one, replace the file in `stock-photos/`, run `npm run assets:images`,
and update the credit in `src/config/invitation.ts` (`decor`).

---

## 4. Music and sound

`public/assets/audio/` contains:

| File | Length | What it is |
| --- | --- | --- |
| `background-music.mp3` | 58 s seamless loop | Tamil *mangala isai*: two nadaswaram reeds playing an original melody in raga **Hamsadhwani** (the raga of Lord Vinayaka), ottu drone, thavil drum and jalra cymbals in adi talam |
| `housewarming-song.mp3` | 2.5 min loop | **Currently used.** The song the family chose (their own file, kept in `source-audio/`), volume-levelled with soft fades. If it is a commercial song, its copyright belongs to its owners; to use the copyright-free track instead, set `backgroundMusic` in the config back to `background-music.mp3`. |
| `door-open.mp3` | 4.5 s | Soft wooden release, air swell and chimes |
| `temple-bell.mp3` | 6 s | A single brass bell (spare effect) |

These were **composed from scratch by `scripts/compose-audio.mjs`** using pure
synthesis (no samples or recordings), so they are original and free of any
copyright or licence restriction.

Music never autoplays. It starts only when a guest taps **Tap to Open the Door**
or a play button, fades in gently, keeps playing while scrolling, and remembers
its position and mute setting for the visit.

### Using your own licensed music

Replace `public/assets/audio/background-music.mp3` with your file (same name),
or change `audio.backgroundMusic` in the config. Keep it under ~2 MB and use only
music you have the right to use (your own recording, or royalty-free music whose
licence allows use on a website). If the file is missing, the play button shows
“Music is unavailable” instead of failing silently.

---

## 5. Deploy to Netlify (free HTTPS link)

### Option A — drag and drop (quickest)

1. Run `npm run build`.
2. Go to <https://app.netlify.com/drop> and drag the **`dist`** folder onto the page.
3. Netlify gives you an `https://…netlify.app` address. Rename it under
   **Site configuration → Change site name** (e.g. `sangeetha-nilayam`).
4. Because drag-and-drop does not run the build on Netlify, set the address for
   link previews: put it in `.env` as `VITE_SITE_URL=https://your-name.netlify.app`,
   run `npm run build` again and drag `dist` onto the site's **Deploys** page.

### Option B — from GitHub (automatic updates)

1. Push this folder to a GitHub repository.
2. In Netlify: **Add new site → Import an existing project**, pick the repository.
3. Netlify reads `netlify.toml` (build `npm run build`, publish `dist`). Deploy.
4. The site address is picked up automatically for WhatsApp previews (Netlify's
   `URL` variable). For a custom domain, set `VITE_SITE_URL` under
   **Site configuration → Environment variables** and redeploy.

### After deploying

- Open the live link on a phone and through WhatsApp to check the preview card.
  WhatsApp caches previews; if you change the image, add `?v=2` to the shared link.
- The **Share Invitation on WhatsApp** button always shares the address the site
  is opened from, with a message built from the config in the guest's language.

---

## 6. Project structure

```
src/
  config/invitation.ts        ← all family-specific content
  translations/en.ts, ta.ts   ← interface wording in both languages
  context/                    ← language and music providers
  hooks/useAudio.ts           ← music player (no autoplay, fade-in, resume)
  hooks/useCountdown.ts       ← India-time countdown with event-day states
  lib/share.ts                ← WhatsApp message and link
  components/                 ← DoorIntro, MusicPlayer, Header, LanguageSwitcher,
                                SectionHeading, SmartImage, PhotoGallery, HouseShowcase,
                                FamilySection, EventCard, Countdown, LocationSection,
                                WhatsAppShare, Footer, Ornaments (SVG art), Atmosphere
  sections/                   ← DivineBlessings, FamilyBlessings, HouseIntroduction,
                                Invitation, CelebrationSchedule, FinalWelcome
  styles/globals.css          ← colour palette, typography, shared styles
scripts/                      ← photo optimiser and music composer
public/assets/                ← optimised images and audio served to guests
```

### Design rules kept throughout

- Palette: ivory `#FFF8E9`, cream `#FFF4DF`, light orange `#F5C58D`,
  soft yellow `#F6DE91`, champagne gold `#D6AE72`, white, soft charcoal `#51483D`.
  No red, blue or brown is used in the design (photos keep their real colours).
- Fonts are self-hosted: Noto Serif Tamil, Playfair Display, Inter.
- `prefers-reduced-motion` is respected: the door simply fades and decorative
  motion stops.
- Countdown states: counting down → “celebrations have begun” (from 19 Jan, 7 PM)
  → “today is the day” (20 Jan) → a thank-you message after 20 Jan. Never negative.

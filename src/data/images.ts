// Site photography. Two kinds of entry:
//  - Unsplash placeholders (free under the Unsplash licence): `src` is the CDN URL.
//  - R5's own photos: `src` is a path in public/images/site/ WITHOUT the suffix;
//    each has a `-sm.webp` (800px) and `-lg.webp` (up to 1600px) version, with
//    their real widths in `local`.
//  - Optional `focus`: where to anchor the crop (CSS object-position), for
//    photos whose subject isn't central.
//  - Optional `focusSm`: a different crop for phones, where frames go landscape.
//  - Optional `art: true`: a painting — shown in its own colours, no muting filter.
//  - Optional `courtesy`: a credit line shown under the image where it's used as a
//    case study banner (for photos supplied by a client's client).
//  - Optional `logo: true`: logo contained and centred on a flat panel
//    (`logoBg`, default soft white), no photo treatment — for client logos
//    standing in for a photo.
// Every image is matched to the content it sits beside.

export type ImageKey = keyof typeof images;

export const images = {
  londonCity: {
    src: 'https://images.unsplash.com/photo-1627899016844-34b0dea76d9c',
    alt: "The City of London skyline on a clear day",
    credit: "Timothy Batchelder", // https://unsplash.com/photos/city-buildings-near-body-of-water-during-daytime-5wpczBCo0rQ
  },
  pharma: {
    src: 'https://images.unsplash.com/photo-1579165466949-3180a3d056d5',
    alt: 'A scientist in a gown and gloves using a pipette over rows of sample vials in a laboratory',
    credit: 'Unsplash', // https://unsplash.com/s/photos/pharmaceutical-laboratory
  },
  defence: {
    src: 'https://images.unsplash.com/photo-1642137006177-8257e34d8af8',
    alt: "A white radar dome on a steel tower against a blue sky",
    credit: "Robin Wilde", // https://unsplash.com/photos/a-large-white-ball-sitting-on-top-of-a-metal-structure-k_c59659vAw
  },
  hospitality: {
    src: 'https://images.unsplash.com/photo-1742844552193-2fd3425cd26d',
    alt: "A sunlit hotel lobby with a reception area",
    credit: "Zoshua Colah", // https://unsplash.com/photos/a-grand-hotel-lobby-filled-with-sunlight-SXePqzrArfY
  },
  media: {
    src: 'https://images.unsplash.com/photo-1782889187454-a568fe1f20e2',
    alt: "A film crew silhouetted around a camera against a pale sky",
    credit: "Unsplash", // https://unsplash.com/photos/film-crew-with-large-camera-under-a-cloudy-sky
  },
  construction: {
    src: 'https://images.unsplash.com/photo-1655975719898-8f3432eed322',
    alt: "A tower crane lifting materials on a construction site",
    credit: "Adesh Bankar", // https://unsplash.com/photos/a-crane-lifting-a-building-YNm1fhRIMa8
  },
  commercialProperty: {
    src: 'https://images.unsplash.com/photo-1621831337128-35676ca30868',
    alt: "The curved glass facade of a commercial office building",
    credit: "Kenrick Baksh", // https://unsplash.com/photos/white-and-blue-glass-walled-building-Wm8opOd-MDE
  },
  gallery: {
    src: 'https://images.unsplash.com/photo-1735605917461-4c1b77a6616f',
    alt: "A gallery hung with valuable paintings",
    credit: "Neon Wang", // https://unsplash.com/photos/a-room-with-a-lot-of-paintings-on-the-walls-PmF9EcHvFB0
  },
  londonAerial: {
    src: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad',
    alt: "An aerial view of London and the Thames",
    credit: "Benjamin Davies", // https://unsplash.com/photos/aerial-photography-of-london-skyline-during-daytime-Oja2ty_9ZLM
  },
  // 6 Dec: About page hero (Myles). Licensed stock, 4K original in Downloads.
  trafalgarLion: {
    src: '/images/site/trafalgar-lion',
    alt: 'A bronze lion in Trafalgar Square at sunrise, with Big Ben in the haze behind',
    credit: 'Supplied by R5 Global',
    local: { sm: 800, lg: 2400 },
    focus: '50% 62%',
  },
  londonDusk: {
    src: 'https://images.unsplash.com/photo-1654457949106-d4f818c49536',
    alt: "The London skyline at dusk",
    credit: "Andrea De Santis", // https://unsplash.com/photos/a-view-of-a-city-at-sunset-with-boats-in-the-water-onNuFFz3L_E
  },
  // --- R5's own photography (client-supplied, Nov 2026) ---
  // --- Chosen by Myles from the image sketchbook, 14 Nov 2026 ---
  // Client's pick. 18th-century painting (public domain); larger copy supplied by Myles.
  justiceAllegory: {
    src: '/images/site/justice-allegory',
    alt: 'An 18th-century allegorical painting of Justice, seated on a cloud and holding out a pair of scales',
    credit: 'Public domain',
    local: { sm: 800, lg: 943 },
    focus: '50% 22%',
    art: true,
  },
  // 6 Dec: replaces the fly-on-the-wall image (Myles). Portrait, supplied by Myles.
  tscmOffice: {
    src: '/images/site/tscm-office',
    alt: 'An office tower at dusk, seen from outside, with people visible at work in its lit meeting rooms',
    credit: 'Supplied by R5 Global',
    local: { sm: 800, lg: 1600 },
    focus: '50% 40%',
  },
  trojanHorse: {
    src: '/images/site/trojan-horse',
    alt: 'The wooden Trojan horse replica at Troy, seen from below against a blue sky',
    credit: 'Unsplash', // https://unsplash.com/s/photos/trojan-horse
    local: { sm: 800, lg: 1333 },
    focus: '55% 92%', // low crop: keeps the building behind the horse in frame
    focusSm: '55% 42%', // phones (landscape frame): keep the head instead
  },
  rooftopDoberman: {
    src: 'https://images.unsplash.com/photo-1597222841668-7f835b620228',
    alt: 'A Doberman keeping watch from the top of a white wall against a blue sky',
    credit: 'Unsplash', // https://unsplash.com/s/photos/doberman-sitting
  },
  // --- 29 Nov: new images from Myles (Downloads/IMAGES NEW) ---
  shipArtwork: {
    src: '/images/site/ship-artwork',
    alt: 'Sepia artwork of a ship\'s bow and anchor chain over a map of coastlines',
    credit: 'Supplied by R5 Global',
    local: { sm: 800, lg: 2000 },
    focus: '50% 38%',
    art: true,
  },
  r5SitePenTest: {
    src: '/images/site/r5-site-pen-test',
    alt: 'A secure site\'s perimeter railings at dusk, photographed from outside',
    credit: 'R5 Global',
    local: { sm: 800, lg: 2000 },
  },
  elizabethXiBauerOpening: {
    src: '/images/site/elizabeth-xi-bauer-opening',
    alt: 'Guests gathered outside the Elizabeth Xi Bauer gallery at an evening opening',
    credit: 'Supplied by R5 Global',
    local: { sm: 800, lg: 1380 },
    focus: '50% 8%', // keep the gallery sign in the wide banner crop
  },
  r5GalleryGuarding: {
    src: '/images/site/r5-gallery-guarding',
    alt: 'Three R5 security officers in dark suits standing in a white gallery space',
    credit: 'R5 Global',
    local: { sm: 800, lg: 1182 },
    focus: '50% 40%',
  },
  // Client's pick for Consultancy & Intelligence. 6 Dec: re-graded, higher-res
  // version (1644px) from the client.
  r5Consultancy: {
    src: '/images/site/r5-consultancy-v2',
    alt: 'An R5 Global consultant in conversation, hands clasped beside a studio microphone, R5 patch on his jacket',
    credit: 'R5 Global',
    local: { sm: 800, lg: 1644 },
    focus: '50% 40%',
    art: true, // keep the client's colour grade: no muting filter
  },
  // Stand-in until there's a project photo. CLIENT TO CONFIRM logo permission.
  raisingCanesLogo: {
    src: '/images/site/raising-canes-logo',
    alt: 'Raising Cane’s Chicken Fingers logo',
    credit: 'Raising Cane’s',
    local: { sm: 800, lg: 1280 },
    logo: true,
    logoBg: 'transparent',
  },
  r5SecurityOperations: {
    src: '/images/site/r5-security-operations',
    alt: 'An R5 Global security officer in a hi-vis vest overseeing a night-time running event',
    credit: 'R5 Global',
    local: { sm: 800, lg: 1546 },
  },
  r5PropertySite: {
    src: '/images/site/r5-property-site',
    alt: 'An R5 Global security officer standing in the doorway of a brick building',
    credit: 'R5 Global',
    local: { sm: 800, lg: 1600 },
    // He stands at the far left of a wide photo: anchor the crop on the left
    // edge so the tall 4:5 service frame keeps him and the doorway.
    focus: '0% 50%',
  },
  nikeAfterDarkVenue: {
    src: '/images/site/nike-after-dark-venue',
    alt: 'The Nike After Dark Tour London event venue lit in red',
    credit: 'R5 Global',
    local: { sm: 800, lg: 1546 },
  },
  nikeAfterDarkTeam: {
    // 6 Dec: new photo from the client (only 786px wide — ask for a larger one if he has it).
    src: '/images/site/nike-after-dark-team-v2',
    alt: 'Six R5 Global security officers lined up in front of the Nike “RUN – This race is personal” tent',
    credit: 'R5 Global',
    local: { sm: 786, lg: 786 },
    focus: '50% 75%',
  },
} as const;

// Site photography. Two kinds of entry:
//  - Unsplash placeholders (free under the Unsplash licence): `src` is the CDN URL.
//  - R5's own photos: `src` is a path in public/images/site/ WITHOUT the suffix;
//    each has a `-sm.webp` (800px) and `-lg.webp` (up to 1600px) version, with
//    their real widths in `local`.
//  - Optional `focus`: where to anchor the crop (CSS object-position), for
//    photos whose subject isn't central.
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
  londonDusk: {
    src: 'https://images.unsplash.com/photo-1654457949106-d4f818c49536',
    alt: "The London skyline at dusk",
    credit: "Andrea De Santis", // https://unsplash.com/photos/a-view-of-a-city-at-sunset-with-boats-in-the-water-onNuFFz3L_E
  },
  substation: {
    src: 'https://images.unsplash.com/photo-1790994538837-6b20c2473b6d',
    alt: "A secured gate in front of an electrical substation",
    credit: "Unsplash", // https://unsplash.com/photos/a-chain-link-gate-with-geometric-metal-bars-in-front-of-an-electrical-substation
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
  // Client's own pick ("fly on the wall"), used at Myles' request. Source unknown and it looks
  // AI-generated — CLIENT TO CONFIRM it's his to use. Licensed Unsplash alternative: photo-1626765702953-adc1a858a274.
  tscmFly: {
    src: '/images/site/tscm-fly-on-the-wall',
    alt: 'A boardroom table with a single fly on the wall behind it',
    credit: 'Supplied by R5 Global',
    local: { sm: 800, lg: 1257 },
    focus: '82% 45%', // Myles' edit (smaller fly, tighter crop); keep the fly in frame
  },
  cctvPole: {
    src: 'https://images.unsplash.com/photo-1761489798133-acc5e4decb30',
    alt: 'A dome CCTV camera on a lamp post beside a curved glass canopy, in black and white',
    credit: 'Unsplash', // https://unsplash.com/s/photos/security-camera-office-building
  },
  rooftopHorse: {
    src: 'https://images.unsplash.com/photo-1692454006753-a274e8484fa7',
    alt: 'A horse statue standing on top of a historic building against a cloudy sky',
    credit: 'Unsplash', // https://unsplash.com/s/photos/horse-statue-building
    focus: '50% 35%',
  },
  rooftopDoberman: {
    src: 'https://images.unsplash.com/photo-1597222841668-7f835b620228',
    alt: 'A Doberman keeping watch from the top of a white wall against a blue sky',
    credit: 'Unsplash', // https://unsplash.com/s/photos/doberman-sitting
  },
  grandEntrance: {
    src: 'https://images.unsplash.com/photo-1779764372293-d2b99883cb45',
    alt: 'Security guards at the red-carpeted entrance of a grand building at night',
    credit: 'Unsplash', // https://unsplash.com/s/photos/doorman
  },
  shipFigurehead: {
    src: 'https://images.unsplash.com/photo-1793308523024-0c61b74555d5',
    alt: 'The gilded figurehead of a sailing ship, with a Venetian bell tower in the distance',
    credit: 'Unsplash', // https://unsplash.com/s/photos/tall-ship-bow
  },
  // From the gallery's own website (Exmouth Market space). CLIENT TO CONFIRM the gallery is
  // happy for R5 to use it; no photographer credit is published on their site.
  elizabethXiBauerGallery: {
    src: '/images/site/elizabeth-xi-bauer-gallery',
    alt: 'The Elizabeth Xi Bauer gallery front on Exmouth Market, London, with an exhibition visible through the windows',
    credit: 'Elizabeth Xi Bauer',
    courtesy: 'Elizabeth Xi Bauer, Exmouth Market, London. Image courtesy of Elizabeth Xi Bauer.',
    local: { sm: 800, lg: 1500 },
  },
  // Client's pick for Consultancy & Intelligence (main) and Security & Risk.
  // Only 798px wide — ASK CLIENT for the original / a higher-res frame.
  r5Consultancy: {
    src: '/images/site/r5-consultancy',
    alt: 'An R5 Global consultant in conversation, hands clasped beside a studio microphone, R5 patch on his jacket',
    credit: 'R5 Global',
    local: { sm: 800, lg: 1596 },
    focus: '50% 40%',
  },
  // Stand-in until there's a project photo. CLIENT TO CONFIRM logo permission.
  raisingCanesLogo: {
    src: '/images/site/raising-canes-logo',
    alt: 'Raising Cane’s Chicken Fingers logo',
    credit: 'Raising Cane’s',
    local: { sm: 800, lg: 1280 },
    logo: true,
    logoBg: 'var(--r5-charcoal)',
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
    focus: '18% 50%',
  },
  nikeAfterDarkVenue: {
    src: '/images/site/nike-after-dark-venue',
    alt: 'The Nike After Dark Tour London event venue lit in red',
    credit: 'R5 Global',
    local: { sm: 800, lg: 1546 },
  },
  nikeAfterDarkTeam: {
    src: '/images/site/nike-after-dark-team',
    alt: 'The R5 Global security team in front of the Nike After Dark Tour “RUN” tent',
    credit: 'R5 Global',
    local: { sm: 800, lg: 1086 },
    focus: '50% 80%',
  },
} as const;

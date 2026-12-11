// Client reviews shown on Home and About (components/Reviews.astro).
//
// 1. Score panel (always shown): R5's public Trustpilot figures. Update these
//    by hand now and then; they were checked on the date below.
// 2. Widget (optional): a reviews widget that shows the reviews themselves and
//    keeps them up to date (e.g. Trustindex or Elfsight, set up on Myles' or the
//    client's account; or Trustpilot's own TrustBox from R5's business account).
//    Paste the provider's embed code into `widget` below. Third-party widgets
//    often set cookies, so by default it only loads after the visitor accepts
//    cookies; everyone else sees the score panel.
//
// Google: no public Google Business Profile found for R5 Global (11 Dec 2026).
// ASK CLIENT whether he has one; if so, add it as a second source.

export type ReviewSource = {
  name: string;
  score: number; // out of 5
  count: number;
  label: string; // the platform's own word for the score
  url: string;
};

export type ReviewsWidget = {
  /** The provider's container markup, e.g. <div class="..."></div> */
  html: string;
  /** The provider's script URL */
  script: string;
  /** Load only after the visitor accepts cookies (keep true unless the provider is cookie-free). */
  needsConsent: boolean;
};

export const reviewSources: ReviewSource[] = [
  {
    name: 'Trustpilot',
    score: 4.7,
    count: 27,
    label: 'Excellent',
    url: 'https://uk.trustpilot.com/review/r5global.co.uk',
  },
];

export const reviewsChecked = '11 December 2026';

export const reviewsWidget: ReviewsWidget | null = null;

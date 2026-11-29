// What sits inside the Home hero's 24-hour dial.
//
// NOW: a night-to-day timelapse of a Trafalgar Square lion with Big Ben behind
// (Depositphotos 671048536, licensed by the client). The dial maps the time of
// day onto the video: it plays forward through dawn and backward through dusk,
// and holds on night or day in between. Dragging the dial scrubs the video.
//
// The web file is public/video/hero-lion-timelapse.mp4: a square crop (lion +
// Big Ben), 720px, 24fps, no audio, a keyframe every 10 frames: ~0.9MB.
// To re-make it from a new source video:
//   ffmpeg -i SOURCE.mov -an -vf "crop=1080:1080:230:0,fps=24,scale=720:720:flags=lanczos,format=yuv420p" \
//     -c:v libx264 -preset slow -crf 30 -g 10 -keyint_min 10 -sc_threshold 0 \
//     -movflags +faststart -tag:v avc1 public/video/hero-lion-timelapse.mp4

export type HeroVideo = {
  src: string;
  poster: string;
  label: string;
  /**
   * Where the video sits at each hour: [hour (0–24), progress (0 = first frame,
   * night; 1 = last frame, day)]. Between keys the dial moves through the video
   * in a straight line; equal progress either side means it holds.
   */
  keys: [number, number][];
};

export const heroVideo: HeroVideo = {
  src: '/video/hero-lion-timelapse.mp4',
  poster: '/video/hero-lion-day.webp',
  label: 'A Trafalgar Square lion with Big Ben behind it, moving from night to day',
  keys: [
    [0, 0], //      night
    [4.5, 0], //    night holds until 04:30
    [9, 1], //      dawn: video plays forward, full day by 09:00
    [16, 1], //     day holds until 16:00
    [21, 0], //     dusk: video plays backward, night by 21:00
    [24, 0], //     night
  ],
};

// --- Previous version (kept for reference): one still photo, re-lit by CSS. ---
// Used only if `heroVideo` above is removed.
export type HeroTime = { hour: number; label: string; src: string; alt: string };
const BASE = 'https://images.unsplash.com/photo-1753699298279-6c58a0691535'; // Shad Thames, Bermondsey
const still = { label: 'Shad Thames', src: BASE, alt: 'Shad Thames, with its iron walkways overhead' };
export const heroTimes: HeroTime[] = [{ hour: 0, ...still }];
export const simulateLighting = true;

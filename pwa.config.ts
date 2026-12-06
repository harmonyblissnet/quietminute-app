// PWA manifest + Workbox (service worker) configuration for vite-plugin-pwa.
// Kept in one module so vite.config and the tests import the exact same object.
//
// Colours match the app background (src/theme.ts `palette.bg`). Service-worker
// rules below deliberately: precache the app shell (JS/CSS/HTML/icons — which
// contains all five languages); runtime-cache Google Fonts and the ambient audio
// (with Range-request support for iOS); and NEVER touch /api (license verification
// and access codes are always network-only and never cached).

const BG = "#EDE6DC"; // palette.bg

export const pwaManifest = {
  name: "The Quiet Minute",
  short_name: "Quiet Minute",
  description: "One quiet minute. A gentle practice of coming home.",
  lang: "en",
  start_url: "/",
  scope: "/",
  display: "standalone",
  orientation: "portrait",
  background_color: BG,
  theme_color: BG,
  icons: [
    { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "/icons/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
    { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
};

export const pwaWorkbox = {
  // App shell: everything needed to cold-start offline. The bundled JS carries all
  // five languages and all free + premium UI. MP3s are intentionally NOT precached
  // (handled at runtime so Range requests work and the 7.8 MB isn't force-loaded).
  globPatterns: ["**/*.{js,css,html,ico,png,svg,webmanifest}"],
  navigateFallback: "/index.html",
  navigateFallbackDenylist: [/^\/api\//],
  cleanupOutdatedCaches: true,
  clientsClaim: true, // control the page on first install so offline works immediately
  skipWaiting: false, // a NEW version waits — never interrupts an active session / mixes versions
  maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
      handler: "CacheFirst",
      options: {
        cacheName: "tqm-google-fonts-css",
        expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
        cacheableResponse: { statuses: [0, 200] },
      },
    },
    {
      urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
      handler: "CacheFirst",
      options: {
        cacheName: "tqm-google-fonts-webfonts",
        expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
        cacheableResponse: { statuses: [0, 200] },
      },
    },
    {
      // Ambient loops — Range-request capable so iOS Safari can seek/stream offline.
      urlPattern: /\/audio\/[^?]*\.mp3$/i,
      handler: "CacheFirst",
      options: {
        cacheName: "tqm-audio",
        rangeRequests: true,
        expiration: { maxEntries: 8, maxAgeSeconds: 60 * 60 * 24 * 365 },
        cacheableResponse: { statuses: [0, 200] },
      },
    },
  ],
};

export const pwaOptions = {
  registerType: "prompt", // show a discreet "new version" note; never auto-reload
  injectRegister: false, // we register via virtual:pwa-register/react in PwaStatus
  includeAssets: [
    "favicon.ico",
    "favicon-16.png",
    "favicon-32.png",
    "apple-touch-icon.png",
    "icons/*.png",
  ],
  manifest: pwaManifest,
  workbox: pwaWorkbox,
  devOptions: { enabled: false },
};

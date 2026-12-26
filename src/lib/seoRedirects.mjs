// Single source of truth for consolidating cannibalizing programmatic SEO slugs.
// Maps duplicate/thin /tool/[slug] entries to their stronger canonical destination.
// Referenced by next.config.mjs (permanent redirects), sitemap.js, /tools, and /tool/[slug].

export const PSEO_REDIRECTS = {
  // Aadhaar / PDF Password cluster
  "eaadhaar-pdf-password-remover-online": "/tool/remove-eaadhaar-password-online",
  "unlock-aadhaar-card-pdf": "/aadhaar-unlock",
  "pdf-se-password-kaise-hataye": "/tool/pdf-ka-password-kaise-hataye",

  // Image Compressor cluster
  "photo-ka-size-20kb-kaise-kare": "/tool/compress-image-to-20kb",
  "photo-ka-size-50kb-kaise-kare": "/tool/compress-image-to-50kb",
  "image-ka-size-chhota-kare": "/tool/photo-ka-size-kam-kare",
  "online-photo-compress-kare-free": "/image-compressor",

  // JPG to WebP cluster
  "jpg-ko-webp-me-convert-kare": "/jpg-to-webp",

  // PAN / Aadhaar Front-Back Merge cluster
  "pan-card-front-back-ek-page-mein": "/tool/pan-card-front-back-merger",
  "pan-card-dono-side-ek-page-par-print": "/tool/pan-card-front-back-merger",
  "merge-aadhaar-front-back-pdf": "/id-card-merger",

  // SSC / RRB / JEE Exam Photo duplicates (image-resizer vs ssc-photo)
  "ssc-cgl-photo-signature-resize-online": "/tool/ssc-cgl-photo-compressor",
  "ssc-chsl-photo-and-signature-resizer": "/tool/ssc-chsl-photo-resizer",
  "ssc-mts-photo-resizer-online": "/tool/ssc-mts-photo-signature-upload",
  "rrb-railway-photo-signature-resizer": "/tool/rrb-railway-photo-compressor",
  "jee-main-photo-and-signature-resizer": "/tool/jee-main-photo-signature-resizer",

  // NEET / Passport cluster
  "neet-passport-size-photo-maker": "/tool/neet-ug-postcard-size-photo-generator",

  // Thin generic Hinglish slugs duplicating core standalone pages
  "pdf-ko-photo-me-kaise-badle": "/pdf-to-jpg",
  "pdf-ka-size-kaise-kam-kare": "/compress",
  "do-pdf-ko-ek-kaise-kare": "/merge",
  "pdf-se-page-kaise-delete-kare": "/split",
  "marksheet-ko-pdf-kaise-banaye": "/tool/convert-marksheet-to-pdf",
  "photo-ko-pdf-me-kaise-banaye": "/image-to-pdf",
  "mobile-se-pdf-kaise-banaye": "/image-to-pdf",
};

export const REDIRECTED_SLUGS = new Set(Object.keys(PSEO_REDIRECTS));

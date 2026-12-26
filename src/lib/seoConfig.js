export const SITE_URL = "https://www.convertpdftojpg.in";
export const SITE_NAME = "DesiPDF";

export function buildMetadata({ title, description, path, keywords = [] }) {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${cleanPath}`;

  return {
    title,
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const TOOL_SEO_CONTENT = {
  "pdf-to-jpg": {
    name: "PDF to JPG Converter",
    categoryId: "pdf",
    categoryLabel: "PDF Tools",
    path: "/pdf-to-jpg",
    summary:
      "Convert every PDF page into high-resolution JPG, PNG, or WebP images locally in your browser. Choose 150, 300, or higher DPI quality, rotate misaligned scans, and download individual pages or a single ZIP archive.",
    tip: "Use 150 DPI for fast portal uploads and email attachments, or 300 DPI when converting marksheets, certificates, and architectural drawings for crisp printing.",
    specs: [
      { label: "Output Formats", value: "JPG, Lossless PNG, or WebP" },
      { label: "Resolution Control", value: "Up to 300+ DPI Sharp Rendering" },
      { label: "Bulk Download", value: "Selective Pages or 1-Click ZIP" },
      { label: "Privacy", value: "100% Client-Side (PDF.js)" },
    ],
    steps: [
      "Select or drag your PDF document into the converter box above.",
      "Choose your desired output format (JPG, PNG, or WebP) and DPI quality.",
      "Rotate any sideways pages and uncheck pages you do not need.",
      "Click Convert and download images individually or together as a ZIP file.",
    ],
    faqs: [
      {
        q: "Is it safe to convert Aadhaar, marksheets, or bank statements to JPG here?",
        a: "Yes. Rendering happens completely inside your browser via local PDF.js. Your PDF never leaves your device or gets uploaded to a remote server.",
      },
      {
        q: "Can I convert only specific pages from a multi-page PDF?",
        a: "Yes. Preview all pages after loading your PDF, keep only the pages you want checked, and download just those selected images.",
      },
      {
        q: "Which format is best for Indian government portals: JPG or PNG?",
        a: "Almost all Indian portals (SSC, UPSC, IBPS, NTA, DigiLocker) require JPG/JPEG because it keeps file sizes small while staying crisp and readable.",
      },
    ],
    relatedLinks: [
      { label: "Compress PDF Online", href: "/compress" },
      { label: "Image to PDF Converter", href: "/image-to-pdf" },
      { label: "Merge Multiple PDFs", href: "/merge" },
      { label: "PDF to JPG High Quality", href: "/tool/pdf-to-jpg-high-quality" },
      { label: "Split PDF Pages", href: "/split" },
      { label: "Image Compressor (Exact KB)", href: "/image-compressor" },
    ],
  },
  compress: {
    name: "Compress PDF Online",
    categoryId: "pdf",
    categoryLabel: "PDF Tools",
    path: "/compress",
    summary:
      "Shrink large scanned PDFs, marksheets, caste certificates, and application bundles down to portal-friendly sizes like under 100KB, 200KB, 500KB, or 1MB without uploading sensitive documents.",
    tip: "Choose the Recommended preset first for the best balance between text clarity and file size. Switch to Extreme compression only if a portal rejects files over 100KB–200KB.",
    specs: [
      { label: "Target Sizes", value: "Under 100KB, 200KB, 500KB, or 1MB" },
      { label: "Typical Reduction", value: "50% – 85% Smaller Scanned PDFs" },
      { label: "Watermark", value: "Zero Watermarks — Clean Output" },
      { label: "Privacy", value: "Local Browser Processing Only" },
    ],
    steps: [
      "Upload the PDF document you need to make smaller.",
      "Pick a compression preset (Extreme, Recommended, or Low Compression).",
      "Click Compress PDF and wait a few seconds for local optimization.",
      "Review the new file size and download your ready-to-upload PDF.",
    ],
    faqs: [
      {
        q: "How can I compress a scanned certificate PDF under 200KB or 500KB?",
        a: "Upload the file and select Recommended or Extreme compression. Scanned PDFs usually contain heavy high-resolution images that compress down dramatically while staying legible.",
      },
      {
        q: "Does compressing a PDF add watermarks or ruin official stamps?",
        a: "No. DesiPDF adds zero watermarks and keeps signatures, seals, and printed text readable across standard document viewers.",
      },
      {
        q: "Are my confidential documents uploaded to cloud storage?",
        a: "No. All compression executes inside your browser memory, making it safe for ID proofs, income certificates, and financial PDFs.",
      },
    ],
    relatedLinks: [
      { label: "Compress PDF Under 1MB", href: "/tool/compress-pdf-under-1mb" },
      { label: "Compress PDF Under 500KB", href: "/tool/compress-pdf-under-500kb" },
      { label: "PDF to JPG Converter", href: "/pdf-to-jpg" },
      { label: "Split PDF Pages", href: "/split" },
      { label: "Merge PDFs", href: "/merge" },
      { label: "Image Compressor (KB)", href: "/image-compressor" },
    ],
  },
  merge: {
    name: "Merge PDF Files",
    categoryId: "pdf",
    categoryLabel: "PDF Tools",
    path: "/merge",
    summary:
      "Combine multiple PDF files — such as your application form, marksheets, ID proofs, and experience certificates — into one cleanly ordered PDF directly in your browser.",
    tip: "Before uploading to university or PSU portals, rename your documents in sequence (01-marksheet, 02-id, 03-certificate) or reorder them cleanly before downloading.",
    specs: [
      { label: "Input", value: "Multiple PDF Files in Any Order" },
      { label: "Quality Loss", value: "Zero — Original Vector Text Preserved" },
      { label: "Watermarks", value: "None — 100% Clean Combined PDF" },
      { label: "Privacy", value: "Local Merging via pdf-lib" },
    ],
    steps: [
      "Select two or more PDF files from your phone or computer.",
      "Arrange them into the exact order you want them to appear.",
      "Click Merge PDFs to combine every page locally.",
      "Download your single unified PDF file immediately.",
    ],
    faqs: [
      {
        q: "Will merging PDFs blur my scanned marksheets or text?",
        a: "No. Pages are copied natively using pdf-lib without re-compressing or lowering the resolution of your documents.",
      },
      {
        q: "Can I merge password-protected PDFs like e-Aadhaar?",
        a: "Unlock protected PDFs first using our Aadhaar Password Remover, then merge them smoothly with your other documents.",
      },
      {
        q: "Is there any limit on file privacy?",
        a: "Your PDFs never leave your device. Everything runs locally inside your browser tab.",
      },
    ],
    relatedLinks: [
      { label: "Split PDF Pages", href: "/split" },
      { label: "Compress PDF Online", href: "/compress" },
      { label: "Image to PDF Converter", href: "/image-to-pdf" },
      { label: "Aadhaar Password Remover", href: "/aadhaar-unlock" },
      { label: "Aadhaar / PAN Merger", href: "/id-card-merger" },
      { label: "Merge Multiple PDF Files", href: "/tool/merge-multiple-pdf-files" },
    ],
  },
  split: {
    name: "Split PDF Pages",
    categoryId: "pdf",
    categoryLabel: "PDF Tools",
    path: "/split",
    summary:
      "Extract specific pages from large PDF documents visually. Preview every page thumbnail, select only the sheets you need, and save a clean standalone PDF instantly.",
    tip: "Great for pulling a single semester marksheet or offer letter page out of a bulky combined PDF booklet before uploading to job or scholarship portals.",
    specs: [
      { label: "Selection Mode", value: "Visual Thumbnail Click Selection" },
      { label: "Output Quality", value: "Lossless Native PDF Extraction" },
      { label: "Speed", value: "Instant Browser Processing" },
      { label: "Privacy", value: "Zero Server File Uploads" },
    ],
    steps: [
      "Upload the PDF document you want to split.",
      "Wait for page thumbnails to render locally in your browser.",
      "Select the exact pages you want to extract.",
      "Click Export/Download to generate your new smaller PDF.",
    ],
    faqs: [
      {
        q: "Can I extract just one page from a 50-page PDF?",
        a: "Yes. Simply click the single page you need and download it immediately as its own clean PDF file.",
      },
      {
        q: "Does splitting a PDF reduce quality?",
        a: "No. Extracted pages retain their original vector text, fonts, and embedded image resolution.",
      },
      {
        q: "Does this tool work on Android and iPhone browsers?",
        a: "Yes. It runs inside Chrome, Safari, Edge, and Firefox without needing to install a separate PDF app.",
      },
    ],
    relatedLinks: [
      { label: "Merge PDF Files", href: "/merge" },
      { label: "Compress PDF Online", href: "/compress" },
      { label: "PDF to JPG Converter", href: "/pdf-to-jpg" },
      { label: "Split PDF Pages Guide", href: "/tool/split-pdf-pages-online" },
      { label: "Image to PDF", href: "/image-to-pdf" },
      { label: "All Tools Directory", href: "/tools" },
    ],
  },
  "image-to-pdf": {
    name: "Image to PDF Converter",
    categoryId: "pdf",
    categoryLabel: "PDF Tools",
    path: "/image-to-pdf",
    summary:
      "Turn mobile photos, JPG scans, PNG screenshots, and WebP images into a clean, print-ready A4 PDF document. Ideal for assignments, marksheets, receipts, and government form uploads.",
    tip: "Take photos of paper documents near a bright window with a flat angle before converting to PDF for clean, scanner-like results.",
    specs: [
      { label: "Supported Inputs", value: "JPG, JPEG, PNG, and WebP Images" },
      { label: "Page Layout", value: "Clean A4 Auto-Fit PDF" },
      { label: "Multi-Image", value: "Combine Multiple Photos into 1 PDF" },
      { label: "Privacy", value: "100% Client-Side Generation" },
    ],
    steps: [
      "Upload one or more JPG, PNG, or WebP images from your gallery or PC.",
      "Arrange the photos in the exact page order you want.",
      "Click Convert to generate a clean A4 PDF directly in your browser.",
      "Download your PDF with zero watermarks.",
    ],
    faqs: [
      {
        q: "Can I combine 5 to 10 mobile photos into one single PDF?",
        a: "Yes. Select multiple photos at once and DesiPDF packs them into a single ordered multi-page PDF.",
      },
      {
        q: "Will my resulting PDF have any watermark or app logo?",
        a: "No. Every PDF created here is 100% clean and accepted for official college, office, and portal submissions.",
      },
      {
        q: "Are my personal photos saved online?",
        a: "Never. Image-to-PDF conversion happens inside your browser tab without uploading files to any server.",
      },
    ],
    relatedLinks: [
      { label: "Marksheet to PDF", href: "/tool/convert-marksheet-to-pdf" },
      { label: "Certificate to PDF", href: "/tool/convert-certificate-to-pdf" },
      { label: "Compress PDF Online", href: "/compress" },
      { label: "PDF to JPG Converter", href: "/pdf-to-jpg" },
      { label: "Aadhaar / PAN Merger", href: "/id-card-merger" },
      { label: "मोबाइल से फोटो PDF बनाएं", href: "/tool/mobile-se-photo-ko-pdf-kaise-banaye" },
    ],
  },
  "image-compressor": {
    name: "Image Compressor (Exact KB)",
    categoryId: "images",
    categoryLabel: "Image Tools",
    path: "/image-compressor",
    summary:
      "Compress any JPG, PNG, or WebP photo down to an exact KB target such as 10KB, 20KB, 50KB, 100KB, or 200KB. Built specifically for Indian exam portals, job forms, and fast web publishing.",
    tip: "If a 4MB mobile camera photo refuses to drop under 20KB without blur, resize its pixel dimensions first (e.g., 200×230 or 132×170 px) using our Image Resizer.",
    specs: [
      { label: "Exact KB Presets", value: "10KB, 20KB, 50KB, 100KB, 200KB & Custom" },
      { label: "Formats", value: "JPG, PNG, WebP Input → Optimized Output" },
      { label: "Live Feedback", value: "Exact Before / After File Size Preview" },
      { label: "Privacy", value: "Browser Canvas Compression" },
    ],
    steps: [
      "Upload the photo or signature you want to shrink.",
      "Choose a target KB preset (20KB, 50KB, 100KB) or adjust quality manually.",
      "Preview the output image clarity and final KB size live.",
      "Click Download to save the compressed file ready for upload.",
    ],
    faqs: [
      {
        q: "How do I compress a photo to exactly 20KB to 50KB for SSC or UPSC?",
        a: "Upload your photo, select the 50KB or 20KB target, check the live readout, and download the compressed JPG accepted by SSC, UPSC, and IBPS portals.",
      },
      {
        q: "Why are PNG screenshots larger than JPG photos?",
        a: "PNG uses lossless encoding which is great for sharp UI graphics but heavy for camera photos. Exporting as JPG typically cuts size by 70–90%.",
      },
      {
        q: "Is image compression unlimited and free?",
        a: "Yes. Because compression happens on your device rather than a server, there are no paid upload queues or daily watermarks.",
      },
    ],
    relatedLinks: [
      { label: "Compress Image to 20KB", href: "/tool/compress-image-to-20kb" },
      { label: "Compress Image to 50KB", href: "/tool/compress-image-to-50kb" },
      { label: "Compress Image to 100KB", href: "/tool/compress-image-to-100kb" },
      { label: "Exact Pixel Image Resizer", href: "/image-resizer" },
      { label: "SSC & IBPS Photo Resizer", href: "/ssc-photo-compressor" },
      { label: "JPG to WEBP Converter", href: "/jpg-to-webp" },
    ],
  },
  "image-resizer": {
    name: "Exact Pixel Image Resizer",
    categoryId: "images",
    categoryLabel: "Image Tools",
    path: "/image-resizer",
    summary:
      "Resize photographs and signatures to exact pixel widths and heights — such as 132×170 px, 140×60 px, 200×230 px, or 350×350 px — with aspect ratio locking and crisp browser rendering.",
    tip: "Always verify whether your exam portal asks for exact pixels (px) or centimeters (cm). Standard 3.5×4.5 cm at 96 DPI is roughly 132×170 px, and 6×2 cm signature is roughly 140×60 px.",
    specs: [
      { label: "Dimension Control", value: "Exact Width × Height in Pixels" },
      { label: "Aspect Ratio", value: "Lock / Unlock Toggle Included" },
      { label: "Common Exam Sizes", value: "132×170, 140×60, 200×230, 350×350 px" },
      { label: "Privacy", value: "100% Local Canvas Resizing" },
    ],
    steps: [
      "Upload your raw photo or scanned signature.",
      "Enter the exact Width and Height in pixels required by your form.",
      "Lock or unlock aspect ratio depending on portal rules.",
      "Preview and download your resized JPG/PNG image.",
    ],
    faqs: [
      {
        q: "Why does my photo look stretched when resizing?",
        a: "If your original photo has a different width-to-height ratio than the target pixels, crop it first to the matching ratio (e.g., 3.5:4.5 for passport photos) before resizing.",
      },
      {
        q: "What dimensions do IBPS and SBI require for signatures?",
        a: "Most banking portals ask for a 140×60 pixel signature in JPG format between 10KB and 20KB on plain white paper.",
      },
      {
        q: "Does resizing automatically change file size in KB?",
        a: "Lowering pixel dimensions significantly shrinks KB size. For exact KB tuning afterward, open the resized file in our Image Compressor.",
      },
    ],
    relatedLinks: [
      { label: "SSC Photo 132×170 px", href: "/tool/ssc-photo-size-132x170-pixel" },
      { label: "Bank Signature 140×60 px", href: "/tool/bank-exam-signature-140x60-resize" },
      { label: "PAN Photo 213×213 px", href: "/tool/pan-card-photo-size-213x213" },
      { label: "Image Compressor (Exact KB)", href: "/image-compressor" },
      { label: "Passport Photo Maker", href: "/passport-maker" },
      { label: "SSC & IBPS Resizer", href: "/ssc-photo-compressor" },
    ],
  },
  "background-remover": {
    name: "AI Background Remover",
    categoryId: "images",
    categoryLabel: "Image Tools",
    path: "/background-remover",
    summary:
      "Remove busy photo backgrounds instantly using on-device AI segmentation. Download either a transparent PNG for design work or a clean solid-white JPG ready for passport and exam forms.",
    tip: "Good lighting and contrast between your shirt/hair and the wall behind you give the cleanest cutout edges for passport and ID photos.",
    specs: [
      { label: "AI Processing", value: "On-Device WASM Neural Model" },
      { label: "Downloads", value: "Transparent PNG or White Background JPG" },
      { label: "Watermarks", value: "None — Free Clean Exports" },
      { label: "Privacy", value: "Photos Never Leave Your Device" },
    ],
    steps: [
      "Upload any JPG, PNG, or WebP portrait or product image.",
      "Click Remove Background to run local AI segmentation (first load caches the model).",
      "Inspect the cutout preview directly in your browser.",
      "Download as Transparent PNG or White Background JPG for official forms.",
    ],
    faqs: [
      {
        q: "Why does the first background removal take a few extra seconds?",
        a: "The AI model downloads once into your browser cache so all processing stays private on your device. Subsequent photos run much faster.",
      },
      {
        q: "Can I get a plain white background for SSC, UPSC, or passport photos?",
        a: "Yes. After removing the background, click the White Background JPG download option to generate an exam-ready white portrait.",
      },
      {
        q: "Are my photos uploaded to an external AI server?",
        a: "No. Segmentation executes inside your browser using WebAssembly so personal photos remain private.",
      },
    ],
    relatedLinks: [
      { label: "White Background Photo Guide", href: "/tool/white-background-photo-kaise-banaye" },
      { label: "Photo Ka Background Hataye", href: "/tool/photo-ka-background-kaise-hataye" },
      { label: "Passport Photo Maker", href: "/passport-maker" },
      { label: "Image Resizer (Exact Pixels)", href: "/image-resizer" },
      { label: "Image Compressor (Exact KB)", href: "/image-compressor" },
      { label: "Image to Vector (SVG)", href: "/image-to-svg" },
    ],
  },
  "signature-maker": {
    name: "Online Signature Maker",
    categoryId: "exams",
    categoryLabel: "Exam Photo & Signature",
    path: "/signature-maker",
    summary:
      "Draw your natural handwritten signature smoothly with mouse or touch, or type your name in clean cursive fonts. Download transparent PNG signatures for PDFs or white-background JPGs for online forms.",
    tip: "For official Indian government exams (SSC, IBPS, UPSC), always use plain white background with dark black or blue ink — avoid stylized cursive fonts when handwritten signatures are mandated.",
    specs: [
      { label: "Creation Modes", value: "Freehand Draw Pad & Typed Cursive Fonts" },
      { label: "Backgrounds", value: "Transparent PNG or Solid White JPG" },
      { label: "Ink Colors", value: "Black, Royal Blue & Dark Ink" },
      { label: "Privacy", value: "Zero Server Storage of Signatures" },
    ],
    steps: [
      "Choose either Draw Signature or Type Signature mode.",
      "Pick your ink color (Black or Blue for official documents).",
      "Sign neatly inside the pad or customize your typed script font.",
      "Download as Transparent PNG or White Background JPG.",
    ],
    faqs: [
      {
        q: "When should I download Transparent PNG instead of White JPG?",
        a: "Use Transparent PNG to place your signature on invoices, Word files, or digital PDFs without a white box. Use White JPG for exam registration portals.",
      },
      {
        q: "Can I resize my downloaded signature to 140×60 pixels / 10–20KB?",
        a: "Yes. Open your downloaded signature in our Image Resizer or SSC/IBPS Resizer to match exact portal dimensions.",
      },
      {
        q: "Is my signature saved anywhere on your servers?",
        a: "No. Everything is drawn on HTML5 Canvas locally and deleted when you refresh or close the tab.",
      },
    ],
    relatedLinks: [
      { label: "Bank Signature 140×60 px", href: "/tool/bank-exam-signature-140x60-resize" },
      { label: "Transparent Signature Maker", href: "/tool/digital-signature-transparent-background" },
      { label: "Online Signature Kaise Banaye", href: "/tool/online-signature-kaise-banaye" },
      { label: "Thumb Impression Optimizer", href: "/thumb-impression" },
      { label: "SSC & IBPS Resizer", href: "/ssc-photo-compressor" },
      { label: "Image Resizer", href: "/image-resizer" },
    ],
  },
  "ssc-photo-compressor": {
    name: "SSC & IBPS Photo/Signature Resizer",
    categoryId: "exams",
    categoryLabel: "Exam Photo & Signature",
    path: "/ssc-photo-compressor",
    summary:
      "Resize and compress photographs and signatures specifically for Staff Selection Commission (SSC CGL, CHSL, MTS, GD), IBPS PO/Clerk, SBI, UPSC, and RRB exam forms — automatically targeting 10KB–20KB signatures and 20KB–50KB photos.",
    tip: "Avoid uploading selfies with shadows, tinted sunglasses, or heavily cropped heads. Face the camera straight with plain white or light background and keep both ears clearly visible.",
    specs: [
      { label: "SSC Photo Limit", value: "20 KB – 50 KB • 3.5 cm × 4.5 cm (JPG)" },
      { label: "SSC Signature Limit", value: "10 KB – 20 KB • 4.0 cm × 2.0 cm (JPG)" },
      { label: "Bank Sign Dimensions", value: "140 × 60 px • Black Ink on White Paper" },
      { label: "Privacy", value: "100% Local Browser Compression" },
    ],
    steps: [
      "Upload your raw portrait photograph or scanned signature.",
      "Choose your exam preset (Photo 20–50KB or Signature 10–20KB).",
      "Adjust framing/crop so your face or full signature is centered cleanly.",
      "Download your portal-ready JPG and upload straight to the exam website.",
    ],
    faqs: [
      {
        q: "Does this work for SSC CGL, CHSL, MTS, and GD Constable forms?",
        a: "Yes. It matches standard SSC notification dimensions and file-size bounds (20–50KB photos and 10–20KB signatures).",
      },
      {
        q: "Do I need a Name and Date of Photo (DOP) strip?",
        a: "If your specific notification requests a printed name and capture date below the portrait, use our Passport / Exam Photo Maker first to add the white strip.",
      },
      {
        q: "Why did the portal reject my previous photo?",
        a: "Common rejection reasons include PNG format instead of JPG, file size exceeding 50KB or below 20KB, blurry mobile screenshots, or mismatched aspect ratios.",
      },
    ],
    relatedLinks: [
      { label: "SSC CGL Photo Compressor", href: "/tool/ssc-cgl-photo-compressor" },
      { label: "SSC CHSL Photo Resizer", href: "/tool/ssc-chsl-photo-resizer" },
      { label: "UPSC Image Resizer", href: "/tool/upsc-image-resizer-online" },
      { label: "IBPS PO Signature Resizer", href: "/tool/ibps-po-signature-resizer" },
      { label: "Passport / Name & Date Maker", href: "/passport-maker" },
      { label: "Thumb Impression Optimizer", href: "/thumb-impression" },
    ],
  },
  "passport-maker": {
    name: "Passport & Exam Photo Maker",
    categoryId: "exams",
    categoryLabel: "Exam Photo & Signature",
    path: "/passport-maker",
    summary:
      "Create crisp passport-size photographs with optional Candidate Name & Date of Photo (DOP) strip for SSC, NEET, and UPSC forms, or arrange multiple photos on a printable 4×6 inch lab sheet.",
    tip: "Check your notification date rule carefully — most exams reject photos taken more than 3 months before the application start date.",
    specs: [
      { label: "Strip Support", value: "Optional Name + Date of Photo (DOP)" },
      { label: "Sheet Layout", value: "4×6 Inch Glossy Lab Print Ready" },
      { label: "Aspect Ratio", value: "3.5×4.5 cm Passport / 4×6 Postcard" },
      { label: "Privacy", value: "Processed Entirely On-Device" },
    ],
    steps: [
      "Upload a clear front-facing portrait photo.",
      "Optionally enter your full name and the date the photo was taken.",
      "Choose single passport photo or a printable multi-photo 4×6 sheet.",
      "Download your crisp JPG and save/print it immediately.",
    ],
    faqs: [
      {
        q: "Can I make a NEET UG 4×6 postcard-size photo with name and date?",
        a: "Yes. Select the postcard / name & date option to generate NTA-ready layouts directly in your browser.",
      },
      {
        q: "Can I print the 4×6 sheet at a local photo studio for low cost?",
        a: "Yes. Save the 4×6 JPG and ask any studio to print a standard 4R glossy copy — you get a full set of passport photos from one print.",
      },
      {
        q: "What if my photo background is messy or dark?",
        a: "Run it through our AI Background Remover first, download the white-background JPG, and then add your Name & Date strip here.",
      },
    ],
    relatedLinks: [
      { label: "NEET 4×6 Postcard Maker", href: "/tool/neet-ug-postcard-size-photo-generator" },
      { label: "SSC Photo With Name & Date", href: "/tool/ssc-chsl-cgl-photo-with-date-maker" },
      { label: "Passport 4×6 Sheet Maker", href: "/tool/passport-photo-4x6-maker" },
      { label: "AI Background Remover", href: "/background-remover" },
      { label: "SSC & IBPS Photo Resizer", href: "/ssc-photo-compressor" },
      { label: "Image Compressor (KB)", href: "/image-compressor" },
    ],
  },
  "thumb-impression": {
    name: "Left Thumb Impression (LTI) Optimizer",
    categoryId: "exams",
    categoryLabel: "Exam Photo & Signature",
    path: "/thumb-impression",
    summary:
      "Clean up faded, shadowed, or mobile-captured thumb impression scans. Automatically boost blue or black ink contrast, whiten the paper background, and compress to strict 10KB–50KB exam limits.",
    tip: "Press your left thumb firmly (without smudging) on unruled white paper with a blue/black ink pad and photograph straight from above in even daylight.",
    specs: [
      { label: "File Size Target", value: "10 KB – 50 KB Portal Ready JPG" },
      { label: "Enhancement", value: "Auto Paper Whitening & Ink Boost" },
      { label: "Standard Use", value: "IBPS, SBI, SSC & State PSC LTI Uploads" },
      { label: "Privacy", value: "100% Local Browser Processing" },
    ],
    steps: [
      "Upload a photo of your thumb impression stamped on white paper.",
      "Adjust ink contrast until fingerprint ridges are sharp and background is clean white.",
      "Confirm the final size falls within your portal's 10KB–50KB range.",
      "Download your clean JPG for instant upload.",
    ],
    faqs: [
      {
        q: "Should I upload Left or Right thumb impression for IBPS and SSC?",
        a: "Unless a notification specifies otherwise (such as for specific disability or exception cases), recruitment portals require your Left Thumb Impression (LTI).",
      },
      {
        q: "Why does my phone photo look grey instead of white?",
        a: "Indoor shadows turn white paper grey. This optimizer applies local contrast thresholds to push paper pixels back to clean white while sharpening ridges.",
      },
      {
        q: "Are my biometric thumb images stored anywhere?",
        a: "No. Everything runs strictly in browser memory with zero server uploads or cloud storage.",
      },
    ],
    relatedLinks: [
      { label: "LTI Optimizer Guide", href: "/tool/left-thumb-impression-optimizer" },
      { label: "Signature Maker", href: "/signature-maker" },
      { label: "SSC & IBPS Photo Resizer", href: "/ssc-photo-compressor" },
      { label: "Image Resizer (Exact Pixels)", href: "/image-resizer" },
      { label: "Image Compressor (Exact KB)", href: "/image-compressor" },
      { label: "Exam Age Calculator", href: "/age-calculator" },
    ],
  },
  "age-calculator": {
    name: "Exam Age Calculator",
    categoryId: "exams",
    categoryLabel: "Exam Eligibility Tools",
    path: "/age-calculator",
    summary:
      "Calculate your exact age in years, months, and days against any official notification cutoff date. Quickly check age eligibility across SSC, UPSC, IBPS, Railway, NDA, and State PSC exams.",
    tip: "Always copy the exact cutoff date printed in the official recruitment notification (commonly 1st January or 1st August of the exam year) rather than today's date.",
    specs: [
      { label: "Precision", value: "Exact Years, Months & Days" },
      { label: "Cutoff Support", value: "Check Against Any Official Exam Date" },
      { label: "Leap Years", value: "Accurate Calendar Day Counting" },
      { label: "Privacy", value: "Runs Instantly in Your Browser" },
    ],
    steps: [
      "Enter your official Date of Birth (as printed on your 10th marksheet).",
      "Select the notification reference / cutoff date.",
      "Click Calculate to see your exact age breakdown.",
      "Check exam eligibility cards against standard age limits.",
    ],
    faqs: [
      {
        q: "Which document determines official Date of Birth for government exams?",
        a: "Your Class 10 (Matriculation / SSLC) certificate or marksheet is the universal legal proof of Date of Birth across SSC, UPSC, Railway, and banking boards.",
      },
      {
        q: "Does this calculator include category age relaxation?",
        a: "The calculator gives your exact chronological age. Always add applicable OBC (3 yrs), SC/ST (5 yrs), or PwBD relaxations per your exam notification.",
      },
      {
        q: "Does it handle leap year birthdays (29 February)?",
        a: "Yes, calendar arithmetic accounts accurately for leap years.",
      },
    ],
    relatedLinks: [
      { label: "SSC CGL Age Calculator 2026", href: "/tool/ssc-cgl-age-limit-calculator-2026" },
      { label: "UPSC IAS Age Calculator", href: "/tool/upsc-ias-age-limit-calculator" },
      { label: "Railway Group D Age Calc", href: "/tool/railway-group-d-age-calculator" },
      { label: "IBPS PO Age Checker", href: "/tool/ibps-po-age-eligibility-checker" },
      { label: "NDA Age Limit Calculator", href: "/tool/nda-age-limit-calculator" },
      { label: "SSC & IBPS Photo Resizer", href: "/ssc-photo-compressor" },
    ],
  },
  "aadhaar-unlock": {
    name: "Aadhaar PDF Password Remover",
    categoryId: "id-cards",
    categoryLabel: "Aadhaar & PDF Security",
    path: "/aadhaar-unlock",
    summary:
      "Permanently remove the password lock from your e-Aadhaar PDF, EPFO passbook, or bank statement securely inside your browser — zero server uploads, keeping your sensitive identity details private.",
    tip: "UIDAI e-Aadhaar password format: First 4 letters of your name in CAPITAL letters (without spaces) + your 4-digit Year of Birth. Example: If name is ANISH KUMAR and year is 1998, enter ANIS1998.",
    specs: [
      { label: "e-Aadhaar Formula", value: "FIRST 4 LETTERS (CAPS) + BIRTH YEAR" },
      { label: "Output", value: "Permanently Unlocked Printable PDF" },
      { label: "Also Supports", value: "Bank Statements & Encrypted PDFs" },
      { label: "Security", value: "100% Local Browser Decryption" },
    ],
    steps: [
      "Select your password-protected e-Aadhaar or statement PDF.",
      "Type the valid opening password (never sent over the internet).",
      "Click Unlock PDF to decrypt and rebuild a clean unlocked copy locally.",
      "Download and save/print your unlocked PDF safely.",
    ],
    faqs: [
      {
        q: "Is it safe to enter my e-Aadhaar password on this page?",
        a: "Yes. Unlike server-side PDF unlockers, DesiPDF runs PDF.js decryption strictly inside your browser tab. Neither your Aadhaar PDF nor your password is transmitted anywhere.",
      },
      {
        q: "Why does my bank or loan portal reject locked e-Aadhaar PDFs?",
        a: "Automated KYC portals cannot inspect password-protected PDFs. Removing the password once allows smooth uploading and cyber-cafe printing.",
      },
      {
        q: "What if my name has initials or fewer than 4 letters?",
        a: "Use the exact first 4 characters printed before spaces in the Name field (e.g., A.K.1995 or RIY1999) combined with your 4-digit birth year.",
      },
    ],
    relatedLinks: [
      { label: "e-Aadhaar Password Guide", href: "/tool/aadhaar-card-ka-password-kya-hota-hai" },
      { label: "Aadhaar / PAN Merger", href: "/id-card-merger" },
      { label: "PAN Card Merger", href: "/pan-merge" },
      { label: "Voter ID 100KB PDF", href: "/voter-id-pdf" },
      { label: "Compress PDF Online", href: "/compress" },
      { label: "Bank Statement Unlocker", href: "/tool/sbi-hdfc-bank-statement-password-unlocker" },
    ],
  },
  "pan-merge": {
    name: "PAN Card Front & Back Merger",
    categoryId: "id-cards",
    categoryLabel: "ID Card & KYC Tools",
    path: "/pan-merge",
    summary:
      "Place the front and back images of your PAN card side-by-side onto a single crisp A4 print-ready PDF for bank KYC, income tax filings, or easy photocopy printing.",
    tip: "Crop out your table or bed background tightly around both card edges before merging so the final A4 print looks clean like a professional photocopy.",
    specs: [
      { label: "Page Format", value: "Standard A4 Printable PDF" },
      { label: "Input Support", value: "JPG, PNG, WebP Front & Back Photos" },
      { label: "Output Clarity", value: "Sharp Text, Photo & QR Code" },
      { label: "Privacy", value: "100% Client-Side PDF Build" },
    ],
    steps: [
      "Upload the front image of your PAN card.",
      "Upload the back image of your PAN card.",
      "Preview the side-by-side A4 alignment.",
      "Download your print-ready PDF with zero watermarks.",
    ],
    faqs: [
      {
        q: "Can I use mobile camera photos instead of a flatbed scanner?",
        a: "Yes. Clear gallery photos work well and get placed proportionately onto the A4 PDF page.",
      },
      {
        q: "Is my PAN number stored anywhere?",
        a: "No. Everything is compiled inside browser memory and never sent to external servers.",
      },
      {
        q: "Does this work for Aadhaar or Voter ID too?",
        a: "Yes. You can use this or our general Aadhaar / PAN Merger for any standard ID card.",
      },
    ],
    relatedLinks: [
      { label: "Aadhaar / PAN Merger", href: "/id-card-merger" },
      { label: "Aadhaar Password Remover", href: "/aadhaar-unlock" },
      { label: "Voter ID 100KB PDF", href: "/voter-id-pdf" },
      { label: "Compress PDF Online", href: "/compress" },
      { label: "Image to PDF", href: "/image-to-pdf" },
      { label: "PAN Front & Back Guide", href: "/tool/pan-card-front-back-merger" },
    ],
  },
  "id-card-merger": {
    name: "Aadhaar & PAN Card Front/Back Merger",
    categoryId: "id-cards",
    categoryLabel: "ID Card & KYC Tools",
    path: "/id-card-merger",
    summary:
      "Merge both sides (front and back) of your Aadhaar, PAN, Voter ID, Driving License, or Ayushman card cleanly onto a single A4 PDF page ready for printing or KYC submission.",
    tip: "Avoid excessive flash glare on laminated cards by tilting your phone slightly or stepping into soft natural daylight.",
    specs: [
      { label: "Supported IDs", value: "Aadhaar, PAN, Voter ID, DL, ABHA" },
      { label: "Layout", value: "Aligned Front & Back on A4 PDF" },
      { label: "Image Input", value: "JPG, PNG, and WebP" },
      { label: "Privacy", value: "Offline Browser Processing" },
    ],
    steps: [
      "Upload the front side of your ID card.",
      "Upload the back side of your ID card.",
      "Verify alignment on the live A4 page preview.",
      "Download the print-ready PDF instantly.",
    ],
    faqs: [
      {
        q: "Does combining both sides save paper and printing costs?",
        a: "Yes. Having front and back neatly placed on a single A4 sheet matches standard bank KYC and cyber-cafe print formats.",
      },
      {
        q: "Can I compress the generated PDF under 200KB afterward?",
        a: "Yes. If a portal rejects the file size, run the downloaded PDF through our Compress PDF tool.",
      },
      {
        q: "Are my identity card images kept private?",
        a: "100%. No file is ever uploaded to any cloud server.",
      },
    ],
    relatedLinks: [
      { label: "Aadhaar Password Remover", href: "/aadhaar-unlock" },
      { label: "PAN Card Merger", href: "/pan-merge" },
      { label: "Voter ID 100KB PDF", href: "/voter-id-pdf" },
      { label: "Compress PDF Online", href: "/compress" },
      { label: "Aadhaar Front & Back Guide", href: "/tool/aadhaar-card-front-and-back-pdf-maker" },
      { label: "Merge Multiple PDFs", href: "/merge" },
    ],
  },
  "voter-id-pdf": {
    name: "Voter ID (EPIC) to 100KB PDF",
    categoryId: "id-cards",
    categoryLabel: "ID Card & KYC Tools",
    path: "/voter-id-pdf",
    summary:
      "Convert your Voter ID (EPIC card), Driving License, or Ration Card photo into a clean, readable single-page PDF guaranteed to fit under strict 100KB government portal upload limits.",
    tip: "Keep card borders neatly cropped and avoid dark backgrounds around the ID card so all text stays legible even under 100KB.",
    specs: [
      { label: "Target Size", value: "Under 100 KB Portal Ready PDF" },
      { label: "Compatible Docs", value: "Voter ID, DL, Ration Card & ID Proofs" },
      { label: "Page Format", value: "Clean A4 PDF" },
      { label: "Privacy", value: "Zero Cloud Uploads" },
    ],
    steps: [
      "Upload the photo or scan of your Voter ID or government ID card.",
      "Let the browser optimize and fit it cleanly onto an A4 PDF.",
      "Confirm the resulting PDF size stays under 100KB.",
      "Download your portal-ready file immediately.",
    ],
    faqs: [
      {
        q: "Will text remain readable in a 100KB PDF?",
        a: "Yes. Smart downscaling focuses resolution on the card area itself rather than wasting bytes on blank background margins.",
      },
      {
        q: "Can I use this for Ration Card or Driving License too?",
        a: "Yes. Any ID photo or document scan can be converted to an under-100KB A4 PDF.",
      },
      {
        q: "Is it completely free without watermarks?",
        a: "Yes, free with zero watermarks or sign-up required.",
      },
    ],
    relatedLinks: [
      { label: "Voter ID 100KB Guide", href: "/tool/voter-id-to-100kb-pdf" },
      { label: "Driving License to PDF", href: "/tool/driving-license-to-pdf" },
      { label: "Ration Card to PDF", href: "/tool/ration-card-to-pdf" },
      { label: "Aadhaar / PAN Merger", href: "/id-card-merger" },
      { label: "Compress PDF Online", href: "/compress" },
      { label: "Aadhaar Password Remover", href: "/aadhaar-unlock" },
    ],
  },
  "jpg-to-webp": {
    name: "Bulk JPG/PNG to WebP Converter",
    categoryId: "images",
    categoryLabel: "Image Tools",
    path: "/jpg-to-webp",
    summary:
      "Convert JPG and PNG images into modern lightweight WebP format in bulk directly in your browser. Save 30–55% file size to speed up websites, improve Core Web Vitals (LCP), and save storage.",
    tip: "WebP at 80–85% quality is visually indistinguishable from high-quality JPEG for almost all web photos while cutting bandwidth substantially.",
    specs: [
      { label: "Average Savings", value: "30% – 55% Smaller Than JPG/PNG" },
      { label: "Transparency", value: "Preserves PNG Alpha Channel" },
      { label: "Batch Mode", value: "Convert Multiple Files + ZIP" },
      { label: "Privacy", value: "Local Browser Canvas Encoding" },
    ],
    steps: [
      "Select one or multiple JPG/PNG images from your device.",
      "Adjust the WebP quality slider to balance clarity and size.",
      "Click Convert to encode every file in your browser.",
      "Download individually or grab all WebP files in one ZIP.",
    ],
    faqs: [
      {
        q: "Why does Google recommend WebP for website speed and SEO?",
        a: "Smaller images load faster on mobile connections, improving Largest Contentful Paint (LCP) and Core Web Vitals scores.",
      },
      {
        q: "Should I upload WebP to Indian government exam forms?",
        a: "Usually no. Most Indian government portals strictly require JPG/JPEG — use WebP mainly for websites, blogs, and mobile apps.",
      },
      {
        q: "Does WebP keep transparent backgrounds from PNG?",
        a: "Yes. Alpha transparency is fully preserved when converting transparent PNGs to WebP.",
      },
    ],
    relatedLinks: [
      { label: "Bulk JPG to WebP Guide", href: "/tool/bulk-jpg-to-webp-converter-online" },
      { label: "Image to Vector (SVG)", href: "/image-to-svg" },
      { label: "Image Compressor (Exact KB)", href: "/image-compressor" },
      { label: "Exact Pixel Image Resizer", href: "/image-resizer" },
      { label: "AI Background Remover", href: "/background-remover" },
      { label: "All Tools Directory", href: "/tools" },
    ],
  },
  "biodata-maker": {
    name: "Sarkari & Marriage Bio-Data Maker",
    categoryId: "forms",
    categoryLabel: "Bio-Data & Forms",
    path: "/biodata-maker",
    summary:
      "Create a clean, structured 1-page PDF bio-data for Indian government job applications, freshers resumes, or marriage proposals in minutes. Add your passport photo, education table, and family details privately.",
    tip: "Stick to clean single-page layouts for job applications and document verification — recruiters and clerks scan key details (DOB, education percentage, phone) within seconds.",
    specs: [
      { label: "Templates", value: "Job Bio-Data, Fresher CV & Marriage Format" },
      { label: "Languages", value: "Supports English & Hindi Unicode" },
      { label: "Output", value: "Clean Print-Ready A4 PDF" },
      { label: "Privacy", value: "Personal Details Stay in Your Browser" },
    ],
    steps: [
      "Choose your preferred bio-data format (Job / Resume / Marriage).",
      "Fill in personal details, education qualifications, and contact info.",
      "Optionally upload a passport-size portrait photograph.",
      "Preview and download your print-ready A4 PDF instantly.",
    ],
    faqs: [
      {
        q: "Is my address, phone number, or family data saved to any database?",
        a: "No. Your bio-data PDF is generated locally in your browser and never stored on remote servers.",
      },
      {
        q: "Can I type in Hindi (Devanagari)?",
        a: "Yes. Standard Unicode Hindi text works directly inside the form fields.",
      },
      {
        q: "Is there any watermark on the downloaded PDF?",
        a: "No. Every generated bio-data PDF is clean and ready to share on WhatsApp or print.",
      },
    ],
    relatedLinks: [
      { label: "Sarkari Bio-Data Format PDF", href: "/tool/sarkari-job-biodata-format-pdf-download" },
      { label: "Marriage Bio-Data Maker", href: "/tool/marriage-biodata-maker-online-free-pdf" },
      { label: "Simple Fresher Resume PDF", href: "/tool/simple-resume-format-for-freshers-pdf" },
      { label: "Passport Photo Maker", href: "/passport-maker" },
      { label: "Railway Reservation Slip", href: "/railway-reservation-form" },
      { label: "Signature Maker", href: "/signature-maker" },
    ],
  },
  "railway-reservation-form": {
    name: "Indian Railway Reservation Form PDF Maker",
    categoryId: "forms",
    categoryLabel: "Bio-Data & Forms",
    path: "/railway-reservation-form",
    summary:
      "Fill out the Indian Railways PRS counter reservation, cancellation, or Tatkal requisition slip digitally online and download a neat, printable A4 PDF ready to submit directly at any railway ticket counter.",
    tip: "Double-check train number, boarding station code, class (SL/3A/2A/1A), and each passenger's exact age before printing to avoid delays at Tatkal counter windows.",
    specs: [
      { label: "Form Types", value: "Reservation, Cancellation & Tatkal Slips" },
      { label: "Passengers", value: "Up to 6 Passengers with Berth Preferences" },
      { label: "Print Layout", value: "Official Counter-Style A4 PDF" },
      { label: "Privacy", value: "Zero Server Storage of Passenger Info" },
    ],
    steps: [
      "Enter train number/name, date of journey, class, and station codes.",
      "Add passenger names, ages, genders, and berth preferences.",
      "Include your applicant contact address and mobile number.",
      "Download the neatly filled PDF and print it before visiting the PRS counter.",
    ],
    faqs: [
      {
        q: "Are pre-filled printed slips accepted at Indian Railway PRS counters?",
        a: "Yes. Booking clerks routinely accept neatly filled and printed requisition slips following the standard PRS layout.",
      },
      {
        q: "Can I use this for ticket cancellation or Tatkal forms too?",
        a: "Yes. You can fill in the cancellation PNR details or Tatkal quota preferences before printing.",
      },
      {
        q: "Are passenger names and phone numbers saved online?",
        a: "No. Everything is compiled inside your browser and cleared when you close the page.",
      },
    ],
    relatedLinks: [
      { label: "Railway Cancellation Slip", href: "/tool/railway-ticket-cancellation-form-pdf" },
      { label: "Tatkal Reservation Form", href: "/tool/tatkal-reservation-form-pdf-download" },
      { label: "रेलवे फॉर्म कैसे भरें PDF", href: "/tool/railway-reservation-form-kaise-bhare-hindi" },
      { label: "Sarkari Bio-Data Maker", href: "/biodata-maker" },
      { label: "Aadhaar / PAN Merger", href: "/id-card-merger" },
      { label: "All Tools Directory", href: "/tools" },
    ],
  },
};

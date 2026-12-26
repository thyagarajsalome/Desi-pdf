import Link from "next/link";
import { ShieldCheck, Zap, Ban, ArrowRight, HelpCircle } from "lucide-react";
import HomeToolExplorer from "@/components/HomeToolExplorer";

export const metadata = {
  title: {
    absolute: "Convert PDF to JPG Online Free - PDF, Image & Exam Tools | DesiPDF",
  },
  description:
    "Convert PDF to JPG, compress PDFs under 200KB/1MB, resize SSC/UPSC/IBPS exam photos to 20KB-50KB, unlock e-Aadhaar PDFs, and make railway slips. 100% private browser tools.",
  alternates: {
    canonical: "https://www.convertpdftojpg.in",
  },
  openGraph: {
    title: "Convert PDF to JPG Online Free - PDF, Image & Exam Tools | DesiPDF",
    description:
      "Free browser-based PDF, image, Aadhaar, PAN, and Indian government exam tools. Zero cloud uploads.",
    url: "https://www.convertpdftojpg.in",
    siteName: "DesiPDF",
    type: "website",
    locale: "en_IN",
  },
};

export default function Home() {
  const popularLinks = [
    { label: "Railway Reservation Slip", url: "/railway-reservation-form" },
    { label: "रेलवे फॉर्म कैसे भरें PDF", url: "/tool/railway-reservation-form-kaise-bhare-hindi" },
    { label: "Railway Cancellation Slip", url: "/tool/railway-ticket-cancellation-form-pdf" },
    { label: "Tatkal Form PDF Maker", url: "/tool/tatkal-reservation-form-pdf-download" },
    { label: "नौकरी बायोडाटा फॉर्मेट", url: "/tool/naukri-ke-liye-biodata-format-hindi-pdf" },
    { label: "विवाह बायोडाटा फॉर्मेट", url: "/tool/shaadi-ke-liye-biodata-format-in-hindi-pdf" },
    { label: "Bulk JPG to WEBP", url: "/tool/bulk-jpg-to-webp-converter-online" },
    { label: "फोटो WEBP में बदलें", url: "/tool/photo-ko-webp-me-kaise-badle-hindi" },
    { label: "SSC CGL Photo & Sign", url: "/tool/ssc-cgl-photo-compressor" },
    { label: "SSC CHSL Photo Resizer", url: "/tool/ssc-chsl-photo-resizer" },
    { label: "SSC GD Constable Size", url: "/tool/ssc-gd-constable-photo-size-resizer" },
    { label: "SSC MTS Photo 20-50KB", url: "/tool/ssc-mts-photo-signature-upload" },
    { label: "RRB NTPC Photo 320x240", url: "/tool/rrb-ntpc-photo-and-signature-resizer" },
    { label: "RRB ALP Document Tool", url: "/tool/rrb-alp-technician-photo-resizer" },
    { label: "IBPS PO/Clerk Resizer", url: "/tool/ibps-po-clerk-photo-signature-resizer" },
    { label: "SBI PO/Clerk Sign Crop", url: "/tool/sbi-po-clerk-photo-signature-resizer" },
    { label: "UP Police Photo Format", url: "/tool/up-police-constable-photo-signature-resizer" },
    { label: "UPSC NDA/CDS 350x350", url: "/tool/nda-cds-upsc-photo-resizer" },
    { label: "CTET Photo Resizer 2026", url: "/tool/ctet-photo-and-signature-resizer" },
    { label: "JEE Main NTA Format", url: "/tool/jee-main-photo-signature-resizer" },
    { label: "Aadhaar Front & Back PDF", url: "/tool/aadhaar-card-front-and-back-pdf-maker" },
    { label: "PAN Card Dono Side PDF", url: "/tool/pan-card-front-back-merger" },
    { label: "e-Aadhaar Password Remover", url: "/tool/remove-eaadhaar-password-online" },
    { label: "Bank Statement Unlocker", url: "/tool/sbi-hdfc-bank-statement-password-unlocker" },
    { label: "Photo Par Name & Date", url: "/tool/photo-par-name-aur-date-kaise-likhe" },
    { label: "SSC CGL Photo with Date", url: "/tool/ssc-chsl-cgl-photo-with-date-maker" },
    { label: "NEET Postcard 4x6 Maker", url: "/tool/neet-ug-postcard-size-photo-generator" },
    { label: "फोटो साइज 20KB कैसे करें", url: "/tool/photo-ka-size-20kb-kaise-kare-hindi" },
    { label: "आधार कार्ड आगे-पीछे PDF", url: "/tool/aadhaar-card-aage-piche-ek-page-par-kare" },
    { label: "PDF का पासवर्ड हटाएं", url: "/tool/pdf-ka-password-kaise-hataye-hindi" },
    { label: "हस्ताक्षर साइज 10-20KB", url: "/tool/signature-ka-size-kaise-kam-kare" },
    { label: "फोटो पर नाम-तारीख लिखें", url: "/tool/photo-par-naam-aur-tarikh-kaise-dale" },
  ];

  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is it safe to upload my Aadhaar or PAN card?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, absolutely. Our tools process documents locally in your web browser. Your PDF files, Aadhaar passwords, and ID photos are never uploaded to our servers.",
        },
      },
      {
        "@type": "Question",
        name: "How do I compress my photo for SSC and UPSC exams?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use our SSC Photo Resizer tool to crop your photo to 3.5cm x 4.5cm and compress it to the exact 20KB to 50KB range required by SSC, IBPS, and UPSC portals.",
        },
      },
      {
        "@type": "Question",
        name: "How do I remove the password from my e-Aadhaar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Enter the e-Aadhaar password (first 4 letters of your name in capitals + birth year) inside our client-side Aadhaar Unlocker to download a permanently unlocked PDF.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />

      {/* Focused Hero Section (Clean, Calm, Above-the-Fold) */}
      <section className="pt-14 sm:pt-16 pb-6 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-zinc-300 text-xs font-semibold mb-5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>100% Private &bull; Processed Locally in Your Browser</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-[3.5rem] font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 leading-[1.12]">
            PDF, Image &amp; Exam Tools,{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Built for India
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Convert PDF to JPG, resize SSC/UPSC/IBPS photos to exact KB limits, and unlock e-Aadhaar PDFs without uploading your files.
          </p>
        </div>
      </section>

      {/* Interactive Search, Quick Links & Single-Pass Tool Grid */}
      <HomeToolExplorer />

      {/* Calm 3-Column Trust Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 rounded-2xl p-6">
            <ShieldCheck className="h-6 w-6 text-blue-600 dark:text-blue-400 mb-3" aria-hidden="true" />
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">
              Zero Server Uploads
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
              Your Aadhaar PDFs, signatures, and marksheets stay inside your browser memory from start to finish.
            </p>
          </div>
          <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 rounded-2xl p-6">
            <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400 mb-3" aria-hidden="true" />
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">
              Instant Results
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
              No upload queues or waiting screens. Resize, compress, and convert documents in seconds even on mobile data.
            </p>
          </div>
          <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 rounded-2xl p-6">
            <Ban className="h-6 w-6 text-blue-600 dark:text-blue-400 mb-3" aria-hidden="true" />
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">
              Clean, Watermark-Free
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
              Every exported photo, PDF, bio-data, and railway slip is crisp, clean, and ready for official submission.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Exam & Form Presets (Neutral Surface SEO Directory) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-gray-100 dark:border-zinc-800">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                Popular Exam &amp; Document Presets
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-zinc-400 mt-1">
                Direct links to common Indian recruitment, KYC, and Hindi utility guides.
              </p>
            </div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition shrink-0 self-start sm:self-end"
            >
              <span>Browse All 100+ Tools</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {popularLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.url}
                className="text-xs sm:text-sm font-medium px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-[#18181f] hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 border border-gray-200/70 dark:border-zinc-800 transition text-gray-700 dark:text-zinc-300 truncate"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-zinc-400">
            Quick answers about privacy, exam sizes, and e-Aadhaar unlocking.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 rounded-2xl p-6">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-start gap-2.5">
              <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Is it safe to upload my Aadhaar or PAN card?</span>
            </h3>
            <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed pl-7">
              Yes, absolutely. We engineered our tools to process your sensitive documents <strong>locally in your web browser</strong>. Your PDF files, Aadhaar passwords, and ID photos are never uploaded to our servers.
            </p>
          </div>

          <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 rounded-2xl p-6">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-start gap-2.5">
              <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>How do I compress my photo for SSC and UPSC exams?</span>
            </h3>
            <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed pl-7">
              Government exam portals (like SSC, IBPS, and UPSC) require photos between <strong>20KB and 50KB</strong>. Use our{" "}
              <Link href="/ssc-photo-compressor" className="text-blue-600 dark:text-blue-400 hover:underline">
                SSC Photo Resizer
              </Link>{" "}
              to crop to 3.5cm × 4.5cm and compress to the exact target size.
            </p>
          </div>

          <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 rounded-2xl p-6">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-start gap-2.5">
              <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>How do I remove the password from my e-Aadhaar?</span>
            </h3>
            <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed pl-7">
              Downloaded e-Aadhaar PDFs use the first 4 letters of your name in CAPITALS plus your birth year. Use our{" "}
              <Link href="/aadhaar-unlock" className="text-blue-600 dark:text-blue-400 hover:underline">
                Aadhaar Unlocker
              </Link>{" "}
              to decrypt and save a permanently unlocked PDF directly in your browser.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

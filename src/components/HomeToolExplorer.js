"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ArrowUpRight,
  GraduationCap,
  IdCard,
  FileText,
  Image as ImageIcon,
  Crop,
  Camera,
  Fingerprint,
  Calculator,
  LockOpen,
  CreditCard,
  Archive,
  Layers,
  Minimize2,
  Scissors,
  FileImage,
  Expand,
  Wand2,
  PenTool,
  RefreshCw,
  Spline,
  TrainFront,
  FileSpreadsheet,
  LayoutGrid,
} from "lucide-react";

const QUICK_ACTIONS = [
  { label: "PDF to JPG", route: "/pdf-to-jpg", icon: FileImage },
  { label: "SSC Photo Resizer", route: "/ssc-photo-compressor", icon: Crop },
  { label: "Aadhaar Unlocker", route: "/aadhaar-unlock", icon: LockOpen },
  { label: "Compress PDF", route: "/compress", icon: Minimize2 },
  { label: "Image Compressor", route: "/image-compressor", icon: ImageIcon },
  { label: "Railway Slip", route: "/railway-reservation-form", icon: TrainFront },
];

const CATEGORIES = [
  {
    id: "govt",
    title: "Govt Exams & Forms",
    shortTitle: "Govt Exams",
    icon: GraduationCap,
    description:
      "Photo resizers, signature tools, name/date strips, and bio-data makers built for SSC, UPSC, IBPS, and Railway portals.",
    tools: [
      {
        id: "ssc-photo",
        title: "SSC & IBPS Photo Resizer",
        desc: "Crop & compress to 20–50KB photo and 10–20KB sign",
        icon: Crop,
        route: "/ssc-photo-compressor",
        tag: "Popular",
        keywords: ["ssc", "ibps", "cgl", "chsl", "gd", "mts", "photo", "signature", "compress", "resize"],
      },
      {
        id: "passport-maker",
        title: "Passport & Exam Photo Maker",
        desc: "Add Name & Date strip or build 4×6 lab sheets",
        icon: Camera,
        route: "/passport-maker",
        keywords: ["neet", "ssc", "date", "name", "postcard", "upsc", "passport", "photo with date"],
      },
      {
        id: "biodata-maker",
        title: "Sarkari Bio-Data Maker",
        desc: "1-page job & matrimonial A4 PDF with photo",
        icon: FileSpreadsheet,
        route: "/biodata-maker",
        keywords: ["resume", "cv", "job", "marriage", "shaadi", "sarkari", "biodata", "pdf maker"],
      },
      {
        id: "railway-form",
        title: "Railway Reservation Slip",
        desc: "Pre-filled PRS counter reservation & cancellation PDF",
        icon: TrainFront,
        route: "/railway-reservation-form",
        tag: "Popular",
        keywords: ["railway", "train", "reservation", "cancellation", "prs", "counter", "tatkal", "ticket", "irctc"],
      },
      {
        id: "thumb-impression",
        title: "Thumb Impression Optimizer",
        desc: "Enhance LTI scan ink & shrink to 10–50KB",
        icon: Fingerprint,
        route: "/thumb-impression",
        keywords: ["thumb", "impression", "biometric", "angutha", "left thumb", "lti"],
      },
      {
        id: "age-calculator",
        title: "Exam Age Calculator",
        desc: "Exact cutoff eligibility check for SSC, UPSC & IBPS",
        icon: Calculator,
        route: "/age-calculator",
        keywords: ["age", "calculator", "eligibility", "ssc", "upsc", "dob", "birth date"],
      },
    ],
  },
  {
    id: "id-utils",
    title: "Aadhaar, PAN & ID Cards",
    shortTitle: "ID Cards",
    icon: IdCard,
    description:
      "Unlock password-protected identity PDFs and combine front & back card scans on a single A4 sheet.",
    tools: [
      {
        id: "aadhaar-unlock",
        title: "Aadhaar Password Remover",
        desc: "Permanently unlock e-Aadhaar PDF locally in browser",
        icon: LockOpen,
        route: "/aadhaar-unlock",
        tag: "Popular",
        keywords: ["aadhaar", "password", "unlock", "remove", "eaadhaar", "bank statement", "uidai"],
      },
      {
        id: "id-card-merger",
        title: "Aadhaar / PAN Card Merger",
        desc: "Align front & back scans onto one printable A4 PDF",
        icon: IdCard,
        route: "/id-card-merger",
        keywords: ["aadhaar", "pan", "both sides", "front back", "a4", "print", "id merge"],
      },
      {
        id: "pan-merge",
        title: "PAN Card Print Maker",
        desc: "Side-by-side PAN front & back KYC layout",
        icon: CreditCard,
        route: "/pan-merge",
        keywords: ["pan", "card", "merge", "front", "back", "nsdl", "uti", "pan print"],
      },
      {
        id: "voter-id",
        title: "Voter ID to 100KB PDF",
        desc: "Convert EPIC card, DL, or ration card under 100KB",
        icon: Archive,
        route: "/voter-id-pdf",
        keywords: ["voter", "epic", "election", "eci", "voter card", "driving license"],
      },
    ],
  },
  {
    id: "pdf",
    title: "PDF Utilities",
    shortTitle: "PDF Tools",
    icon: FileText,
    description:
      "Convert, compress, merge, and split PDFs with zero uploads and no watermarks.",
    tools: [
      {
        id: "pdf-to-jpg",
        title: "PDF to JPG Converter",
        desc: "Extract high-DPI JPG, PNG, or WebP pages & ZIP",
        icon: FileImage,
        route: "/pdf-to-jpg",
        tag: "Popular",
        keywords: ["pdf to jpg", "extract", "images", "convert", "jpeg", "png"],
      },
      {
        id: "compress",
        title: "Compress PDF",
        desc: "Shrink PDFs under 200KB, 500KB, or 1MB cleanly",
        icon: Minimize2,
        route: "/compress",
        keywords: ["compress", "reduce", "size", "shrink", "pdf compress"],
      },
      {
        id: "merge",
        title: "Merge PDF",
        desc: "Combine multiple PDF files in custom sequence",
        icon: Layers,
        route: "/merge",
        keywords: ["merge", "combine", "join", "pdf", "multiple pdf"],
      },
      {
        id: "split",
        title: "Split PDF",
        desc: "Visually pick and extract exact PDF pages",
        icon: Scissors,
        route: "/split",
        keywords: ["split", "extract", "pages", "separate", "cut pdf"],
      },
      {
        id: "image-to-pdf",
        title: "Image to PDF",
        desc: "Pack JPG, PNG, or WebP photos into an A4 PDF",
        icon: FileText,
        route: "/image-to-pdf",
        keywords: ["image to pdf", "jpg to pdf", "png to pdf", "photo to pdf"],
      },
    ],
  },
  {
    id: "image",
    title: "Image & Vector Tools",
    shortTitle: "Image Tools",
    icon: ImageIcon,
    description:
      "Resize pixels, hit exact KB targets, remove backgrounds offline, and convert formats.",
    tools: [
      {
        id: "image-compressor",
        title: "Image Compressor",
        desc: "Compress photos to exact 10KB, 20KB, 50KB or 100KB",
        icon: Minimize2,
        route: "/image-compressor",
        keywords: ["compress image", "kb", "resize size", "image size", "reduce mb to kb"],
      },
      {
        id: "image-resizer",
        title: "Exact Pixel Image Resizer",
        desc: "Set exact width & height in pixels with ratio lock",
        icon: Expand,
        route: "/image-resizer",
        keywords: ["resize", "dimensions", "pixels", "cm", "aspect ratio"],
      },
      {
        id: "background-remover",
        title: "AI Background Remover",
        desc: "Transparent PNG or white passport BG on-device",
        icon: Wand2,
        route: "/background-remover",
        keywords: ["background", "remove", "transparent", "white bg", "passport bg"],
      },
      {
        id: "signature-maker",
        title: "Signature Maker",
        desc: "Draw or type clean PNG/JPG digital signatures",
        icon: PenTool,
        route: "/signature-maker",
        keywords: ["signature", "sign", "draw", "e-sign", "hasthakshar", "digital sign"],
      },
      {
        id: "jpg-to-webp",
        title: "JPG to WebP Converter",
        desc: "Bulk convert images to lightweight modern WebP",
        icon: RefreshCw,
        route: "/jpg-to-webp",
        keywords: ["webp", "jpg to webp", "convert", "compress webp"],
      },
      {
        id: "image-to-svg",
        title: "Image to Vector (SVG)",
        desc: "Trace PNG & JPG into scalable vector SVG paths",
        icon: Spline,
        route: "/image-to-svg",
        tag: "New",
        keywords: ["svg", "vector", "png to svg", "vectorizer", "trace", "image to svg"],
      },
    ],
  },
];

function ToolCard({ tool }) {
  const Icon = tool.icon;
  return (
    <Link
      href={tool.route}
      className="group flex flex-col justify-between bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-500/5"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className="h-10 w-10 rounded-xl bg-gray-100 dark:bg-zinc-800/80 text-gray-700 dark:text-zinc-200 group-hover:bg-blue-50 group-hover:text-blue-600 dark:group-hover:bg-blue-950/60 dark:group-hover:text-blue-400 flex items-center justify-center transition-colors">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-1.5">
            {tool.tag && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-900/60">
                {tool.tag}
              </span>
            )}
            <ArrowUpRight
              className="h-4 w-4 text-gray-300 dark:text-zinc-700 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
              aria-hidden="true"
            />
          </div>
        </div>
        <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-1">
          {tool.title}
        </h3>
        <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
          {tool.desc}
        </p>
      </div>
    </Link>
  );
}

export default function HomeToolExplorer() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allTools = useMemo(() => {
    return CATEGORIES.flatMap((cat) =>
      cat.tools.map((tool) => ({
        ...tool,
        categoryTitle: cat.title,
        categoryId: cat.id,
      }))
    );
  }, []);

  const filteredSearchTools = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase().trim();
    return allTools.filter(
      (tool) =>
        tool.title.toLowerCase().includes(q) ||
        tool.desc.toLowerCase().includes(q) ||
        tool.categoryTitle.toLowerCase().includes(q) ||
        tool.keywords?.some((k) => k.toLowerCase().includes(q))
    );
  }, [searchQuery, allTools]);

  const visibleCategories =
    activeCategory === "all"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <>
      {/* Live Search + Compact Quick Actions */}
      <div className="max-w-3xl mx-auto px-4 mb-10">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 dark:text-zinc-500 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400 transition-colors">
            <Search className="h-5 w-5" aria-hidden="true" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search PDF, image, and exam tools"
            className="w-full bg-white dark:bg-[#111116] border border-gray-300 dark:border-zinc-700 focus:border-blue-500 dark:focus:border-blue-500 rounded-2xl py-3.5 sm:py-4 pl-12 pr-12 text-sm sm:text-base font-medium text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 outline-none transition shadow-xs"
            placeholder="Search tools... (e.g. Aadhaar, SSC Photo, PDF to JPG, Compress)"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200 transition cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Clean 6-Tile Quick Actions (zero duplication below as loud cards) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          {QUICK_ACTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.route}
                href={item.route}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-semibold text-gray-700 dark:text-zinc-300 transition"
              >
                <Icon className="h-3.5 w-3.5 text-gray-400 dark:text-zinc-500" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Category Filter Tabs */}
      {!filteredSearchTools && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar py-1 gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border whitespace-nowrap transition cursor-pointer ${
                activeCategory === "all"
                  ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                  : "bg-white dark:bg-[#111116] text-gray-600 dark:text-zinc-400 border-gray-200 dark:border-zinc-800 hover:border-gray-400 dark:hover:border-zinc-600 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span>All Tools ({allTools.length})</span>
            </button>

            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border whitespace-nowrap transition cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                      : "bg-white dark:bg-[#111116] text-gray-600 dark:text-zinc-400 border-gray-200 dark:border-zinc-800 hover:border-gray-400 dark:hover:border-zinc-600 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{cat.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Main Single-Pass Tools Grid (Each tool appears once) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredSearchTools ? (
          <div>
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-200 dark:border-zinc-800">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                Search Results ({filteredSearchTools.length})
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Clear search
              </button>
            </div>

            {filteredSearchTools.length === 0 ? (
              <div className="text-center py-14 bg-white dark:bg-[#111116] border border-gray-200 dark:border-zinc-800 rounded-2xl px-6">
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">
                  No tools found for &ldquo;{searchQuery}&rdquo;
                </h3>
                <p className="text-sm text-gray-500 dark:text-zinc-400 mb-5">
                  Try searching for Aadhaar, SSC Photo, PDF to JPG, Compress, or Railway Slip.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition cursor-pointer"
                >
                  Show all tools
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredSearchTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-12">
            {visibleCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <section key={cat.id}>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 pb-3 border-b border-gray-200 dark:border-zinc-800">
                    <div className="flex items-center gap-3">
                      <span className="h-9 w-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                          {cat.title}
                        </h2>
                        <p className="text-xs text-gray-500 dark:text-zinc-400">
                          {cat.description}
                        </p>
                      </div>
                    </div>
                    {activeCategory !== "all" && (
                      <button
                        type="button"
                        onClick={() => setActiveCategory("all")}
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline self-start sm:self-end cursor-pointer"
                      >
                        Show all categories
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {cat.tools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

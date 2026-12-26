import Link from "next/link";
import PdfCompressor from "@/components/PdfCompressor";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Compress PDF Online Free - Reduce Size Under 200KB / 1MB",
  description: "Reduce PDF file size instantly for Indian government exams, bank forms, and job portals. Zero watermarks, 100% browser-based privacy.",
  path: "/compress",
  keywords: ["compress pdf","reduce pdf size","compress pdf under 200kb","compress pdf under 1mb","pdf size reducer free"],
});

export default function Page() {
  return (
    <div className="pt-12 pb-24 px-4 relative flex-grow flex flex-col items-center min-h-[80vh]">
      <div className="max-w-3xl mx-auto mb-10 text-center">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 mb-4"
        >
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
            All Tools
          </Link>
          <span>/</span>
          <Link href="/tools#pdf" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
            PDF Tools
          </Link>
        </nav>

        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
          Compress PDF Online
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Reduce PDF file size for government portals, marksheets, and uploads without losing readability.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <PdfCompressor />
      </div>

      <ToolSeoSection toolKey="compress" />
    </div>
  );
}

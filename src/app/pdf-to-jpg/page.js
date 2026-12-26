import Link from "next/link";
import PdfConverter from "@/components/PdfConverter";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Convert PDF to JPG Online Free - High Quality",
  description: "Extract high-resolution JPG, PNG, or WebP images from PDF files securely in your browser. Zero server uploads. Ideal for marksheets, Aadhaar & certificates.",
  path: "/pdf-to-jpg",
  keywords: ["pdf to jpg","convert pdf to jpg online","pdf to image free","pdf to jpg high quality","pdf to png browser"],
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
          PDF to JPG / PNG Converter
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Extract high-resolution images from your PDF securely. Files are processed locally on your device.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <PdfConverter defaultFormat="image/jpeg" />
      </div>

      <ToolSeoSection toolKey="pdf-to-jpg" />
    </div>
  );
}

import Link from "next/link";
import PdfSplitter from "@/components/PdfSplitter";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Split PDF Pages Online Free - Extract PDF Pages",
  description: "Visually select and extract specific pages from large PDF documents into a new clean PDF. 100% free, lossless, and runs privately in your browser.",
  path: "/split",
  keywords: ["split pdf","extract pdf pages","separate pdf pages online","pdf splitter free"],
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
          Split PDF Pages
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Preview page thumbnails, select the exact pages you need, and export a clean new PDF locally.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <PdfSplitter />
      </div>

      <ToolSeoSection toolKey="split" />
    </div>
  );
}

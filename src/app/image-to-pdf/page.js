import Link from "next/link";
import ImageToPdf from "@/components/ImageToPdf";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Image to PDF Converter - Convert JPG & PNG to PDF Free",
  description: "Convert multiple JPG, PNG, and WebP photos into a clean A4 PDF document. Arrange page order and download free without watermarks or server uploads.",
  path: "/image-to-pdf",
  keywords: ["image to pdf","jpg to pdf","png to pdf","photo to pdf converter free","mobile photo to pdf"],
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
          Image to PDF Converter
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Convert JPG, PNG, and WebP images into a clean, print-ready A4 PDF directly in your browser.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <ImageToPdf />
      </div>

      <ToolSeoSection toolKey="image-to-pdf" />
    </div>
  );
}

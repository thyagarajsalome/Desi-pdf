import Link from "next/link";
import JpgToWebp from "@/components/JpgToWebp";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "JPG to WebP Converter Online - Free Bulk Tool",
  description: "Convert JPG and PNG images to next-gen WebP format in bulk. Save 30% to 55% file size for faster websites and better Core Web Vitals.",
  path: "/jpg-to-webp",
  keywords: ["jpg to webp","png to webp","bulk webp converter free","convert image to webp"],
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
          <Link href="/tools#images" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
            Image Tools
          </Link>
        </nav>

        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
          JPG / PNG to WebP Converter
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Shrink website images by up to 50% with modern WebP compression — fast, bulk-friendly, and offline.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <JpgToWebp />
      </div>

      <ToolSeoSection toolKey="jpg-to-webp" />
    </div>
  );
}

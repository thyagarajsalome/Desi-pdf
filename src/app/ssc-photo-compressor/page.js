import Link from "next/link";
import SscPhotoResizer from "@/components/SscPhotoResizer";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "SSC & IBPS Photo / Signature Resizer (20KB–50KB)",
  description: "Automatically crop, resize, and compress photos (20KB–50KB) and signatures (10KB–20KB) for SSC CGL, CHSL, MTS, GD, UPSC & IBPS exam forms.",
  path: "/ssc-photo-compressor",
  keywords: ["ssc photo compressor","ssc photo resizer 20kb to 50kb","ibps signature resizer","ssc cgl photo size"],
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
          <Link href="/tools#exams" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
            Exam Photo & Signature
          </Link>
        </nav>

        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
          SSC & IBPS Photo/Signature Resizer
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Automatically crop, resize, and compress photos and signatures to pass strict exam portal limits (10KB–50KB).
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <SscPhotoResizer />
      </div>

      <ToolSeoSection toolKey="ssc-photo-compressor" />
    </div>
  );
}

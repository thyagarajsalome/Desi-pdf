import Link from "next/link";
import IdCardMerger from "@/components/IdCardMerger";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Aadhaar & PAN Front and Back PDF Merger (A4 Print)",
  description: "Merge front and back scans of Aadhaar, PAN, Voter ID, or Driving License onto one aligned A4 PDF for printing and bank KYC uploads.",
  path: "/id-card-merger",
  keywords: ["id card merger","aadhaar front back one page pdf","merge id card pdf","kyc document merger"],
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
          <Link href="/tools#id-cards" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
            Aadhaar & ID Cards
          </Link>
        </nav>

        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
          Aadhaar & PAN ID Card Merger
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Align front and back photos of Aadhaar, PAN, or Voter ID onto one clean A4 PDF page locally.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <IdCardMerger />
      </div>

      <ToolSeoSection toolKey="id-card-merger" />
    </div>
  );
}

import Link from "next/link";
import PanMerger from "@/components/PanMerger";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "PAN Card Front & Back Merger - A4 Print PDF Maker",
  description: "Combine front and back images of your PAN card side-by-side onto a single printable A4 PDF for bank KYC and verification. Free & private.",
  path: "/pan-merge",
  keywords: ["pan card merger","pan front and back pdf","pan card a4 print maker","id card kyc pdf"],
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
          PAN Card Front & Back Merger
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Align the front and back photos of your PAN card cleanly onto a single printable A4 PDF for KYC.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <PanMerger />
      </div>

      <ToolSeoSection toolKey="pan-merge" />
    </div>
  );
}

import Link from "next/link";
import VoterIdPdf from "@/components/VoterIdPdf";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Voter ID to 100KB PDF Converter Online Free",
  description: "Convert Voter ID (EPIC card), Driving License, or Ration Card photos into a clean single-page A4 PDF guaranteed under 100KB for portal uploads.",
  path: "/voter-id-pdf",
  keywords: ["voter id to 100kb pdf","epic card pdf converter","id proof under 100kb","ration card pdf"],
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
          Voter ID to 100KB PDF
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Convert your Voter ID or government proof into a readable A4 PDF sized safely under 100KB.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <VoterIdPdf />
      </div>

      <ToolSeoSection toolKey="voter-id-pdf" />
    </div>
  );
}

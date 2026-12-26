import Link from "next/link";
import BiodataMaker from "@/components/BiodataMaker";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Sarkari Bio-Data & Marriage Bio-Data PDF Maker Free",
  description: "Create clean 1-page Indian government job bio-data, fresher resume, or matrimonial format PDFs with photo & Hindi support. Zero sign-up.",
  path: "/biodata-maker",
  keywords: ["sarkari biodata maker","marriage biodata format pdf","job biodata maker online free","hindi biodata pdf"],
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
          <Link href="/tools#forms" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
            Bio-Data & Forms
          </Link>
        </nav>

        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
          Sarkari & Marriage Bio-Data Maker
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Generate clean, print-ready 1-page A4 PDF bio-data formats with photo and Hindi/English support.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <BiodataMaker />
      </div>

      <ToolSeoSection toolKey="biodata-maker" />
    </div>
  );
}

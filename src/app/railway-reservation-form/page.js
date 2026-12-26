import Link from "next/link";
import RailwayFormMaker from "@/components/RailwayFormMaker";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Railway Reservation Form PDF Download & Print (PRS Slip)",
  description: "Fill and download official Indian Railways PRS counter reservation, cancellation & Tatkal forms as printable A4 PDFs. 100% free & private.",
  path: "/railway-reservation-form",
  keywords: ["railway reservation form pdf","indian railways prs form","railway cancellation form pdf","tatkal ticket form print"],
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
          Railway Reservation Form PDF
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Fill train details, passenger names, and berth preferences online and print a neat PRS counter slip.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <RailwayFormMaker />
      </div>

      <ToolSeoSection toolKey="railway-reservation-form" />
    </div>
  );
}

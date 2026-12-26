import Link from "next/link";
import PassportMaker from "@/components/PassportMaker";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Passport & Exam Photo Maker (Name, Date & 4×6 Sheet)",
  description: "Create Indian passport photos (3.5×4.5 cm) with Name & Date strip for SSC, NEET & UPSC, or build printable 4×6 glossy photo sheets free.",
  path: "/passport-maker",
  keywords: ["passport photo maker","photo with name and date maker","ssc photo dop maker","neet 4x6 postcard photo"],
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
          Passport & Exam Photo Maker
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Add your Name & Date of Photo strip or export a printable 4×6 lab sheet for SSC, NEET, and UPSC forms.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <PassportMaker />
      </div>

      <ToolSeoSection toolKey="passport-maker" />
    </div>
  );
}

import Link from "next/link";
import SignatureMaker from "@/components/SignatureMaker";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Online Signature Maker - Draw or Type E-Signatures Free",
  description: "Create crisp digital signatures online by drawing or typing cursive fonts. Export transparent PNG for PDFs or white-background JPG for exam forms.",
  path: "/signature-maker",
  keywords: ["online signature maker","draw signature online","transparent signature png","digital signature maker free"],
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
          Online Signature Maker
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Draw or type your signature smoothly. Export as transparent PNG or white-background JPG for forms.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <SignatureMaker />
      </div>

      <ToolSeoSection toolKey="signature-maker" />
    </div>
  );
}

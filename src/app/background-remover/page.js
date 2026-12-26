import Link from "next/link";
import BackgroundRemover from "@/components/BackgroundRemover";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "AI Background Remover Free - Transparent PNG & White BG",
  description: "Remove photo backgrounds privately using on-device AI. Download transparent PNG or white-background JPG for passport photos and exam forms.",
  path: "/background-remover",
  keywords: ["ai background remover","remove background free","white background passport photo","transparent png maker"],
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
          AI Background Remover
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Remove or replace photo backgrounds with clean white or transparency — 100% private in your browser.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <BackgroundRemover />
      </div>

      <ToolSeoSection toolKey="background-remover" />
    </div>
  );
}

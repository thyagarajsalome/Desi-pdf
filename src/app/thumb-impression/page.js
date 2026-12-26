import Link from "next/link";
import ThumbOptimizer from "@/components/ThumbOptimizer";
import ToolSeoSection from "@/components/ToolSeoSection";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Left Thumb Impression (LTI) Optimizer (10KB–50KB)",
  description: "Enhance faded thumb impression photos, whiten paper background, and compress to exact 10KB–50KB limits required by IBPS, SBI, SSC & UPSC.",
  path: "/thumb-impression",
  keywords: ["thumb impression resizer","left thumb impression optimizer","lti 20kb 50kb","ibps thumb scan"],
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
          Left Thumb Impression (LTI) Optimizer
        </h1>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium">
          Enhance faded thumbprint scans, clean paper backgrounds white, and compress to strict exam limits.
        </p>
      </div>

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <ThumbOptimizer />
      </div>

      <ToolSeoSection toolKey="thumb-impression" />
    </div>
  );
}

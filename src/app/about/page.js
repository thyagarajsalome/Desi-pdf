import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "About DesiPDF - Privacy-First PDF & Exam Tools",
  description: "Learn how DesiPDF helps Indian students, professionals, and citizens format PDFs, ID cards, and exam photos privately inside the browser.",
  path: "/about",
});

export default function Page() {
  return (
    <div className="pt-20 pb-24 px-4 relative flex-grow">
      <div className="max-w-4xl mx-auto bg-white dark:bg-[#09090b] p-8 md:p-12 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800">
        <div className="prose dark:prose-invert max-w-none">
          <h1>About DesiPDF</h1>
<p>Welcome to <strong>DesiPDF (convertpdftojpg.in)</strong>. We built this platform because dealing with strict Indian government portal limits — 20KB photos, 140×60 signatures, password-protected e-Aadhaar PDFs, and single-page ID prints — shouldn&apos;t require paying cyber cafes or risking your private documents on unknown servers.</p>
<p>Whether you are applying for SSC, UPSC, IBPS, NEET, or Railway exams, merging PAN/Aadhaar cards for bank KYC, or converting PDFs to high-resolution JPGs, our tools are <strong>free, fast, and 100% client-side</strong>.</p>
<p>All file processing runs locally inside your browser tab using modern Web APIs (PDF.js, pdf-lib, jsPDF, and HTML5 Canvas). Your sensitive identity documents never touch our servers.</p>
        </div>
      </div>
    </div>
  );
}

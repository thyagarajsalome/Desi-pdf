import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Privacy Policy - Zero-Server File Processing",
  description: "Read how DesiPDF protects your privacy with 100% local browser processing for PDFs, Aadhaar cards, and exam photos, plus auth and analytics disclosure.",
  path: "/privacy",
});

export default function Page() {
  return (
    <div className="pt-20 pb-24 px-4 relative flex-grow">
      <div className="max-w-4xl mx-auto bg-white dark:bg-[#09090b] p-8 md:p-12 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800">
        <div className="prose dark:prose-invert max-w-none">
          <h1>Privacy Policy</h1>
<p>Last updated: December 2026</p>
<h2>1. Local Processing (Zero-Server File Architecture)</h2>
<p>Your privacy is our highest priority. Unlike cloud PDF sites, <strong>we do not upload your files to our servers</strong>. Tools such as the Aadhaar Unlocker, Photo Resizer, PDF to JPG Converter, and Background Remover execute locally inside your web browser memory.</p>
<h2>2. Accounts &amp; Subscriptions</h2>
<p>If you choose to sign in or upgrade to Pro, we store only your email address, optional phone number, and subscription status via Firebase Auth/Firestore or Supabase Auth. Payments are processed securely through Razorpay.</p>
<h2>3. Cookies &amp; Analytics</h2>
<p>We use essential browser storage for theme/auth preferences and Google Analytics (GA4) to measure anonymous aggregate traffic and improve our tools.</p>
        </div>
      </div>
    </div>
  );
}

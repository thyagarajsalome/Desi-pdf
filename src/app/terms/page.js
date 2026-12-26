import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms of service for using DesiPDF free browser-based PDF, image, and Indian exam form utilities and optional Pro subscriptions.",
  path: "/terms",
});

export default function Page() {
  return (
    <div className="pt-20 pb-24 px-4 relative flex-grow">
      <div className="max-w-4xl mx-auto bg-white dark:bg-[#09090b] p-8 md:p-12 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800">
        <div className="prose dark:prose-invert max-w-none">
          <h1>Terms of Service</h1>
<p>Last updated: December 2026</p>
<h2>1. Acceptance of Terms</h2>
<p>By using DesiPDF (convertpdftojpg.in), you agree to these terms. If you do not agree, please discontinue using the service.</p>
<h2>2. Use of Service</h2>
<p>Our utilities are provided &quot;as is&quot;. While we design presets to match common exam and portal guidelines, official requirements change frequently. Always verify your final file size, dimensions, and legibility before submitting to any third-party or government portal.</p>
<h2>3. Pro Subscriptions</h2>
<p>Optional Pro plans (Student 24-Hr Pass, Pro Monthly, and Pro Annual) are billed securely via Razorpay and grant expanded file limits and batch capabilities for the selected duration.</p>
        </div>
      </div>
    </div>
  );
}

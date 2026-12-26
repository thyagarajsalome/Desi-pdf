import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Legal Disclaimer - Independent Utility Website",
  description: "DesiPDF is an independent file-formatting utility platform and is not affiliated with UIDAI, SSC, UPSC, IBPS, or any Government of India agency.",
  path: "/disclaimer",
});

export default function Page() {
  return (
    <div className="pt-20 pb-24 px-4 relative flex-grow">
      <div className="max-w-4xl mx-auto bg-white dark:bg-[#09090b] p-8 md:p-12 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800">
        <div className="prose dark:prose-invert max-w-none">
          <h1>Legal Disclaimer</h1>
<p><strong>Not Affiliated with Government Entities:</strong></p>
<p>DesiPDF (convertpdftojpg.in) is a privately owned and operated utility website. <strong>We are NOT affiliated, associated, authorized, endorsed by, or officially connected with the Government of India</strong>, UIDAI (Aadhaar), SSC, UPSC, IBPS, Indian Railways, the Election Commission of India, or any government agency.</p>
<p>All tools provided (such as the Aadhaar Unlocker, SSC Photo Resizer, Railway Reservation Slip Maker, and Voter ID PDF tool) are independent digital formatting software designed to help users prepare their own personal files.</p>
<p>We do not issue, verify, or store government documents.</p>
        </div>
      </div>
    </div>
  );
}

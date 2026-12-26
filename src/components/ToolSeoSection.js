import Link from "next/link";
import { SITE_URL, TOOL_SEO_CONTENT } from "@/lib/seoConfig";

export default function ToolSeoSection({ toolKey }) {
  const info = TOOL_SEO_CONTENT[toolKey];
  if (!info) return null;

  const pageUrl = `${SITE_URL}${info.path}`;

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: info.name,
    url: pageUrl,
    operatingSystem: "All (Web Browser)",
    applicationCategory: "UtilitiesApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    description: info.summary,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "All Tools", item: `${SITE_URL}/tools` },
      {
        "@type": "ListItem",
        position: 3,
        name: info.categoryLabel,
        item: `${SITE_URL}/tools#${info.categoryId}`,
      },
      { "@type": "ListItem", position: 4, name: info.name, item: pageUrl },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: info.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to use ${info.name}`,
    step: info.steps.map((text, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      text,
    })),
  };

  return (
    <section className="max-w-4xl w-full mx-auto px-4 mt-16 space-y-10 text-left">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Quick Specs & Privacy Card */}
      <div className="bg-white dark:bg-[#09090b] border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-10 shadow-sm space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            About {info.name}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            {info.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {info.specs.map((spec, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-gray-50 dark:bg-[#121217] border border-gray-100 dark:border-gray-800"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
                {spec.label}
              </span>
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100 mt-1 block">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        {info.tip && (
          <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/25 border border-blue-200/70 dark:border-blue-900/40 flex items-start gap-3 text-xs sm:text-sm text-blue-900 dark:text-blue-200">
            <i className="fa-solid fa-lightbulb text-blue-600 dark:text-blue-400 mt-0.5"></i>
            <p className="leading-relaxed">
              <strong>Pro Tip:</strong> {info.tip}
            </p>
          </div>
        )}
      </div>

      {/* Step-by-Step Instructions */}
      <div className="bg-white dark:bg-[#09090b] border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-10 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          How to Use {info.name}
        </h2>
        <div className="space-y-4">
          {info.steps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </div>
              <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 pt-1 leading-relaxed">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white text-center mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {info.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#09090b] border border-gray-200 dark:border-gray-800 rounded-2xl p-6"
            >
              <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-start gap-3">
                <i className="fa-solid fa-circle-question text-blue-500 mt-1 text-sm"></i>
                <span>{faq.q}</span>
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed pl-7">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Internal Links to Related Tools & Exam Presets */}
      <div className="pt-8 border-t border-gray-200 dark:border-gray-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
            Related Tools &amp; Exam Presets
          </h3>
          <Link
            href="/tools"
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Browse All 100+ Tools &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {info.relatedLinks.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="px-4 py-3.5 rounded-xl bg-white dark:bg-[#09090b] border border-gray-200 dark:border-gray-800 hover:border-blue-500 dark:hover:border-blue-500 transition flex items-center justify-between text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200"
            >
              <span className="truncate">{item.label}</span>
              <span className="text-blue-600 dark:text-blue-400 ml-2 shrink-0">&rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

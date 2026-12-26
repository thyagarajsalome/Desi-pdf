import ImageToSvg from "@/components/ImageToSvg";
import { buildMetadata } from "@/lib/seoConfig";

export const metadata = buildMetadata({
  title: "Free Image to SVG Converter Online - PNG, JPG to Vector",
  description:
    "Convert any image (PNG, JPG, WEBP) to scalable vector graphics (SVG) online for free. Trace logos, signatures, drawings, and CAD shapes with smooth Bézier curves. 100% private & client-side.",
  path: "/image-to-svg",
  keywords: [
    "image to svg converter",
    "convert png to svg",
    "jpg to svg converter free",
    "image to vector online",
    "bitmap to svg tracer",
    "png to vector svg",
    "signature to svg converter",
    "cad vector maker online",
    "raster to vector free",
    "vectorizer online free",
  ],
});

export default function ImageToSvgPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "DesiPDF Image to Vector (SVG) Converter",
        url: "https://www.convertpdftojpg.in/image-to-svg",
        operatingSystem: "All (Web Browser)",
        applicationCategory: "DesignApplication",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        description:
          "Convert raster images (PNG, JPG, WEBP) into mathematical vector SVG curves. Adjust threshold, smoothing, and color layers with instant SVG download.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.convertpdftojpg.in/" },
          { "@type": "ListItem", position: 2, name: "All Tools", item: "https://www.convertpdftojpg.in/tools" },
          { "@type": "ListItem", position: 3, name: "Image to Vector (SVG)", item: "https://www.convertpdftojpg.in/image-to-svg" },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black pt-16 pb-24 px-4 relative flex-grow flex flex-col items-center">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-6xl w-full mx-auto px-4 relative z-10">
        <ImageToSvg />
      </div>
    </div>
  );
}

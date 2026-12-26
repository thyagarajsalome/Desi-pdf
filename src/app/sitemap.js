import { supabase } from "@/lib/supabaseClient";
import { REDIRECTED_SLUGS } from "@/lib/seoRedirects.mjs";

const STATIC_LAST_MOD = new Date("2026-12-26T00:00:00.000Z");

export default async function sitemap() {
  const baseUrl = "https://www.convertpdftojpg.in";

  const staticRoutes = [
    "",
    "/pdf-to-jpg",
    "/merge",
    "/compress",
    "/split",
    "/image-to-pdf",
    "/image-compressor",
    "/image-resizer",
    "/background-remover",
    "/signature-maker",
    "/age-calculator",
    "/ssc-photo-compressor",
    "/thumb-impression",
    "/passport-maker",
    "/aadhaar-unlock",
    "/pan-merge",
    "/voter-id-pdf",
    "/jpg-to-webp",
    "/id-card-merger",
    "/biodata-maker",
    "/railway-reservation-form",
    "/image-to-svg",
    "/tools",
    "/pricing",
    "/about",
    "/privacy",
    "/terms",
    "/disclaimer",
  ];

  const staticMap = staticRoutes.map((route) => {
    let priority = 0.8;
    let changeFrequency = "weekly";

    if (route === "") {
      priority = 1.0;
      changeFrequency = "daily";
    } else if (
      route === "/tools" ||
      route === "/image-to-svg" ||
      route === "/pdf-to-jpg" ||
      route === "/image-to-pdf" ||
      route === "/image-compressor" ||
      route === "/image-resizer" ||
      route === "/ssc-photo-compressor" ||
      route === "/aadhaar-unlock" ||
      route === "/compress"
    ) {
      priority = 0.9;
      changeFrequency = "weekly";
    } else if (
      route === "/about" ||
      route === "/privacy" ||
      route === "/terms" ||
      route === "/disclaimer"
    ) {
      priority = 0.4;
      changeFrequency = "monthly";
    }

    return {
      url: `${baseUrl}${route}`,
      lastModified: STATIC_LAST_MOD,
      changeFrequency,
      priority,
    };
  });

  const { data: seoPages } = await supabase
    .from("seo_pages")
    .select("slug, created_at");

  const dynamicMap = (seoPages || [])
    .filter((page) => !REDIRECTED_SLUGS.has(page.slug))
    .map((page) => ({
      url: `${baseUrl}/tool/${page.slug}`,
      lastModified: page.created_at ? new Date(page.created_at) : STATIC_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  return [...staticMap, ...dynamicMap];
}

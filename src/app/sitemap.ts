import type { MetadataRoute } from "next";
import { langs, serviceSlugs } from "@/i18n";
import { posts } from "@/blog/posts";
import { localPages } from "@/madinah/pages";
import { site } from "@/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/company-formation-saudi-arabia/", "/about/", "/contact/", "/blog/", "/services/", ...serviceSlugs.map((s) => `/services/${s}/`), ...posts.map((p) => `/blog/${p.slug}/`), ...localPages.map((p) => `/${p.slug}/`)];
  const lastModified = new Date(); // build time: every deploy republishes every page
  return paths.flatMap((p) =>
    langs.map((lang) => ({
      url: `${site.url}/${lang}${p}`,
      lastModified,
      alternates: { languages: Object.fromEntries(langs.map((l) => [l, `${site.url}/${l}${p}`])) },
    })),
  );
}

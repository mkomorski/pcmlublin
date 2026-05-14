import { MetadataRoute } from "next";
import { SITE_URL } from "./seo-config";

export const dynamic = "force-static";

const paths = [
  "",
  "/onas",
  "/mediatorzy",
  "/kontakt",
  "/omediacji",
  "/rodzajemediacji",
  "/dlaczegomediacja",
  "/koszty",
  "/przebieg",
  "/jakskorzystac",
  "/blog",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL.replace(/\/$/, "");

  return paths.map((path) => ({
    url: path ? `${baseUrl}/${path.replace(/^\/+|\/+$/g, "")}/` : `${baseUrl}/`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : ("monthly" as const),
    priority: path === "" ? 1 : 0.8,
  }));
}

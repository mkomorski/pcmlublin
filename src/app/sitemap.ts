import { MetadataRoute } from "next";
import { SITE_URL } from "./seo-config";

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
    url: `${baseUrl}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : ("monthly" as const),
    priority: path === "" ? 1 : 0.8,
  }));
}

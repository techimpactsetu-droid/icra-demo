import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://icradivyasuraksha.in"; // Placeholder URL
  const lastModified = new Date();

  const routes = [
    "",
    "/about",
    "/scheme",
    "/benefits",
    "/coverage",
    "/claims",
    "/faq",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}

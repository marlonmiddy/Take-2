import { CATEGORIES, PROJECTS } from "../gl/config";

const siteUrl = "https://thekiso.com"; // Replace with the confirmed production domain.

export default function sitemap() {
  const staticRoutes = ["", "/work", "/about", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
  const categoryRoutes = CATEGORIES.map((category) => ({
    url: `${siteUrl}/category/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const projectRoutes = PROJECTS.map((project) => ({
    url: `${siteUrl}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...staticRoutes, ...categoryRoutes, ...projectRoutes];
}

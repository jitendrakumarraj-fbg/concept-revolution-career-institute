import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  {
    path: "/school-classes",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/government-exams",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/entrance-exams",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  { path: "/faculty", priority: 0.6, changeFrequency: "monthly" as const },
  {
    path: "/results",
    priority: 0.7,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/why-choose-us",
    priority: 0.7,
    changeFrequency: "monthly" as const,
  },
  { path: "/gallery", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/admission", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route.path === "/" ? "" : route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

import type { MetadataRoute } from "next";

const allow = ["/", "/playground", "/updates", "/privacy"];
const disallow = [
  "/dashboard",
  "/agents",
  "/analytics",
  "/applications",
  "/career-vault",
  "/engineering",
  "/feedback",
  "/interviews",
  "/jd",
  "/jobs",
  "/knowledge",
  "/login",
  "/profile",
  "/resumes",
  "/settings",
  "/sources",
  "/api/",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow, disallow },
      { userAgent: "OAI-SearchBot", allow, disallow },
    ],
    sitemap: "https://career.ronineymessjrstudio.cn/sitemap.xml",
  };
}

import type { Metadata } from "next";
import "./globals.css";
import "./workspace-design.css";
import { LocaleProvider } from "@/components/locale-provider";

export const metadata: Metadata = {
  metadataBase: new URL("https://career.ronineymessjrstudio.cn"),
  title: "Career Copilot | 实习投递工作台",
  description: "岗位匹配、简历选择、材料检查与投递记录工作台",
  alternates: { canonical: "./" },
  openGraph: {
    title: "Career Copilot | AI 求职与实习投递工作台",
    description: "岗位匹配、简历选择、材料检查与人工确认投递工作台。",
    url: "https://career.ronineymessjrstudio.cn/playground",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Career Copilot | AI 求职与实习投递工作台",
    description: "岗位匹配、简历选择、材料检查与人工确认投递工作台。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const softwareAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Career Copilot",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://career.ronineymessjrstudio.cn/playground",
  description: "有证据、可评测的 AI 求职 Agent 工作台，提供 JD 分析、混合岗位评分、项目证据匹配与人工确认边界。",
  inLanguage: "zh-CN",
};

// Public Supabase values are supplied as Worker runtime variables. Keeping the
// layout dynamic prevents Next from baking an empty build-time value into the
// browser bundle when secrets are attached after deployment.
export const dynamic = "force-dynamic";

export default function RootLayout({children}:{children:React.ReactNode}) {
  const publicConfig = {
    supabaseUrl: process.env.SUPABASE_URL ?? "",
    supabasePublishableKey: process.env.SUPABASE_PUBLISHABLE_KEY ?? "",
  };
  return <html lang="zh-CN"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}/><script dangerouslySetInnerHTML={{ __html: `globalThis.__CAREER_COPILOT_PUBLIC_CONFIG__=${JSON.stringify(publicConfig)};` }}/><LocaleProvider>{children}</LocaleProvider></body></html>;
}

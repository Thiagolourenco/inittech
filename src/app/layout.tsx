import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { company, getSiteUrl } from "@/config/company";
import "./globals.css";

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const heading = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const title = `${company.name} | ${company.tagline}`;

export const metadata: Metadata = {
  ...(siteUrl
    ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }
    : {}),
  title: {
    default: title,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  applicationName: company.name,
  keywords: [
    company.name,
    "desenvolvimento de aplicativos",
    "aplicativos mobile",
    "aplicações web",
    "UI/UX design",
    "manutenção de aplicativos",
    "desenvolvimento de software",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: company.name,
    title,
    description: company.description,
    ...(siteUrl ? { url: "/" } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: company.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0b1222",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${heading.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}

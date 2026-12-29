import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import ChatPanel from "@/components/ChatPanel";
import MobileTabBar from "@/components/MobileTabBar";
import { site } from "@/lib/site";

const overpass = Overpass({ subsets: ["latin"], variable: "--font-overpass", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Safety Officer Courses in Trichy: IOSH, OSHA, Diplomas | Zenith Safety Solutions",
    template: "%s | Zenith Safety Solutions",
  },
  description:
    "Safety training in Trichy and online since 2013. IOSH, OSHA, OTHM and ISO lead auditor courses, one-month diplomas and short certificates, with placement guidance for India and the Gulf.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b4ea2", width: "device-width", initialScale: 1 };

const schema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo/logo-dark.png`,
  telephone: site.phone,
  email: site.email,
  foundingDate: "2013-06-01",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address[0]}, ${site.address[1]}`,
    addressLocality: "Trichy",
    postalCode: "620020",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  contactPoint: { "@type": "ContactPoint", telephone: site.phone, contactType: "admissions", availableLanguage: ["English", "Tamil"] },
};

// Applies the saved theme before first paint so the page never flashes.
const theme = `try{var t=localStorage.getItem('zenith-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme:dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={overpass.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>
        <a href="#content" className="skip btn btn-hi">Skip to content</a>
        <Nav />
        <div id="content">{children}</div>
        <ChatPanel />
        <MobileTabBar />
      </body>
    </html>
  );
}

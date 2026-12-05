import type { Metadata, Viewport } from "next";
import { Navbar, Footer } from "@/components/SiteChrome";
import Preloader from "@/components/Preloader";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  title: {
    default: "Rathore Group Real Estate — Your Address. Our Legacy.",
    template: "%s | Rathore Group Real Estate",
  },
  description:
    "Residential projects by Rathore Group, building since 1994. Explore our upcoming, ongoing and completed homes.",
  openGraph: {
    title: "Rathore Group Real Estate",
    description: "Residential projects by Rathore Group, building since 1994.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/projects/21-square.webp", width: 1100, height: 550, alt: "21 Square by Rathore Group" }],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#0c192b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Preloader />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { StoreProvider, Toaster } from "@/lib/store";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { CompareBar } from "@/components/layout/CompareBar";
import { site } from "@/data/site";

const vazir = localFont({
  src: [
    {
      path: "../../public/fonts/Vazirmatn-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../../public/fonts/Vazirmatn-Variable-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-vazir",
  display: "swap",
  preload: true,
  fallback: ["Vazirmatn", "Tahoma", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s | تک‌نُوا",
  },
  description: site.description,
  keywords: [
    "فروشگاه اینترنتی",
    "خرید گوشی موبایل",
    "لپ‌تاپ",
    "کنسول بازی",
    "تکنولوژی",
    "تک نوا",
    "TechNova",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1d4ed8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "تک‌نُوا",
              legalName: "تک‌نوا",
              url: site.url,
              logo: `${site.url}/icon.svg`,
              description: site.description,
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+982191001234",
                contactType: "customer service",
                availableLanguage: ["fa"],
              },
              sameAs: [site.url],
            }),
          }}
        />
        <StoreProvider>
          <Header />
          <MobileMenu />
          <CartDrawer />
          <main className="min-h-[60vh] pb-16 md:pb-0">
            <div className="container-shop">{children}</div>
          </main>
          <Footer />
          <CompareBar />
          <CookieBanner />
          <Toaster />
        </StoreProvider>
      </body>
    </html>
  );
}

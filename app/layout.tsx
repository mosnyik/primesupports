import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Cormorant_Garamond, Lora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { OrganizationSchema } from "@/components/schema-org";
import { CallButton } from "@/components/call-button";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});
const _lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#168c8c",
  colorScheme: "light",
};

export const metadata: Metadata = {
  title: "Prime Supports | Premium Healthcare Support Services Statewide",
  description:
    "Prime Supports offers compassionate, premium healthcare support services across the United States. Expert caregiving and support for your family.",
  keywords:
    "healthcare support, caregiving services, home care, statewide services, medical support, patient care, USA, prime supports",
  applicationName: "Prime Supports",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  referrer: "strict-origin-when-cross-origin",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://primesupportsusa.com",
    title: "Prime Supports | Premium Healthcare Support Services",
    description:
      "Compassionate, premium healthcare support services across the United States.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Prime Supports Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Supports | Premium Healthcare Support Services",
    description:
      "Compassionate, premium healthcare support services across the United States.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${_cormorant.variable} ${_lora.variable}`}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="format-detection" content="telephone=no" />
        <link rel="canonical" href="https://primesupportsusa.com" />
        <OrganizationSchema />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" forcedTheme="light" enableSystem={false}>
          {children}
          <CallButton variant="floating" />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { fontVariables } from "@/app/fonts";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/shared/JsonLd";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { SITE_URL } from "@/lib/site";
import { organizationData } from "@/lib/structured-data";

/** What Google shows for the home page, and other apps when somebody shares the site. */
const TITLE = "Techfamz: Software Development Company in Nigeria";
const DESCRIPTION =
  "Techfamz engineers custom software, websites, web applications, mobile apps and AI solutions for growing businesses. Discuss your project with our team.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: TITLE,
    template: "%s | Techfamz",
  },

  description: DESCRIPTION,

  keywords: [
    "Techfamz",
    "software development company in Nigeria",
    "software company in Nigeria",
    "custom software development",
    "website development",
    "web application development",
    "mobile app development",
    "AI and automation",
    "payment integration",
  ],

  authors: [{ name: "Techfamz Limited" }],
  creator: "Techfamz Limited",
  publisher: "Techfamz Limited",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Techfamz",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Techfamz: Bring the idea. We engineer the software.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
    creator: "@techfamz",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  category: "technology",

  verification: {
    google: "4FYKO26HyOrmUSDInaXUqfoLgq_jR5fVgnyfGQZSHhY",
  },
};

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-XZ69YL43H9";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("scroll-smooth", "font-sans", fontVariables)} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#000000" />
        <JsonLd data={organizationData} />
      </head>
      <body>
        {/* Google tag (gtag.js) */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `,
          }}
        />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

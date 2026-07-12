import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammad Fahad | Photography & Films",
  description:
    "Professional Photography, Videography, Commercial Advertising, Influencer Shoots, Brand Campaigns and Wedding Films. Capturing Stories Through Cinematic Photography & Film.",
  keywords: [
    "photography",
    "videography",
    "wedding photography",
    "commercial photography",
    "brand campaigns",
    "influencer shoots",
    "cinematic films",
    "Muhammad Fahad",
    "professional photographer",
    "creative director",
  ],
  authors: [{ name: "Muhammad Fahad" }],
  creator: "Muhammad Fahad",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://muhammadfahad.com",
    siteName: "Muhammad Fahad Photography & Films",
    title: "Muhammad Fahad | Photography & Films",
    description:
      "Professional Photography, Videography, Commercial Advertising, Influencer Shoots, Brand Campaigns and Wedding Films.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1920,
        height: 1080,
        alt: "Muhammad Fahad Photography & Films",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Fahad | Photography & Films",
    description:
      "Professional Photography, Videography, Commercial Advertising, Influencer Shoots, Brand Campaigns and Wedding Films.",
    images: ["/og-image.jpg"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Muhammad Fahad Photography & Films",
              description:
                "Professional Photography, Videography, Commercial Advertising, Influencer Shoots, Brand Campaigns and Wedding Films.",
              url: "https://muhammadfahad.com",
              telephone: "+923108328757",
              email: "itz.muhammad.fahad@gmail.com",
              priceRange: "$$$$",
              sameAs: [
                "https://www.instagram.com/",
                "https://www.linkedin.com/",
              ],
              address: {
                "@type": "PostalAddress",
                addressCountry: "PK",
              },
              knowsAbout: [
                "Photography",
                "Videography",
                "Wedding Photography",
                "Commercial Photography",
                "Brand Campaigns",
                "Creative Direction",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

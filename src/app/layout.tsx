import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Vivodesign - Studio di Graphic Design e Branding in Emilia-Romagna',
  description: 'Vivodesign offre servizi professionali di graphic design, branding e consulenza creativa per aziende in Emilia-Romagna e tutta Italia. Valorizza la tua immagine con noi.',
  keywords: ["graphic design, branding, identità visiva, web design, social media design, consulenza creativa, Emilia-Romagna, Italia, studio grafico, agenzia di design"],
  openGraph: {
    "title": "Vivodesign - Studio di Graphic Design e Branding",
    "description": "Vivodesign offre servizi professionali di graphic design, branding e consulenza creativa per aziende in Emilia-Romagna e tutta Italia. Valorizza la tua immagine con noi.",
    "url": "/",
    "siteName": "Vivodesign",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/desk-workspace-with-various-elements_23-2148043261.jpg",
        "alt": "Vivodesign Studio"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Vivodesign - Studio di Graphic Design e Branding",
    "description": "Vivodesign offre servizi professionali di graphic design, branding e consulenza creativa per aziende in Emilia-Romagna e tutta Italia. Valorizza la tua immagine con noi.",
    "images": [
      "http://img.b2bpic.net/free-photo/desk-workspace-with-various-elements_23-2148043261.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} ${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

import type { Metadata } from "next";
import { Bebas_Neue, Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import WhatsAppButtonServer from "@/components/WhatsAppButtonServer";
import BlogPopupServer from "@/components/BlogPopupServer";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-var",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Servicios Main PC — Partner Autorizado Zebra Technologies en México",
  description:
    "Impresoras industriales, lectores RFID, terminales móviles y scanners Zebra. Soporte técnico certificado para manufactura, logística y retail en México.",
  keywords:
    "Zebra Technologies, impresoras térmicas, RFID, terminales móviles, scanners, partner autorizado México",
  openGraph: {
    title: "Servicios Main PC — Partner Autorizado Zebra Technologies",
    description: "Soluciones Zebra para la industria mexicana.",
    locale: "es_MX",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bebasNeue.variable} ${inter.variable} ${dmSans.variable}`}
    >
      <body>
        {children}
        <WhatsAppButtonServer />
        <BlogPopupServer />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import { ScreenProvider } from "../contexts/ScreenContext";
import Navbar from "@/components/Navbar/Navbar";
import { Providers } from "./providers";
import { cookies } from "next/headers";
import { GoogleAnalytics } from "@next/third-parties/google";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-instrumentsans",
});

export const metadata: Metadata = {
  title: "BeyondProxy",
  description:
    "Residential proxies with 150+ Countries. Astonishing pool of 15M+ IP addresses",
  robots: "index",
  openGraph: {
    title: "BeyondProxy",
    description:
      "Residential proxies with 150+ Countries. Astonishing pool of 15M+ IP addresses",
    images: ["public/meta-logo.png"],
    url: "https://beyondproxy.io",
  },
  twitter: {
    card: "summary",
    title: "BeyondProxy",
    description:
      "Residential proxies with 150+ Countries. Astonishing pool of 15M+ IP addresses",
    images: ["public/meta-logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hasCookie = (await cookies()).get("accessToken")?.value;

  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} antialiased`}>
        <GoogleAnalytics gaId="G-1L1XLCTZF8" />
        <Providers>
          <ScreenProvider>
            <Navbar className="mt-8 px-3 lg:px-0" hasCookie={hasCookie} />
            <main>{children}</main>
            <Footer />
          </ScreenProvider>
        </Providers>
      </body>
    </html>
  );
}

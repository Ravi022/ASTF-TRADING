import { Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollToTop } from "@/components/ScrollToTop";
import { RouteTransition } from "@/components/RouteTransition";
import { LenisProvider } from "@/components/LenisProvider";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema } from "@/data/seoData";
import { FloatingContactButton } from "@/components/FloatingContactButton";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

export const metadata = {
  title: "ASTF Metal Cast Solution | Global Industrial Products Supplier",
  description:
    "ASTF Metal Cast Solution supplies Ductile Iron Pipes, DI Fittings, Manhole Covers, Stainless Steel Pipes, TMT Bars, Valves, Woodpellets, and Woodchar to markets across the US, UK, Europe, MENA, and Southeast Asia.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.className} ${manrope.variable}`}>
      <body className="min-h-screen bg-brand-light text-brand-text-body">
        <JsonLd data={organizationSchema} />
        <ScrollProgress />
        <ScrollToTop />
        <LenisProvider>
          <Navbar />
          <RouteTransition>{children}</RouteTransition>
          <FloatingContactButton />
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}

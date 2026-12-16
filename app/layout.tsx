import type { Metadata } from "next";
import { Montserrat, Nunito_Sans, Poppins } from "next/font/google";
import "./globals.css";
import "./hero.css";
import "./home.css";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothDetails from "@/components/SmoothDetails";
import SmoothScroll from "@/components/SmoothScroll";
import ChatFloat from "@/components/ChatFloat";

const poppins = Poppins({ variable: "--font-body", subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal"] });
const montserrat = Montserrat({ variable: "--font-display", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal"] });

// Headings, product names and prices: Nunito Sans. Montserrat stays for the logo-style labels, Poppins for text.
const nunito = Nunito_Sans({ variable: "--font-heading", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dakini Couture | Chhatarpur, New Delhi",
  description:
    "Festive and bridal lehengas, shararas and cocktail sets, made to measure by Dakini Couture in Chhatarpur, New Delhi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${poppins.variable} ${montserrat.variable} ${nunito.variable}`}>
      <body>
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatFloat />
        <SmoothDetails />
        <SmoothScroll />
      </body>
    </html>
  );
}

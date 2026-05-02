import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sofija Jurane — Product Designer",
  description:
    "Portfolio of Sofija Jurane, a UX & Product Designer with a background in CS and HCI, currently based in Northern Italy.",
  openGraph: {
    title: "Sofija Jurane — Product Designer",
    description:
      "Portfolio of Sofija Jurane, a UX & Product Designer with a background in CS and HCI, currently based in Northern Italy.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${instrumentSerif.variable}`}
    >
      <body className="flex flex-col min-h-screen bg-[#141414] text-[#F0EDE6]">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Bodoni_Moda, Montserrat } from "next/font/google";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Smooth Operators - Event Staffing Excellence",
  description: "20+ jaar ervaring in professionele event staffing. Van concept tot uitvoering.",
  keywords: ["event staffing", "evenementen", "horeca", "barservice", "logistiek", "Nederland"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="dark">
      <body
        className={`${bodoniModa.variable} ${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

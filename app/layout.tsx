import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Michroma } from "next/font/google";
import "./globals.css";

const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });
const display = Michroma({ subsets: ["latin"], weight: "400", variable: "--font-display" });

const title = "Ronak Chordia, software engineer";
const description =
  "Ronak Chordia builds AI and data products with a background in financial markets: LLM agents, quantitative models and the platforms around them.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ronak-portfolio-website.vercel.app"),
  title,
  description,
  authors: [{ name: "Ronak Chordia" }],
  openGraph: { title, description, type: "website", url: "/" },
};

export const viewport: Viewport = { themeColor: "#03030d", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}

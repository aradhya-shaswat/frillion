import type { Metadata, Viewport } from "next";
import { Chakra_Petch, IBM_Plex_Mono, Silkscreen } from "next/font/google";
import "./globals.css";

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra-petch",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frillion — The Deep Dive",
  description:
    "Football rare-answer deep dive. Start at the surface: 7 prompts, 3s preview, 25s timer — rarer verified answers descend deeper toward 7,000m.",
};

export const viewport: Viewport = {
  themeColor: "#061524",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${silkscreen.variable} ${ibmPlexMono.variable} ${chakraPetch.variable}`}
    >
      <body className="antialiased selection:bg-[#4dd4f0] selection:text-[#040a13]">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Literata, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

/* ------------------------------------------------------------------ */
/* Brand fonts                                                         */
/* ------------------------------------------------------------------ */
const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | viatolea",
    default: "viatolea",
  },
  icons: {
    icon: '/icon.png',
  },
  description:
    "Track meals, log symptoms, and discover what fuels your body best with viatolea — a 14-day journey to a healthier lifestyle.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#8AC590",
};

import DemoControls from "./components/DemoControls";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${literata.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Material Symbols Outlined — provides the icon font used by the wireframe */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className="antialiased font-body-md bg-mint-surface text-on-surface">
        <div className="app-shell">
          {children}
          <DemoControls />
        </div>
      </body>
    </html>
  );
}

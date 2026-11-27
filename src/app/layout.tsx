import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { lagosThemeScript } from "@/lib/lagos-time";
import { motionPreferenceScript } from "@/lib/motion-script";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blueoasis.me"),
  title: {
    default: "Blue Oasis — Strategic digital growth for small businesses",
    template: "%s · Blue Oasis",
  },
  description:
    "Blue Oasis helps small businesses turn attention into revenue with strategy, data, AI and premium creative.",
};

export const viewport: Viewport = {
  themeColor: "#004AAD",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${montserrat.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionPreferenceScript + lagosThemeScript }} />
      </head>
      <body className="min-h-full">
        <a
          href="#main"
          className="sr-only z-50 rounded-brand bg-white px-4 py-3 font-semibold text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

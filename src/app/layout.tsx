import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { AskOasisProvider } from "@/components/ask-oasis/ask-oasis-provider";
import { ChatLauncher } from "@/components/ask-oasis/chat-launcher";
import { BookingProvider } from "@/components/booking/booking-provider";
import { ConsentManager } from "@/components/consent/consent-manager";
import { RippleTransition } from "@/components/motion/ripple-transition";
import { CurrencyController } from "@/components/pricing/currency-controller";
import { askOasisConfigured } from "@/lib/ask-oasis/config";
import { currencyScript } from "@/lib/currency";
import { MobileBookBar } from "@/components/site/mobile-book-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeController } from "@/components/theme/theme-controller";
import { motionPreferenceScript } from "@/lib/motion-script";
import { themeScript } from "@/lib/theme";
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
  applicationName: "Blue Oasis",
  openGraph: {
    type: "website",
    siteName: "Blue Oasis",
    locale: "en_GB",
    url: "https://blueoasis.me",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#004AAD",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${montserrat.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionPreferenceScript + themeScript + currencyScript }} />
      </head>
      <body className="min-h-full">
        <a
          href="#main"
          className="sr-only z-50 rounded-brand border border-line bg-bg px-4 py-3 font-semibold text-link focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ThemeController />
        <CurrencyController />
        <BookingProvider>
          {/* Only whether the key is set reaches the browser, never the key. */}
          <AskOasisProvider enabled={askOasisConfigured()}>
            <SiteHeader />
            {children}
            <SiteFooter />
            <MobileBookBar />
            <ChatLauncher />
            <RippleTransition />
            <ConsentManager />
          </AskOasisProvider>
        </BookingProvider>
      </body>
    </html>
  );
}

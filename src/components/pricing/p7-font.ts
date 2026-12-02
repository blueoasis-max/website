import { Bricolage_Grotesque } from "next/font/google";

/**
 * The Pricing section's display face (founders, 2 December 2026: "try newer fonts"): Bricolage Grotesque
 * for the section heading, plan names and big prices. Body text stays Inter. Used only on /pricing, so
 * only that page loads it; set `p7Font.variable` on the section and use the .bo-p7-display class.
 */
export const p7Font = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-p7",
  display: "swap",
});

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { PRICING, formatPrice } from "../src/content/pricing";

// Content integrity checks — no browser needed. Run once (desktop project).
test.describe("content", () => {
  test.skip(({ isMobile }) => isMobile, "runs once");

  test("every AI follow-up package and rate card line is priced in both currencies", () => {
    for (const pkg of PRICING.aiPackages) {
      expect(formatPrice(pkg.price.NGN, "NGN"), pkg.name).toBeTruthy();
      expect(formatPrice(pkg.price.USD, "USD"), pkg.name).toBeTruthy();
    }
    for (const row of PRICING.rateCard.items) {
      expect(formatPrice(row.NGN, "NGN"), row.item).toBeTruthy();
      expect(formatPrice(row.USD, "USD"), row.item).toBeTruthy();
    }
  });

  test("growth retainers have USD prices and no naira prices until approved", () => {
    for (const tier of PRICING.retainers.tiers) {
      expect(tier.price.NGN, tier.name).toBeNull();
      expect(formatPrice(tier.price.USD, "USD"), tier.name).toMatch(/^\$[\d,]+\/month$/);
    }
  });

  test("prices match the build document", () => {
    const starter = PRICING.aiPackages.find((p) => p.id === "starter")!;
    expect(formatPrice(starter.price.NGN, "NGN")).toBe("₦200,000");
    expect(formatPrice(starter.price.USD, "USD")).toBe("$997");
    expect(formatPrice(starter.listPrice!.USD, "USD")).toBe("$1,500");
    const premium = PRICING.aiPackages.find((p) => p.id === "premium")!;
    expect(formatPrice(premium.price.USD, "USD")).toBe("From $1,500/month");
  });

  test("no founding-spots counter unless a real number is set", () => {
    expect(PRICING.foundingOffer.spotsLeft).toBeNull();
  });

  test("content never mentions the backup email or a paid 'strategy call'", () => {
    const dir = join(process.cwd(), "src", "content");
    for (const file of readdirSync(dir)) {
      const text = readFileSync(join(dir, file), "utf8");
      expect(text, file).not.toContain("blueoasis@gmail.com");
      expect(text, file).not.toMatch(/discovery call|free consultation/i);
    }
  });
});

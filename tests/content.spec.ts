import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { PRICING, formatPrice } from "../src/content/pricing";

// Content integrity checks — no browser needed. Run once (desktop project).
test.describe("content", () => {
  test.skip(({ isMobile }) => isMobile, "runs once");

  test("every AI follow-up package has a dollar price and every rate card line a price or note", () => {
    for (const pkg of PRICING.aiPackages) expect(formatPrice(pkg.price), pkg.name).toContain("$");
    for (const row of PRICING.rateCard.items) expect(formatPrice(row.price), row.item).toBeTruthy();
  });

  test("growth retainers have monthly dollar prices", () => {
    for (const tier of PRICING.retainers.tiers) {
      expect(formatPrice(tier.price), tier.name).toMatch(/^\$[\d,]+\/month$/);
    }
  });

  test("prices are in dollars only and match the build document", () => {
    const json = readFileSync(join(process.cwd(), "src", "content", "pricing.json"), "utf8");
    expect(json).not.toMatch(/₦|NGN|naira/i);
    const starter = PRICING.aiPackages.find((p) => p.id === "starter")!;
    expect(formatPrice(starter.price)).toBe("$997");
    expect(formatPrice(starter.listPrice)).toBe("$1,500");
    const care = PRICING.aiPackages.find((p) => p.id === "care")!;
    expect(formatPrice(care.price)).toBe("$397/month");
    const premium = PRICING.aiPackages.find((p) => p.id === "premium")!;
    expect(formatPrice(premium.price)).toBe("From $1,500/month");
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

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { CUSTOM, formatPackagePrice, SERVICES } from "../src/content/pricing";

// Content integrity checks — no browser needed. Run once (desktop project).
test.describe("content", () => {
  test.skip(({ isMobile }) => isMobile, "runs once");

  test("services and prices match the founders' price summary (Blue_Oasis_Services_and_Packages.md)", () => {
    const summary: Record<string, [string, string, string]> = {
      automation: ["$997 one-time", "$750/month", "$1,500/month"],
      content: ["$350 one-time", "$750/month", "$1,500/month"],
      video: ["$250 one-time", "$750/month", "$1,500/month"],
      youtube: ["$750/month", "$1,500/month", "$2,500/month"],
      web: ["$997 one-time", "$2,500 one-time", "$5,000 one-time"],
    };
    expect(SERVICES.map((s) => s.id)).toEqual(Object.keys(summary));
    for (const s of SERVICES) {
      expect(s.packages.map((p) => p.tier), s.id).toEqual(["Starter", "Growth", "Premium"]);
      expect(s.packages.map(formatPackagePrice), s.id).toEqual(summary[s.id]);
      for (const p of s.packages) {
        expect(p.includes.length, p.id).toBeGreaterThan(3);
        expect(p.notIncluded.length, p.id).toBeGreaterThan(2);
        expect(p.addOns.length, p.id).toBeGreaterThan(2);
      }
    }
    expect(CUSTOM.price).toBe("Custom quote");
    expect(CUSTOM.steps).toHaveLength(6);
  });

  test("only AI Automation Growth and Premium carry a setup fee, with no amount published", () => {
    const withFee = SERVICES.flatMap((s) => s.packages.filter((p) => p.setupFee).map((p) => p.id));
    expect(withFee).toEqual(["automation-growth", "automation-premium"]);
    const json = readFileSync(join(process.cwd(), "src", "content", "services.json"), "utf8");
    expect(json).not.toMatch(/\$500|\$1,000/);
  });

  test("package ids are unique, and prices are in dollars only", () => {
    const ids = SERVICES.flatMap((s) => s.packages.map((p) => p.id));
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
    const json = readFileSync(join(process.cwd(), "src", "content", "services.json"), "utf8");
    expect(json).not.toMatch(/₦|NGN|naira/i);
  });

  test("the retired offers are gone", () => {
    const json = readFileSync(join(process.cwd(), "src", "content", "services.json"), "utf8");
    expect(json).not.toMatch(/Care plan|founding|Scale & Authority|Growth retainer|AI follow-up/i);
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

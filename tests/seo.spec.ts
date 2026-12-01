import { ALL_CLIENTS, WORK_PAGES } from "../src/content/clients";
import { expect, test } from "./fixtures";

test.describe("SEO", () => {
  test.skip(({ isMobile }) => isMobile, "runs once");

  test("sitemap lists only indexable pages", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const shown = WORK_PAGES.map((c) => `/work/${c.id}`);
    for (const path of ["", "/services", "/pricing", "/about", "/contact", "/work", ...shown]) {
      expect(xml).toContain(`<loc>https://blueoasis.me${path}</loc>`);
    }
    const noPage = ALL_CLIENTS.filter((c) => !WORK_PAGES.includes(c)).map((c) => `/work/${c.id}`);
    for (const hidden of ["/case-studies", "/privacy", "/terms", "/lab", "/insights", ...noPage]) {
      expect(xml).not.toContain(`blueoasis.me${hidden}<`);
    }
  });

  test("robots.txt allows the site, blocks the lab pages and points to the sitemap", async ({ request }) => {
    const txt = await (await request.get("/robots.txt")).text();
    expect(txt).toMatch(/Disallow: \/lab\//);
    expect(txt).toContain("Sitemap: https://blueoasis.me/sitemap.xml");
  });

  test("the social sharing image renders", async ({ request }) => {
    const res = await request.get("/opengraph-image");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
  });

  test("home has organisation structured data with facts from the build document only", async ({ page }) => {
    await page.goto("/");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const org = blocks.map((b) => JSON.parse(b)).find((d) => d["@type"] === "ProfessionalService");
    expect(org.name).toBe("Blue Oasis");
    expect(org.email).toBe("blueoasis@blueoasis.me");
    expect(org.address.addressLocality).toBe("Lagos");
    expect(org.founder.map((f: { name: string }) => f.name)).toEqual(["Wisdom Olotu", "Faith Sinachi"]);
    expect(JSON.stringify(org)).not.toMatch(/aggregateRating|review|telephone/i);
  });

  test("indexable pages have unique titles, descriptions, canonicals and sharing tags", async ({ page }) => {
    const seen = new Set<string>();
    for (const path of ["/", "/services", "/pricing", "/about", "/contact", "/work", `/work/${WORK_PAGES[0].id}`]) {
      await page.goto(path);
      const title = await page.title();
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(title, path).toBeTruthy();
      expect(description, path).toBeTruthy();
      expect(seen.has(title), `duplicate title on ${path}`).toBe(false);
      seen.add(title);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://blueoasis.me${path === "/" ? "" : path}`);
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /opengraph-image/);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    }
  });
});

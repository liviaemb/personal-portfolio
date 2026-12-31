import { test, expect } from "./fixtures";

test("Pages routing, headers and search discovery", async ({ request }) => {
  const root = await request.get("/", { maxRedirects: 0 });
  expect(root.status()).toBe(302);
  expect(new URL(root.headers().location, root.url()).href).toBe(
    new URL("/en", root.url()).href,
  );
  const home = await request.get("/en");
  expect(home.headers()["x-content-type-options"]).toBe("nosniff");
  expect(home.headers()["x-frame-options"]).toBe("DENY");
  expect((await request.get("/missing-page")).status()).toBe(404);
  const origin = "https://liviamoura.com";
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: " + origin + "/sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(20);
  for (const locale of ["en", "pt-BR", "es", "fr"]) {
    for (const path of ["", "/projects/ourtrip", "/projects/playwright-automation-framework", "/projects/rest-assured-api-testing", "/projects/performance-testing-lab"]) {
      expect(sitemap).toContain(`<loc>${origin}/${locale}${path}</loc>`);
    }
  }
});

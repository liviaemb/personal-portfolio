import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

type Scenario = { feature: string; title: string; steps: string[] };
const featureDir = join(process.cwd(), "tests", "features");

function readScenarios(): Scenario[] {
  const result: Scenario[] = [];
  for (const file of readdirSync(featureDir).filter((name) => name.endsWith(".feature")).sort()) {
    let feature = "";
    let scenario: Scenario | undefined;
    for (const raw of readFileSync(join(featureDir, file), "utf8").split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      if (line.startsWith("Feature:")) {
        feature = line.slice(8).trim();
      } else if (line.startsWith("Scenario:")) {
        scenario = { feature, title: line.slice(9).trim(), steps: [] };
        result.push(scenario);
      } else if (/^(Given|When|Then|And|But)\s/.test(line)) {
        if (!scenario) throw new Error(`Step outside scenario: ${file}: ${line}`);
        scenario.steps.push(line.replace(/^(Given|When|Then|And|But)\s+/, ""));
      } else if (!scenario && feature) {
        // Optional free-form feature description.
      } else {
        throw new Error(`Unsupported Gherkin syntax in ${file}: ${line}`);
      }
    }
  }
  if (result.length === 0) throw new Error("No Gherkin scenarios discovered");
  return result;
}

for (const scenario of readScenarios()) {
  test(`BDD: ${scenario.feature} — ${scenario.title}`, async ({ page, request }, testInfo) => {
    for (const step of scenario.steps) {
      await test.step(step, async () => {
        let match: RegExpMatchArray | null;
        if ((match = step.match(/^I open the "([^"]+)" homepage(?: at section "([^"]+)")?$/))) {
          await page.goto("/" + match[1] + (match[2] ? "#" + match[2] : ""));
        } else if ((match = step.match(/^I open page "([^"]+)"$/))) {
          await page.goto(match[1]);
        } else if ((match = step.match(/^I request page "([^"]+)"$/))) {
          const response = await request.get(match[1]);
          expect(response.status()).toBe(404);
        } else if (step === "the response status is 404") {
          // The preceding API request asserts the response status.
        } else if (step === "seven section links are present") {
          await expect(page.locator("nav a")).toHaveCount(7);
        } else if ((match = step.match(/^I navigate to section "([^"]+)"$/))) {
          if (testInfo.project.name === "mobile") await page.locator("nav .menu-toggle").click();
          await page.locator(`nav a[href="#${match[1]}"]`).click();
        } else if ((match = step.match(/^section "([^"]+)" is visible$/))) {
          await expect(page.locator("#" + match[1])).toBeInViewport();
        } else if (step === "the page has no horizontal overflow") {
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        } else if ((match = step.match(/^I choose language "([^"]+)"$/))) {
          await page.locator('select[name="language"]').selectOption(match[1]);
        } else if ((match = step.match(/^the URL is "([^"]+)"$/))) {
          await expect(page).toHaveURL(match[1]);
        } else if ((match = step.match(/^the page heading is "([^"]+)"$/))) {
          await expect(page.locator("h1")).toHaveText(match[1]);
        } else if ((match = step.match(/^the page contains "([^"]+)"$/))) {
          await expect(page.getByText(match[1]).first()).toBeVisible();
        } else if (step === "contact has two external links") {
          const links = page.locator("#contact .contact-link");
          await expect(links).toHaveCount(2);
          for (const link of await links.all()) {
            await expect(link).toHaveAttribute("target", "_blank");
            await expect(link).toHaveAttribute("rel", /noopener noreferrer/);
          }
        } else if (step === "I expand the first experience disclosure with keyboard") {
          const summary = page.locator("#experience details summary").first();
          await summary.focus();
          await summary.press("Enter");
        } else if (step === "the first experience description is visible") {
          await expect(page.locator("#experience details").first().locator("p")).toBeVisible();
        } else if (step === "the navigation is accessible for the viewport") {
          const toggle = page.locator("nav .menu-toggle");
          if (testInfo.project.name === "mobile") {
            await expect(toggle).toBeVisible();
            await toggle.click();
            await expect(toggle).toHaveAttribute("aria-expanded", "true");
            await toggle.press("Escape");
            await expect(toggle).toHaveAttribute("aria-expanded", "false");
          } else {
            await expect(toggle).toBeHidden();
            await expect(page.locator("nav a").first()).toBeVisible();
          }
        } else if ((match = step.match(/^the theme is "(light|dark)"$/))) {
          const color = match[1] === "dark" ? "rgb(32, 32, 30)" : "rgb(245, 241, 232)";
          await expect(page.locator("body")).toHaveCSS("background-color", color);
        } else if (step === "I switch to dark mode") {
          await page.getByRole("button", { name: "Switch to dark mode" }).click();
        } else if (step === "I switch to light mode") {
          await page.getByRole("button", { name: "Switch to light mode" }).click();
        } else if (step === "I refresh the page") {
          await page.reload();
        } else {
          throw new Error(`Undefined BDD step: ${step}`);
        }
      });
    }
  });
}

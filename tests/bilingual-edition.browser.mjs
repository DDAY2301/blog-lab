import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  // Check catalogue/player transitions without running the independent game engine.
  await page.route("**/igre/predjama/index.html", route => route.fulfill({
    contentType: "text/html",
    body: "<!doctype html><title>Test game</title><p>Game fixture</p>"
  }));
  await page.goto("http://127.0.0.1:4173/");
  await page.getByRole("navigation", { name: "Glavna navigacija" }).getByRole("link", { name: "Igre", exact: true }).click();
  await page.getByRole("heading", { name: "Igre", exact: true }).waitFor();
  assert.equal(await page.locator(".game-card").count(), 3);
  const title = page.getByRole("heading", { name: "Predjama: Erazmova trdnjava", exact: true });
  await title.waitFor();
  await page.locator(".game-card-btn").first().click();
  await page.getByRole("dialog").locator("iframe").waitFor();
  await page.getByRole("button", { name: "Zapri igro in vrni se v katalog" }).click();
  await page.getByRole("heading", { name: "Igre", exact: true }).waitFor();
  await page.locator(".edition-switch:visible").getByRole("button", { name: "English" }).click();
  await page.getByRole("heading", { name: "Games", exact: true }).waitFor();
  await page.getByRole("heading", { name: "Predjama: Erasmus’s Fortress", exact: true }).waitFor();
  assert.equal(new URL(page.url()).searchParams.get("view"), "igre");
  assert.equal(new URL(page.url()).searchParams.get("lang"), "en");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Calendar", exact: true }).click();
  await page.getByRole("heading", { name: "Events calendar", exact: true }).waitFor();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

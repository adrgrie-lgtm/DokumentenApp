import { test, expect } from "./fixtures";

// Diese Tests pruefen das Passwort-Gate selbst. Der E2E-Bypass aus
// fixtures.ts wird ueber den Query-Parameter "?e2e-gate" deaktiviert,
// damit das Gate sichtbar wird.

test.describe("Passwort-Gate", () => {
  test("erster Besuch zeigt das Passwort-Setup", async ({ page }) => {
    await page.goto("/dashboard?e2e-gate", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "App schützen" })).toBeVisible({ timeout: 30_000 });
    await expect(page.getByLabel("Passwort festlegen")).toBeVisible();
  });

  test("Passwort festlegen entsperrt die App", async ({ page }) => {
    await page.goto("/dashboard?e2e-gate", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "App schützen" })).toBeVisible({ timeout: 30_000 });

    await page.getByLabel("Passwort festlegen").fill("e2e-test-passwort");
    await page.getByLabel("Passwort wiederholen").fill("e2e-test-passwort");
    await page.getByRole("button", { name: "Passwort speichern" }).click();

    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible({ timeout: 30_000 });
  });

  test("Sperren-Button sperrt die App wieder", async ({ page }) => {
    await page.goto("/dashboard?e2e-gate", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "App schützen" })).toBeVisible({ timeout: 30_000 });
    await page.getByLabel("Passwort festlegen").fill("e2e-test-passwort");
    await page.getByLabel("Passwort wiederholen").fill("e2e-test-passwort");
    await page.getByRole("button", { name: "Passwort speichern" }).click();
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible({ timeout: 30_000 });

    await page.getByRole("button", { name: "App sperren" }).click();
    await expect(page.getByRole("heading", { name: "App gesperrt" })).toBeVisible({ timeout: 30_000 });
  });
});

import { test as base, expect } from "@playwright/test";

/**
 * Seit dem 06.12.2026 liegt die komplette App hinter der lokalen Passwort-
 * Abfrage (PasswordGate). Der Entsperrt-Zustand sitzt in sessionStorage
 * ("dokapp_unlocked") – Playwrights storageState kann nur Cookies und
 * localStorage vorbefüllen, nicht sessionStorage.
 *
 * Dieses Fixture setzt den Entsperrt-Marker per addInitScript, bevor die App
 * laedt: Alle Tests laufen entsperrt und pruefen die eigentlichen Funktionen.
 * Die Gate-Tests selbst (gate.spec.ts) haengen "?e2e-gate" an die URL und
 * deaktivieren den Bypass damit.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(() => {
      if (!window.location.search.includes("e2e-gate")) {
        try {
          sessionStorage.setItem("dokapp_unlocked", "1");
        } catch {
          /* sessionStorage nicht verfuegbar - Gate fragt dann halt erneut */
        }
      }
    });
    await use(page);
  },
});

export { expect };

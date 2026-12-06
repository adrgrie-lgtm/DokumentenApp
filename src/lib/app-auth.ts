// Einfache, rein lokale Passwortsperre für die App.
// Das Passwort wird nur als SHA-256-Hash im localStorage dieses Browsers
// gespeichert – es verlässt niemals das Gerät. Der Entsperrt-Zustand gilt pro
// Browser-Tab-Sitzung (sessionStorage), d. h. nach Tab-Neustart wird erneut
// gefragt. Hinweis: Das ist ein Schutz vor neugierigen Blicken, keine
// hochsichere Verschlüsselung der lokalen Daten.

const STORAGE_KEY = "dokapp_password_hash";
const SESSION_KEY = "dokapp_unlocked";
const SALT = "dokapp-v1::";

async function sha256(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(SALT + text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Wurde bereits ein Passwort festgelegt? */
export function hasPassword(): boolean {
  try {
    return !!localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

/** Legt das Passwort fest (überschreibt ein bestehendes). */
export async function setPassword(pw: string): Promise<void> {
  localStorage.setItem(STORAGE_KEY, await sha256(pw));
}

/** Prüft ein eingegebenes Passwort. Ohne festgelegtes Passwort: immer wahr. */
export async function verifyPassword(pw: string): Promise<boolean> {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return true;
  return (await sha256(pw)) === stored;
}

/** Ändert das Passwort; liefert false, wenn das alte Passwort falsch ist. */
export async function changePassword(oldPw: string, newPw: string): Promise<boolean> {
  if (!(await verifyPassword(oldPw))) return false;
  await setPassword(newPw);
  return true;
}

/** Entsperrt-Marker für die aktuelle Tab-Sitzung setzen. */
export function markUnlocked(): void {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // sessionStorage nicht verfügbar: Sperre fragt dann halt erneut.
  }
}

/** Ist die App in dieser Tab-Sitzung bereits entsperrt? */
export function isUnlocked(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

/** Sperren (für den „Sperren“-Button): wirft die Tab-Sitzung zurück auf die Abfrage. */
export function lock(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignorieren
  }
}

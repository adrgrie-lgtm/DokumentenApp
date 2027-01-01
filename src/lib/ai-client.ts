// KI-Anbindung direkt im Browser: spricht einen frei konfigurierbaren
// OpenAI-kompatiblen Endpunkt an (z. B. Mistral, OpenAI, Gemini, lokales Modell).
// Der Schlüssel liegt nur lokal (localStorage) und wird nie an einen
// eigenen Server oder an Supabase/Lovable übertragen.

import type { MasterData, RequiredField } from "./db";
import { bytesToBase64 } from "./db";

export interface AiSettings {
  baseUrl: string;
  apiKey: string;
  model: string;
}

const SETTINGS_KEY = "oneclick:ai-settings";

export const DEFAULT_AI_SETTINGS: AiSettings = {
  baseUrl: "https://api.mistral.com/v1",
  apiKey: "",
  model: "mistral-5-flash",
};

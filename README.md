# DokumentenApp

**OneClick Dokumenten-Assistent** – KI-gestützte Analyse deutscher Behördenformulare.

Dokumente (PDF, Foto, Scan) hochladen, automatisch analysieren lassen (Dokumenttyp,
Fristen, Pflichtfelder, Ansprechpartner), in einfachem Deutsch erklären lassen und mit
gespeicherten Stammdaten ausfüllen – als ausgefülltes Original-PDF (AcroForm) oder als
zeilengenaues A4-Formular.

## Privatsphäre

- **Speicherung 100 % lokal**: IndexedDB im Browser – kein Konto, kein Server, kein Sync
- Lokale Passwort-Abfrage pro Browser-Tab (Schutz vor neugierigen Blicken, keine Verschlüsselung)
- Die KI-Analyse läuft über einen frei konfigurierbaren OpenAI-kompatiblen Endpunkt
  (Standard: Mistral). Der API-Schlüssel liegt ausschließlich lokal im Browser.
  Für die Analyse werden Dokumentinhalte an den gewählten Anbieter übertragen.

## Tech Stack

React 19 · TanStack Start · Tailwind CSS 4 · shadcn/ui · IndexedDB · pdf.js + pdf-lib
(alles clientseitig) · Playwright (E2E) · Bun

## Entwicklung

```bash
bun install
bun run dev          # http://localhost:8080
bun run test:e2e     # Playwright-Suite
```

## Deployment

- **GitHub Pages** (statische SPA): Workflow `.github/workflows/deploy-pages.yml`
  (Repo-Settings → Pages → Source „GitHub Actions")
- **Netlify** (mit SSR): Konfiguration in `netlify.toml`

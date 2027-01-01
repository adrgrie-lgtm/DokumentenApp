import { useEffect, useState, type ReactNode } from "react";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  hasPassword,
  isUnlocked,
  markUnlocked,
  setPassword,
  verifyPassword,
} from "@/lib/app-auth";
import { toast } from "sonner";

type Phase = "check" | "setup" | "locked" | "open";

/**
 * Legt die komplette App hinter die lokale Passwort-Abfrage: Erst wenn in
 * dieser Tab-Sitzung entsperrt wurde, werden die Kinder (also jede Seite)
 * gerendert. Beim allerersten Aufruf wird stattdessen ein Passwort festgelegt.
 */
export function PasswordGate({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("check");
  const [pw, setPw] = useState("");
  const [pwConfirm, setPwConfirm] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (isUnlocked()) {
      setPhase("open");
    } else {
      setPhase(hasPassword() ? "locked" : "setup");
    }
  }, []);

  const handleUnlock = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (await verifyPassword(pw)) {
        markUnlocked();
        setPhase("open");
        setPw("");
        toast.success("Entsperrt");
      } else {
        toast.error("Falsches Passwort");
        setPw("");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSetup = async () => {
    if (busy) return;
    if (pw.length < 4) {
      toast.error("Das Passwort muss mindestens 4 Zeichen lang sein.");
      return;
    }
    if (pw !== pwConfirm) {
      toast.error("Die Passwörter stimmen nicht überein.");
      return;
    }
    setBusy(true);
    try {
      await setPassword(pw);
      markUnlocked();
      setPhase("open");
      setPw("");
      setPwConfirm("");
      toast.success("Passwort festgelegt");
    } finally {
      setBusy(false);
    }
  };

  if (phase === "check") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (phase === "open") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm rounded-2xl border bg-card p-6 shadow-soft">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <h1 className="font-heading text-lg font-bold">
              {phase === "setup" ? "App schützen" : "App gesperrt"}
            </h1>
            <p className="text-xs text-muted-foreground">OneClick Dokumenten-Assistent</p>
          </div>
        </div>

        {phase === "setup" ? (
          <form
            className="mt-5 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              handleSetup();
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="new-pw">Passwort festlegen</Label>
              <Input
                id="new-pw"
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="Mindestens 4 Zeichen"
                autoFocus
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="new-pw-confirm">Passwort wiederholen</Label>
              <Input
                id="new-pw-confirm"
                type="password"
                value={pwConfirm}
                onChange={(e) => setPwConfirm(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Passwort speichern
            </Button>
          </form>
        ) : (
          <form
            className="mt-5 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              handleUnlock();
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="pw">Passwort eingeben</Label>
              <Input
                id="pw"
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                autoFocus
              />
            </div>
            <Button type="submit" className="w-full" disabled={busy || !pw}>
              {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Entsperren
            </Button>
          </form>
        )}

        <div className="mt-5 flex items-start gap-2 rounded-lg bg-secondary/60 p-3 text-xs text-secondary-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Das Passwort wird nur als Hash lokal in diesem Browser gespeichert und
            verlässt Ihr Gerät nie. Es schützt vor neugierigen Blicken, ist aber
            keine Verschlüsselung Ihrer Dokumente.
          </span>
        </div>
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trattoria Aurelia – Gratis-Vorspeise sichern" },
      { name: "description", content: "Schön, dass du bei uns am Tisch sitzt – sichere dir jetzt deine Gratis-Vorspeise." },
      { property: "og:title", content: "Trattoria Aurelia – Gratis-Vorspeise sichern" },
      { property: "og:description", content: "Sichere dir jetzt deine Gratis-Vorspeise in der Trattoria Aurelia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

export function Index() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const values = new FormData(form);
    const firstName = name.trim();
    const email = String(values.get("email") ?? "").trim();
    if (!firstName) {
      setError("Bitte gib deinen Vornamen ein.");
      return;
    }
    setError("");
    setEmailError("");
    setSending(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch("https://calp.app.n8n.cloud/webhook/2e39e36f-f697-453d-9938-86cd945064cb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ Vorname: firstName, Email: email }),
        signal: controller.signal,
      });
      let data: { success?: boolean; message?: string } | null = null;
      try {
        data = (await response.json()) as { success?: boolean; message?: string };
      } catch {
        data = null;
      }
      // 409 = email already used: handled before the generic !response.ok check.
      if (response.status === 409) {
        setEmailError("Diese E-Mail-Adresse wurde bereits verwendet.");
      } else if (!response.ok) {
        throw new Error(`Webhook request failed with status ${response.status}`);
      } else if (response.status === 200 && data && data.success === true) {
        form.reset();
        setName("");
        setDone(true);
      } else {
        throw new Error(`Unexpected webhook response ${response.status}`);
      }
    } catch {
      setError("Das Senden hat leider nicht geklappt. Bitte versuche es erneut.");
    } finally {
      clearTimeout(timeout);
      setSending(false);
    }
  }

  return (
    <main className="relative min-h-screen bg-background px-4 py-10 font-sans text-foreground">
      {/* Static staff area (public/admin), not an app route — hence a plain link. */}
      <a href="/admin/index.html" aria-label="Mitarbeiterbereich" title="Mitarbeiterbereich"
        className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-border text-primary transition-colors hover:border-primary focus-visible:border-primary focus-visible:outline-hidden">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20.5c1.2-3.6 4.3-5.5 8-5.5s6.8 1.9 8 5.5" />
        </svg>
      </a>
      <div className="mx-auto max-w-md">
        <header className="text-center">
          <p className="font-display text-sm tracking-[0.4em] text-primary">WILLKOMMEN IM</p>
          <h1 className="mt-3 font-display text-5xl font-semibold">Trattoria Aurelia</h1>
          <div className="mx-auto mt-6 h-px w-16 bg-primary" />
        </header>

        <section className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8">
          <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold tracking-wide text-accent-foreground">
            GRATIS-VORSPEISE
          </span>
          {done ? (
            <div className="mt-5" role="status" aria-live="polite">
              <h2 className="font-display text-2xl leading-snug">Grazie{name ? `, ${name}` : ""}!</h2>
              <p className="mt-3 text-muted-foreground">
                Vielen Dank! Dein Gutschein wird jetzt erstellt und an deine E-Mail-Adresse geschickt.
              </p>
            </div>
          ) : (
            <>
              <h2 className="mt-5 font-display text-2xl leading-snug">
                Schön, dass du heute bei uns am Tisch sitzt – sichere dir jetzt deine Gratis-Vorspeise!
              </h2>
              <form onSubmit={onSubmit} aria-busy={sending} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="vorname" className="text-sm font-medium">Vorname</label>
                  <input id="vorname" required value={name} onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-input bg-background px-4 py-3.5 outline-hidden focus:border-primary" />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium">E-Mail</label>
                  <input id="email" name="email" type="email" required
                    onChange={() => setEmailError("")}
                    className="mt-2 w-full rounded-2xl border border-input bg-background px-4 py-3.5 outline-hidden focus:border-primary" />
                  {emailError && <p role="alert" className="mt-2 text-sm text-destructive">{emailError}</p>}
                </div>
                <label className="flex gap-3 text-sm text-muted-foreground">
                  <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-primary" />
                  <span>
                    Ich möchte meinen Gutschein per E-Mail erhalten und bin einverstanden, gelegentlich über
                    Aktionen des Restaurants informiert zu werden. Abmeldung jederzeit möglich.
                  </span>
                </label>
                {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                <Button type="submit" disabled={sending}
                  className="h-auto w-full rounded-2xl py-4 text-lg font-semibold transition-opacity hover:opacity-90">
                  {sending ? "Wird gesendet..." : "Gutschein jetzt sichern"}
                </Button>
              </form>
            </>
          )}
        </section>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          ✉️ Dein Gutschein-Code wird dir direkt per E-Mail zugestellt.
        </p>
      </div>
    </main>
  );
}

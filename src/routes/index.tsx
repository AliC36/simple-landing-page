import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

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

function Index() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <main className="min-h-screen bg-background px-4 py-10 font-sans text-foreground">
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
            <div className="mt-5">
              <h2 className="font-display text-2xl leading-snug">Grazie{name ? `, ${name}` : ""}!</h2>
              <p className="mt-3 text-muted-foreground">
                Dein Gutschein ist unterwegs – schau gleich in dein E-Mail-Postfach.
              </p>
            </div>
          ) : (
            <>
              <h2 className="mt-5 font-display text-2xl leading-snug">
                Schön, dass du heute bei uns am Tisch sitzt – sichere dir jetzt deine Gratis-Vorspeise!
              </h2>
              <form onSubmit={onSubmit} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="vorname" className="text-sm font-medium">Vorname</label>
                  <input id="vorname" required value={name} onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-input bg-background px-4 py-3.5 outline-hidden focus:border-primary" />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium">E-Mail</label>
                  <input id="email" type="email" required
                    className="mt-2 w-full rounded-2xl border border-input bg-background px-4 py-3.5 outline-hidden focus:border-primary" />
                </div>
                <label className="flex gap-3 text-sm text-muted-foreground">
                  <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-primary" />
                  <span>
                    Ich möchte meinen Gutschein per E-Mail erhalten und bin einverstanden, gelegentlich über
                    Aktionen des Restaurants informiert zu werden. Abmeldung jederzeit möglich.
                  </span>
                </label>
                <button type="submit"
                  className="w-full rounded-2xl bg-primary py-4 text-lg font-semibold text-primary-foreground transition-opacity hover:opacity-90">
                  Gutschein jetzt sichern
                </button>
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

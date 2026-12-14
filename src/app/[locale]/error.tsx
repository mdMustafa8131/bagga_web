"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function LocaleError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error("[route-error]", error); }, [error]);
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div className="max-w-md">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-clay">Errore {error.digest ?? "runtime"}</p>
        <h1 className="mb-3 text-3xl font-bold">Qualcosa si è rotto</h1>
        <p className="mb-6 text-ink/70">La pratica non è andata persa.</p>
        <Button onClick={reset}>Riprova</Button>
      </div>
    </main>
  );
}
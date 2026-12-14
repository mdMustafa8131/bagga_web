import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div>
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-clay">404</p>
        <h1 className="mb-3 text-3xl font-bold">Pagina non trovata</h1>
        <Link href="/it" className="underline underline-offset-4">Torna alla home</Link>
      </div>
    </main>
  );
}
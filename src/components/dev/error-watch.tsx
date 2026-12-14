"use client";
import { useEffect } from "react";
import { toast } from "sonner";

export function ErrorWatch() {
  useEffect(() => {
    const onErr = (e: ErrorEvent) => toast.error(e.message || "Errore imprevisto", { description: "Segnalato al log" });
    const onRej = (e: PromiseRejectionEvent) => toast.error("Promise non gestita", { description: String(e.reason).slice(0, 140) });
    window.addEventListener("error", onErr);
    window.addEventListener("unhandledrejection", onRej);
    return () => { window.removeEventListener("error", onErr); window.removeEventListener("unhandledrejection", onRej); };
  }, []);
  return null;
}
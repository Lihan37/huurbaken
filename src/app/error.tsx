"use client";
import { usePathname } from "next/navigation";
export default function ErrorPage({ reset }: { reset: () => void }) {
  const en = usePathname().startsWith("/en");
  return (
    <main className="standalone">
      <p className="eyebrow">HUURBAKEN</p>
      <h1>{en ? "Let’s try again." : "Even opnieuw."}</h1>
      <p>
        {en
          ? "The page could not be loaded."
          : "De pagina kon niet worden geladen."}
      </p>
      <button className="button primary" onClick={reset}>
        {en ? "Try again" : "Opnieuw proberen"}
      </button>
    </main>
  );
}

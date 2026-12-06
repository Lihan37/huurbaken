import Link from "next/link";
import { headers } from "next/headers";
export default async function NotFound() {
  const en = (await headers()).get("x-locale") === "en";
  return (
    <main className="standalone">
      <Link href={en ? "/en" : "/nl"} className="wordmark">
        HUURBAKEN
      </Link>
      <p className="eyebrow">404</p>
      <h1>
        {en ? "A new direction\nstarts here." : "Hier begint een\nnieuwe weg."}
      </h1>
      <p>
        {en ? "This page could not be found." : "Deze pagina bestaat niet."}
      </p>
      <Link className="button primary" href={en ? "/en" : "/nl"}>
        {en ? "Back to home" : "Naar de homepage"}
      </Link>
    </main>
  );
}

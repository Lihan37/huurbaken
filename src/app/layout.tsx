import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
export const metadata: Metadata = {
  title: "HUURBAKEN",
  icons: { icon: "/favicon.svg" },
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = (await headers()).get("x-locale") === "en" ? "en" : "nl";
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}

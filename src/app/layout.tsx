import type { Metadata } from "next";
import "./globals.css";
import { ClientBody } from "./ClientBody";

export const metadata: Metadata = {
  title: "Tennis Mira | Club Esclusivo di Tennis",
  description: "Il club di tennis più prestigioso d'Italia. Campi in terra battuta, accademia professionale e servizi esclusivi a Mira, Venezia.",
  keywords: "tennis club, tennis mira, accademia tennis, campi terra battuta, venezia tennis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <ClientBody>{children}</ClientBody>
    </html>
  );
}

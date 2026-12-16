import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Grimório",
  description: "Ficha calculada, grimório e simulador de turnos de D&D 5e.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

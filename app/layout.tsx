import "./globals.css";
import type { Metadata } from "next";
import Nav from "./components/nav";

export const metadata: Metadata = {
  title: "Panel de reservas",
  description: "Gestión de servicios y reservas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-100 text-slate-900 antialiased">
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(148,163,184,0.12),transparent_35%)]">
          <Nav />
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
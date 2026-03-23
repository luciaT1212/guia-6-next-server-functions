"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const enlaces = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/servicios", etiqueta: "Servicios" },
  { href: "/reservas", etiqueta: "Reservas" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200/80 bg-white/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LOGO / TITULO */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white font-bold text-sm">
            PR
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">
              Panel de reservas
            </p>
            <p className="text-xs text-gray-500">
              Gestión de servicios y citas
            </p>
          </div>
        </div>

        {/* NAV */}
        <nav className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 p-1">
          {enlaces.map(({ href, etiqueta }) => {
            const activo = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  activo
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:bg-white hover:text-gray-900"
                }`}
              >
                {etiqueta}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
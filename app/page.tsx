import Link from "next/link";
import { prisma } from "@/lib/prisma";

import PageHeader from "@/app/components/page-header";
import StatCard from "@/app/components/stat-card";
import QuickActionCard from "@/app/components/quick-action-card";

import {
  botonPrimario,
  botonSecundario,
  contenedor,
  tarjeta,
} from "@/app/lib/estilos";

export default async function PaginaInicio() {
  const [totalServicios, totalReservas] = await Promise.all([
    prisma.servicio.count(),
    prisma.reserva.count(),
  ]);

  const reservasRecientes = await prisma.reserva.findMany({
    take: 5,
    orderBy: { id: "desc" },
    include: {
      servicio: true,
    },
  });

  return (
    <section className={contenedor}>
      <PageHeader
        titulo="Dashboard"
        descripcion="Resumen general del panel de reservas y accesos rápidos."
        acciones={
          <>
            <Link href="/servicios/nuevo" className={botonSecundario}>
              Nuevo servicio
            </Link>
            <Link href="/reservas/nueva" className={botonPrimario}>
              Nueva reserva
            </Link>
          </>
        }
      />

      {/* STATS */}
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          titulo="Servicios"
          valor={totalServicios}
          descripcion="Servicios registrados"
        />
        <StatCard
          titulo="Reservas"
          valor={totalReservas}
          descripcion="Reservas creadas"
        />
        <StatCard
          titulo="Pendientes"
          valor="--"
          descripcion="Próximamente"
        />
        <StatCard
          titulo="Confirmadas"
          valor="--"
          descripcion="Próximamente"
          dark
        />
      </div>

      {/* CONTENIDO */}
      <div className="mt-8 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        {/* TABLA */}
        <div className={tarjeta}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Reservas recientes
              </h2>
              <p className="text-sm text-slate-500">
                Últimos registros del sistema
              </p>
            </div>

            <Link href="/reservas" className="text-sm font-semibold">
              Ver todas
            </Link>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left">ID</th>
                  <th className="px-4 py-3 text-left">Servicio</th>
                </tr>
              </thead>

              <tbody>
                {reservasRecientes.length === 0 ? (
                  <tr>
                    <td
                      colSpan={2}
                      className="px-4 py-6 text-center text-slate-500"
                    >
                      No hay reservas aún
                    </td>
                  </tr>
                ) : (
                  reservasRecientes.map((reserva) => (
                    <tr key={reserva.id} className="border-t">
                      <td className="px-4 py-3">#{reserva.id}</td>
                      <td className="px-4 py-3">
                        {reserva.servicio?.nombre ?? "Sin servicio"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* LATERAL */}
        <div className="space-y-6">
          <QuickActionCard
            titulo="Servicios"
            descripcion="Gestiona los servicios disponibles"
            href="/servicios"
            textoLink="Ir a servicios"
          />

          <QuickActionCard
            titulo="Reservas"
            descripcion="Administra las reservas"
            href="/reservas"
            textoLink="Ir a reservas"
          />

          <div className="rounded-2xl bg-slate-900 p-6 text-white">
            <p className="text-sm">Siguiente paso</p>
            <h3 className="text-lg font-semibold mt-2">
              Confirmaciones
            </h3>
            <p className="text-sm mt-2 text-slate-300">
              Luego agregaremos estados y validaciones.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
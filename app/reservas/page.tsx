import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/app/components/page-header";
import { botonPrimario, contenedor, tarjeta } from "@/app/lib/estilos";
import { BotonCancelarReserva } from "./boton-cancelar";
import { BotonConfirmarReserva } from "./boton-confirmar";
import { BotonEliminarReserva } from "./boton-eliminar";

export default async function PaginaReservas({
  searchParams,
}: {
  searchParams?: { estado?: string };
}) {
  const estado = searchParams?.estado;

  const reservas = await prisma.reserva.findMany({
    where: estado ? { estado } : undefined,
    orderBy: { id: "desc" },
    include: {
      servicio: true,
    },
  });

  const tabs = [
    { href: "/reservas", label: "Todas", active: !estado },
    {
      href: "/reservas?estado=pendiente",
      label: "Pendientes",
      active: estado === "pendiente",
    },
    {
      href: "/reservas?estado=confirmada",
      label: "Confirmadas",
      active: estado === "confirmada",
    },
    {
      href: "/reservas?estado=cancelada",
      label: "Canceladas",
      active: estado === "cancelada",
    },
  ];

  return (
    <section className={contenedor}>
      <PageHeader
        titulo="Reservas"
        descripcion="Gestiona las reservas del sistema y filtra por estado."
        acciones={
          <Link href="/reservas/nueva" className={botonPrimario}>
            Nueva reserva
          </Link>
        }
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              tab.active
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {reservas.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            No hay reservas
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Crea una nueva reserva para comenzar.
          </p>

          <Link href="/reservas/nueva" className={`${botonPrimario} mt-6`}>
            Crear reserva
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {reservas.map((reserva) => (
            <article key={reserva.id} className={tarjeta}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Reserva #{reserva.id}
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-slate-900">
                    {reserva.nombre}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {reserva.correo}
                  </p>
                </div>

                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                    reserva.estado === "confirmada"
                      ? "bg-emerald-50 text-emerald-700"
                      : reserva.estado === "cancelada"
                      ? "bg-rose-50 text-rose-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {reserva.estado}
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Servicio
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-900">
                    {reserva.servicio?.nombre ?? "Sin servicio"}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Fecha
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-900">
                    {new Date(reserva.fecha).toLocaleDateString("es-SV")}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
                {reserva.estado !== "confirmada" && (
                  <BotonConfirmarReserva id={reserva.id} />
                )}
                {reserva.estado !== "cancelada" && (
                  <BotonCancelarReserva id={reserva.id} />
                )}
                <BotonEliminarReserva id={reserva.id} />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
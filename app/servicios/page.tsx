import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/app/components/page-header";
import {
  botonPrimario,
  contenedor,
  tarjeta,
} from "@/app/lib/estilos";
import { BotonEliminarServicio } from "./boton-eliminar"; // ✅ CORREGIDO

export default async function PaginaServicios() {
  const servicios = await prisma.servicio.findMany({
    orderBy: { id: "desc" },
  });

  return (
    <section className={contenedor}>
      <PageHeader
        titulo="Servicios"
        descripcion="Administra los servicios disponibles."
        acciones={
          <Link href="/servicios/nuevo" className={botonPrimario}>
            Nuevo servicio
          </Link>
        }
      />

      {servicios.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            No hay servicios aún
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Crea tu primer servicio para comenzar.
          </p>

          <Link href="/servicios/nuevo" className={`${botonPrimario} mt-6`}>
            Crear servicio
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {servicios.map((servicio) => (
            <div key={servicio.id} className={tarjeta}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-slate-400">
                    Servicio #{servicio.id}
                  </p>

                  <h2 className="mt-2 text-lg font-semibold text-slate-900">
                    {servicio.nombre}
                  </h2>
                </div>

                <span className="text-xs bg-slate-100 px-3 py-1 rounded-full">
                  Activo
                </span>
              </div>

              <div className="mt-6 flex justify-end">
                <BotonEliminarServicio id={servicio.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
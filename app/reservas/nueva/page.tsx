import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { tarjeta } from "@/app/lib/estilos";
import { FormularioReserva } from "./formulario";

export default async function PaginaNuevaReserva() {
  const servicios = await prisma.servicio.findMany({
    orderBy: { nombre: "asc" },
  });

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">Nueva reserva</h1>
          <p className="mt-1 text-sm text-gray-500">
            Completa los datos para registrar una nueva reserva.
          </p>
        </div>
        <Link href="/reservas" className="text-sm text-gray-600 transition-colors hover:text-black">
          Volver
        </Link>
      </div>

      <div className={tarjeta}>
        {servicios.length === 0 ? (
          <div className="space-y-3">
            <p className="text-sm text-gray-500">
              No hay servicios disponibles para asociar a una reserva.
            </p>
            <Link
              href="/servicios/nuevo"
              className="inline-flex rounded bg-black px-4 py-2 text-sm text-white transition-colors hover:bg-gray-800"
            >
              Crear servicio primero
            </Link>
          </div>
        ) : (
          <FormularioReserva servicios={servicios} />
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { eliminarReserva } from "@/app/actions/reservas";
import { botonPeligro } from "@/app/lib/estilos";

export function BotonEliminarReserva({ id }: { id: number }) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function manejarClick() {
    setError(null);

    startTransition(async () => {
      const resultado = await eliminarReserva(id);

      if (!resultado.exito) {
        setError(resultado.mensaje ?? "No se pudo eliminar la reserva.");
      }
    });
  }

  return (
    <div className="text-right">
      <button type="button" onClick={manejarClick} disabled={isPending} className={botonPeligro}>
        {isPending ? "Eliminando..." : "Eliminar"}
      </button>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

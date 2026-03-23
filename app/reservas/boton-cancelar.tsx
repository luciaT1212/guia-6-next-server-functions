"use client";

import { useState, useTransition } from "react";
import { cancelarReserva } from "@/app/actions/reservas";
import { botonSecundario } from "@/app/lib/estilos";

export function BotonCancelarReserva({ id }: { id: number }) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function manejarClick() {
    setError(null);

    startTransition(async () => {
      const resultado = await cancelarReserva(id);

      if (!resultado.exito) {
        setError(resultado.mensaje ?? "No se pudo cancelar la reserva.");
      }
    });
  }

  return (
    <div className="text-right">
      <button type="button" onClick={manejarClick} disabled={isPending} className={botonSecundario}>
        {isPending ? "Cancelando..." : "Cancelar"}
      </button>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

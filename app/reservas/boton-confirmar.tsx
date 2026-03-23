"use client";

import { useState, useTransition } from "react";
import { confirmarReserva } from "@/app/actions/reservas";
import { botonExito } from "@/app/lib/estilos";

export function BotonConfirmarReserva({ id }: { id: number }) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function manejarClick() {
    setError(null);

    startTransition(async () => {
      const resultado = await confirmarReserva(id);

      if (!resultado.exito) {
        setError(resultado.mensaje ?? "No se pudo confirmar la reserva.");
      }
    });
  }

  return (
    <div className="text-right">
      <button type="button" onClick={manejarClick} disabled={isPending} className={botonExito}>
        {isPending ? "Confirmando..." : "Confirmar"}
      </button>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

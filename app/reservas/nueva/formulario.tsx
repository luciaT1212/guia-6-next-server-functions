"use client";

import type { Servicio } from "@prisma/client";
import { useFormState, useFormStatus } from "react-dom";
import { crearReserva } from "@/app/actions/reservas";
import { botonPrimario, input, label } from "@/app/lib/estilos";

const estadoInicial = {
  errores: {} as Record<string, string[]>,
  mensaje: "",
};

function BotonEnviar() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className={botonPrimario}>
      {pending ? "Guardando..." : "Confirmar reserva"}
    </button>
  );
}

export function FormularioReserva({ servicios }: { servicios: Servicio[] }) {
  const [estado, accion] = useFormState(crearReserva, estadoInicial);

  return (
    <form action={accion} className="space-y-5">
      <div>
        <label htmlFor="nombre" className={label}>
          Nombre
        </label>
        <input id="nombre" name="nombre" type="text" className={input} />
        {estado.errores?.nombre && (
          <p className="mt-1 text-xs text-red-500">{estado.errores.nombre[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="correo" className={label}>
          Correo
        </label>
        <input id="correo" name="correo" type="email" className={input} />
        {estado.errores?.correo && (
          <p className="mt-1 text-xs text-red-500">{estado.errores.correo[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="fecha" className={label}>
          Fecha y hora
        </label>
        <input id="fecha" name="fecha" type="datetime-local" className={input} />
        {estado.errores?.fecha && (
          <p className="mt-1 text-xs text-red-500">{estado.errores.fecha[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="servicioId" className={label}>
          Servicio
        </label>
        <select id="servicioId" name="servicioId" className={input} defaultValue="">
          <option value="">Seleccione un servicio</option>
          {servicios.map((servicio) => (
            <option key={servicio.id} value={servicio.id}>
              {servicio.nombre} ({servicio.duracion} min)
            </option>
          ))}
        </select>
        {estado.errores?.servicioId && (
          <p className="mt-1 text-xs text-red-500">{estado.errores.servicioId[0]}</p>
        )}
      </div>

      {estado.mensaje && estado.mensaje !== "Error de validacion." && (
        <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-500">
          {estado.mensaje}
        </p>
      )}

      <BotonEnviar />
    </form>
  );
}

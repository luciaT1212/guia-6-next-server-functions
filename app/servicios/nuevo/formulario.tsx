"use client";

import { useFormState, useFormStatus } from "react-dom";
import { crearServicio } from "@/app/actions/servicios";
import { botonPrimario, input, label } from "@/app/lib/estilos";

type EstadoFormulario = {
  errores?: {
    nombre?: string[];
    descripcion?: string[];
    duracion?: string[];
  };
  mensaje?: string;
};

const estadoInicial: EstadoFormulario = {
  errores: {},
  mensaje: "",
};

function BotonSubmit() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className={botonPrimario} disabled={pending}>
      {pending ? "Guardando..." : "Guardar servicio"}
    </button>
  );
}

export default function FormularioServicio() {
  const [state, formAction] = useFormState(crearServicio, estadoInicial);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="nombre" className={label}>
          Nombre del servicio
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          className={input}
          placeholder="Ej. Corte de cabello"
          required
        />
        {state.errores?.nombre && (
          <p className="mt-2 text-sm text-rose-600">{state.errores.nombre[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="descripcion" className={label}>
          Descripcion
        </label>
        <textarea
          id="descripcion"
          name="descripcion"
          rows={4}
          className={input}
          placeholder="Describe brevemente el servicio."
        />
        {state.errores?.descripcion && (
          <p className="mt-2 text-sm text-rose-600">{state.errores.descripcion[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="duracion" className={label}>
          Duracion en minutos
        </label>
        <input
          id="duracion"
          name="duracion"
          type="number"
          min={1}
          className={input}
          placeholder="Ej. 60"
          required
        />
        {state.errores?.duracion && (
          <p className="mt-2 text-sm text-rose-600">{state.errores.duracion[0]}</p>
        )}
      </div>

      {state.mensaje ? (
        <p className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
          {state.mensaje}
        </p>
      ) : null}

      <div className="pt-2">
        <BotonSubmit />
      </div>
    </form>
  );
}

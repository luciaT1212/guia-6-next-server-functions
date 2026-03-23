import Link from "next/link";
import PageHeader from "@/app/components/page-header";
import { botonSecundario, contenedor, tarjeta } from "@/app/lib/estilos";
import FormularioServicio from "./formulario";

export default function PaginaNuevoServicio() {
  return (
    <section className={contenedor}>
      <PageHeader
        titulo="Nuevo servicio"
        descripcion="Completa la informacion para registrar un nuevo servicio."
        acciones={
          <Link href="/servicios" className={botonSecundario}>
            Volver a servicios
          </Link>
        }
      />

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_0.8fr]">
        <div className={tarjeta}>
          <h2 className="text-lg font-semibold text-slate-900">Informacion del servicio</h2>
          <p className="mt-1 text-sm text-slate-500">
            Agrega los datos principales del servicio que estara disponible en el sistema.
          </p>

          <div className="mt-6">
            <FormularioServicio />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-400">Recomendacion</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">Usa nombres claros</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Procura que el nombre sea facil de entender para que luego las reservas sean mas
              claras dentro del panel.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
            <p className="text-sm font-medium text-slate-300">Consejo</p>
            <h3 className="mt-2 text-lg font-semibold">Piensa en escalabilidad</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Esta estructura ya queda lista para que despues agregues precio, duracion,
              categoria o disponibilidad sin rehacer el diseno.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

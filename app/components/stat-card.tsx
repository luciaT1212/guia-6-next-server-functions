type StatCardProps = {
  titulo: string;
  valor: number | string;
  descripcion: string;
  dark?: boolean;
};

export default function StatCard({
  titulo,
  valor,
  descripcion,
  dark = false,
}: StatCardProps) {
  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm ${
        dark
          ? "border-slate-900 bg-slate-900 text-white"
          : "border-slate-200 bg-white text-slate-900"
      }`}
    >
      <p className="text-sm text-slate-500">{titulo}</p>
      <p className="mt-3 text-4xl font-bold">{valor}</p>
      <p className="mt-2 text-sm text-slate-500">{descripcion}</p>
    </div>
  );
}
type PageHeaderProps = {
  titulo: string;
  descripcion?: string;
  acciones?: React.ReactNode;
};

export default function PageHeader({
  titulo,
  descripcion,
  acciones,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {titulo}
        </h1>
        {descripcion && (
          <p className="mt-2 text-sm text-slate-500">{descripcion}</p>
        )}
      </div>

      {acciones && <div className="flex gap-3">{acciones}</div>}
    </div>
  );
}
import Link from "next/link";

type Props = {
  titulo: string;
  descripcion: string;
  href: string;
  textoLink: string;
};

export default function QuickActionCard({
  titulo,
  descripcion,
  href,
  textoLink,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-slate-900">{titulo}</h3>
      <p className="mt-2 text-sm text-slate-500">{descripcion}</p>

      <Link
        href={href}
        className="mt-4 inline-block text-sm font-semibold text-slate-900 hover:text-slate-700"
      >
        {textoLink} →
      </Link>
    </div>
  );
}
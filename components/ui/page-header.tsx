import Link from "next/link";

type AppPageHeaderProps = {
  title: string;
  roleLabel: string;
  backHref?: string;
};

export function AppPageHeader({
  title,
  roleLabel,
  backHref = "/dashboard",
}: AppPageHeaderProps) {
  return (
    <header className="bg-[#25364B] text-white shadow-md">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          aria-label="Pizzería Planeta, inicio"
          className="text-xl font-extrabold tracking-tight sm:text-2xl"
          href="/"
        >
          Pizzería Planeta
        </Link>
        <div className="flex flex-wrap items-center gap-3 sm:gap-6">
          <h1 className="text-lg font-bold sm:text-xl">{title}</h1>
          <span className="rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-extrabold tracking-[0.12em]">
            {roleLabel}
          </span>
          <Link
            className="rounded-lg border border-white/30 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            href={backHref}
          >
            Volver al panel
          </Link>
        </div>
      </div>
    </header>
  );
}

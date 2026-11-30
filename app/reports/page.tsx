import { redirect } from "next/navigation";

import { SalesReport } from "@/components/reports/sales-report";
import { AppPageHeader } from "@/components/ui/page-header";
import { ADMIN_ROLE, getAuthenticatedUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function ReportsPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  if (user.role !== ADMIN_ROLE) redirect("/dashboard");

  return (
    <main className="planeta-screen min-h-screen bg-stone-100">
      <AppPageHeader
        roleLabel="ADMINISTRADOR"
        title="Reportes e inteligencia de negocio"
      />
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#25364B] sm:text-4xl">
          Reporte de ventas
        </h2>
        <p className="mb-7 mt-2 text-stone-600">
          Solo incluye pedidos con pago registrado. El resumen abarca todo el
          periodo y el detalle muestra como máximo los 100 pagos más recientes.
        </p>
        <SalesReport />
      </section>
    </main>
  );
}

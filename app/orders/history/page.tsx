
import { redirect } from "next/navigation";

import { OrderHistory } from "@/components/orders/order-history";
import { AppPageHeader } from "@/components/ui/page-header";
import { getAuthenticatedUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function OrderHistoryPage() {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="planeta-screen min-h-screen bg-[#f4f6f9] text-[#25364b]">
      <AppPageHeader
        roleLabel={
          user.role === "ADMIN" ? "ADMINISTRADOR" : "CAJERO"
        }
        title="Historial de pedidos"
      />
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#25364b] sm:text-4xl">
          Pedidos recientes
        </h2>
        <p className="mb-7 mt-2 text-sm leading-6 text-slate-500 sm:text-base">
          Consulta el estado, los pagos y los cambios de los pedidos registrados.
        </p>
        <OrderHistory />
      </section>
    </main>
  );
}

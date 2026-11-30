import { redirect } from "next/navigation";

import { TransferSettingsManager } from "@/components/users/transfer-settings-manager";
import { AppPageHeader } from "@/components/ui/page-header";
import { ADMIN_ROLE, getAuthenticatedUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function PaymentSettingsPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  if (user.role !== ADMIN_ROLE) redirect("/dashboard");

  return (
    <main className="planeta-screen min-h-screen bg-stone-100">
      <AppPageHeader roleLabel="ADMINISTRADOR" title="Métodos de pago" />
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#25364B] sm:text-4xl">
          Configurar transferencia
        </h2>
        <p className="mb-7 mt-2 text-stone-600">
          Define el destino bancario y las instrucciones que verá el cliente
          en el checkout. Caja debe verificar la recepción antes de registrar
          el pago.
        </p>
        <TransferSettingsManager />
      </section>
    </main>
  );
}

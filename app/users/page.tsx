import { redirect } from "next/navigation";

import { StaffUserManager } from "@/components/users/staff-user-manager";
import { AppPageHeader } from "@/components/ui/page-header";
import { ADMIN_ROLE, getAuthenticatedUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  if (user.role !== ADMIN_ROLE) redirect("/dashboard");

  return (
    <main className="planeta-screen min-h-screen bg-stone-100">
      <AppPageHeader
        roleLabel="ADMINISTRADOR"
        title="Administración y seguridad"
      />
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#25364B] sm:text-4xl">
          Usuarios y accesos
        </h2>
        <p className="mt-2 text-stone-600">
          Administra cuentas de administración y caja. Las cuentas de cocina
          no son necesarias: las comandas se imprimen desde Caja.
        </p>
        <div className="mt-7">
          <StaffUserManager />
        </div>
      </section>
    </main>
  );
}

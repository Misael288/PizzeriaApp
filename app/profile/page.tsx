import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ProfileSettings } from "@/components/profile/profile-settings";
import { getAuthenticatedUser } from "@/lib/auth/session";
import {
  getBrandLogo,
  getUserAvatar,
} from "@/repositories/ui-settings-repository";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");

  const [brandLogo, avatar] = await Promise.all([
    getBrandLogo(),
    getUserAvatar(user.id),
  ]);

  return (
    <main className="planeta-screen min-h-screen bg-[#F2F4F7] text-[#26374D]">
      <header className="bg-[#26374D] text-white shadow-md">
        <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/dashboard"
            aria-label="Volver al panel de Pizzería Planeta"
            className="flex min-h-11 items-center"
          >
            {brandLogo ? (
              <Image
                src={brandLogo}
                alt="Logotipo de la pizzería"
                width={220}
                height={48}
                unoptimized
                className="max-h-11 w-auto max-w-[55vw] object-contain"
              />
            ) : (
              <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Pizzería Planeta
              </span>
            )}
          </Link>
          <div className="flex flex-wrap items-center gap-3 sm:gap-6">
            <p className="text-lg font-bold sm:text-xl">Mi perfil</p>
            <span className="rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-extrabold tracking-[0.12em]">
              {user.role === "ADMIN" ? "ADMINISTRADOR" : "CAJERO"}
            </span>
            <Link
              className="rounded-lg border border-white/30 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              href="/dashboard"
            >
              Volver al panel
            </Link>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6 px-4 pt-8 sm:px-0 sm:pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#64748B]">
            Cuenta personal
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#25364B] sm:text-4xl">
            Mi perfil
          </h1>
          <p className="mt-2 text-slate-600">
            Administra tu foto de perfil y las credenciales de acceso.
          </p>
        </div>

        <ProfileSettings
          name={user.name}
          email={user.email}
          role={user.role}
          initialAvatar={avatar}
        />
      </section>
    </main>
  );
}

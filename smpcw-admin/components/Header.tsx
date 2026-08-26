"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { clearSession, getUser } from "@/lib/auth";
import type { AdminUser } from "@/lib/types";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/productos": "Productos",
  "/blog": "Blog",
  "/leads": "Leads",
  "/settings": "Configuración",
};

function titleForPath(pathname: string): string {
  const match = Object.keys(PAGE_TITLES).find(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  return match ? PAGE_TITLES[match] : "SMPC Admin";
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [user] = useState<AdminUser | null>(() => getUser());

  function handleLogout() {
    clearSession();
    router.replace("/login");
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-6">
      <h1 className="text-lg font-semibold text-text">{titleForPath(pathname)}</h1>

      <div className="flex items-center gap-4">
        {user && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-text">{user.name ?? user.email}</span>
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
              {user.role}
            </span>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm text-text-secondary transition-colors hover:border-error hover:text-error"
        >
          <LogOut size={16} />
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}

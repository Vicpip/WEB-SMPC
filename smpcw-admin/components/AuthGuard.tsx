"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMe } from "@/lib/api";
import { clearSession, isAuthenticated } from "@/lib/auth";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function verify() {
      if (!isAuthenticated()) {
        router.replace("/login");
        return;
      }

      try {
        await getMe();
        if (!cancelled) setVerified(true);
      } catch {
        clearSession();
        if (!cancelled) router.replace("/login");
      }
    }

    verify();

    return () => {
      cancelled = true;
    };
  }, [router]);

  if (!verified) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-bg">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-border border-t-accent" />
      </div>
    );
  }

  return <>{children}</>;
}

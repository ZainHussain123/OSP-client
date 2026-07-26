"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Loader } from "@/components/common/Loader";

export function AuthGuard({ children }: { children: ReactNode }) {
  const { user, isBootstrapping } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isBootstrapping && !user) {
      router.replace("/login");
    }
  }, [isBootstrapping, user, router]);

  if (isBootstrapping || !user) {
    return (
      <div className="flex flex-1 items-center justify-center py-24">
        <Loader label="Loading your workspace..." />
      </div>
    );
  }

  return <>{children}</>;
}

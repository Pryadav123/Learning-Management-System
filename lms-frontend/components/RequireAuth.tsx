"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, getUser } from "@/lib/authStorage";

type Props = { children: React.ReactNode; allowedRoles?: string[] };

export default function RequireAuth({ children, allowedRoles }: Props) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = getToken();
    const user = getUser();
    if (!token || !user) {
      router.replace("/login");
      return;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      router.replace("/login");
      return;
    }

    setChecking(false);
  }, [router, allowedRoles]);

  if (checking) return <div className="p-6">Checking authentication...</div>;

  return <>{children}</>;
}

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { getUserRole } from "@/lib/roles";

type Props = {
  allow: string[];
  children: React.ReactNode;
};

export default function RoleGuard({
  allow,
  children,
}: Props) {

  const router = useRouter();

  useEffect(() => {

    const role = getUserRole();

    if (!role) {
      router.replace("/login");
      return;
    }

    if (!allow.includes(role)) {
      router.replace("/403");
    }

  }, [allow, router]);

  const role = getUserRole();

  if (!role) {
    return null;
  }

  if (!allow.includes(role)) {
    return null;
  }

  return <>{children}</>;
}
"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const routes = ["/", "/themes", "/examples", "/pricing", "/login", "/dashboard", "/b/demo-romantic-rose"];

export function WarmRoutes() {
  const router = useRouter();

  useEffect(() => {
    for (const href of routes) router.prefetch(href);
  }, [router]);

  return null;
}

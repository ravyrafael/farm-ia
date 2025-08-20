"use client";

import { useEffect } from "react";

export default function ClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Initialize mock adapter on client side
    if (typeof window !== "undefined") {
      import("../../lib/mock");
    }
  }, []);

  return <>{children}</>;
}

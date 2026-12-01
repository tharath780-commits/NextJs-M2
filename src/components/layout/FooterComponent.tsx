"use client";

import { usePathname } from "next/navigation";

export function FooterComponent() {
  const pathname = usePathname();

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  return <footer className="bg-cyan-400 text-white p-4 text-center">the best footer in the world</footer>;
}

import type { ReactNode } from "react";

export interface NavLink {
  name: string;
  href: string;
  description?: string;
  icon?: ReactNode;
  items?: NavLink[];
}

export const navLinks: NavLink[] = [
  { name: "Home", href: "/" },
  { name: "contact", href: "/contact" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
];

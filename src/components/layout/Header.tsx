"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/proyectos" },
    { name: "Experience", href: "/experiencia" },
    { name: "Contact", href: "/contacto" },
  ];

  return (
    <header className="w-full border-b border-outline-variant bg-background sticky top-0 z-50">
      <div className="max-w-[960px] mx-auto flex justify-between items-center h-16 px-8">
        <Link href="/" className="font-mono font-bold text-lg tracking-tighter text-primary hover:opacity-80 transition-opacity">
          CS_ARCHIVE
        </Link>
        <nav className="hidden md:flex items-center gap-8 font-mono text-sm tracking-tight h-full">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`h-full flex items-center transition-colors ${
                  isActive
                    ? "border-b border-primary text-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center">
          <button className="font-mono-label text-mono-label px-4 py-2 border border-primary uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors cursor-pointer">
            CV_PDF
          </button>
        </div>
      </div>
    </header>
  );
}

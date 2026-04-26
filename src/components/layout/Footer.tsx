import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant mt-32 bg-surface-container-low">
      <div className="max-w-[960px] mx-auto py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
          © {new Date().getFullYear()} TERMINAL_SYSTEMS. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-8">
          <Link
            href="https://github.com/BenjaminCastroDeza"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant hover:text-primary hover:underline"
          >
            GITHUB
          </Link>
          <Link
            href="#"
            className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant hover:text-primary hover:underline"
          >
            LINKEDIN
          </Link>
          <Link
            href="#"
            className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant hover:text-primary hover:underline"
          >
            SOURCE
          </Link>
        </div>
      </div>
    </footer>
  );
}

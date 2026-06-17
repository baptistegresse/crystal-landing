import { Logo } from "./Logo";

const LINKS = [
  { href: "#how", label: "Comment ça marche" },
  { href: "#protocol", label: "Protocole" },
  { href: "#registry", label: "Registre" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <Logo className="h-7 w-7 text-accent" />
          <span className="text-lg font-semibold tracking-tight">Crystal</span>
          <span className="mono ml-1 hidden rounded border border-line px-1.5 py-0.5 text-[10px] tracking-widest text-ink-faint sm:inline">
            PLUGIN
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a href="#cta" className="btn btn-primary text-sm">
          Accès anticipé
        </a>
      </nav>
    </header>
  );
}

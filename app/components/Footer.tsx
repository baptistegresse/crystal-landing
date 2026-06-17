import { Logo } from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <Logo className="h-6 w-6 text-accent" />
          <span className="font-semibold">Crystal</span>
          <span className="mono text-xs text-ink-faint">
            — crystallise une fois, réutilise pour toujours
          </span>
        </div>
        <p className="mono text-xs text-ink-faint">
          Conçu pour le hackathon · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

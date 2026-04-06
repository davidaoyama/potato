import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-neutral-200 dark:border-neutral-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-potato"
        >
          potato
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/browse"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
          >
            Browse
          </Link>
        </div>
      </nav>
    </header>
  );
}

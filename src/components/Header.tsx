import Link from 'next/link';
import { siteContent } from '@/data/siteContent';

export function Header() {
  return (
    <header className="border-b border-zinc-800">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {siteContent.artistName}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:text-zinc-300">
            Work
          </Link>
          <Link href="/about" className="hover:text-zinc-300">
            About
          </Link>
          <Link href="/contact" className="hover:text-zinc-300">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}


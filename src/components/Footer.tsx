import { siteContent } from '@/data/siteContent';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 text-xs text-zinc-500 sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {siteContent.artistName}
        </p>
        {siteContent.contact.instagram && (
          <a
            href={siteContent.contact.instagram}
            className="hover:text-zinc-300"
          >
            Instagram
          </a>
        )}
      </div>
    </footer>
  );
}


import { notFound } from 'next/navigation';
import Link from 'next/link';
import { artworks } from '@/data/artworks';
import basePath from '@/lib/basePath';

type ArtworkPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return artworks.map((artwork) => ({ slug: artwork.slug }));
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const artwork = artworks.find((item) => item.slug === slug);

  if (!artwork) {
    return notFound();
  }

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-lg bg-zinc-950 shadow-xl">
        <div className="flex items-start gap-6 p-4 sm:p-6">
          <div className="hidden h-full flex-1 overflow-hidden rounded-md bg-zinc-900 sm:block">
            <img
              src={`${basePath}${artwork.imageSrc}`}
              alt={artwork.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="w-full space-y-3 sm:w-64">
            <h1 className="text-xl font-semibold text-zinc-50 sm:text-2xl">
              {artwork.title}
            </h1>
            <p className="text-sm text-zinc-400">
              {artwork.year}
              {artwork.medium ? ` · ${artwork.medium}` : null}
            </p>
            {artwork.description && (
              <p className="text-sm text-zinc-300">{artwork.description}</p>
            )}
            {artwork.dimensions && (
              <p className="text-xs text-zinc-500">{artwork.dimensions}</p>
            )}
            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center rounded-full border border-zinc-700 px-3 py-1 text-xs font-medium text-zinc-100 hover:border-zinc-500 hover:bg-zinc-900"
              >
                Close
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


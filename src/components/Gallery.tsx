import Link from 'next/link';
import type { Artwork } from '@/data/artworks';

type GalleryProps = {
  artworks: Artwork[];
};

export function Gallery({ artworks }: GalleryProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {artworks.map((artwork) => (
        <article key={artwork.slug} className="group">
          <Link
            href={`/art/${artwork.slug}`}
            className="block overflow-hidden rounded-md bg-zinc-900"
          >
            {/* For now, use a simple img tag. These will point to WebP assets under public/artworks. */}
            <div className="aspect-[4/5] w-full bg-zinc-900">
              <img
                src={artwork.imageSrc}
                alt={artwork.title}
                className="h-full w-full transform object-cover transition-transform duration-200 group-hover:scale-105"
              />
            </div>
          </Link>
          <div className="mt-2 text-sm">
            <h3 className="font-medium text-zinc-50">{artwork.title}</h3>
            <p className="text-zinc-400">
              {artwork.year}
              {artwork.medium ? ` · ${artwork.medium}` : null}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}


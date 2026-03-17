import { Hero } from '@/components/Hero';
import { Gallery } from '@/components/Gallery';
import { artworks } from '@/data/artworks';

export default function HomePage() {
  return (
    <div className="space-y-10">
      <Hero />
      <section aria-labelledby="gallery-heading">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2
            id="gallery-heading"
            className="text-xl font-semibold tracking-tight sm:text-2xl"
          >
            Recent works
          </h2>
        </div>
        <Gallery artworks={artworks} />
      </section>
    </div>
  );
}


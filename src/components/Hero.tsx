import { siteContent } from '@/data/siteContent';

export function Hero() {
  return (
    <section className="space-y-4">
      <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
        {siteContent.hero.kicker}
      </p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {siteContent.hero.heading}
      </h1>
      <p className="max-w-xl text-sm text-zinc-300 sm:text-base">
        {siteContent.hero.subheading}
      </p>
    </section>
  );
}


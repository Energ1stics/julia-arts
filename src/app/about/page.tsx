import { siteContent } from '@/data/siteContent';

export const metadata = {
  title: `${siteContent.artistName} – About`,
};

export default function AboutPage() {
  return (
    <article className="prose prose-invert max-w-none">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        About {siteContent.artistName}
      </h1>
      <p className="mt-4">{siteContent.about.intro}</p>
      <p className="mt-4">{siteContent.about.body}</p>
    </article>
  );
}


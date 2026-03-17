import Link from 'next/link';
import { siteContent } from '@/data/siteContent';

export const metadata = {
  title: `${siteContent.artistName} – Contact`,
};

export default function ContactPage() {
  const { contact } = siteContent;

  return (
    <section className="max-w-xl space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Contact
      </h1>
      <p>{contact.intro}</p>
      <ul className="space-y-2">
        <li>
          <span className="font-medium">Email: </span>
          <a
            href={`mailto:${contact.email}`}
            className="text-sky-300 underline underline-offset-4 hover:text-sky-200"
          >
            {contact.email}
          </a>
        </li>
        {contact.instagram && (
          <li>
            <span className="font-medium">Instagram: </span>
            <Link
              href={contact.instagram}
              className="text-sky-300 underline underline-offset-4 hover:text-sky-200"
            >
              @{contact.instagramHandle}
            </Link>
          </li>
        )}
      </ul>
    </section>
  );
}


import Image from 'next/image';
import type { Book } from '@/data/books';
import { BLUR_DATA_URL } from '@/lib/images';

/* The whole shelf at once: every cover with its title and author beneath. */
export default function BookshelfGrid({ books }: { books: Book[] }) {
  return (
    <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-5 md:gap-x-7 gap-y-9 md:gap-y-11">
      {books.map((book) => (
        <li key={book.title} className="group min-w-0">
          <div
            className="relative aspect-[2/3] overflow-hidden rounded-[2px] bg-border transition-transform duration-300 group-hover:-translate-y-1.5"
            style={{ boxShadow: '0 12px 22px -14px rgba(28,25,21,0.45), 0 2px 6px rgba(28,25,21,0.10)' }}
          >
            <Image
              src={book.cover}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 640px) 33vw, (max-width: 1024px) 20vw, 160px"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
          </div>
          <p className="font-serif text-[15px] md:text-base leading-snug mt-3">{book.title}</p>
          <p className="text-xs text-muted mt-0.5">{book.author}</p>
        </li>
      ))}
    </ul>
  );
}

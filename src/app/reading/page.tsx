'use client';

import { useMemo, useState } from 'react';
import { books, currentlyReading, nextUp } from '@/data/books';
import BookshelfGrid from '@/components/bookshelf-grid';
import PageHead from '@/components/page-head';
import ReadingQueue from '@/components/reading-queue';
import SortDropdown, { type SortOption } from '@/components/sort-dropdown';

type SortKey = 'author-asc' | 'author-desc' | 'title-asc' | 'title-desc';

const SORT_OPTIONS: SortOption<SortKey>[] = [
  { key: 'author-asc', label: 'Author A–Z' },
  { key: 'author-desc', label: 'Author Z–A' },
  { key: 'title-asc', label: 'Title A–Z' },
  { key: 'title-desc', label: 'Title Z–A' },
];

// Strip leading articles so "The Great Gatsby" sorts under G, not T.
function titleKey(title: string): string {
  return title.replace(/^(the|a|an)\s+/i, '').toLowerCase();
}

export default function ReadingPage() {
  const [sort, setSort] = useState<SortKey>('author-asc');

  const sortedBooks = useMemo(() => {
    const copy = [...books];
    copy.sort((a, b) => {
      switch (sort) {
        case 'author-asc':
          return a.authorLast.localeCompare(b.authorLast);
        case 'author-desc':
          return b.authorLast.localeCompare(a.authorLast);
        case 'title-asc':
          return titleKey(a.title).localeCompare(titleKey(b.title));
        case 'title-desc':
          return titleKey(b.title).localeCompare(titleKey(a.title));
      }
    });
    return copy;
  }, [sort]);

  const hasQueue = currentlyReading.length > 0 || nextUp.length > 0;

  return (
    <main className="page pb-8">
      <PageHead title="Reading" lede="Books that have shaped how I think, and what I&apos;m reading now." />

      {/* Currently Reading + Next Up */}
      {hasQueue && (
        <section className="rule border-t border-border pt-8 pb-14 anim-reveal-up anim-delay-2">
          <ReadingQueue current={currentlyReading} next={nextUp} />
        </section>
      )}

      {/* Shelf */}
      <section className="rule border-t border-border pt-8">
        <div className="flex items-baseline justify-between gap-4 mb-9">
          <h2 className="font-serif text-3xl font-medium">
            The Shelf <span className="text-base text-muted font-sans font-normal ml-2 tabular-nums">{books.length} books</span>
          </h2>
          <SortDropdown value={sort} options={SORT_OPTIONS} onChange={setSort} />
        </div>

        <BookshelfGrid books={sortedBooks} />
      </section>
    </main>
  );
}

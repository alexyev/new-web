import Image from 'next/image';
import { HiArrowUpRight } from 'react-icons/hi2';
import { SiSubstack } from 'react-icons/si';
import { articles } from '@/data/writing';
import { BLUR_DATA_URL } from '@/lib/images';
import PageHead from '@/components/page-head';

const platformName = { substack: 'Substack', medium: 'Medium' } as const;

export default function Writing() {
  const [lead, ...rest] = articles;

  return (
    <main className="page pb-8">
      <PageHead
        title="Writing"
        lede="Essays, technical pieces, and reflections."
        aside={
          <a
            href="https://yevch3nko.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-foreground/80 text-sm font-medium px-4 h-11 rounded-sm hover:bg-foreground hover:text-background transition-colors duration-200"
          >
            <SiSubstack size={13} aria-hidden />
            Subscribe on Substack
          </a>
        }
      />

      {/* ── Latest essay ── */}
      <a
        href={lead.url}
        target="_blank"
        rel="noopener noreferrer"
        className="rule group grid md:grid-cols-[1.45fr_1fr] gap-6 md:gap-12 items-center border-t border-border pt-8 pb-12 md:pb-16"
      >
        <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
          {lead.coverImage && (
            <Image
              src={lead.coverImage}
              alt=""
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              style={{ objectPosition: lead.imagePosition ?? 'top' }}
              sizes="(max-width: 768px) 100vw, 60vw"
              priority
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
          )}
        </div>
        <div>
          <p className="eyebrow !text-accent">Latest essay</p>
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] mt-3 group-hover:text-accent transition-colors duration-200">
            {lead.title}
          </h2>
          <p className="inline-flex items-center gap-1.5 text-sm text-muted mt-5">
            Read on {platformName[lead.platform]}
            <HiArrowUpRight size={13} className="text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </p>
        </div>
      </a>

      {/* ── Everything else ── */}
      {/* Flex, not grid: a lone last card stays centred. */}
      <div className="flex flex-wrap justify-center gap-x-5 md:gap-x-8 gap-y-9 md:gap-y-12 rule border-t border-border pt-10">
        {rest.map((article) => (
          <a
            key={article.url}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-[calc(50%-0.625rem)] md:w-[calc((100%-4rem)/3)]"
          >
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-border/50">
              {article.coverImage ? (
                <Image
                  src={article.coverImage}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  style={{ objectPosition: article.imagePosition ?? 'top' }}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                />
              ) : null}
            </div>
            <h2 className="font-serif text-lg md:text-2xl leading-snug mt-3 md:mt-4 group-hover:text-accent transition-colors duration-200">
              {article.title}
            </h2>
            <p className="eyebrow mt-1.5">{platformName[article.platform]}</p>
          </a>
        ))}
      </div>
    </main>
  );
}

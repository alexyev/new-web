import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiArrowUpRight } from 'react-icons/hi2';
import { BLUR_DATA_URL } from "@/lib/images";
import { socialLinks } from "@/components/footer";
import { projects } from "@/data/projects";
import { articles } from "@/data/writing";
import { experiences } from "@/data/experiences";
import { currentlyReading } from "@/data/books";

// Newest first; ties keep their order in projects.ts.
const latestProjects = [...projects]
  .sort((a, b) => b.added.localeCompare(a.added))
  .slice(0, 3);
const latestArticles = articles.slice(0, 3);
const recentRoles = experiences.slice(0, 4);
const current = experiences.find((e) => e.now);

function SectionHead({ title, href, more }: { title: string; href: string; more: string }) {
  return (
    <div className="rule flex items-baseline justify-between gap-6 border-t border-border pt-5 mb-8">
      <h2 className="font-serif text-3xl md:text-[2rem] font-medium">{title}</h2>
      <Link href={href} className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors duration-200 whitespace-nowrap">
        {more}
        <HiArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

export default function Home() {
  const email = socialLinks[0];
  const others = socialLinks.slice(1);

  return (
    <main className="page pb-8">

      {/* ── Hero ── */}
      <section className="pt-14 md:pt-24 pb-16 md:pb-20 grid md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center">
        <div>
          <p className="font-serif italic text-lg text-accent mb-3 anim-reveal-up">per aspera ad astra</p>
          <h1 className="font-serif font-medium text-[2.75rem] leading-[1.02] sm:text-6xl md:text-7xl tracking-[-0.01em] mb-7 anim-reveal-up anim-delay-1">
            Alexander Yevchenko
          </h1>

          <p className="text-lg md:text-xl leading-relaxed text-foreground/85 max-w-[34rem] mb-5 anim-reveal-up anim-delay-2">
            I build things at the intersection of technology and impact.
            Currently studying CS, Business, and Physics at UNC Chapel Hill as a
            Morehead-Cain Scholar.
          </p>

          {current && (
            <div className="pl-4 border-l-2 border-rose max-w-[34rem] mb-9 anim-reveal-up anim-delay-3">
              <p className="eyebrow !text-accent mb-0.5">Now</p>
              <p className="text-[15px] leading-relaxed text-foreground/75">
                {current.role} at{' '}
                <Link href="/experience" className="link-underline text-foreground">{current.company}</Link>, {current.now}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 anim-reveal-up anim-delay-4">
            <a
              href={email.href}
              className="inline-flex items-center gap-2 bg-foreground text-background text-sm font-medium px-5 h-11 rounded-sm hover:bg-accent transition-colors duration-200"
            >
              <email.Icon size={15} aria-hidden />
              Get in touch
            </a>
            <div className="flex items-center gap-1 -ml-2">
              {others.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="h-11 w-11 flex items-center justify-center text-muted hover:text-accent transition-colors duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="order-first md:order-none anim-reveal-scale">
          <div
            className="relative w-36 md:w-[17.5rem] aspect-[3/4] overflow-hidden rounded-sm"
            style={{ boxShadow: '0 30px 60px -30px rgba(201,173,167,0.9), 0 12px 30px -16px rgba(28,25,21,0.25)' }}
          >
            <Image
              src="/profile.jpg"
              alt="Alexander Yevchenko"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 144px, 280px"
              priority
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
          </div>
        </div>
      </section>

      {/* ── Recent work ── */}
      <section className="pb-20">
        <SectionHead title="Recent work" href="/projects" more="All projects" />
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {latestProjects.map((p) => {
            const meta = p.label ?? [p.year, p.role].filter(Boolean).join(' · ');
            const inner = (
              <article>
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm ring-1 ring-foreground/10">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                  />
                </div>
                <p className="eyebrow mt-4">{meta}</p>
                <h3 className="font-serif text-2xl leading-snug mt-1 flex items-start gap-1.5">
                  <span className="link-underline !decoration-transparent group-hover:!decoration-accent group-hover:text-accent">{p.title}</span>
                  {p.link && <HiArrowUpRight size={14} className="flex-shrink-0 mt-2.5 text-accent" />}
                </h3>
                <p className="text-[15px] text-foreground/70 leading-relaxed mt-2 line-clamp-3">{p.description}</p>
              </article>
            );
            return p.link ? (
              <a key={p.title} href={p.link} target="_blank" rel="noopener noreferrer" className="group block">{inner}</a>
            ) : (
              <Link key={p.title} href="/projects" className="group block">{inner}</Link>
            );
          })}
        </div>
      </section>

      {/* ── Writing ── */}
      <section className="pb-20">
        <SectionHead title="Writing" href="/writing" more="All essays" />
        <div className="grid gap-x-8 gap-y-8 grid-cols-2 md:grid-cols-3">
          {latestArticles.map((a, i) => (
            <a
              key={a.url}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block ${i === 2 ? 'hidden md:block' : ''}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                {a.coverImage && (
                  <Image
                    src={a.coverImage}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ objectPosition: a.imagePosition ?? 'top' }}
                    sizes="(max-width: 768px) 50vw, 33vw"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                  />
                )}
              </div>
              <h3 className="font-serif text-xl md:text-2xl leading-snug mt-3 group-hover:text-accent transition-colors duration-200">
                {a.title}
              </h3>
              <p className="eyebrow mt-1">{a.platform}</p>
            </a>
          ))}
        </div>
      </section>

      {/* ── Experience + Reading ── */}
      <section className="grid gap-x-16 gap-y-20 md:grid-cols-[1.35fr_1fr]">
        <div>
          <SectionHead title="Experience" href="/experience" more="Full history" />
          <ul>
            {recentRoles.map((e) => (
              <li key={e.role + e.company} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5 border-b border-border/70 last:border-b-0">
                <span className="text-[13px] text-muted pt-1 tabular-nums">{e.period}</span>
                <span>
                  <span className="block font-serif text-xl leading-snug">{e.role}</span>
                  <span className="block text-sm text-foreground/70 mt-0.5">{e.company}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHead title="Reading now" href="/reading" more="The shelf" />
          <ul className="flex gap-5">
            {currentlyReading.slice(0, 3).map((b) => (
              <li key={b.title} className="flex-1 min-w-0 max-w-[8.5rem]">
                <div
                  className="relative aspect-[2/3] overflow-hidden rounded-sm"
                  style={{ boxShadow: '0 14px 28px -14px rgba(201,173,167,0.9), 0 3px 10px rgba(28,25,21,0.14)' }}
                >
                  <Image src={b.cover} alt="" fill className="object-cover" sizes="136px" placeholder="blur" blurDataURL={BLUR_DATA_URL} />
                </div>
                <p className="font-serif text-[15px] leading-snug mt-3">{b.title}</p>
                <p className="text-xs text-muted mt-0.5">{b.author}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </main>
  );
}

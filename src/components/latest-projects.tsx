import Image from 'next/image';
import Link from 'next/link';
import { HiArrowRight, HiArrowUpRight } from 'react-icons/hi2';
import type { Project } from '@/data/projects';
import { BLUR_DATA_URL } from '@/lib/images';

/* Compact list of the newest projects, for the homepage "Recently" block. */
export default function LatestProjects({ projects }: { projects: Project[] }) {
  return (
    <div>
      <ul className="flex flex-col gap-5">
        {projects.map((p) => (
          <li key={p.title}>
            <LatestProjectItem project={p} />
          </li>
        ))}
      </ul>

      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 mt-6 text-xs text-muted hover:text-accent transition-colors duration-300"
      >
        All projects
        <HiArrowRight size={12} />
      </Link>
    </div>
  );
}

function LatestProjectItem({ project }: { project: Project }) {
  const { title, description, image, link, label, year, role } = project;
  const meta = label ?? [year, role].filter(Boolean).join(' · ');

  const inner = (
    <article className="flex gap-4 sm:gap-5 items-start">
      <div className="relative w-20 sm:w-24 aspect-[3/2] flex-shrink-0 overflow-hidden rounded-sm">
        <Image
          src={image}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          sizes="96px"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-1.5">
          <h3 className="font-serif text-lg leading-snug group-hover:text-accent transition-colors duration-200">
            {title}
          </h3>
          {link && (
            <HiArrowUpRight
              size={12}
              className="flex-shrink-0 mt-1.5 text-accent/50 group-hover:text-accent group-hover:translate-x-px group-hover:-translate-y-px transition-all duration-300"
            />
          )}
        </div>

        {meta && (
          <p className="text-[10px] text-muted uppercase tracking-[0.18em] mt-0.5">
            {meta}
          </p>
        )}

        <p className="text-sm text-foreground/70 leading-relaxed mt-1.5 max-w-prose line-clamp-2">
          {description}
        </p>
      </div>
    </article>
  );

  if (link) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="group block">
        {inner}
      </a>
    );
  }
  return (
    <Link href="/projects" className="group block">
      {inner}
    </Link>
  );
}

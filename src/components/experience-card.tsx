import Image from 'next/image';
import { HiArrowUpRight } from 'react-icons/hi2';
import type { Experience } from '@/data/experiences';
import { BLUR_DATA_URL } from '@/lib/images';

interface ExperienceCardProps {
  experience: Experience;
}

/* One row of the timeline: date rail · role and story · uniform thumbnail. */
export default function ExperienceCard({ experience }: ExperienceCardProps) {
  const { role, company, period, location, description, link, image, imageFit, upcoming } = experience;
  const fitContain = imageFit === "contain";

  return (
    <article className="group relative grid gap-x-10 gap-y-3 py-9 md:grid-cols-[9.5rem_minmax(0,1fr)_13rem]">
      {/* Date rail */}
      <div className="md:pt-1.5 flex md:block items-baseline gap-3">
        <p className="text-sm font-medium tabular-nums text-foreground">{period}</p>
        <p className="text-[13px] text-muted md:mt-1">{location}</p>
      </div>

      {/* Story */}
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-serif text-[1.7rem] leading-[1.15]">{role}</h2>
            <div className="flex flex-wrap items-center gap-3 mt-1.5">
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-medium text-accent link-underline"
                >
                  {company}
                  <HiArrowUpRight size={13} aria-hidden className="inline ml-1" />
                </a>
              ) : (
                <span className="text-[15px] font-medium text-foreground/80">{company}</span>
              )}
              {upcoming && (
                <span className="text-xs text-accent bg-accent/10 rounded-full px-2.5 py-1 leading-none">Upcoming</span>
              )}
            </div>
          </div>

          {/* Phone: small thumbnail beside the heading */}
          <Thumb image={image} company={company} fitContain={fitContain} className="md:hidden w-[4.5rem] flex-shrink-0" sizes="72px" />
        </div>

        <p className="text-[15px] text-foreground/75 leading-[1.7] mt-4 max-w-[38rem]">{description}</p>
      </div>

      {/* Desktop thumbnail */}
      <Thumb image={image} company={company} fitContain={fitContain} className="hidden md:block" sizes="208px" />
    </article>
  );
}

function Thumb({
  image,
  company,
  fitContain,
  className,
  sizes,
}: {
  image?: string;
  company: string;
  fitContain: boolean;
  className: string;
  sizes: string;
}) {
  return (
    <div className={className}>
      <div className={`relative aspect-[4/3] overflow-hidden rounded-sm ring-1 ring-foreground/10 ${fitContain ? 'bg-white' : 'bg-border/40'}`}>
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            className={`${fitContain ? 'object-contain p-2' : 'object-cover'} transition-transform duration-500 group-hover:scale-[1.03]`}
            sizes={sizes}
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center font-serif text-4xl text-muted/40 select-none">
            {company.charAt(0)}
          </span>
        )}
      </div>
    </div>
  );
}

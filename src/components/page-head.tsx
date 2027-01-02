import type { ReactNode } from 'react';

/* Shared page title block so every page starts at the same place. */
export default function PageHead({ title, lede, aside }: { title: string; lede: string; aside?: ReactNode }) {
  return (
    <section className="pt-14 md:pt-20 pb-10 md:pb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div>
        <h1 className="font-serif text-5xl md:text-6xl font-medium tracking-[-0.01em] leading-none anim-reveal-up">{title}</h1>
        <p className="lede mt-4 max-w-2xl anim-reveal-up anim-delay-1">{lede}</p>
      </div>
      {aside && <div className="anim-reveal-up anim-delay-2">{aside}</div>}
    </section>
  );
}

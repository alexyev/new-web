import { projects } from '@/data/projects';
import ProjectCard from '@/components/project-card';
import PageHead from '@/components/page-head';

const hero = projects.find((p) => p.tier === 'hero');
const features = projects.filter((p) => p.tier === 'feature');
const supporting = projects.filter((p) => p.tier === 'supporting');

function SectionLabel({ id, title, count }: { id: string; title: string; count: number }) {
  return (
    <div id={id} className="rule scroll-mt-24 flex items-baseline justify-between border-t border-border pt-5 mb-9">
      <h2 className="font-serif text-3xl md:text-[2rem] font-medium">{title}</h2>
      <p className="text-sm text-muted tabular-nums">{count} projects</p>
    </div>
  );
}

export default function Projects() {
  return (
    <main className="page pb-8">
      <PageHead
        title="Projects"
        lede="Long-term work, research, and things built under pressure."
        aside={
          <nav className="flex gap-6 text-sm" aria-label="On this page">
            <a href="#selected" className="link-underline">Selected work</a>
            <a href="#hackathons" className="link-underline">Hackathons</a>
          </nav>
        }
      />

      {/* ── Hero ── */}
      {hero && (
        <section className="rule border-t border-border pt-10 pb-20 anim-reveal-up anim-delay-2">
          <ProjectCard project={hero} variant="hero" />
        </section>
      )}

      {/* ── Features ── */}
      {features.length > 0 && (
        <section className="pb-20">
          <SectionLabel id="selected" title="Selected work" count={features.length} />
          {/* Flex, not grid: a lone last card stays centred. */}
          <div className="flex flex-wrap justify-center gap-8">
            {features.map((p) => (
              <div key={p.title} className="flex w-full md:w-[calc(50%-1rem)]">
                <ProjectCard project={p} variant="feature" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Hackathons ── */}
      {supporting.length > 0 && (
        <section>
          <SectionLabel id="hackathons" title="Hackathons" count={supporting.length} />
          <div className="flex flex-col gap-6">
            {supporting.map((p) => (
              <ProjectCard key={p.title} project={p} variant="supporting" />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

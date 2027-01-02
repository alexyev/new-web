import { experiences } from '@/data/experiences';
import ExperienceCard from '@/components/experience-card';
import PageHead from '@/components/page-head';

export default function Experience() {
  return (
    <main className="page pb-8">
      <PageHead title="Experience" lede="What I&apos;ve worked on and what it taught me." />

      <div className="rule divide-y divide-border border-t border-border">
        {experiences.map((experience) => (
          <ExperienceCard key={`${experience.company}-${experience.period}`} experience={experience} />
        ))}
      </div>
    </main>
  );
}

import { User, Users, Dumbbell, Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  'user': User,
  'users': Users,
};

export default function ProgramsSection() {
  const { sectionLabel, headline, subtext, offerings } = siteContent.programs;

  return (
    <section id="programs" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Heading Block */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm tracking-widest font-semibold uppercase">
            {sectionLabel}
          </p>
          <h2 className="text-primary font-display text-4xl md:text-5xl font-bold mt-3">
            {headline}
          </h2>
          <p className="text-text-muted text-lg mt-4 max-w-3xl mx-auto leading-relaxed">
            {subtext}
          </p>
        </div>

        {/* Program Blocks */}
        <div className="space-y-16">
          {offerings.map((program, index) => {
            const Icon = iconMap[program.icon as keyof typeof iconMap];
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={program.id}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  isReversed ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={isReversed ? 'md:order-2' : ''}>
                  <Icon size={40} className="text-accent mb-4" />
                  <h3 className="text-primary font-display text-3xl font-bold">
                    {program.name}
                  </h3>
                  <p className="text-text-muted text-base leading-relaxed mt-4">
                    {program.description}
                  </p>

                  {/* Features or Class Types */}
                  <ul className="mt-6 space-y-2">
                    {(program.features || program.classTypes)?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-text">
                        <Check size={20} className="text-accent flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Pricing */}
                  <p className="text-primary font-semibold mt-6">{program.pricing}</p>

                  {/* CTA */}
                  <button className="mt-6 inline-block border-2 border-primary text-primary px-6 py-3 rounded-full uppercase text-sm font-semibold tracking-wide hover:bg-primary hover:text-white transition-colors duration-200">
                    {program.cta}
                  </button>
                </div>

                {/* Image Placeholder */}
                <div className={isReversed ? 'md:order-1' : ''}>
                  <div className="bg-secondary rounded-xl aspect-[4/3] flex items-center justify-center shadow-lg">
                    <Dumbbell size={64} className="text-accent opacity-50" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

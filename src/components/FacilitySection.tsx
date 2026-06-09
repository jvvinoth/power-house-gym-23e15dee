import { Dumbbell, Zap, Target, Users, Lock, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  'dumbbell': Dumbbell,
  'zap': Zap,
  'target': Target,
  'users': Users,
  'lock': Lock,
  'clock': Clock,
};

export default function FacilitySection() {
  const { sectionLabel, headline, subtext, highlights } = siteContent.facility;

  return (
    <section id="facility" className="py-20 md:py-28 bg-white">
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

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((highlight) => {
            const Icon = iconMap[highlight.icon as keyof typeof iconMap];

            return (
              <div
                key={highlight.name}
                className="bg-surface rounded-xl p-8 border border-gray-200 hover:border-accent transition-colors duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 rounded-lg p-3 flex-shrink-0">
                    <Icon size={28} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="text-primary font-bold text-xl mb-2">{highlight.name}</h3>
                    <p className="text-text-muted leading-relaxed">{highlight.description}</p>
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

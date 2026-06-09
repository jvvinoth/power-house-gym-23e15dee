import { Dumbbell, TrendingUp, Award, Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  'dumbbell': Dumbbell,
  'trending-up': TrendingUp,
  'award': Award,
};

export default function MembershipSection() {
  const { sectionLabel, headline, subtext, plans, ctaText, ctaButton } = siteContent.memberships;

  return (
    <section id="memberships" className="py-20 md:py-28 bg-white">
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

        {/* Membership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const Icon = iconMap[plan.icon as keyof typeof iconMap];
            const isFeatured = plan.featured;

            return (
              <div
                key={plan.id}
                className={`relative rounded-xl p-8 transition-transform duration-200 hover:scale-[1.02] ${
                  isFeatured
                    ? 'bg-primary border-3 border-accent shadow-xl'
                    : 'bg-surface border-2 border-gray-200'
                }`}
              >
                {/* Badge for featured */}
                {isFeatured && plan.badge && (
                  <div className="absolute top-4 right-4 bg-accent text-primary px-4 py-1 rounded-full text-xs font-bold uppercase">
                    {plan.badge}
                  </div>
                )}

                {/* Icon */}
                <div className="flex justify-between items-start mb-6">
                  <Icon size={32} className={isFeatured ? 'text-accent' : 'text-accent'} />
                </div>

                {/* Title */}
                <h3
                  className={`font-display text-2xl font-bold ${
                    isFeatured ? 'text-white' : 'text-primary'
                  }`}
                >
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mt-4">
                  <p className="text-accent text-3xl font-bold">
                    {plan.price}
                    <span className={`text-lg font-normal ${isFeatured ? 'text-gray-300' : 'text-text-muted'}`}>
                      {' '}/ {plan.period}
                    </span>
                  </p>
                  {plan.savings && (
                    <p className="text-accent text-sm font-semibold mt-1">{plan.savings}</p>
                  )}
                </div>

                {/* Description */}
                <p
                  className={`mt-4 leading-relaxed ${
                    isFeatured ? 'text-gray-300' : 'text-text-muted'
                  }`}
                >
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-3 ${
                        isFeatured ? 'text-gray-200' : 'text-text'
                      }`}
                    >
                      <Check size={20} className="text-accent flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-text-muted text-base">{ctaText}</p>
          <button className="mt-4 border-2 border-accent text-accent bg-transparent hover:bg-accent hover:text-primary px-8 py-3 rounded-full uppercase text-sm font-semibold tracking-wide transition-colors duration-200">
            {ctaButton}
          </button>
        </div>
      </div>
    </section>
  );
}

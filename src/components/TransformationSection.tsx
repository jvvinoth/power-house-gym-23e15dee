import { Quote, TrendingUp } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function TransformationSection() {
  const { sectionLabel, headline, story, cta } = siteContent.transformation;

  return (
    <section className="py-20 md:py-28 bg-primary text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Heading Block */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm tracking-widest font-semibold uppercase">
            {sectionLabel}
          </p>
          <h2 className="text-white font-display text-4xl md:text-5xl font-bold mt-3">
            {headline}
          </h2>
        </div>

        {/* Story Card */}
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Quote */}
            <div className="flex-1">
              <Quote size={40} className="text-accent mb-4" />
              <blockquote className="text-gray-200 text-lg leading-relaxed mb-6">
                "{story.quote}"
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <TrendingUp size={24} className="text-accent" />
                </div>
                <div>
                  <p className="text-white font-bold">{story.name}</p>
                  <p className="text-gray-400 text-sm">{story.duration}</p>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="md:w-64 flex md:flex-col gap-4">
              {story.results.map((result, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-accent/10 rounded-xl p-4 border border-accent/20 text-center"
                >
                  <p className="text-accent text-3xl font-bold">{result.metric}</p>
                  <p className="text-gray-300 text-sm mt-1 uppercase tracking-wide">
                    {result.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="bg-accent text-primary px-8 py-4 rounded-full font-semibold text-sm tracking-wide uppercase hover:scale-105 transition-transform duration-200 shadow-lg">
            {cta}
          </button>
        </div>
      </div>
    </section>
  );
}

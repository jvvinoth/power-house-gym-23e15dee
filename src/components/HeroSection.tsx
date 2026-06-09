import { MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-primary via-secondary to-primary overflow-hidden"
    >
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      {/* Right side image overlay effect */}
      <div className="absolute right-0 top-0 bottom-0 w-2/5 bg-gradient-to-l from-transparent to-primary opacity-20 hidden md:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-24 md:py-32 relative z-10 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p className="text-accent text-sm tracking-widest font-semibold uppercase">
            {siteContent.hero.eyebrow}
          </p>

          {/* Headline */}
          <h1 className="text-white font-display text-5xl md:text-7xl font-bold leading-tight mt-4">
            {siteContent.hero.headline}
          </h1>

          {/* Subtext */}
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mt-6 max-w-2xl">
            {siteContent.hero.subtext}
          </p>

          {/* CTA Button */}
          <a
            href={siteContent.hero.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-accent text-primary px-8 py-4 rounded-full font-semibold text-sm tracking-wide uppercase mt-8 hover:scale-105 transition-transform duration-200 shadow-lg hover:shadow-accent/20"
          >
            <MessageCircle size={20} />
            <span>{siteContent.hero.cta}</span>
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}

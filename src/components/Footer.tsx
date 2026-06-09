import { MapPin, MessageCircle, Mail, Instagram, Facebook, Youtube } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const socialIconMap = {
  'instagram': Instagram,
  'facebook': Facebook,
  'youtube': Youtube,
};

const contactIconMap = {
  'map-pin': MapPin,
  'message-circle': MessageCircle,
  'mail': Mail,
};

export default function Footer() {
  const { tagline, contact, hours, social, legal } = siteContent.footer;

  return (
    <footer className="bg-secondary text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Tagline */}
          <div>
            <h3 className="text-accent text-2xl font-bold mb-3">POWER HOUSE</h3>
            <p className="text-gray-300 text-base leading-relaxed">{tagline}</p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">{contact.heading}</h4>
            <ul className="space-y-3">
              {contact.items.map((item, idx) => {
                const Icon = contactIconMap[item.icon as keyof typeof contactIconMap];
                return (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <Icon size={20} className="text-accent flex-shrink-0 mt-0.5" />
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">{hours.heading}</h4>
            <ul className="space-y-2">
              {hours.schedule.map((item, idx) => (
                <li key={idx} className="text-gray-300">
                  <span className="font-semibold text-white">{item.days}</span>
                  <br />
                  <span className="text-sm">{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-white/10 pt-8">
          <h4 className="text-white font-bold text-lg mb-4 text-center">{social.heading}</h4>
          <div className="flex justify-center gap-6 mb-8">
            {social.platforms.map((platform) => {
              const Icon = socialIconMap[platform.icon as keyof typeof socialIconMap];
              return (
                <a
                  key={platform.name}
                  href={platform.url}
                  aria-label={platform.name}
                  className="bg-white/10 hover:bg-accent rounded-full p-3 transition-colors duration-200"
                >
                  <Icon size={24} />
                </a>
              );
            })}
          </div>

          {/* Legal */}
          <p className="text-gray-400 text-sm text-center">{legal}</p>
        </div>
      </div>
    </footer>
  );
}

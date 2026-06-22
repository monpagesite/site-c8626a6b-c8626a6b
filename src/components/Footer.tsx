import React from 'react';
import { Facebook, Instagram, Linkedin, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Facebook,
  Instagram,
  Linkedin
};

export const Footer: React.FC = () => {
  const { footer } = siteContent;

  return (
    <footer className="bg-primary text-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-3xl font-bold mb-4">آشیانہ پراپرٹی</h3>
            <p className="text-background/80 text-lg leading-relaxed">
              {footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl font-bold mb-6">فوری لنکس</h4>
            <nav className="space-y-3">
              {footer.quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-background/80 hover:text-accent transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-heading text-xl font-bold mb-6">سوشل میڈیا</h4>
            <div className="flex gap-4">
              {footer.social.map((social, index) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-background/20 pt-8 text-center text-background/70">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const CTABanner: React.FC = () => {
  const { ctaBanner } = siteContent;

  return (
    <section className="py-20 md:py-32 bg-primary relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-background mb-6 leading-tight">
          {ctaBanner.headline}
        </h2>
        <p className="text-xl md:text-2xl text-background/90 mb-10 leading-relaxed">
          {ctaBanner.subtext}
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-3 bg-accent text-white px-10 py-5 rounded-full font-medium text-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          <span>{ctaBanner.buttonText}</span>
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};

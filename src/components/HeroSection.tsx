import React, { useEffect, useRef } from 'react';
import { Phone, ArrowLeft } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const { hero } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-reveal]').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('reveal-active');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 pb-20 md:pb-32 overflow-hidden"
      style={{
        background: 'linear-gradient(to left, rgba(200,163,95,0.08) 0%, transparent 40%), #FAF8F5'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Content - 60% */}
          <div className="lg:col-span-3">
            {/* Badge */}
            <div data-reveal className="reveal inline-block bg-surface text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              {hero.badge}
            </div>

            {/* Headline */}
            <h1 data-reveal className="reveal font-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-primary leading-[1.1] tracking-tight mb-6">
              <span className="block">{hero.headline.line1}</span>
              <span className="block text-accent">{hero.headline.line2}</span>
            </h1>

            {/* Subtext */}
            <p data-reveal className="reveal text-xl md:text-2xl text-muted max-w-2xl leading-relaxed mb-10">
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div data-reveal className="reveal flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-medium text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
              >
                <span>{hero.cta.primary}</span>
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="#properties"
                className="flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-full font-medium text-lg hover:bg-primary hover:text-white transition-all duration-300"
              >
                <span>{hero.cta.secondary}</span>
                <ArrowLeft className="w-5 h-5" />
              </a>
            </div>

            {/* Trust Line */}
            <div data-reveal className="reveal flex flex-col sm:flex-row gap-6 text-muted text-base">
              {hero.trustLine.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="text-accent">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative Element - 40% */}
          <div className="hidden lg:block lg:col-span-2">
            <div className="relative w-full h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-[3rem] rotate-6 blur-2xl"></div>
              <div className="absolute inset-0 bg-gradient-to-tl from-accent/30 to-secondary/30 rounded-[3rem] -rotate-6"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef } from 'react';
import { Home, Building2, Building, LineChart, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Home,
  Building2,
  Building,
  LineChart
};

export const ServicesSection: React.FC = () => {
  const { services } = siteContent;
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
    <section id="services" ref={sectionRef} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="text-accent uppercase text-sm font-semibold tracking-wider mb-3">
            {services.overline}
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            {services.headline}
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.cards.map((card, index) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={index}
                data-reveal
                className="reveal bg-surface rounded-2xl p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <Icon className="w-14 h-14 text-accent mb-6" />
                <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                  {card.heading}
                </h3>
                <p className="text-lg text-muted leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

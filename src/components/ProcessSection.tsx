import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const ProcessSection: React.FC = () => {
  const { process } = siteContent;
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
    <section id="process" ref={sectionRef} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="text-accent uppercase text-sm font-semibold tracking-wider mb-3">
            {process.overline}
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            {process.headline}
          </h2>
        </div>

        {/* Process Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.steps.map((step, index) => (
            <div
              key={index}
              data-reveal
              className="reveal relative"
            >
              {/* Connector Line (hidden on mobile, shown between cards on desktop) */}
              {index < process.steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 right-0 w-full h-0.5 bg-border transform translate-x-1/2 -z-10"></div>
              )}

              <div className="bg-surface rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300 h-full">
                {/* Number Badge */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6">
                  <span className="font-heading text-2xl font-bold text-accent">{step.number}</span>
                </div>

                <h3 className="font-heading text-xl md:text-2xl font-bold text-primary mb-4">
                  {step.title}
                </h3>
                <p className="text-base md:text-lg text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

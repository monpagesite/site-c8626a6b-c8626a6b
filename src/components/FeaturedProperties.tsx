import React, { useEffect, useRef } from 'react';
import { MapPin, ArrowLeft } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FeaturedProperties: React.FC = () => {
  const { featuredProperties } = siteContent;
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
    <section id="properties" ref={sectionRef} className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="text-accent uppercase text-sm font-semibold tracking-wider mb-3">
            {featuredProperties.overline}
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            {featuredProperties.headline}
          </h2>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.properties.map((property, index) => (
            <div
              key={index}
              data-reveal
              className="reveal bg-background rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-accent text-white px-4 py-2 rounded-full font-bold">
                  {property.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="font-heading text-2xl font-bold text-primary mb-3">
                  {property.title}
                </h3>
                <div className="flex items-center gap-2 text-muted mb-6">
                  <MapPin className="w-4 h-4" />
                  <span>{property.location}</span>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {property.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-text">
                      <span className="text-accent">•</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <button className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-secondary transition-colors duration-300">
                  <span>تفصیلات دیکھیں</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

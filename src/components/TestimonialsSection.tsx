import React, { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = siteContent;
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
    <section id="testimonials" ref={sectionRef} className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="text-accent uppercase text-sm font-semibold tracking-wider mb-3">
            {testimonials.overline}
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            {testimonials.headline}
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.reviews.map((review, index) => (
            <div
              key={index}
              data-reveal
              className="reveal bg-background rounded-2xl p-8 md:p-10 hover:shadow-xl transition-shadow duration-300 relative"
            >
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-accent/20 mb-6" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-lg md:text-xl text-text leading-relaxed mb-8">
                "{review.quote}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-6">
                <div className="font-heading text-xl font-bold text-primary mb-1">
                  {review.author}
                </div>
                <div className="text-muted">
                  {review.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

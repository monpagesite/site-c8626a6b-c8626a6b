import React, { useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Phone,
  Mail,
  MapPin
};

export const ContactSection: React.FC = () => {
  const { contact } = siteContent;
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
    <section id="contact" ref={sectionRef} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="text-accent uppercase text-sm font-semibold tracking-wider mb-3">
            {contact.overline}
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            {contact.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contact.info.map((item, index) => {
              const Icon = iconMap[item.icon];
              const content = (
                <div
                  data-reveal
                  className="reveal flex items-start gap-6 bg-surface rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-muted mb-2">{item.label}</div>
                    <div className="text-xl font-bold text-primary">{item.value}</div>
                  </div>
                </div>
              );

              return item.link ? (
                <a key={index} href={item.link}>
                  {content}
                </a>
              ) : (
                <div key={index}>{content}</div>
              );
            })}
          </div>

          {/* Office Locations */}
          <div className="space-y-6">
            {contact.offices.map((office, index) => (
              <div
                key={index}
                data-reveal
                className="reveal bg-surface rounded-2xl p-8 border-2 border-border hover:border-accent transition-colors duration-300"
              >
                <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                  {office.city}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-text">
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-text">
                    <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                    <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="hover:text-accent transition-colors">
                      {office.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

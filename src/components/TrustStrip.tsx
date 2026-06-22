import React, { useEffect, useRef, useState } from 'react';
import { Award, Users, TrendingUp, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Award,
  Users,
  TrendingUp
};

const CountUp: React.FC<{ end: number; duration: number; suffix?: string }> = ({ end, duration, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, end, duration]);

  useEffect(() => {
    const timer = setTimeout(() => setHasStarted(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return <span>{count}{suffix}</span>;
};

export const TrustStrip: React.FC = () => {
  const { trustStats } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {trustStats.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            const numericValue = parseInt(stat.number.replace(/\D/g, ''));
            const suffix = stat.number.replace(/[0-9]/g, '');

            return (
              <div
                key={index}
                className="flex flex-col items-center text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon className="w-12 h-12 text-accent mb-4" />
                <div className="font-heading text-5xl md:text-6xl font-bold text-accent mb-2">
                  {isVisible ? <CountUp end={numericValue} duration={1500} suffix={suffix} /> : '0' + suffix}
                </div>
                <div className="text-xl text-background">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'خدمات', href: '#services' },
    { label: 'جائیدادیں', href: '#properties' },
    { label: 'طریقہ کار', href: '#process' },
    { label: 'رائے', href: '#testimonials' },
    { label: 'رابطہ', href: '#contact' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-surface/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="text-2xl md:text-3xl font-bold text-primary font-heading">
              آشیانہ پراپرٹی
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-text hover:text-accent transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <a
            href="tel:+923001234567"
            className="hidden lg:flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-medium hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            <span>رابطہ کریں</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-primary"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-6 animate-fadeIn">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-text hover:text-accent transition-colors duration-200 font-medium py-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+923001234567"
                className="flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-medium mt-4"
              >
                <Phone className="w-4 h-4" />
                <span>رابطہ کریں</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

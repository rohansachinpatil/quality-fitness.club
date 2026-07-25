import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, Star, MapPin, ChevronRight, Dumbbell } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

interface NavbarProps {
  onOpenTrialModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTrialModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Why QFC', href: '#why-us' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Plans', href: '#plans' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Banner Bar for Google Reviews & Location */}
      <div id="qfc-top-bar" className="bg-[#181818] text-[#A8A8A8] text-xs py-1.5 px-4 border-b border-[#303030] hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#D4AF37] font-semibold">
              <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              {BUSINESS_INFO.rating} Rating on Google ({BUSINESS_INFO.reviewCount}+ Reviews)
            </span>
            <span className="text-[#303030]">|</span>
            <span className="flex items-center gap-1 text-[#F5F5F5]">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              Kasba Peth, Pune (Akshay Complex, 2nd Floor)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#A8A8A8] font-medium">Mon-Sat: {BUSINESS_INFO.hours.weekdays}</span>
            <a 
              href={`tel:${BUSINESS_INFO.rawPhone}`} 
              className="flex items-center gap-1.5 text-[#F5F5F5] hover:text-[#E63946] font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C1121F]" />
              {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#111111]/95 backdrop-blur-md shadow-2xl border-b border-[#303030] py-3 md:top-0' 
            : 'bg-gradient-to-b from-[#111111]/95 to-transparent py-4 md:top-[33px]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group shrink-0" id="qfc-logo">
            <img 
              src="/Images/logo.png" 
              alt="Quality Fitness Club (QFC) Official Logo" 
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-200"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="font-heading font-black text-base sm:text-xl tracking-tight text-[#F5F5F5] flex items-center gap-1 whitespace-nowrap">
                QUALITY <span className="text-[#C1121F]">FITNESS</span>
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-widest text-[#A8A8A8] uppercase font-semibold -mt-0.5 sm:-mt-1 whitespace-nowrap">
                CLUB • KASBA PETH, PUNE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#A8A8A8] hover:text-[#F5F5F5] transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C1121F] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Action Buttons (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=Hi%20QFC%20Pune%2C%20I%20want%20to%20know%20more%20about%20gym%20membership!`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
              id="qfc-nav-whatsapp"
            >
              <MessageSquare className="w-4 h-4 fill-emerald-400/20" />
              WhatsApp
            </a>

            <a
              href={`tel:${BUSINESS_INFO.rawPhone}`}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#232323] hover:bg-[#303030] text-[#F5F5F5] border border-[#303030] text-xs font-semibold transition-all"
              id="qfc-nav-call"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5F5F5]" />
              Call
            </a>

            <button
              onClick={onOpenTrialModal}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white text-xs font-bold shadow-lg transition-all active:scale-95"
              id="qfc-nav-trial"
            >
              Free Trial Pass
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#232323] border border-[#303030] text-[#A8A8A8] hover:text-white focus:outline-none transition-colors"
              aria-label="Toggle menu"
              id="qfc-mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#181818] border-b border-[#303030] px-4 py-6 mt-2 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-[#303030]">
              <span className="text-xs text-[#D4AF37] font-semibold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                4.3★ Rating (272+ Reviews)
              </span>
              <span className="text-xs text-[#A8A8A8]">Kasba Peth, Pune</span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg bg-[#232323] border border-[#303030] text-[#A8A8A8] hover:text-[#F5F5F5] text-sm font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 grid grid-cols-2 gap-2">
              <a
                href={`tel:${BUSINESS_INFO.rawPhone}`}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#232323] border border-[#303030] text-[#F5F5F5] text-xs font-semibold"
              >
                <Phone className="w-4 h-4 text-white" />
                Call Now
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=Hi%20QFC%20Pune%2C%20I%20want%20to%20know%20more%20about%20gym%20membership!`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrialModal();
              }}
              className="w-full py-3 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-sm shadow-lg text-center"
            >
              Book Free Trial Pass Today
            </button>
          </div>
        )}
      </header>
    </>
  );
};

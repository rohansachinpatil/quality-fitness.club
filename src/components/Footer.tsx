import React from 'react';
import { Star, Phone, MessageSquare, MapPin, Navigation, Dumbbell, ShieldCheck, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

interface FooterProps {
  onOpenTrialModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTrialModal }) => {
  return (
    <footer className="bg-[#111111] text-[#A8A8A8] border-t border-[#303030] pt-16 pb-24 sm:pb-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#303030]">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-3 group">
              <img 
                src="/Images/logo.png" 
                alt="Quality Fitness Club Official Logo" 
                className="w-12 h-12 object-contain drop-shadow-lg group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="font-heading font-black text-xl tracking-tight text-[#F5F5F5]">
                  QUALITY <span className="text-[#C1121F]">FITNESS</span>
                </span>
                <span className="text-[10px] tracking-widest text-[#A8A8A8] uppercase font-semibold -mt-1">
                  CLUB • KASBA PETH, PUNE
                </span>
              </div>
            </a>

            <p className="text-[#A8A8A8] leading-relaxed text-xs">
              Kasba Peth's premier fitness center equipped with modern strength machines, steam bath, Zumba, Yoga, personal trainers, and customized Indian diet plans.
            </p>

            {/* Google Rating Badge */}
            <div className="p-3 rounded-xl bg-[#181818] border border-[#303030] inline-flex items-center gap-3">
              <div className="flex text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                ))}
              </div>
              <div>
                <p className="text-[#F5F5F5] font-bold text-xs">{BUSINESS_INFO.rating} / 5.0 Google Rating</p>
                <p className="text-[10px] text-[#A8A8A8]">Based on {BUSINESS_INFO.reviewCount}+ Verified Member Reviews</p>
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading font-bold text-[#F5F5F5] text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#why-us" className="hover:text-[#E63946] transition-colors">Why Quality Fitness</a></li>
              <li><a href="#about" className="hover:text-[#E63946] transition-colors">About QFC Pune</a></li>
              <li><a href="#services" className="hover:text-[#E63946] transition-colors">Fitness Services</a></li>
              <li><a href="#plans" className="hover:text-[#E63946] transition-colors">Membership Plans</a></li>
              <li><a href="#gallery" className="hover:text-[#E63946] transition-colors">Gym Gallery</a></li>
              <li><a href="#reviews" className="hover:text-[#E63946] transition-colors">Google Reviews</a></li>
              <li><a href="#trainers" className="hover:text-[#E63946] transition-colors">Certified Trainers</a></li>
              <li><a href="#faq" className="hover:text-[#E63946] transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-[#F5F5F5] text-sm uppercase tracking-wider">Programs & Amenities</h4>
            <ul className="space-y-2">
              <li><span className="text-[#A8A8A8]">1-on-1 Personal Training</span></li>
              <li><span className="text-[#A8A8A8]">Heavy Weight Training & Power Rack</span></li>
              <li><span className="text-[#A8A8A8]">Zumba & Dance Fitness Batches</span></li>
              <li><span className="text-[#A8A8A8]">Yoga & Mindfulness Sessions</span></li>
              <li><span className="text-[#A8A8A8]">Luxury Steam Room & Hot Shower</span></li>
              <li><span className="text-[#A8A8A8]">Customized Indian Macro Diet Plans</span></li>
              <li><span className="text-[#A8A8A8]">Aerobics & Stamina Conditioning</span></li>
            </ul>
          </div>

          {/* Location & Contact Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-[#F5F5F5] text-sm uppercase tracking-wider">Contact & Location</h4>
            <div className="space-y-2.5 text-xs text-[#A8A8A8]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C1121F] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.rawPhone}`} className="hover:text-white font-bold">
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=Hi%20QFC%20Pune!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400"
                >
                  WhatsApp: +91 {BUSINESS_INFO.whatsappPhone}
                </a>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[#181818] border border-[#303030] hover:border-[#C1121F] text-[#F5F5F5] text-[11px] font-bold flex items-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5 text-[#D4AF37]" />
                Google Maps
              </a>
              <button
                onClick={onOpenTrialModal}
                className="px-3 py-1.5 rounded-lg bg-[#C1121F] hover:bg-[#E63946] text-white text-[11px] font-bold shadow-md cursor-pointer"
              >
                Get Free Pass
              </button>
            </div>
          </div>

        </div>

        {/* SEO Keywords Footer Strip */}
        <div className="py-6 border-b border-[#303030] text-[10px] text-[#A8A8A8] flex flex-wrap gap-x-3 gap-y-1 justify-center">
          <span>Best Gym in Kasba Peth Pune</span> •
          <span>Gym near Barne Road Kasba Peth</span> •
          <span>Personal Training Kasba Peth</span> •
          <span>Zumba Classes Pune</span> •
          <span>Yoga Classes Kasba Peth</span> •
          <span>Gym with Steam Room Pune</span> •
          <span>Weight Training Pune</span> •
          <span>Quality Fitness Club Pune Reviews</span>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A8A8A8]">
          <p>© {new Date().getFullYear()} Quality Fitness Club (QFC). All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-[#C1121F] fill-[#C1121F]" /> for Quality Fitness Club, Kasba Peth, Pune
          </p>
        </div>

      </div>
    </footer>
  );
};

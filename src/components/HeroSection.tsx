import React from 'react';
import { Star, Phone, MessageSquare, ChevronRight, ShieldCheck, Flame, Users, Sparkles, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';
import heroShowcaseImg from '/Images/unnamed (1).webp';

interface HeroSectionProps {
  onOpenTrialModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenTrialModal }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#111111]">
      
      {/* Background Cinematic Image Overlay - 70% black overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920"
          alt="Quality Fitness Club Kasba Peth Gym Floor"
          className="w-full h-full object-cover object-center opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Google Rating Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#232323] border border-[#303030]">
              <div className="flex items-center text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <span className="text-xs font-bold text-[#F5F5F5]">
                {BUSINESS_INFO.rating} Rating
              </span>
              <span className="text-xs text-[#A8A8A8]">
                ({BUSINESS_INFO.reviewCount}+ Google Reviews)
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping ml-1" />
            </div>

            {/* Headline */}
            <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-[#F5F5F5]">
              Transform Your Body. <br className="hidden sm:block" />
              <span className="text-gradient-red drop-shadow-sm">Transform Your Life.</span>
            </h1>

            {/* Subheading */}
            <p className="text-[#A8A8A8] text-base sm:text-lg md:text-xl font-normal max-w-2xl leading-relaxed">
              Join one of Kasba Peth's trusted fitness clubs with certified trainers, premium equipment, personalized workout plans, and an energetic workout environment.
            </p>

            {/* Primary Call-to-Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              
              {/* Join Today / Book Trial Button */}
              <button
                onClick={onOpenTrialModal}
                className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-base shadow-xl transition-all transform active:scale-95 group"
                id="qfc-hero-join-btn"
              >
                <span>Join Today</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Book Free Trial Secondary Button */}
              <button
                onClick={onOpenTrialModal}
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#232323] hover:bg-white hover:text-black text-[#F5F5F5] border border-[#303030] font-bold text-base transition-all active:scale-95"
                id="qfc-hero-trial-btn"
              >
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Book Free Trial</span>
              </button>

              {/* Call Now Button */}
              <a
                href={`tel:${BUSINESS_INFO.rawPhone}`}
                className="flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-[#232323] hover:bg-[#303030] text-[#F5F5F5] border border-[#303030] font-bold text-base transition-all"
                id="qfc-hero-call-btn"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Location Pill & Operating Hours */}
            <div className="pt-4 flex flex-wrap items-center gap-4 text-xs text-[#A8A8A8]">
              <div className="flex items-center gap-1.5 bg-[#232323] px-3 py-1.5 rounded-lg border border-[#303030]">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-[#F5F5F5]">Barne Tower, 2nd Floor, Kasba Peth, Pune</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#232323] px-3 py-1.5 rounded-lg border border-[#303030]">
                <Flame className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-[#F5F5F5]">Open Mon-Sat: 6 AM - 10 PM</span>
              </div>
            </div>

            {/* Quick Feature Badges */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-[#303030]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs font-medium text-[#F5F5F5]">Certified Trainers</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs font-medium text-[#F5F5F5]">Zumba & Yoga</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs font-medium text-[#F5F5F5]">Steam & Shower</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs font-medium text-[#F5F5F5]">Diet Guidance</span>
              </div>
            </div>

          </div>

          {/* Right Visual Floating Showcase Card */}
          <div className="lg:col-span-5 relative hidden sm:block">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Card */}
              <div className="bg-[#232323] rounded-3xl p-6 shadow-2xl relative z-10 border border-[#303030] overflow-hidden">
                
                {/* Official QFC Emblem Branding Header */}
                <div className="flex items-center gap-3 p-3 mb-4 rounded-2xl bg-[#181818] border border-[#303030]">
                  <img 
                    src="/Images/logo.png" 
                    alt="Official QFC Logo - Quality Fitness Club" 
                    className="w-14 h-14 object-contain drop-shadow-xl"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-heading font-black text-sm text-[#F5F5F5] uppercase tracking-wide">
                      Official QFC Emblem
                    </h3>
                    <p className="text-[11px] text-[#C1121F] font-bold tracking-wider uppercase">
                      #QFC • Stronger Everyday
                    </p>
                  </div>
                </div>

                <div className="relative h-64 rounded-2xl overflow-hidden mb-5">
                  <img
                    src={heroShowcaseImg}
                    alt="Quality Fitness Club Interior Equipment"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#C1121F] text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    Kasba Peth, Pune
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 bg-[#181818]/90 border border-[#303030] rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#A8A8A8] font-medium">Google Review Highlight</p>
                      <p className="text-xs font-bold text-[#F5F5F5] italic">"QFC is the best gym... Amazing environment ❤️"</p>
                    </div>
                    <div className="bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-bold px-2 py-1 rounded-lg">
                      5.0 ★
                    </div>
                  </div>
                </div>

                {/* Card Quick Metrics */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-[#181818] rounded-xl p-3 border border-[#303030]">
                    <p className="font-heading font-black text-xl text-[#F5F5F5]">272+</p>
                    <p className="text-[10px] text-[#A8A8A8] uppercase font-semibold">Google Reviews</p>
                  </div>
                  <div className="bg-[#181818] rounded-xl p-3 border border-[#303030]">
                    <p className="font-heading font-black text-xl text-[#D4AF37]">4.3★</p>
                    <p className="text-[10px] text-[#A8A8A8] uppercase font-semibold">Verified Rating</p>
                  </div>
                  <div className="bg-[#181818] rounded-xl p-3 border border-[#303030]">
                    <p className="font-heading font-black text-xl text-[#F5F5F5]">1000+</p>
                    <p className="text-[10px] text-[#A8A8A8] uppercase font-semibold">Happy Lifters</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

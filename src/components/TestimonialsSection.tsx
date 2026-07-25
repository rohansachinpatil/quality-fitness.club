import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { REVIEWS, BUSINESS_INFO } from '../data/gymData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  return (
    <section id="reviews" className="py-20 bg-[#111111] relative overflow-hidden border-t border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            ⭐ 4.3★ Rating on Google ({BUSINESS_INFO.reviewCount}+ Reviews)
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-tight">
            What Members Say <span className="text-gradient-gold">About QFC Pune</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            Real feedback from local Kasba Peth fitness enthusiasts, students, working professionals, and weight-loss champions.
          </p>
        </div>

        {/* Featured Google Highlight Pills Grid */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          <span className="px-3.5 py-1.5 rounded-full bg-[#232323] border border-[#303030] text-[#A8A8A8] text-xs font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            "QFC is the best gym... Amazing environment ❤️"
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#232323] border border-[#303030] text-[#A8A8A8] text-xs font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            "Supportive trainers who pay attention"
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#232323] border border-[#303030] text-[#A8A8A8] text-xs font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            "Modern and well-maintained equipment"
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#232323] border border-[#303030] text-[#A8A8A8] text-xs font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            "Knowledgeable trainers & customized plans"
          </span>
        </div>

        {/* Auto-Slide Review Spotlight Card */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-[#232323] rounded-3xl p-8 sm:p-12 border border-[#303030] shadow-2xl relative">
            
            <Quote className="w-12 h-12 text-[#D4AF37]/20 absolute top-6 right-8" />

            <div className="flex items-center gap-1 text-[#D4AF37] mb-6">
              {[...Array(REVIEWS[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
              ))}
            </div>

            <p className="text-[#F5F5F5] text-lg sm:text-xl font-medium leading-relaxed italic mb-8">
              "{REVIEWS[currentIndex].reviewText}"
            </p>

            <div className="flex items-center justify-between border-t border-[#303030] pt-6">
              <div className="flex items-center gap-3">
                <img
                  src={REVIEWS[currentIndex].avatar}
                  alt={REVIEWS[currentIndex].author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF37]"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-heading font-bold text-[#F5F5F5] text-base">
                    {REVIEWS[currentIndex].author}
                  </h4>
                  <p className="text-xs text-[#A8A8A8] flex items-center gap-1">
                    <span className="text-[#D4AF37] font-semibold">{REVIEWS[currentIndex].badge}</span> • {REVIEWS[currentIndex].relativeTime}
                  </p>
                </div>
              </div>

              {/* Slide Nav Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-xl bg-[#181818] hover:bg-[#303030] text-[#F5F5F5] border border-[#303030] flex items-center justify-center transition-colors"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-xl bg-[#181818] hover:bg-[#303030] text-[#F5F5F5] border border-[#303030] flex items-center justify-center transition-colors"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  currentIndex === idx ? 'w-8 bg-[#C1121F]' : 'bg-[#303030] hover:bg-[#A8A8A8]'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

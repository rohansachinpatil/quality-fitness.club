import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Navigation, Sparkles, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

interface FloatingActionsProps {
  onOpenTrialModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenTrialModal }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating WhatsApp Action Button (Bottom Right Desktop & Mobile) */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-[#181818] text-[#A8A8A8] hover:text-white border border-[#303030] shadow-xl flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        <a
          href={`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=Hi%20QFC%20Pune%2C%20I%20want%20to%20know%20more%20about%20membership%20and%20trial%20passes!`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-2xl transition-all hover:scale-105 relative"
          id="qfc-floating-whatsapp"
        >
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#D4AF37] animate-ping" />
          <MessageSquare className="w-5 h-5 fill-white/20" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
      </div>

      {/* Mobile Bottom Fixed Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#111111]/95 backdrop-blur-xl border-t border-[#303030] p-2 sm:hidden grid grid-cols-4 gap-1.5 shadow-2xl">
        <a
          href={`tel:${BUSINESS_INFO.rawPhone}`}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-[#181818] border border-[#303030] text-[#F5F5F5] text-[10px] font-bold active:scale-95"
        >
          <Phone className="w-4 h-4 text-[#E63946] mb-0.5" />
          <span>Call Now</span>
        </a>

        <a
          href={`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=Hi%20QFC%20Pune%2C%20I%20want%20to%20book%20a%20free%20trial!`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold active:scale-95"
        >
          <MessageSquare className="w-4 h-4 mb-0.5" />
          <span>WhatsApp</span>
        </a>

        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-[#181818] border border-[#303030] text-[#F5F5F5] text-[10px] font-bold active:scale-95"
        >
          <Navigation className="w-4 h-4 text-[#D4AF37] mb-0.5" />
          <span>Directions</span>
        </a>

        <button
          onClick={onOpenTrialModal}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-[#C1121F] text-white text-[10px] font-black active:scale-95 shadow-md cursor-pointer"
        >
          <Sparkles className="w-4 h-4 mb-0.5 text-[#D4AF37]" />
          <span>Free Trial</span>
        </button>
      </div>
    </>
  );
};

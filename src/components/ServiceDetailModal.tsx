import React from 'react';
import { X, CheckCircle2, Calendar, Sparkles, MessageSquare, Phone } from 'lucide-react';
import { ServiceItem } from '../types';
import { BUSINESS_INFO } from '../data/gymData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenTrialModal: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose, onOpenTrialModal }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#181818] border border-[#303030] rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
        
        {/* Header Image */}
        <div className="relative h-56 sm:h-64 w-full">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#111111]/80 text-[#A8A8A8] hover:text-white border border-[#303030] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="px-3 py-1 rounded-full bg-[#C1121F] text-white font-bold text-[10px] uppercase tracking-wider">
              QFC Facility & Program
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-[#F5F5F5] mt-1">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            {service.description}
          </p>

          {/* Schedule Badge */}
          <div className="bg-[#111111] rounded-2xl p-4 border border-[#303030] flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <div>
              <p className="text-xs text-[#A8A8A8] font-semibold uppercase">Operating & Class Schedule</p>
              <p className="text-sm font-bold text-[#F5F5F5]">{service.schedule}</p>
            </div>
          </div>

          {/* Key Benefits */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              Program Highlights & Member Benefits
            </h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {service.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-2.5 bg-[#111111] p-3 rounded-xl border border-[#303030]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-[#F5F5F5] font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="pt-4 border-t border-[#303030] flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => {
                onClose();
                onOpenTrialModal();
              }}
              className="w-full sm:flex-1 py-3.5 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-sm shadow-lg text-center cursor-pointer"
            >
              Book Trial Pass for {service.title}
            </button>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=Hi%20QFC%20Pune%2C%20I%20am%20interested%20in%20${encodeURIComponent(service.title)}!`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Inquire on WhatsApp
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};

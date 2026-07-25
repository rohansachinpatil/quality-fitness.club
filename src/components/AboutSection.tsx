import React, { useState } from 'react';
import { CheckCircle2, Dumbbell, Sparkles, ChevronRight, Phone } from 'lucide-react';
import { AUDIENCE_GROUPS, BUSINESS_INFO } from '../data/gymData';

interface AboutSectionProps {
  onOpenTrialModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenTrialModal }) => {
  const [activeTab, setActiveTab] = useState(AUDIENCE_GROUPS[0].id);

  const selectedAudience = AUDIENCE_GROUPS.find(g => g.id === activeTab) || AUDIENCE_GROUPS[0];

  return (
    <section id="about" className="py-20 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#232323] border border-[#303030]">
            <img 
              src="/Images/logo.png" 
              alt="Official QFC Logo" 
              className="w-6 h-6 object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              About Quality Fitness Club (QFC)
            </span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-tight">
            A Gym Built for <span className="text-gradient-red">Every Body & Goal</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            Located on the 2nd Floor of Barne Tower in Kasba Peth, QFC is engineered to deliver a welcoming, hygienic, and highly structured environment no matter where you are starting from.
          </p>
        </div>

        {/* Persona Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {AUDIENCE_GROUPS.map((group) => (
            <button
              key={group.id}
              onClick={() => setActiveTab(group.id)}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 border ${
                activeTab === group.id
                  ? 'bg-[#C1121F] text-white border-[#C1121F] shadow-lg'
                  : 'bg-[#232323] text-[#A8A8A8] border-[#303030] hover:text-white hover:bg-[#303030]'
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>

        {/* Dynamic Display Card */}
        <div className="bg-[#232323] rounded-3xl border border-[#303030] overflow-hidden grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10 shadow-2xl">
          
          {/* Image Side */}
          <div className="lg:col-span-5 relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden group">
            <img
              src={selectedAudience.image}
              alt={selectedAudience.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="px-3 py-1 rounded-full bg-[#C1121F] text-white font-black text-[11px] uppercase tracking-wider shadow-md">
                {selectedAudience.badge}
              </span>
              <h4 className="text-xl font-heading font-black text-white mt-2">
                QFC for {selectedAudience.title}
              </h4>
            </div>
          </div>

          {/* Copy Side */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                Tailored Program Highlights
              </div>
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#F5F5F5]">
                How We Help {selectedAudience.title} Succeed
              </h3>
            </div>

            <p className="text-[#A8A8A8] text-base leading-relaxed">
              {selectedAudience.description}
            </p>

            {/* Benefit Checkmarks */}
            <div className="space-y-3 pt-2">
              {selectedAudience.benefits.map((b, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#C1121F]/20 flex items-center justify-center shrink-0 border border-[#C1121F]/40">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C1121F]" />
                  </div>
                  <span className="text-[#F5F5F5] text-sm font-medium">{b}</span>
                </div>
              ))}
            </div>

            {/* Call To Action */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenTrialModal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                <span>Book Free Trial Session</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${BUSINESS_INFO.rawPhone}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#181818] border border-[#303030] text-[#F5F5F5] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call Gym Desk</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

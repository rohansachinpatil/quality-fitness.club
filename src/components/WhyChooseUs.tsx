import React from 'react';
import { Dumbbell, Award, FileCheck, Bath, Salad, Users, Star, ArrowRight } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/gymData';

interface WhyChooseUsProps {
  onOpenTrialModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenTrialModal }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dumbbell': return <Dumbbell className="w-6 h-6 text-white group-hover:text-[#E63946] transition-colors" />;
      case 'Award': return <Award className="w-6 h-6 text-[#D4AF37]" />;
      case 'FileCheck': return <FileCheck className="w-6 h-6 text-white group-hover:text-[#E63946] transition-colors" />;
      case 'ShowerHead': return <Bath className="w-6 h-6 text-white group-hover:text-[#E63946] transition-colors" />;
      case 'Salad': return <Salad className="w-6 h-6 text-white group-hover:text-[#E63946] transition-colors" />;
      case 'Users': return <Users className="w-6 h-6 text-white group-hover:text-[#E63946] transition-colors" />;
      case 'Star': return <Star className="w-6 h-6 text-[#D4AF37] fill-[#D4AF37]/20" />;
      default: return <Dumbbell className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-[#181818] relative overflow-hidden border-y border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            Kasba Peth's Premier Fitness Destination
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-tight">
            Why Choose <span className="text-gradient-red">Quality Fitness Club</span>?
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            We combine high-performance fitness technology with certified coaching and an encouraging atmosphere built for real results.
          </p>
        </div>

        {/* 7 Key USPs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={item.id}
              className={`bg-[#232323] p-6 rounded-2xl border border-[#303030] hover:border-[#C1121F] transition-all duration-300 hover:-translate-y-1.5 group flex flex-col justify-between ${
                index === 6 ? 'md:col-span-2 lg:col-span-3 border-[#D4AF37]/40' : ''
              }`}
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#303030] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {getIcon(item.icon)}
                </div>
                <h3 className="font-heading font-bold text-xl text-[#F5F5F5] mb-2 group-hover:text-[#E63946] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#A8A8A8] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {index === 6 && (
                <div className="mt-6 pt-4 border-t border-[#303030] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black text-[#D4AF37] font-heading">4.3★</span>
                    <span className="text-xs text-[#A8A8A8]">Verified Rating on Google Maps</span>
                  </div>
                  <button
                    onClick={onOpenTrialModal}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-xs transition-all shadow-md"
                  >
                    <span>Experience QFC Today</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

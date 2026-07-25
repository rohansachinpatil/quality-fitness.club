import React, { useState } from 'react';
import { 
  UserCheck, Dumbbell, Flame, Music, Sparkles, HeartPulse, 
  Apple, Wind, Bath, ClipboardList, ArrowRight, CheckCircle2 
} from 'lucide-react';
import { SERVICES } from '../data/gymData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenTrialModal: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onOpenTrialModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services (10)' },
    { id: 'strength', label: 'Strength & Weights' },
    { id: 'cardio', label: 'Cardio & Zumba' },
    { id: 'wellness', label: 'Yoga & Steam' },
    { id: 'personal', label: 'Personal Coaching' },
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-[#D4AF37]" />;
      case 'Dumbbell': return <Dumbbell className="w-6 h-6 text-white" />;
      case 'Flame': return <Flame className="w-6 h-6 text-white" />;
      case 'Music': return <Music className="w-6 h-6 text-white" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6 text-white" />;
      case 'Apple': return <Apple className="w-6 h-6 text-white" />;
      case 'Wind': return <Wind className="w-6 h-6 text-white" />;
      case 'Bath': return <Bath className="w-6 h-6 text-white" />;
      case 'ClipboardList': return <ClipboardList className="w-6 h-6 text-white" />;
      default: return <Dumbbell className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#181818] relative border-t border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            Premium Facilities & Programs
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-tight">
            Our World-Class <span className="text-gradient-red">Fitness Services</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            From heavy strength conditioning to high-energy Zumba, peaceful Yoga, steam bath relaxation, and customized Indian diet plans.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                activeCategory === cat.id
                  ? 'bg-[#C1121F] text-white border-[#C1121F] shadow-md'
                  : 'bg-[#232323] text-[#A8A8A8] border-[#303030] hover:text-white hover:border-[#303030]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-[#232323] rounded-2xl border border-[#303030] overflow-hidden hover:border-[#C1121F] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              {/* Card Image Banner */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />
                
                {service.popular && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#D4AF37] text-black text-[10px] font-black uppercase tracking-wider shadow-md">
                    Popular Choice
                  </span>
                )}

                <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#181818] border border-[#303030] flex items-center justify-center shadow-md">
                    {renderIcon(service.iconName)}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#F5F5F5] group-hover:text-[#E63946] transition-colors">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-[#A8A8A8] text-xs sm:text-sm leading-relaxed line-clamp-3">
                  {service.description}
                </p>

                {/* Key Teaser Benefit */}
                <div className="pt-2 border-t border-[#303030] space-y-1.5">
                  {service.benefits.slice(0, 2).map((b, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C1121F] shrink-0" />
                      <span className="text-xs text-[#A8A8A8] truncate">{b}</span>
                    </div>
                  ))}
                </div>

                {/* Card Action Buttons */}
                <div className="pt-3 flex items-center gap-2">
                  <button
                    onClick={() => onSelectService(service)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#181818] hover:bg-[#303030] text-[#F5F5F5] border border-[#303030] text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={onOpenTrialModal}
                    className="py-2.5 px-3 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white text-xs font-bold transition-all"
                  >
                    Free Trial
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

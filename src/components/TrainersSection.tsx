import React from 'react';
import { Award, CheckCircle2, MessageSquare, Phone, Sparkles } from 'lucide-react';
import { TRAINERS, BUSINESS_INFO } from '../data/gymData';

interface TrainersSectionProps {
  onOpenTrialModal: () => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ onOpenTrialModal }) => {
  return (
    <section id="trainers" className="py-20 bg-[#181818] relative border-t border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            Certified Fitness Coaches
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-tight">
            Meet Our <span className="text-gradient-red">Expert Fitness Trainers</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            Our certified coaches pay close attention, correct your lifting form, build customized diet charts, and ensure you achieve your personal fitness goals safely.
          </p>
        </div>

        {/* Trainer Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRAINERS.map((trainer) => (
            <div
              key={trainer.id}
              className="bg-[#232323] rounded-3xl border border-[#303030] overflow-hidden hover:border-[#C1121F] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              {/* Photo Header */}
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src={trainer.photoUrl}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#C1121F] text-white font-bold text-[10px] uppercase tracking-wider shadow-md">
                  {trainer.experience}
                </span>

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-heading font-black text-2xl text-[#F5F5F5]">
                    {trainer.name}
                  </h3>
                  <p className="text-xs text-[#E63946] font-bold mt-0.5">{trainer.role}</p>
                </div>
              </div>

              {/* Details Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                
                <div className="space-y-3">
                  <div>
                    <p className="text-[11px] text-[#A8A8A8] uppercase font-semibold">Specialization</p>
                    <p className="text-xs text-[#F5F5F5] font-bold">{trainer.specialization}</p>
                  </div>

                  <div>
                    <p className="text-[11px] text-[#A8A8A8] uppercase font-semibold mb-1.5">Certifications</p>
                    <div className="space-y-1">
                      {trainer.certifications.map((cert, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Award className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          <span className="text-xs text-[#A8A8A8]">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs italic text-[#A8A8A8] bg-[#111111] p-3 rounded-xl border border-[#303030]">
                    "{trainer.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#303030] flex items-center gap-2">
                  <button
                    onClick={onOpenTrialModal}
                    className="flex-1 py-2.5 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-xs shadow-md"
                  >
                    Book Trainer Pass
                  </button>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=Hi%20QFC%20Pune%2C%20I%20would%20like%20a%20personal%20consultation%20with%20${encodeURIComponent(trainer.name)}!`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

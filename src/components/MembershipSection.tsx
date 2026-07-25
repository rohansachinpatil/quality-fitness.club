import React, { useState } from 'react';
import { Check, Star, Sparkles, ArrowRight, ShieldCheck, X } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/gymData';

interface MembershipSectionProps {
  onOpenTrialModal: () => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onOpenTrialModal }) => {
  const [billingCycle, setBillingCycle] = useState<'quarterly' | 'monthly' | 'annual'>('quarterly');
  const [showComparisonModal, setShowComparisonModal] = useState(false);

  const featureMatrix = [
    { feature: "Full Gym Floor Access (Weights & Cardio)", starter: true, popular: true, elite: true },
    { feature: "General Floor Trainer Assistance", starter: true, popular: true, elite: true },
    { feature: "Shower & Locker Room Access", starter: true, popular: true, elite: true },
    { feature: "Personalized Workout Blueprint", starter: false, popular: true, elite: true },
    { feature: "Indian Macro Diet Chart Guidance", starter: false, popular: true, elite: true },
    { feature: "Unlimited Zumba & Yoga Batches", starter: false, popular: true, elite: true },
    { feature: "Steam Room Access", starter: "1 Session", popular: "Weekly", elite: "Unlimited" },
    { feature: "Dedicated 1-on-1 Personal Trainer", starter: false, starterNote: "Add-on", popular: false, elite: "1st Month Free" },
    { feature: "Membership Freeze / Pause Allowance", starter: false, popular: "14 Days", elite: "30 Days" },
    { feature: "Free QFC Merchandise & Shaker", starter: false, popular: "Shaker", elite: "Gym Bag & Shaker" },
  ];

  return (
    <section id="plans" className="py-20 bg-[#111111] relative overflow-hidden border-t border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            Transparent Pricing • No Hidden Fees
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-tight">
            Select Your <span className="text-gradient-red">Membership Plan</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            Invest in your long-term health with Kasba Peth's top-rated fitness club. All memberships include certified trainer guidance and facility access.
          </p>
        </div>

        {/* Duration Switcher */}
        <div className="flex items-center justify-center mb-12">
          <div className="bg-[#181818] p-1.5 rounded-2xl border border-[#303030] flex items-center gap-1 shadow-inner">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-[#C1121F] text-white shadow-md'
                  : 'text-[#A8A8A8] hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('quarterly')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all relative ${
                billingCycle === 'quarterly'
                  ? 'bg-[#C1121F] text-white shadow-md'
                  : 'text-[#A8A8A8] hover:text-white'
              }`}
            >
              Quarterly (3 Months)
              <span className="absolute -top-2.5 -right-2 bg-[#D4AF37] text-black text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                Save 30%
              </span>
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                billingCycle === 'annual'
                  ? 'bg-[#C1121F] text-white shadow-md'
                  : 'text-[#A8A8A8] hover:text-white'
              }`}
            >
              Annual (1 Year)
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch mb-12">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price = billingCycle === 'monthly'
              ? plan.monthlyPrice
              : billingCycle === 'quarterly'
                ? plan.quarterlyPrice
                : plan.annualPrice;

            const durationText = billingCycle === 'monthly' ? '/ month' : billingCycle === 'quarterly' ? '/ 3 months' : '/ year';

            return (
              <div
                key={plan.id}
                className={`bg-[#232323] rounded-3xl p-6 sm:p-8 border flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-1.5 ${
                  plan.popular
                    ? 'border-[#C1121F] shadow-2xl ring-1 ring-[#C1121F]/50'
                    : 'border-[#303030] hover:border-[#C1121F]/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#C1121F] text-white font-black text-[10px] uppercase tracking-widest shadow-lg flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-start mb-4 pt-2">
                    <div>
                      <h3 className="font-heading font-black text-2xl text-[#F5F5F5]">
                        {plan.name}
                      </h3>
                      <p className="text-[#A8A8A8] text-xs mt-0.5">{plan.tagline}</p>
                    </div>
                    {plan.savingsBadge && (
                      <span className="px-2.5 py-1 rounded-md bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 font-bold text-[10px] uppercase">
                        {plan.savingsBadge}
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="my-6 pb-6 border-b border-[#303030]">
                    <div className="flex items-baseline gap-1">
                      <span className="text-[#A8A8A8] font-bold text-xl">₹</span>
                      <span className="font-heading font-black text-4xl sm:text-5xl text-[#F5F5F5]">
                        {price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[#A8A8A8] text-xs font-semibold">{durationText}</span>
                    </div>
                    <p className="text-[11px] text-[#A8A8A8] mt-2">
                      Recommended for: <strong className="text-[#F5F5F5]">{plan.recommendedFor}</strong>
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F5F5F5]">Included Perks:</p>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-[#C1121F]/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-[#C1121F]" />
                        </div>
                        <span className="text-[#A8A8A8] text-xs sm:text-sm font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTAs */}
                <div className="space-y-2.5 pt-4 border-t border-[#303030]">
                  <button
                    onClick={onOpenTrialModal}
                    className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md ${
                      plan.popular
                        ? 'bg-[#C1121F] hover:bg-[#E63946] text-white shadow-lg'
                        : 'bg-[#181818] hover:bg-[#303030] border border-[#303030] text-[#F5F5F5]'
                    }`}
                  >
                    Join {plan.name} Now
                  </button>

                  <button
                    onClick={onOpenTrialModal}
                    className="w-full py-2.5 rounded-xl bg-transparent hover:bg-[#181818] text-[#A8A8A8] hover:text-[#F5F5F5] text-xs font-bold transition-colors"
                  >
                    Book Free Trial First
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Compare All Plans Button */}
        <div className="text-center">
          <button
            onClick={() => setShowComparisonModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#232323] border border-[#303030] hover:border-[#C1121F] text-[#F5F5F5] hover:text-white text-xs sm:text-sm font-bold transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>Compare All Plan Features & Benefits Matrix</span>
          </button>
        </div>

      </div>

      {/* Feature Comparison Modal */}
      {showComparisonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-[#181818] border border-[#303030] rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            
            <div className="p-6 bg-[#111111] border-b border-[#303030] flex items-center justify-between">
              <div>
                <h3 className="text-xl font-heading font-black text-[#F5F5F5]">Full Feature Comparison Matrix</h3>
                <p className="text-xs text-[#A8A8A8]">Detailed breakdown of perks across Starter, Most Popular, and Elite packages</p>
              </div>
              <button
                onClick={() => setShowComparisonModal(false)}
                className="w-8 h-8 rounded-full bg-[#232323] text-[#A8A8A8] hover:text-white flex items-center justify-center border border-[#303030]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#303030] text-[#A8A8A8] uppercase">
                    <th className="py-3 px-2">Feature / Benefit</th>
                    <th className="py-3 px-2 text-center">Starter</th>
                    <th className="py-3 px-2 text-center text-[#E63946]">Most Popular</th>
                    <th className="py-3 px-2 text-center text-[#D4AF37]">Elite</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#303030]">
                  {featureMatrix.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#232323]">
                      <td className="py-3 px-2 font-medium text-[#F5F5F5]">{row.feature}</td>
                      
                      <td className="py-3 px-2 text-center">
                        {typeof row.starter === 'boolean' ? (
                          row.starter ? <Check className="w-4 h-4 text-[#F5F5F5] mx-auto" /> : <span className="text-[#303030]">-</span>
                        ) : (
                          <span className="text-[#A8A8A8] font-semibold">{row.starter}</span>
                        )}
                      </td>

                      <td className="py-3 px-2 text-center bg-[#C1121F]/10">
                        {typeof row.popular === 'boolean' ? (
                          row.popular ? <Check className="w-4 h-4 text-[#E63946] mx-auto" /> : <span className="text-[#303030]">-</span>
                        ) : (
                          <span className="text-[#E63946] font-bold">{row.popular}</span>
                        )}
                      </td>

                      <td className="py-3 px-2 text-center bg-[#D4AF37]/10">
                        {typeof row.elite === 'boolean' ? (
                          row.elite ? <Check className="w-4 h-4 text-[#D4AF37] mx-auto" /> : <span className="text-[#303030]">-</span>
                        ) : (
                          <span className="text-[#D4AF37] font-bold">{row.elite}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => {
                    setShowComparisonModal(false);
                    onOpenTrialModal();
                  }}
                  className="px-6 py-3 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-xs shadow-md"
                >
                  Book Free Trial Session
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

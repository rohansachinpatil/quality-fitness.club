import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, MessageSquare, Phone, Send, Dumbbell } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TrialModal: React.FC<TrialModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('General Fitness');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const message = `Hi QFC Pune! I want to claim my FREE 1-Day Gym Trial Pass:%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AFitness Goal: ${encodeURIComponent(goal)}`;

    window.open(`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=${message}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#181818] border border-[#303030] rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#111111] text-[#A8A8A8] hover:text-white border border-[#303030] flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-3 pt-2">
          <div className="flex justify-center">
            <img 
              src="/Images/logo.png" 
              alt="Official QFC Logo" 
              className="w-16 h-16 object-contain drop-shadow-xl"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            100% Free • No Commitment
          </div>
          <h3 className="font-heading font-black text-2xl text-[#F5F5F5]">
            Claim Your Free 1-Day QFC Gym Pass
          </h3>
          <p className="text-xs text-[#A8A8A8]">
            Experience our modern equipment, certified trainers, and energetic environment at Akshay Complex, Kasba Peth.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleBooking} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#A8A8A8] uppercase mb-1">
              Your Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rahul Shinde"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#111111] text-[#F5F5F5] border border-[#303030] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#C1121F]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#A8A8A8] uppercase mb-1">
              WhatsApp Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. 9822000000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-[#111111] text-[#F5F5F5] border border-[#303030] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#C1121F]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#A8A8A8] uppercase mb-1">
              Primary Focus / Goal
            </label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full bg-[#111111] text-[#F5F5F5] border border-[#303030] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#C1121F]"
            >
              <option value="Weight Loss">Weight Loss / Fat Loss</option>
              <option value="Muscle Building">Muscle Building & Strength</option>
              <option value="Zumba & Dance">Zumba & Group Fitness</option>
              <option value="Yoga & Peace">Yoga & Mobility</option>
              <option value="General Fitness">General Fitness & Health</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-white/20" />
            <span>Confirm & Get WhatsApp Trial Pass</span>
          </button>
        </form>

        {/* Quick Phone Call Fallback */}
        <div className="pt-2 text-center border-t border-[#303030]">
          <span className="text-[11px] text-[#A8A8A8]">Prefer calling directly?</span>
          <a
            href={`tel:${BUSINESS_INFO.rawPhone}`}
            className="block text-xs font-bold text-[#E63946] hover:underline mt-0.5"
          >
            Call Desk: {BUSINESS_INFO.phone}
          </a>
        </div>

      </div>
    </div>
  );
};

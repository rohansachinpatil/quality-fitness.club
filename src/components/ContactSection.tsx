import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, MessageSquare, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';
import { LocationMap } from './LocationMap';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: 'Weight Loss',
    preferredTime: 'Morning (6 AM - 10 AM)',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Build WhatsApp message for instant direct routing
    const text = `Hi QFC Pune! New Inquiry from Website:%0AName: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0AGoal: ${encodeURIComponent(formData.goal)}%0APreferred Time: ${encodeURIComponent(formData.preferredTime)}%0AMessage: ${encodeURIComponent(formData.message || 'I want to book a free trial pass.')}`;

    setSubmitted(true);
    setTimeout(() => {
      window.open(`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=${text}`, '_blank');
    }, 600);
  };

  return (
    <section id="contact" className="py-20 bg-[#181818] relative border-t border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            Visit Us or Get in Touch
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-tight">
            Contact <span className="text-gradient-red">Quality Fitness Club</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            Conveniently situated at Barne Tower in Kasba Peth, Pune. Drop by for a tour or send us an inquiry below!
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details & Info Cards Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="bg-[#232323] p-6 rounded-2xl border border-[#303030] space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#C1121F]/20 border border-[#C1121F]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-[#C1121F]" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-[#F5F5F5]">Gym Address</h3>
                  <p className="text-xs text-[#A8A8A8] leading-relaxed mt-1">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="text-[11px] text-[#D4AF37] font-semibold mt-1">
                    Landmark: Near Barne Road, Kasba Peth
                  </p>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#C1121F]/20 hover:bg-[#C1121F] text-white border border-[#C1121F]/30 font-bold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>

            {/* Contact Phone & WhatsApp */}
            <div className="bg-[#232323] p-6 rounded-2xl border border-[#303030] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#A8A8A8] uppercase font-semibold">Call Desk</p>
                    <a href={`tel:${BUSINESS_INFO.rawPhone}`} className="text-base font-bold text-[#F5F5F5] hover:text-[#E63946] transition-colors">
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>

                <a
                  href={`tel:${BUSINESS_INFO.rawPhone}`}
                  className="px-4 py-2 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-xs"
                >
                  Call Now
                </a>
              </div>

              <div className="pt-3 border-t border-[#303030] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#A8A8A8] uppercase font-semibold">Instant Chat</p>
                    <p className="text-xs font-bold text-[#F5F5F5]">WhatsApp QFC Desk</p>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=Hi%20QFC%20Pune%2C%20I%20want%20to%20book%20a%20free%20trial!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-[#232323] p-6 rounded-2xl border border-[#303030] space-y-3">
              <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-sm">
                <Clock className="w-4 h-4" />
                <span>Operating Gym Timings</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#303030]">
                  <span className="text-[#A8A8A8]">Monday – Saturday</span>
                  <span className="text-[#F5F5F5] font-bold">{BUSINESS_INFO.hours.weekdays}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#A8A8A8]">Sunday</span>
                  <span className="text-[#D4AF37] font-bold">{BUSINESS_INFO.hours.sunday}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Interactive Inquiry Form Column */}
          <div className="lg:col-span-7 bg-[#232323] p-6 sm:p-8 rounded-3xl border border-[#303030]">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase text-[#D4AF37] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                Book Free Trial / Membership Inquiry
              </span>
              <h3 className="text-2xl font-heading font-black text-[#F5F5F5] mt-1">
                Send Us a Direct Message
              </h3>
              <p className="text-xs text-[#A8A8A8] mt-1">Fill this form to receive a instant callback and 1-Day Trial Pass.</p>
            </div>

            {submitted ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 p-6 rounded-2xl text-center space-y-3 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-xl font-heading font-bold text-white">Inquiry Received!</h4>
                <p className="text-xs text-[#A8A8A8]">
                  Redirecting you to QFC WhatsApp desk to confirm your pass immediately.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-xl bg-[#181818] text-[#F5F5F5] text-xs font-bold border border-[#303030]"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#A8A8A8] uppercase mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Patil"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#111111] text-[#F5F5F5] border border-[#303030] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#A8A8A8] uppercase mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9822000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#111111] text-[#F5F5F5] border border-[#303030] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#C1121F]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#A8A8A8] uppercase mb-1.5">
                      Primary Fitness Goal
                    </label>
                    <select
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full bg-[#111111] text-[#F5F5F5] border border-[#303030] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#C1121F]"
                    >
                      <option value="Weight Loss">Weight Loss & Fat Burning</option>
                      <option value="Muscle Building">Muscle Hypertrophy & Strength</option>
                      <option value="Zumba & Dance">Zumba & Dance Fitness</option>
                      <option value="Yoga & Wellness">Yoga & Flexibility</option>
                      <option value="Personal Training">1-on-1 Personal Training</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#A8A8A8] uppercase mb-1.5">
                      Preferred Gym Timing
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-[#111111] text-[#F5F5F5] border border-[#303030] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#C1121F]"
                    >
                      <option value="Morning (6 AM - 10 AM)">Morning (6:00 AM - 10:00 AM)</option>
                      <option value="Afternoon (11 AM - 4 PM)">Afternoon (11:00 AM - 4:00 PM)</option>
                      <option value="Evening (5 PM - 10 PM)">Evening (5:00 PM - 10:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#A8A8A8] uppercase mb-1.5">
                    Your Message / Special Requests (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Ask about membership pricing, batch timings, or personal training details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#111111] text-[#F5F5F5] border border-[#303030] rounded-xl p-4 text-xs font-medium focus:outline-none focus:border-[#C1121F]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry & Get WhatsApp Pass</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* Embedded Interactive Google Map */}
        <LocationMap />

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { FAQS, BUSINESS_INFO } from '../data/gymData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-[#111111] relative border-t border-[#303030]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            Got Questions? We Have Answers
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#F5F5F5] tracking-tight">
            Frequently Asked <span className="text-gradient-red">Questions</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            Everything you need to know about Quality Fitness Club memberships, facilities, timings, and training.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#232323] rounded-2xl border border-[#303030] overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-heading font-bold text-base sm:text-lg text-[#F5F5F5] hover:text-[#E63946] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#C1121F] shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#A8A8A8] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#E63946]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-[#A8A8A8] text-xs sm:text-sm leading-relaxed border-t border-[#303030] bg-[#181818] animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-12 text-center bg-[#181818] p-6 rounded-2xl border border-[#303030] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-heading font-bold text-[#F5F5F5] text-base">Have more questions about QFC Kasba Peth?</h4>
            <p className="text-xs text-[#A8A8A8]">Our desk team is online on WhatsApp to answer instantly.</p>
          </div>
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=Hi%20QFC%20Pune%2C%20I%20have%20a%20question%20about%20gym%20membership!`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shrink-0 shadow-md"
          >
            <MessageSquare className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
};

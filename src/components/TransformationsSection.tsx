import React, { useState } from 'react';
import { Star, Trophy, Users, Dumbbell, Award, ArrowRight, Sparkles, Quote } from 'lucide-react';
import { TRANSFORMATIONS, BUSINESS_INFO } from '../data/gymData';

interface TransformationsSectionProps {
  onOpenTrialModal: () => void;
}

export const TransformationsSection: React.FC<TransformationsSectionProps> = ({ onOpenTrialModal }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const activeStory = TRANSFORMATIONS[activeStoryIndex];

  return (
    <section className="py-20 bg-[#111111] relative overflow-hidden border-t border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Animated Statistics Banner */}
        <div className="mb-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-[#232323] p-6 rounded-2xl border border-[#303030] text-center relative overflow-hidden group hover:border-[#C1121F] transition-colors">
            <div className="absolute -right-4 -bottom-4 opacity-10 text-[#D4AF37]">
              <Star className="w-24 h-24" />
            </div>
            <p className="font-heading font-black text-4xl sm:text-5xl text-[#D4AF37] mb-1">
              272+
            </p>
            <p className="text-xs font-bold text-[#F5F5F5] uppercase tracking-wider">Google Reviews</p>
            <p className="text-[11px] text-[#A8A8A8] mt-1">Verified Member Praise</p>
          </div>

          <div className="bg-[#232323] p-6 rounded-2xl border border-[#303030] text-center relative overflow-hidden group hover:border-[#C1121F] transition-colors">
            <div className="absolute -right-4 -bottom-4 opacity-10 text-[#D4AF37]">
              <Trophy className="w-24 h-24" />
            </div>
            <p className="font-heading font-black text-4xl sm:text-5xl text-[#D4AF37] mb-1">
              4.3★
            </p>
            <p className="text-xs font-bold text-[#F5F5F5] uppercase tracking-wider">Google Rating</p>
            <p className="text-[11px] text-[#A8A8A8] mt-1">Top Gym in Kasba Peth</p>
          </div>

          <div className="bg-[#232323] p-6 rounded-2xl border border-[#303030] text-center relative overflow-hidden group hover:border-[#C1121F] transition-colors">
            <div className="absolute -right-4 -bottom-4 opacity-10 text-[#F5F5F5]">
              <Users className="w-24 h-24" />
            </div>
            <p className="font-heading font-black text-4xl sm:text-5xl text-[#F5F5F5] mb-1">
              1000+
            </p>
            <p className="text-xs font-bold text-[#F5F5F5] uppercase tracking-wider">Happy Members</p>
            <p className="text-[11px] text-[#A8A8A8] mt-1">Transformed Lives</p>
          </div>

          <div className="bg-[#232323] p-6 rounded-2xl border border-[#303030] text-center relative overflow-hidden group hover:border-[#C1121F] transition-colors">
            <div className="absolute -right-4 -bottom-4 opacity-10 text-[#C1121F]">
              <Dumbbell className="w-24 h-24" />
            </div>
            <p className="font-heading font-black text-4xl sm:text-5xl text-[#E63946] mb-1">
              10+
            </p>
            <p className="text-xs font-bold text-[#F5F5F5] uppercase tracking-wider">Fitness Programs</p>
            <p className="text-[11px] text-[#A8A8A8] mt-1">From Yoga to Steam</p>
          </div>
        </div>

        {/* Before/After Transformation Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            Real QFC Members • Real Results
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-tight">
            Member <span className="text-gradient-gold">Transformation Stories</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            See how tailored workout plans and dedicated trainer coaching helped members achieve their ideal body composition.
          </p>
        </div>

        {/* Story Selector & Interactive Visual */}
        <div className="bg-[#232323] rounded-3xl border border-[#303030] overflow-hidden p-6 lg:p-10 grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Interactive Before/After Comparison Visual */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden h-80 sm:h-96 select-none bg-[#111111] border border-[#303030]">
            
            {/* After Image (Background) */}
            <img
              src={activeStory.afterImg}
              alt={`${activeStory.memberName} After Transformation`}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-[#C1121F] text-white font-bold text-xs px-3 py-1 rounded-md shadow-md z-10">
              AFTER ({activeStory.duration})
            </div>

            {/* Before Image (Clipped Overlay) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={activeStory.beforeImg}
                alt={`${activeStory.memberName} Before Transformation`}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ width: '100%', maxWidth: 'none' }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-[#181818] border border-[#303030] text-white font-bold text-xs px-3 py-1 rounded-md shadow-md">
                BEFORE
              </div>
            </div>

            {/* Slider Control Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.8)] cursor-ew-resize z-20 flex items-center justify-center"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-black flex items-center justify-center font-bold text-xs shadow-lg">
                ↔
              </div>
            </div>

            {/* Range Input for Touch/Mouse */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
            />
          </div>

          {/* Transformation Story Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] font-bold text-xs border border-[#D4AF37]/30">
                  {activeStory.weightLossOrGain}
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading font-black text-[#F5F5F5] mt-2">
                  {activeStory.memberName}, <span className="text-[#A8A8A8] text-lg font-normal">{activeStory.age} yrs</span>
                </h3>
              </div>
              <Quote className="w-10 h-10 text-[#303030]" />
            </div>

            <p className="text-[#F5F5F5] text-base italic leading-relaxed bg-[#181818] p-4 rounded-xl border border-[#303030]">
              "{activeStory.story}"
            </p>

            <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
              <div className="bg-[#181818] p-3 rounded-xl border border-[#303030]">
                <p className="text-[#A8A8A8]">Target Goal</p>
                <p className="text-[#F5F5F5] text-sm font-bold">{activeStory.goal}</p>
              </div>
              <div className="bg-[#181818] p-3 rounded-xl border border-[#303030]">
                <p className="text-[#A8A8A8]">Guided By</p>
                <p className="text-[#E63946] text-sm font-bold">{activeStory.trainer}</p>
              </div>
            </div>

            {/* Story Switcher Buttons */}
            <div className="flex items-center gap-3 pt-2">
              {TRANSFORMATIONS.map((story, index) => (
                <button
                  key={story.id}
                  onClick={() => setActiveStoryIndex(index)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeStoryIndex === index
                      ? 'bg-[#C1121F] text-white shadow-md'
                      : 'bg-[#181818] text-[#A8A8A8] border border-[#303030] hover:text-white'
                  }`}
                >
                  Story #{index + 1}: {story.memberName}
                </button>
              ))}
            </div>

            <button
              onClick={onOpenTrialModal}
              className="w-full py-3.5 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2"
            >
              <span>Start Your Transformation Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Calculator, ArrowRight, Sparkles, CheckCircle2, Flame } from 'lucide-react';

interface BmiCalculatorProps {
  onOpenTrialModal: () => void;
}

export const BmiCalculator: React.FC<BmiCalculatorProps> = ({ onOpenTrialModal }) => {
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);
  const [age, setAge] = useState<number>(25);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activity, setActivity] = useState<number>(1.375); // Light activity default

  const heightInMeters = height / 100;
  const bmi = heightInMeters > 0 ? (weight / (heightInMeters * heightInMeters)).toFixed(1) : '0';
  const numericBmi = parseFloat(bmi);

  let bmiCategory = 'Normal Weight';
  let categoryColor = 'text-[#D4AF37]';
  let recommendation = 'Maintain your momentum with QFC strength & cardio sessions.';

  if (numericBmi < 18.5) {
    bmiCategory = 'Underweight';
    categoryColor = 'text-[#D4AF37]';
    recommendation = 'Focus on hyper-trophy muscle gain with QFC heavy weight training & custom high-calorie diet plans.';
  } else if (numericBmi >= 18.5 && numericBmi < 24.9) {
    bmiCategory = 'Normal Weight';
    categoryColor = 'text-[#D4AF37]';
    recommendation = 'Great balance! Tone up and boost endurance with QFC Zumba, Yoga, and progressive overload strength workouts.';
  } else if (numericBmi >= 25 && numericBmi < 29.9) {
    bmiCategory = 'Overweight';
    categoryColor = 'text-[#E63946]';
    recommendation = 'Achieve rapid fat loss with QFC Aerobics, Zumba, steam recovery, and tailored macro nutrition charts.';
  } else {
    bmiCategory = 'Obese';
    categoryColor = 'text-[#C1121F]';
    recommendation = 'Our certified QFC coaches will structure a safe, low-impact fat loss & stamina building workout routine.';
  }

  // BMR estimation using Harris-Benedict
  const bmr = gender === 'male'
    ? Math.round(88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age))
    : Math.round(447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age));

  const tdee = Math.round(bmr * activity);

  return (
    <section className="py-20 bg-[#181818] relative overflow-hidden border-t border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            Interactive Fitness Tool
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#F5F5F5] tracking-tight">
            Calculate Your <span className="text-gradient-red">BMI & Daily Calorie Needs</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            Get instant scientific insights into your body metrics and discover the exact workout strategy recommended by Quality Fitness Club.
          </p>
        </div>

        <div className="bg-[#232323] rounded-3xl border border-[#303030] p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls Side */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Gender Switch */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#A8A8A8] uppercase">Gender:</span>
              <div className="flex bg-[#111111] p-1 rounded-xl border border-[#303030]">
                <button
                  onClick={() => setGender('male')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    gender === 'male' ? 'bg-[#C1121F] text-white shadow-md' : 'text-[#A8A8A8] hover:text-white'
                  }`}
                >
                  Male
                </button>
                <button
                  onClick={() => setGender('female')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    gender === 'female' ? 'bg-[#C1121F] text-white shadow-md' : 'text-[#A8A8A8] hover:text-white'
                  }`}
                >
                  Female
                </button>
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-4">
              
              {/* Height Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-1">
                  <span className="text-[#F5F5F5]">Height (cm)</span>
                  <span className="text-[#E63946] font-bold text-sm">{height} cm</span>
                </div>
                <input
                  type="range"
                  min="120"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full h-2 bg-[#111111] rounded-lg appearance-none cursor-pointer accent-[#C1121F]"
                />
              </div>

              {/* Weight Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-1">
                  <span className="text-[#F5F5F5]">Weight (kg)</span>
                  <span className="text-[#E63946] font-bold text-sm">{weight} kg</span>
                </div>
                <input
                  type="range"
                  min="35"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full h-2 bg-[#111111] rounded-lg appearance-none cursor-pointer accent-[#C1121F]"
                />
              </div>

              {/* Age Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-1">
                  <span className="text-[#F5F5F5]">Age (years)</span>
                  <span className="text-[#E63946] font-bold text-sm">{age} yrs</span>
                </div>
                <input
                  type="range"
                  min="14"
                  max="80"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full h-2 bg-[#111111] rounded-lg appearance-none cursor-pointer accent-[#C1121F]"
                />
              </div>

            </div>

            {/* Activity Level Selector */}
            <div>
              <label className="block text-xs font-bold text-[#A8A8A8] uppercase mb-2">
                Daily Activity Level:
              </label>
              <select
                value={activity}
                onChange={(e) => setActivity(Number(e.target.value))}
                className="w-full bg-[#111111] text-[#F5F5F5] border border-[#303030] rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-[#C1121F]"
              >
                <option value={1.2}>Sedentary (Little or no exercise)</option>
                <option value={1.375}>Lightly Active (1-3 days workout/week)</option>
                <option value={1.55}>Moderately Active (3-5 days workout/week)</option>
                <option value={1.725}>Very Active (6-7 days hard workout/week)</option>
              </select>
            </div>

          </div>

          {/* Result Display Side */}
          <div className="lg:col-span-5 bg-[#111111] p-6 sm:p-8 rounded-2xl border border-[#303030] space-y-6">
            
            <div className="text-center border-b border-[#303030] pb-6">
              <span className="text-xs text-[#A8A8A8] uppercase font-semibold">Your Calculated BMI</span>
              <p className="font-heading font-black text-5xl text-[#F5F5F5] my-1">
                {bmi}
              </p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#181818] border border-[#303030] ${categoryColor}`}>
                {bmiCategory}
              </span>
            </div>

            {/* BMR & TDEE */}
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-[#181818] p-3 rounded-xl border border-[#303030]">
                <p className="text-[10px] text-[#A8A8A8] uppercase font-semibold">Base Metabolism (BMR)</p>
                <p className="text-lg font-bold text-[#D4AF37]">{bmr} kcal/day</p>
              </div>
              <div className="bg-[#181818] p-3 rounded-xl border border-[#303030]">
                <p className="text-[10px] text-[#A8A8A8] uppercase font-semibold">Target Energy (TDEE)</p>
                <p className="text-lg font-bold text-[#F5F5F5]">{tdee} kcal/day</p>
              </div>
            </div>

            {/* Tailored Recommendation */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase text-[#D4AF37] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                QFC Customized Strategy
              </p>
              <p className="text-xs text-[#A8A8A8] leading-relaxed bg-[#181818] p-3 rounded-xl border border-[#303030]">
                {recommendation}
              </p>
            </div>

            <button
              onClick={onOpenTrialModal}
              className="w-full py-3.5 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2"
            >
              <span>Get Free Personal Consultation Pass</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

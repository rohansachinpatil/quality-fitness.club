import {
  ServiceItem,
  ReviewItem,
  MembershipPlan,
  GalleryItem,
  TrainerItem,
  FaqItem,
  AudienceGroup,
  TransformationItem
} from '../types';

const s1Img = '/Images/unnamed (1).webp';
const s2Img = '/Images/unnamed (2).webp';
const s3Img = '/Images/unnamed (3).webp';
const s4Img = '/Images/unnamed (4).webp';
const s5Img = '/Images/unnamed (5).webp';
const s6Img = '/Images/unnamed (6).webp';

const g1Img = '/Images/unnamed (1).webp';
const g2Img = '/Images/unnamed (2).webp';
const g3Img = '/Images/unnamed (3).webp';
const g4Img = '/Images/unnamed (4).webp';
const g5Img = '/Images/unnamed (5).webp';
const g6Img = '/Images/unnamed (6).webp';

export const BUSINESS_INFO = {
  name: "Quality Fitness Club",
  shortName: "QFC",
  tagline: "Transform Your Body. Transform Your Life.",
  rating: 4.3,
  reviewCount: 272,
  address: "Akshay Complex, Barne Tower, 2nd Floor, 156/1-B, Barane Road, Kasba Peth, Pune, Maharashtra 411011",
  landmark: "Barne Tower, 2nd Floor, Kasba Peth",
  city: "Pune, Maharashtra",
  phone: "020-2612-5251",
  rawPhone: "02026125251",
  whatsappPhone: "912026125251",
  googleMapsUrl: "https://maps.app.goo.gl/2euofPGWz3sGZ91J9",
  directionsUrl: "https://maps.app.goo.gl/2euofPGWz3sGZ91J9",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.251433290684!2d73.8562145!3d18.5175402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c069b9100001%3A0x897f26d2cf74936b!2sQuality%20Fitness%20Club!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  hours: {
    weekdays: "6:00 AM - 10:00 PM",
    saturday: "6:00 AM - 10:00 PM",
    sunday: "7:00 AM - 12:00 PM (Morning Special)"
  },
  email: "contact@qualityfitnessclub.com"
};

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    author: "Rohan Kulkarni",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    reviewText: "QFC is the best gym in Kasba Peth... Amazing environment ❤️ Trainer attention is top notch and the vibes are super motivating!",
    relativeTime: "2 weeks ago",
    highlightText: "QFC is the best gym... Amazing environment ❤️",
    badge: "Verified Local Guide"
  },
  {
    id: "r2",
    author: "Priya Joshi",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    reviewText: "Great gym with supportive trainers who pay attention and help improve workouts. Very safe and clean environment for women.",
    relativeTime: "1 month ago",
    highlightText: "Great gym with supportive trainers who pay attention and help improve workouts.",
    badge: "Active Member"
  },
  {
    id: "r3",
    author: "Amit Shinde",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    reviewText: "Modern and well-maintained equipment. The steam room facility after a heavy leg session is absolute perfection!",
    relativeTime: "3 weeks ago",
    highlightText: "Modern and well-maintained equipment.",
    badge: "Verified Google Review"
  },
  {
    id: "r4",
    author: "Snehal Deshmukh",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    reviewText: "Knowledgeable trainers who actually guide you step-by-step instead of leaving you alone. Customized workout plans helped me lose 8 kgs!",
    relativeTime: "2 months ago",
    highlightText: "Knowledgeable trainers.",
    badge: "Transforming Member"
  },
  {
    id: "r5",
    author: "Karan Patil",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    reviewText: "Friendly environment! Everyone from reception to trainers is warm and helpful. Best investment for health in Pune.",
    relativeTime: "1 week ago",
    highlightText: "Friendly environment.",
    badge: "Regular Lifter"
  },
  {
    id: "r6",
    author: "Ananya Mehta",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    reviewText: "Customized workout plans tailored to my busy routine as a working professional. Zumba and Yoga classes here are energetic!",
    relativeTime: "3 months ago",
    highlightText: "Customized workout plans.",
    badge: "Zumba Enthusiast"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "s1",
    title: "Personal Training",
    description: "1-on-1 dedicated coaching with certified fitness trainers for accelerated weight loss, muscle hyper-trophy, and goal execution.",
    iconName: "UserCheck",
    category: "personal",
    benefits: [
      "Dedicated certified personal coach",
      "Tailored workout structure & form correction",
      "Progress tracking every 14 days",
      "Custom nutrition macro blueprint"
    ],
    schedule: "Flexible slot scheduling (6 AM - 10 PM)",
    image: s1Img,
    popular: true
  },
  {
    id: "s2",
    title: "Weight Training",
    description: "Heavy-duty power racks, Olympic barbells, custom dumbbells, and plate-loaded biomechanical machines.",
    iconName: "Dumbbell",
    category: "strength",
    benefits: [
      "Muscle building & strength conditioning",
      "Progressive overload guidance",
      "Comprehensive dumbbell & barbell selection",
      "Lower body & upper body dedicated zones"
    ],
    schedule: "Daily open floor access",
    image: s2Img,
    popular: true
  },
  {
    id: "s3",
    title: "Aerobics",
    description: "High-energy rhythmic cardiovascular workouts designed to burn calories, boost stamina, and strengthen heart health.",
    iconName: "Flame",
    category: "cardio",
    benefits: [
      "High calorie burn per 45-min session",
      "Cardiovascular stamina booster",
      "Upbeat music & group motivation",
      "Suitable for all endurance levels"
    ],
    schedule: "Mon, Wed, Fri (Morning & Evening batches)",
    image: s3Img
  },
  {
    id: "s4",
    title: "Zumba Fitness",
    description: "Fun, dance-fueled cardio workout blending Latin rhythms with high-intensity interval training for maximum fat burn.",
    iconName: "Music",
    category: "cardio",
    benefits: [
      "Full body fat loss in a fun party atmosphere",
      "Improves coordination and flexibility",
      "De-stress and elevate mood",
      "Led by certified Zumba instructors"
    ],
    schedule: "Tue, Thu, Sat Evening Special Batches",
    image: s4Img,
    popular: true
  },
  {
    id: "s5",
    title: "Dance Fitness",
    description: "Choreographed workout routines combining Bollywood, Hip-Hop, and aerobic moves for total body agility.",
    iconName: "Sparkles",
    category: "cardio",
    benefits: [
      "Dynamic calorie-torching routines",
      "Core stability and rhythm improvement",
      "Group energy and uplifting tracks",
      "Beginner-friendly steps"
    ],
    schedule: "Weekly special group sessions",
    image: s5Img
  },
  {
    id: "s6",
    title: "Yoga & Mindfulness",
    description: "Hatha, Vinyasa, and restorative yoga sessions for flexibility, mental peace, joint health, and posture alignment.",
    iconName: "HeartPulse",
    category: "wellness",
    benefits: [
      "Enhanced joint mobility & flexibility",
      "Stress relief & pranayama breathing",
      "Core stability & posture correction",
      "Peaceful studio environment"
    ],
    schedule: "Morning Batches (7:00 AM & 8:30 AM)",
    image: s6Img
  },
  {
    id: "s7",
    title: "Nutrition Consulting",
    description: "Expert dietary guidance with sustainable meal plans, macros calculation, and lifestyle habit coaching.",
    iconName: "Apple",
    category: "personal",
    benefits: [
      "Custom Indian diet charts (Veg & Non-Veg)",
      "Macronutrient & calorie intake breakdown",
      "Supplement consultation & advice",
      "Weekly dietary check-ins"
    ],
    schedule: "By appointment with QFC Nutritionist",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "s8",
    title: "Steam Room",
    description: "Luxury steam bath facility for deep muscle relaxation, detoxing pores, and post-workout recovery.",
    iconName: "Wind",
    category: "wellness",
    benefits: [
      "Accelerated post-workout muscle recovery",
      "Improved blood circulation",
      "Skin pore detoxification",
      "Soothes sore joints and tightness"
    ],
    schedule: "Available during gym operating hours",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: "s9",
    title: "Shower & Locker Facility",
    description: "Hygienic, temperature-controlled showers and secure locker amenities so you can head straight to work or home fresh.",
    iconName: "Bath",
    category: "wellness",
    benefits: [
      "Hot & cold water showers",
      "Secure daily lockable storage",
      "Sanitized & maintained daily",
      "Separate men's & women's facilities"
    ],
    schedule: "Open all day",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "s10",
    title: "Personalized Workout Plans",
    description: "Scientific workout program tailored to your fitness level, body composition target, and schedule constraints.",
    iconName: "ClipboardList",
    category: "personal",
    benefits: [
      "Targeted workout routine app / card",
      "Beginner to advanced progression",
      "Includes cardio, strength, & mobility",
      "Free update every month"
    ],
    schedule: "Included with every QFC membership",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800"
  }
];

export const WHY_CHOOSE_US = [
  {
    id: "w1",
    title: "Modern Equipment",
    description: "Imported strength machines, multi-gym stations, biomechanical weight racks, and high-tech treadmills.",
    icon: "Dumbbell"
  },
  {
    id: "w2",
    title: "Certified Trainers",
    description: "Expert coaches who inspect your form, prevent injuries, and accelerate your personal transformation.",
    icon: "Award"
  },
  {
    id: "w3",
    title: "Personalized Plans",
    description: "Every member gets a custom routine according to their body type, goals, and daily schedule.",
    icon: "FileCheck"
  },
  {
    id: "w4",
    title: "Steam & Shower",
    description: "Ultra-clean steam rooms and private showers to relax muscles and recharge post-workout.",
    icon: "ShowerHead"
  },
  {
    id: "w5",
    title: "Nutrition Support",
    description: "Customized local diet recommendations with practical meal prep advice for Indian lifestyles.",
    icon: "Salad"
  },
  {
    id: "w6",
    title: "Friendly Environment",
    description: "A warm, respectful, zero-judgment atmosphere where beginners and pros train comfortably together.",
    icon: "Users"
  },
  {
    id: "w7",
    title: "272+ 5-Star Reviews",
    description: "Kasba Peth's highest-rated fitness club with a 4.3★ Google rating verified by real members.",
    icon: "Star"
  }
];

export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    id: "a1",
    title: "Beginners",
    badge: "First-Time Lifters",
    description: "Never stepped into a gym before? Our trainers guide you step-by-step from day one so you feel confident and safe.",
    benefits: ["Zero-judgment zone", "Proper machine orientation", "Light introductory workouts"],
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "a2",
    title: "Weight Loss",
    badge: "Fat Loss & Toning",
    description: "Burn belly fat, increase metabolism, and tone up with calorie-torching cardio, HIIT, and lean strength sessions.",
    benefits: ["Calorie burning focus", "Targeted body composition", "Weekly weigh-ins & support"],
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "a3",
    title: "Muscle Building",
    badge: "Hypertrophy & Power",
    description: "Pack on solid muscle mass, improve posture, and boost overall physical strength using heavy compound lifts.",
    benefits: ["Free weight zone access", "Progressive overload tracking", "Protein & recovery meal tips"],
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "a4",
    title: "Women's Fitness",
    badge: "Safe & Supportive",
    description: "A comfortable, respectful environment for women seeking strength, flexibility, Zumba, and body transformation.",
    benefits: ["Dedicated female trainer options", "Clean private changing rooms", "Vibrant female fitness community"],
    image: "https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "a5",
    title: "Students & Youth",
    badge: "Special Discounts",
    description: "Stay athletic, build discipline, and boost energy levels with budget-friendly student membership packages.",
    benefits: ["Flexible evening timings", "Pocket-friendly rates", "Athletic endurance workouts"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "a6",
    title: "Working Professionals",
    badge: "Time-Efficient",
    description: "Early morning or late evening quick 45-min stress-buster workouts engineered for busy corporate schedules.",
    benefits: ["Express workout routines", "Steam room stress reliever", "Shower and change for work"],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800"
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "plan-starter",
    name: "Starter",
    tagline: "Ideal for short-term fitness goals & trial",
    monthlyPrice: 1999,
    quarterlyPrice: 5999,
    annualPrice: 12999,
    savingsBadge: "Flexible Option",
    recommendedFor: "Beginners wanting to test the waters",
    features: [
      "Full Gym Access (Cardio & Weight area)",
      "Standard Workout Plan",
      "Locker & Shower Facility Access",
      "General Trainer Assistance",
      "1 Steam Session / month",
      "Diet Counseling Overview"
    ]
  },
  {
    id: "plan-popular",
    name: "Most Popular",
    tagline: "Best value for consistent transformation",
    monthlyPrice: 1699,
    quarterlyPrice: 4499,
    annualPrice: 9999,
    popular: true,
    savingsBadge: "Save 35% Today",
    recommendedFor: "Members committed to 3+ months",
    features: [
      "Full Gym Access (All Zones)",
      "Personalized Workout Blueprint",
      "Customized Nutrition & Macro Plan",
      "Unlimited Zumba & Group Fitness",
      "Weekly Steam Room Access",
      "Bi-Weekly Progress & Body Composition Checks",
      "Free QFC Shaker / Fitness Kit"
    ]
  },
  {
    id: "plan-elite",
    name: "Elite Annual",
    tagline: "Complete 1-year transformation commitment",
    monthlyPrice: 1299,
    quarterlyPrice: 3499,
    annualPrice: 8999,
    savingsBadge: "Best Value - Only ₹749/mo",
    recommendedFor: "Fitness enthusiasts looking for maximum savings",
    features: [
      "365 Days Unlimited Access",
      "Dedicated Personal Trainer Assignment (First Month)",
      "Full Customized Nutrition & Meal Charts",
      "Unlimited Steam & Shower Access",
      "All Group Classes (Yoga, Zumba, Aerobics)",
      "Free 1 Month Pause / Freeze Option",
      "Complimentary QFC Gym Bag & Merchandise"
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "QFC Reception & Lounge",
    category: "exterior",
    imageUrl: g1Img,
    caption: "Welcoming reception and member consultation desk at Akshay Complex, Kasba Peth."
  },
  {
    id: "g2",
    title: "Heavy Duty Weight Training Section",
    category: "weights",
    imageUrl: g2Img,
    caption: "State-of-the-art power racks, Olympic barbells, and dumbbell station."
  },
  {
    id: "g3",
    title: "Cardio Zone & Treadmills",
    category: "cardio",
    imageUrl: g3Img,
    caption: "High-tech treadmills, cross-trainers, and spin bikes."
  },
  {
    id: "g4",
    title: "High Energy Zumba & Dance Class",
    category: "classes",
    imageUrl: g4Img,
    caption: "Energetic Zumba party session led by certified dance instructor."
  },
  {
    id: "g5",
    title: "Personal Training Session",
    category: "weights",
    imageUrl: g5Img,
    caption: "1-on-1 form correction and motivation by certified trainer."
  },
  {
    id: "g6",
    title: "Peaceful Yoga Studio",
    category: "classes",
    imageUrl: g6Img,
    caption: "Morning Yoga and mindfulness pranayama session."
  },
  {
    id: "g7",
    title: "Luxury Steam Room",
    category: "amenities",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000",
    caption: "Deep muscle relief steam room facility for QFC members."
  },
  {
    id: "g8",
    title: "Functional Fitness Area",
    category: "cardio",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000",
    caption: "Kettlebell, battle ropes, and agility turf zone."
  }
];

export const TRAINERS: TrainerItem[] = [
  {
    id: "t1",
    name: "Vikram Barne",
    role: "Head Fitness Coach & PT Specialist",
    specialization: "Hypertrophy, Strength Conditioning & Body Recomposition",
    experience: "8+ Years Experience",
    certifications: ["K11 Certified Master Trainer", "ACE Certified Fitness Specialist", "CPR/AED Certified"],
    photoUrl: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800",
    quote: "Fitness isn't a 30-day challenge; it's a lifestyle shift. I make sure every repetition counts."
  },
  {
    id: "t2",
    name: "Neha Kulkarni",
    role: "Senior Zumba & Aerobics Lead",
    specialization: "Fat Loss, Dance Fitness & Women's Conditioning",
    experience: "6+ Years Experience",
    certifications: ["ZIN™ Certified Zumba Instructor", "Aerobics & Group Fitness Specialist"],
    photoUrl: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800",
    quote: "When you smile while sweating, cardio turns from a chore into the highlight of your day!"
  },
  {
    id: "t3",
    name: "Rahul Salunkhe",
    role: "Personal Trainer & Nutritionist",
    specialization: "Weight Loss Transformation & Custom Meal Plans",
    experience: "5+ Years Experience",
    certifications: ["Certified Sports Nutritionist", "Functional Movement Specialist"],
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    quote: "80% nutrition, 20% training, 100% commitment. We design plans that fit Indian households seamlessly."
  }
];

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "tr1",
    memberName: "Siddharth Joshi",
    age: 28,
    goal: "Weight Loss & Muscle Gain",
    duration: "4 Months",
    weightLossOrGain: "Lost 14 kg Fat",
    beforeImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    afterImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
    story: "Joined QFC with low energy and 88kg. Coach Vikram built a realistic workout plan that fit my office routine. Down to 74kg with visible muscle tone!",
    trainer: "Coach Vikram Barne"
  },
  {
    id: "tr2",
    memberName: "Anushka Patil",
    age: 24,
    goal: "PCOS & Body Toning",
    duration: "6 Months",
    weightLossOrGain: "Lost 11 kg Fat",
    beforeImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
    afterImg: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600",
    story: "Zumba classes with Neha + strength training at QFC completely resolved my stamina issues. The trainers here treat you like family!",
    trainer: "Coach Neha & Coach Rahul"
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq1",
    question: "Do beginners join Quality Fitness Club?",
    answer: "Absolutely! Over 60% of our members started as complete beginners. Our certified trainers guide you on equipment usage, form safety, and basic workout routines right from Day 1."
  },
  {
    id: "faq2",
    question: "Do you have personal trainers available?",
    answer: "Yes, we have certified personal trainers for dedicated 1-on-1 coaching. Even with a standard membership, our general trainers on the gym floor are always attentive and ready to help you."
  },
  {
    id: "faq3",
    question: "Are women comfortable training at QFC Kasba Peth?",
    answer: "100%! QFC maintains a respectful, safe, and hygienic environment for female members. We have dedicated women's changing rooms, female trainers, and popular group batches like Zumba and Yoga."
  },
  {
    id: "faq4",
    question: "Do you provide personalized diet & nutrition plans?",
    answer: "Yes! Every member receives customized diet guidance tailored to traditional Indian meals (Veg & Non-Veg options) matching their calorie requirements and body goals."
  },
  {
    id: "faq5",
    question: "Is steam room and shower facility included?",
    answer: "Yes, QFC features clean steam room facilities and hot/cold private shower rooms to relax your muscles and allow you to head straight to work after your workout."
  },
  {
    id: "faq6",
    question: "What are the gym operating timings?",
    answer: "Monday to Saturday: 6:00 AM – 10:00 PM (Continuous floor open hours). Sunday: 7:00 AM – 12:00 PM."
  },
  {
    id: "faq7",
    question: "Can I book a Free Trial session before joining?",
    answer: "Yes! We encourage all prospective members to experience QFC firsthand. Click 'Book Free Trial' or contact us on WhatsApp at 020-2612-5251 to claim your free pass."
  }
];

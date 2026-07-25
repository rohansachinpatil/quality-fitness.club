export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: 'strength' | 'cardio' | 'wellness' | 'personal';
  benefits: string[];
  schedule: string;
  image: string;
  popular?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  reviewText: string;
  relativeTime: string;
  highlightText?: string;
  badge?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  quarterlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  savingsBadge?: string;
  features: string[];
  recommendedFor: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'exterior' | 'weights' | 'cardio' | 'classes' | 'amenities';
  imageUrl: string;
  caption: string;
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  certifications: string[];
  photoUrl: string;
  quote: string;
  socials?: {
    instagram?: string;
    phone?: string;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface AudienceGroup {
  id: string;
  title: string;
  badge: string;
  description: string;
  benefits: string[];
  image: string;
}

export interface TransformationItem {
  id: string;
  memberName: string;
  age: number;
  goal: string;
  duration: string;
  weightLossOrGain: string;
  beforeImg: string;
  afterImg: string;
  story: string;
  trainer: string;
}

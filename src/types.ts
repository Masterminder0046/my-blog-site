export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  video?: string;
  description: string;
  role: string;
  year: string;
  bentoClass?: string; // For masonry/bento grid sizes
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  gradient: string;
  features: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  metric?: string;
  iconName: string;
  bgGradient: string;
}

export interface Plan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  isPopular: boolean;
  gradient: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export type RouteKey =
  | 'home'
  | 'about'
  | 'services'
  | 'why'
  | 'industries'
  | 'faqs'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'disclaimer';

export interface ServiceItem {
  slug: string;
  icon: string;
  title: string;
  short: string;
  heading: string;
  points: string[];
  highlights: string[];
  cta: string;
  img: string;
}

export interface WhyItem {
  icon: string;
  title: string;
  text: string;
  img: string;
}

export interface StepItem {
  title: string;
  text: string;
}

export interface IndustryItem {
  name: string;
  img: string;
  desc: string;
  needs: string[];
}

export interface FAQItem {
  cat: string;
  q: string;
  a: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  phone: string;
  solution: string;
  message: string;
}

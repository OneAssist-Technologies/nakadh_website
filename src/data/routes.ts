import { RouteKey } from '@/types';

export const routes: Record<RouteKey, string> = {
  home: '/',
  about: '/about/',
  services: '/services/',
  why: '/why-nakadh/',
  industries: '/industries/',
  faqs: '/faqs/',
  contact: '/contact/',
  privacy: '/privacy-policy/',
  terms: '/terms/',
  disclaimer: '/disclaimer/',
};

export interface NavItem {
  key: RouteKey;
  label: string;
  path: string;
}

export const navItems: NavItem[] = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'about', label: 'About Us', path: '/about/' },
  { key: 'why', label: 'Why Nakadh', path: '/why-nakadh/' },
  { key: 'industries', label: 'Industries', path: '/industries/' },
  { key: 'faqs', label: 'FAQs', path: '/faqs/' },
  { key: 'contact', label: 'Contact', path: '/contact/' },
];

export const serviceNavLinks = [
  { label: 'Bridge Funds', path: '/services/#bridge-funds' },
  { label: 'Working Capital', path: '/services/#working-capital' },
  { label: 'Structured Debt', path: '/services/#structured-debt' },
];

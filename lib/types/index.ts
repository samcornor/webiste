/**
 * Shared TypeScript type definitions for the therapist website
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  fullDescription?: string;
  duration?: string;
  price?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  image?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  category: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  reason: string;
  message: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  date: Date | null;
  time: string;
  serviceType: string;
  isFirstTime: boolean;
  notes?: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

export interface TherapistProfile {
  name: string;
  credentials: string[];
  specialties: string[];
  bio: string;
  image: string;
  yearsOfExperience: number;
  education: Education[];
  certifications: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface Newsletter {
  email: string;
}

export type ThemeMode = 'light' | 'dark';

export type ContactReason =
  | 'general-inquiry'
  | 'book-session'
  | 'insurance-question'
  | 'emergency'
  | 'other';

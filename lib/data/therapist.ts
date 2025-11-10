import { TherapistProfile } from '@/lib/types';

export const therapistProfile: TherapistProfile = {
  name: 'Dr. Sarah Martinez',
  credentials: [
    'Licensed Clinical Psychologist',
    'Ph.D. in Clinical Psychology',
    'Board Certified',
  ],
  specialties: [
    'Cognitive Behavioral Therapy (CBT)',
    'Trauma-Focused Therapy',
    'Anxiety & Depression',
    'Couples Counseling',
    'Mindfulness-Based Interventions',
  ],
  bio: `With over 15 years of experience in clinical psychology, I am deeply committed to helping individuals, couples, and families navigate life's challenges with compassion and evidence-based care.

My approach is collaborative and tailored to each client's unique needs. I believe in creating a safe, non-judgmental space where healing and growth can happen naturally. Whether you're struggling with anxiety, depression, relationship issues, or past trauma, I'm here to support you on your journey toward wellbeing.

I integrate various therapeutic modalities including Cognitive Behavioral Therapy (CBT), mindfulness practices, and trauma-informed care to provide comprehensive support. My goal is not just to help you manage symptoms, but to empower you with tools and insights that lead to lasting positive change.

Outside of my practice, I'm an advocate for mental health awareness and regularly contribute to community education programs. I believe that everyone deserves access to compassionate, high-quality mental health care.`,
  image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f',
  yearsOfExperience: 15,
  education: [
    {
      degree: 'Ph.D. in Clinical Psychology',
      institution: 'Stanford University',
      year: '2008',
    },
    {
      degree: 'M.A. in Counseling Psychology',
      institution: 'Columbia University',
      year: '2004',
    },
    {
      degree: 'B.A. in Psychology',
      institution: 'University of California, Berkeley',
      year: '2001',
    },
  ],
  certifications: [
    'Licensed Clinical Psychologist (State of California)',
    'Certified Cognitive Behavioral Therapist',
    'EMDR Therapy Certification',
    'Gottman Method Couples Therapy Level 2',
    'Mindfulness-Based Stress Reduction (MBSR) Instructor',
    'Trauma-Focused CBT Certification',
  ],
};

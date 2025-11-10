import type { Metadata } from 'next';
import Image from 'next/image';
import { Award, GraduationCap, Heart } from 'lucide-react';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';
import CTASection from '@/components/sections/CTASection';
import { therapistProfile } from '@/lib/data/therapist';

export const metadata: Metadata = {
  title: 'About Dr. Sarah Martinez | Licensed Clinical Psychologist',
  description:
    'Learn about Dr. Sarah Martinez, a Licensed Clinical Psychologist with over 15 years of experience in evidence-based therapy.',
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="py-24 bg-gradient-to-b from-secondary-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h1 className="font-serif text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                About Dr. Sarah Martinez
              </h1>
              <div className="mt-6 space-y-2">
                {therapistProfile.credentials.map((credential, index) => (
                  <p key={index} className="text-lg text-primary-600 dark:text-primary-400 font-medium">
                    {credential}
                  </p>
                ))}
              </div>
              <div className="mt-8 prose dark:prose-invert max-w-none">
                {therapistProfile.bio.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={therapistProfile.image}
                  alt={therapistProfile.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-serif font-bold text-primary-600 dark:text-primary-400">
                  {therapistProfile.yearsOfExperience}+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Years of Experience
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Areas of Expertise" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {therapistProfile.specialties.map((specialty, index) => (
              <Card key={index} variant="bordered">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30">
                    <Heart className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {specialty}
                  </h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-white to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Education & Training" />

          <div className="space-y-6">
            {therapistProfile.education.map((edu, index) => (
              <Card key={index} variant="elevated" className="flex items-center space-x-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                  <GraduationCap className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{edu.institution}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">{edu.year}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary-50 dark:bg-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Certifications & Licenses" />

          <div className="grid gap-4 md:grid-cols-2">
            {therapistProfile.certifications.map((cert, index) => (
              <Card key={index} variant="bordered" className="flex items-center space-x-4">
                <Award className="h-6 w-6 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                <p className="text-gray-700 dark:text-gray-300">{cert}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

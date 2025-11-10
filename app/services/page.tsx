import type { Metadata } from 'next';
import Link from 'next/link';
import { Brain, Heart, Users, Shield, Sun, Leaf, Clock, DollarSign } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import SectionHeader from '@/components/ui/SectionHeader';
import CTASection from '@/components/sections/CTASection';
import { services } from '@/lib/data/services';

export const metadata: Metadata = {
  title: 'Therapy Services | Dr. Sarah Martinez',
  description:
    'Explore therapy services including CBT, anxiety management, couples therapy, trauma recovery, and mindfulness-based interventions.',
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  brain: Brain,
  heart: Heart,
  users: Users,
  shield: Shield,
  sun: Sun,
  leaf: Leaf,
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="py-24 bg-gradient-to-b from-secondary-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
              Therapy Services
            </h1>
            <p className="mt-6 text-xl text-gray-600 dark:text-gray-300">
              Evidence-based, compassionate care tailored to your unique needs. Every journey
              is different, and I&apos;m here to support yours.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Brain;
              const isEven = index % 2 === 0;

              return (
                <Card
                  key={service.id}
                  variant="elevated"
                  padding="lg"
                  className="grid gap-8 lg:grid-cols-12 items-center"
                >
                  <div className={`lg:col-span-7 ${!isEven ? 'lg:order-2' : ''}`}>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30">
                        <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                      </div>
                      <h2 className="font-serif text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                      {service.fullDescription || service.description}
                    </p>

                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                        <Clock className="h-5 w-5" />
                        <span>{service.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                        <DollarSign className="h-5 w-5" />
                        <span>{service.price}</span>
                      </div>
                    </div>

                    <Link href="/book">
                      <Button>Book This Service</Button>
                    </Link>
                  </div>

                  <div className={`lg:col-span-5 ${!isEven ? 'lg:order-1' : ''}`}>
                    <div className="aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 flex items-center justify-center">
                      <Icon className="h-24 w-24 text-primary-600 dark:text-primary-400" />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-white to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="What to Expect"
            subtitle="Your therapy journey, step by step"
          />

          <div className="grid gap-8 md:grid-cols-3">
            <Card variant="bordered">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30 text-xl font-bold text-primary-600 dark:text-primary-400">
                1
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                Initial Consultation
              </h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                We&apos;ll discuss your concerns, goals, and determine if we&apos;re a good fit. This
                session is about getting to know each other and creating a treatment plan.
              </p>
            </Card>

            <Card variant="bordered">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30 text-xl font-bold text-primary-600 dark:text-primary-400">
                2
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                Active Treatment
              </h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Regular sessions where we work together using evidence-based techniques. You&apos;ll
                develop skills and insights to create lasting change.
              </p>
            </Card>

            <Card variant="bordered">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30 text-xl font-bold text-primary-600 dark:text-primary-400">
                3
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                Maintenance & Growth
              </h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400">
                As you progress, sessions may become less frequent. We&apos;ll focus on maintaining
                gains and continuing your personal growth journey.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

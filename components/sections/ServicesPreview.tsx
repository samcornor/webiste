'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Brain, Heart, Users, Shield, Sun, Leaf, ArrowRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import SectionHeader from '@/components/ui/SectionHeader';
import { services } from '@/lib/data/services';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  brain: Brain,
  heart: Heart,
  users: Users,
  shield: Shield,
  sun: Sun,
  leaf: Leaf,
};

export default function ServicesPreview() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-secondary-50 dark:from-gray-900 dark:to-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="How I Can Help"
          subtitle="Evidence-based therapy tailored to your unique needs and goals"
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => {
            const Icon = iconMap[service.icon] || Brain;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="elevated" className="h-full hover:shadow-2xl transition-shadow">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30">
                    <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {service.duration}
                    </div>
                    <div className="font-semibold text-primary-600 dark:text-primary-400">
                      {service.price}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/services">
            <Button size="lg" variant="outline" className="group">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

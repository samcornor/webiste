'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-secondary-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920')] bg-cover bg-center opacity-5" />
      
      <div className="relative mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Find Peace,
              <br />
              <span className="text-primary-600 dark:text-primary-400">
                Heal, & Grow
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 sm:text-xl max-w-2xl">
              Compassionate, evidence-based therapy for anxiety, depression, trauma, and
              relationship challenges. Take the first step toward a healthier, happier you.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/book">
                <Button size="lg" className="group">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book a Session
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline">
                  Explore Services
                </Button>
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8">
              <div>
                <div className="font-serif text-3xl font-bold text-primary-600 dark:text-primary-400">
                  15+
                </div>
                <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Years Experience
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-primary-600 dark:text-primary-400">
                  1000+
                </div>
                <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Clients Helped
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-primary-600 dark:text-primary-400">
                  98%
                </div>
                <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Satisfaction Rate
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800"
                alt="Dr. Sarah Martinez - Licensed Clinical Psychologist"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-10 w-10 rounded-full border-2 border-white dark:border-gray-800 bg-primary-200"
                    />
                  ))}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">
                    Join 1000+ clients
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    on their healing journey
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Phone, Mail } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function CTASection() {
  return (
    <section className="py-24 bg-primary-500 dark:bg-primary-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Ready to Begin Your Journey?
          </h2>
          <p className="mt-6 text-xl text-white/90 max-w-3xl mx-auto">
            Taking the first step is often the hardest. I&apos;m here to support you with compassion,
            expertise, and evidence-based care.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/book">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-primary-600 hover:bg-gray-50 shadow-lg"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book Your First Session
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
              </Button>
            </Link>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-8 justify-center items-center text-white/90">
            <div className="flex items-center space-x-2">
              <Phone className="h-5 w-5" />
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>contact@sarahmartinez.com</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

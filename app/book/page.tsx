'use client';

import { useState } from 'react';
import { Calendar as CalendarIcon, Check } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { InputField, TextArea } from '@/components/ui/InputField';
import SectionHeader from '@/components/ui/SectionHeader';
import { validateBookingForm } from '@/lib/utils/validation';
import { generateTimeSlots } from '@/lib/utils/dates';
import { services } from '@/lib/data/services';
import type { BookingFormData } from '@/lib/types';

export default function BookPage() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    date: null,
    time: '',
    serviceType: '',
    isFirstTime: true,
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = generateTimeSlots();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const validation = validateBookingForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    // TODO: Replace with actual API call
    // eslint-disable-next-line no-console
    console.log('Booking submitted:', formData);
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value ? new Date(e.target.value) : null;
    setFormData((prev) => ({ ...prev, date }));
    if (errors.date) {
      setErrors((prev) => ({ ...prev, date: '' }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-gradient-to-b from-secondary-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          <Card variant="elevated" padding="lg">
            <div className="flex justify-center mb-6">
              <div className="h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Check className="h-10 w-10 text-green-600 dark:text-green-400" />
              </div>
            </div>

            <h1 className="font-serif text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Booking Confirmed!
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Your session has been scheduled for{' '}
              <strong>{formData.date?.toLocaleDateString()}</strong> at{' '}
              <strong>{formData.time}</strong>.
            </p>

            <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-6 mb-6 text-left">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">What&apos;s Next?</h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span>You&apos;ll receive a confirmation email shortly</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span>Please complete the intake forms before your first session</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span>Arrive 10 minutes early for your first appointment</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => setIsSubmitted(false)}>Book Another Session</Button>
              <Button variant="outline" onClick={() => window.location.href = '/'}>
                Return Home
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="py-24 bg-gradient-to-b from-secondary-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Book a Session"
            subtitle="Take the first step toward healing and growth. Choose a time that works for you."
          />

          <Card variant="elevated" padding="lg" className="mt-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Personal Information
                </h3>
                <div className="space-y-4">
                  <InputField
                    label="Full Name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    placeholder="John Doe"
                    required
                  />

                  <div className="grid gap-4 md:grid-cols-2">
                    <InputField
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="john@example.com"
                      required
                    />

                    <InputField
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      error={errors.phone}
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Session Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="serviceType"
                      className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Service Type
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2.5 text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      required
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title} - {service.price}
                        </option>
                      ))}
                    </select>
                    {errors.serviceType && (
                      <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                        {errors.serviceType}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="date"
                        className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                      >
                        Preferred Date
                      </label>
                      <div className="relative">
                        <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="date"
                          id="date"
                          name="date"
                          onChange={handleDateChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 pl-12 pr-4 py-2.5 text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                          required
                        />
                      </div>
                      {errors.date && (
                        <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="time"
                        className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                      >
                        Preferred Time
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2.5 text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        required
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isFirstTime"
                      name="isFirstTime"
                      checked={formData.isFirstTime}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <label
                      htmlFor="isFirstTime"
                      className="text-sm text-gray-700 dark:text-gray-300"
                    >
                      This is my first time seeking therapy
                    </label>
                  </div>

                  <TextArea
                    label="Additional Notes (Optional)"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Is there anything specific you'd like me to know before our first session?"
                    rows={4}
                  />
                </div>
              </div>

              <div className="bg-secondary-50 dark:bg-gray-800 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Important Information
                </h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                  <li>• Please arrive 10 minutes early for your first appointment</li>
                  <li>• Cancellations must be made 24 hours in advance</li>
                  <li>• I accept most major insurance plans</li>
                  <li>• Telehealth sessions are also available</li>
                </ul>
              </div>

              <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Booking...' : 'Confirm Booking'}
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}

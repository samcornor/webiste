import Hero from '@/components/sections/Hero';
import Testimonials from '@/components/sections/Testimonials';
import ServicesPreview from '@/components/sections/ServicesPreview';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <Testimonials />
      <CTASection />
    </>
  );
}

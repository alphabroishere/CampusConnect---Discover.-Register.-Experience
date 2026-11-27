import { Hero } from '../components/sections/Hero';
import { Statistics } from '../components/sections/Statistics';
import { FeaturedEvents } from '../components/sections/FeaturedEvents';
import { LiveAvailability } from '../components/sections/LiveAvailability';
import { CategoriesSection } from '../components/sections/CategoriesSection';
import { HowItWorks } from '../components/sections/HowItWorks';
import { QRPassSection } from '../components/sections/QRPassSection';
import { OrganizerSection } from '../components/sections/OrganizerSection';
import { PlatformFeatures } from '../components/sections/PlatformFeatures';
import { Testimonials } from '../components/sections/Testimonials';
import { CTA } from '../components/sections/CTA';

export function HomePage() {
  return (
    <>
      <Hero />
      <Statistics />
      <FeaturedEvents />
      <LiveAvailability />
      <CategoriesSection />
      <HowItWorks />
      <QRPassSection />
      <OrganizerSection />
      <PlatformFeatures />
      <Testimonials />
      <CTA />
    </>
  );
}

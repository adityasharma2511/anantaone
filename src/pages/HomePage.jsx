import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { Services } from '@/components/sections/Services';
import { Products } from '@/components/sections/Products';
import { Process } from '@/components/sections/Process';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { About } from '@/components/sections/About';
import { CTA } from '@/components/sections/CTA';
import { PageSeo } from '@/components/seo/PageSeo';

export function HomePage() {
  return (
    <>
      <PageSeo page="home" />
      <Hero />
      <Stats />
      <Services />
      <Products />
      <Process />
      <WhyChooseUs />
      <About />
      <CTA />
    </>
  );
}

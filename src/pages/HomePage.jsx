import { Hero } from '@/components/sections/Hero';
import { ServicesMarquee } from '@/components/sections/ServicesMarquee';
import { Services } from '@/components/sections/Services';
import { Products } from '@/components/sections/Products';
import { HomeEnquiry } from '@/components/sections/HomeEnquiry';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { About } from '@/components/sections/About';
import { CTA } from '@/components/sections/CTA';
import { PageSeo } from '@/components/seo/PageSeo';

export function HomePage() {
  return (
    <>
      <PageSeo page="home" />
      <Hero />
      <ServicesMarquee />
      <Services />
      <Products />
      <HomeEnquiry />
      <WhyChooseUs />
      <About />
      <CTA />
    </>
  );
}

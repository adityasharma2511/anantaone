import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ANIMATION, BRAND, SECTION_IDS } from '@/constants/theme';

export function About() {
  return (
    <section id={SECTION_IDS.about} className="section-padding section-light">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            label="About"
            title="About Ananta One"
            variant="light"
            className="mb-8"
          />

          <motion.div {...ANIMATION.fadeUp} className="space-y-5 text-light-muted">
            <p className="text-base leading-relaxed sm:text-lg">
              <span className="font-medium text-light-heading">Ananta</span>, a
              Sanskrit word meaning &ldquo;infinite&rdquo;, reflects our belief
              that every business challenge has limitless solutions waiting to be
              discovered.
            </p>
            <p className="text-base leading-relaxed sm:text-lg">
              {BRAND.name} is a software development agency. We partner with
              businesses worldwide to build custom applications, ecommerce
              experiences, WordPress sites, API integrations, and CRM tooling,
              plus products like our Collection Tree Shopify app.
            </p>
            <p className="text-base leading-relaxed sm:text-lg">
              Our approach goes beyond project delivery. We invest in long-term
              partnerships by continuously optimizing, automating, and scaling your
              business as it grows.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

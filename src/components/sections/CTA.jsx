import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';

export function CTA() {
  const navigate = useNavigate();

  return (
    <section className="section-padding bg-dark">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="brand-cta-surface relative overflow-hidden rounded-2xl px-6 py-12 sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14"
        >
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary via-primary/40 to-secondary/80"
            aria-hidden
          />
          <div className="pointer-events-none absolute -left-16 top-8 h-48 w-48 rounded-full bg-primary/10 blur-[72px]" />
          <div className="pointer-events-none absolute -bottom-24 right-0 h-56 w-56 rounded-full bg-secondary/12 blur-[80px]" />

          <div className="relative max-w-xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Scale Your Business?
            </h2>
            <p className="mt-4 text-base text-white/70 sm:text-lg">
              Let&apos;s plan, build, and ship software that grows with your business.
            </p>
          </div>

          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Button variant="gradient" size="lg" onClick={() => navigate(ROUTES.contact)}>
              Book Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate(ROUTES.contact)}>
              Talk to Expert
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

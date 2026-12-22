import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';
import { buttonVariants } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { whyAnantaChallenges } from '@/data/whyAnanta';
import { useEnquiryModal } from '@/hooks/useEnquiryModal';
import { cn } from '@/lib/utils';
import { SECTION_IDS } from '@/constants/theme';

function ChallengeCard({ challenge, index }) {
  const { openModal } = useEnquiryModal();
  const Icon = challenge.icon;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -2 }}
      onClick={() => openModal({ enquiryType: challenge.enquiryType })}
      className={cn(
        'group flex w-full cursor-pointer flex-col rounded-2xl border border-light-border bg-white p-6 text-left shadow-sm',
        'transition-all hover:border-brand-button/30 hover:shadow-md',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-button/35',
      )}
    >
      <Icon
        className="h-7 w-7 text-brand-button"
        strokeWidth={1.5}
        aria-hidden
      />

      <h3 className="mt-5 font-heading text-lg font-semibold text-light-heading sm:text-xl">
        {challenge.headline}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-light-muted sm:text-base">
        {challenge.description}
      </p>

      <span className="mt-6 inline-flex w-fit rounded-full border border-light-border bg-light px-3.5 py-1.5 text-xs font-medium text-light-muted transition-colors group-hover:border-brand-button/25 group-hover:text-light-heading">
        {challenge.badge}
      </span>
    </motion.button>
  );
}

export function WhyChooseUs() {
  return (
    <section id={SECTION_IDS.whyUs} className="section-padding section-light">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl border border-light-border bg-white p-6 shadow-sm sm:p-9 lg:p-12"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-dark">
              Why Ananta One
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-light-heading sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
              Your Business Has Challenges.
              <br className="hidden sm:block" /> We Build the Solutions.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-light-muted sm:text-lg">
              From a simple idea to complex business systems, we turn technology
              challenges into opportunities for growth.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-6">
            {whyAnantaChallenges.map((challenge, index) => (
              <ChallengeCard key={challenge.id} challenge={challenge} index={index} />
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-light-border bg-light px-6 py-8 text-center sm:mt-10 sm:px-10 sm:py-10">
            <p className="font-heading text-lg font-semibold text-light-heading sm:text-xl">
              One technology partner. Solutions built around your business.
            </p>

            <ScrollLink
              to={SECTION_IDS.enquiry}
              smooth
              offset={-80}
              duration={500}
              className={cn(
                buttonVariants({ variant: 'gradient', size: 'lg' }),
                'mt-6 inline-flex',
              )}
            >
              Let&apos;s Solve Your Challenge
              <ArrowRight className="h-4 w-4" />
            </ScrollLink>

            <p className="mt-4 text-sm text-light-muted">
              Discuss your project with Ananta One
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
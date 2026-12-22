import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { ROUTES } from '@/constants/routes';
import { BRAND } from '@/constants/theme';

export const enquiryHighlights = [
  'Response from real developers, not bots',
  'Custom software, integrations, CRM & ecommerce',
  'Clear scoping before we write a line of code',
];

export function EnquiryBlock({
  idPrefix = 'enquiry',
  showBackLink = false,
  motionMode = 'inView',
}) {
  const copyMotion =
    motionMode === 'onMount'
      ? {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
        }
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-60px' },
          transition: { duration: 0.5 },
        };

  const formMotion =
    motionMode === 'onMount'
      ? {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay: 0.08 },
        }
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-60px' },
          transition: { duration: 0.55, delay: 0.08 },
        };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
      <motion.div {...copyMotion} className="lg:pt-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary-dark">
          Get in touch
        </span>
        <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-light-heading sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
          Tell us what you&apos;re building. We&apos;ll help you ship it.
        </h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-light-muted sm:text-lg">
          Share your project details and {BRAND.name} will get back with next steps.
          Same enquiry flow as our consultation form, delivered securely via email.
        </p>

        <ul className="mt-8 space-y-3">
          {enquiryHighlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-light-muted sm:text-base">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Check className="h-3.5 w-3.5 text-primary-dark" strokeWidth={2.5} />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-light-muted">
          Prefer email?{' '}
          <a
            href={`mailto:${BRAND.email}`}
            className="font-medium text-primary-dark hover:text-secondary"
          >
            {BRAND.email}
          </a>
        </p>

        {showBackLink && (
          <Link
            to={ROUTES.home}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark hover:text-secondary"
          >
            ← Back to home
            <ArrowRight className="h-4 w-4 rotate-180" />
          </Link>
        )}
      </motion.div>

      <motion.div
        {...formMotion}
        className="rounded-2xl border border-light-border bg-white p-6 shadow-sm sm:p-8 lg:p-9"
      >
        <h3 className="font-heading text-xl font-semibold text-light-heading sm:text-2xl">
          Project enquiry
        </h3>
        <p className="mt-2 text-sm text-light-muted">
          Fields marked with <span className="text-red-500">*</span> are required.
        </p>

        <EnquiryForm
          variant="light"
          idPrefix={idPrefix}
          submitLabel="Submit Enquiry"
          className="mt-6"
        />

        <p className="mt-4 text-center text-xs text-light-muted">
          By submitting you agree to be contacted about your enquiry. No spam.
        </p>
      </motion.div>
    </div>
  );
}
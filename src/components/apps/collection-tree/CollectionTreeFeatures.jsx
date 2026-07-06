import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { collectionTreeApp } from '@/data/collectionTree';

export function CollectionTreeFeatures() {
  return (
    <section className="section-padding section-light">
      <Container>
        <SectionHeading
          label="Features"
          title="Everything You Need for Structured Collections"
          subtitle="Build nested subcollections, automate sorting, and improve navigation — all from a clean merchant-friendly UI."
          variant="light"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {collectionTreeApp.features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-light-border bg-light-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 inline-flex rounded-xl bg-accent-blue/10 p-3">
                  <Icon className="h-6 w-6 text-accent-blue" strokeWidth={1.75} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-light-heading">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-light-muted">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

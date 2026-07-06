import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import collectionTreeImg from '@/assets/images/collection-tree.png';

const showcaseItems = [
  {
    id: 'admin',
    label: 'Clean Admin UI',
    title: 'Manage subcategories with drag-and-drop simplicity',
    description:
      'Reorder subcollections visually, map parent-child relationships, and keep large catalogs organized without touching code.',
  },
  {
    id: 'storefront',
    label: 'Storefront Widget',
    title: 'Show subcategories on collection pages',
    description:
      'Display nested subcategories where shoppers need them — fully customizable to match your theme and brand.',
  },
  {
    id: 'seo',
    label: 'SEO & Navigation',
    title: 'Auto-generated breadcrumbs for every level',
    description:
      'Dynamic breadcrumbs reflect your hierarchy, improve internal linking, and help customers discover products faster.',
  },
];

export function CollectionTreeShowcase() {
  return (
    <section className="section-padding relative overflow-hidden bg-white">
      <Container>
        <SectionHeading
          label="Product Showcase"
          title="Built for Merchants, Loved by Shoppers"
          subtitle="From admin to storefront — Collection Tree keeps navigation clean at every touchpoint."
          variant="light"
        />

        <div className="space-y-16 lg:space-y-24">
          {showcaseItems.map((item, index) => {
            const reversed = index % 2 === 1;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                  reversed ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent-purple">
                    {item.label}
                  </span>
                  <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-light-heading sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-light-muted">
                    {item.description}
                  </p>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="relative"
                >
                  <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent-blue/10 to-accent-purple/10 blur-xl" />
                  <div className="relative overflow-hidden rounded-2xl border border-light-border bg-light-card p-3 shadow-lg">
                    <img
                      src={collectionTreeImg}
                      alt={item.title}
                      className="w-full rounded-xl object-contain"
                    />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import collectionTreeImg from '@/assets/images/collection-tree.png';

const showcaseItems = [
  {
    id: 'hierarchy',
    label: 'Collection Hierarchy',
    title: 'Unlimited nested subcollections',
    description:
      'Map parent-child relationships in admin and give shoppers a clear path through large catalogs, with drag-and-drop subcategory sorting.',
  },
  {
    id: 'search',
    label: 'Product Discovery',
    title: 'Search Within Collections',
    description:
      'Let customers search for products inside the collection they are browsing so they find what they need without leaving the page.',
  },
  {
    id: 'breadcrumbs',
    label: 'Storefront Navigation',
    title: 'Dynamic breadcrumb navigation',
    description:
      'Auto-generated breadcrumbs reflect your nested hierarchy and help shoppers understand where they are in your store.',
  },
];

export function CollectionTreeShowcase() {
  return (
    <section className="section-padding relative overflow-hidden bg-white">
      <Container>
        <SectionHeading
          label="Product Showcase"
          title="Built for Merchants, Loved by Shoppers"
          subtitle="Organize collections and simplify discovery, from admin to storefront."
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
                  <div className="brand-glow-frame absolute -inset-3 rounded-3xl blur-xl" />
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
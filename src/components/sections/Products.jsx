import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductCard } from '@/components/ui/ProductCard';
import { homeProducts } from '@/data/products';
import { SECTION_IDS } from '@/constants/theme';

export function Products() {
  return (
    <section id={SECTION_IDS.products} className="section-padding section-light">
      <Container>
        <SectionHeading
          label="Our Products"
          title="Products We Build & Maintain"
          subtitle="In-house software in production for real users, including Collection Tree, our Shopify app for nested collections and storefront navigation."
          variant="light"
        />

        <div className="grid gap-6 lg:gap-8">
          {homeProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              image={product.image}
              appStoreUrl={product.appStoreUrl}
              learnMoreUrl={product.detailPath}
              useAppStoreBadge={product.useAppStoreBadge}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

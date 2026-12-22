import { EnquiryBlock } from '@/components/sections/EnquiryBlock';
import { Container } from '@/components/ui/Container';
import { PageSeo } from '@/components/seo/PageSeo';

export function ContactPage() {
  return (
    <section className="section-padding section-light min-h-[calc(100dvh-5rem)] !pt-40 sm:!pt-44 lg:!pt-48">
      <PageSeo page="contact" />

      <Container>
        <EnquiryBlock
          idPrefix="contact-enquiry"
          showBackLink
          motionMode="onMount"
        />
      </Container>
    </section>
  );
}
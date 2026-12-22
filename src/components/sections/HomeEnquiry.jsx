import { Container } from '@/components/ui/Container';
import { EnquiryBlock } from '@/components/sections/EnquiryBlock';
import { SECTION_IDS } from '@/constants/theme';

export function HomeEnquiry() {
  return (
    <section id={SECTION_IDS.enquiry} className="section-padding section-light">
      <Container>
        <EnquiryBlock idPrefix="home-enquiry" motionMode="inView" />
      </Container>
    </section>
  );
}
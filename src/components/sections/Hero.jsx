import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-scroll';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { HeroServiceNodes } from '@/components/ui/HeroServiceNodes';
import { ROUTES } from '@/constants/routes';
import { SECTION_IDS } from '@/constants/theme';

function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 lg:bottom-6"
    >
      <Link
        to={SECTION_IDS.stats}
        spy
        smooth
        offset={-72}
        duration={600}
        aria-label="Scroll to see more"
        className="group flex flex-col items-center gap-1.5 text-muted transition-colors hover:text-white"
      >
        <span className="text-[10px] font-medium uppercase tracking-widest opacity-70 group-hover:opacity-100">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm group-hover:border-white/30 group-hover:bg-white/10"
        >
          <ChevronDown className="h-5 w-5" strokeWidth={1.75} />
        </motion.div>
      </Link>
    </motion.div>
  );
}

export function Hero() {
  const navigate = useNavigate();

  return (
    <section
      id={SECTION_IDS.home}
      className="hero-light relative flex min-h-[calc(100dvh-3rem)] flex-col overflow-x-hidden pt-[72px] sm:min-h-[calc(100dvh-3.5rem)] lg:min-h-[calc(100dvh-4rem)] lg:pt-20"
    >
      <div className="pointer-events-none absolute inset-0 grid-pattern-light" />
      <div className="pointer-events-none absolute -left-40 top-[-10%] h-[320px] w-[320px] rounded-full bg-secondary/[0.07] blur-[96px]" />
      <div className="pointer-events-none absolute -right-28 top-[18%] h-[280px] w-[280px] rounded-full bg-primary/[0.08] blur-[88px]" />

      <Container className="relative flex flex-1 items-center pb-14 pt-5 lg:pb-16 lg:pt-7">
        <div className="grid w-full items-center gap-5 lg:grid-cols-[3fr_2fr] lg:gap-6">
          <div className="min-w-0 lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center rounded-full border border-light-border bg-white px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-light-muted shadow-sm sm:px-4 sm:text-xs">
                Software Development • Integrations • Ecommerce
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-light-heading sm:text-5xl lg:text-[3.25rem]"
            >
              One Problem.
              <br />
              <span className="text-gradient">Infinite Solutions.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base leading-relaxed text-light-muted sm:text-lg"
            >
              We design and build custom software: web applications, ecommerce
              stores, integrations, and CRMs. Your business runs on systems
              that scale with you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button
                variant="gradient"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => navigate(ROUTES.contact)}
              >
                Book Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Link
                to={SECTION_IDS.services}
                spy
                smooth
                offset={-80}
                duration={500}
                className="w-full sm:w-auto"
              >
                <Button variant="outlineDark" size="lg" className="w-full sm:w-auto">
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex w-full min-w-0 items-center justify-center lg:min-h-[420px] xl:min-h-[480px]"
          >
            <HeroServiceNodes variant="light" />
          </motion.div>
        </div>
      </Container>

      {/* <ScrollIndicator /> */}

    </section>
  );
}


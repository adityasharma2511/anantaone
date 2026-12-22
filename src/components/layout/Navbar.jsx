import { useEffect, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { ArrowRight, ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '@/components/ui/Logo';
import { buttonVariants } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { NavDropdown } from '@/components/layout/NavDropdown';
import { navItems, productNavItems, serviceNavItems } from '@/data/navigation';
import { LIGHT_HEADER_ROUTES, ROUTES } from '@/constants/routes';
import { SECTION_IDS } from '@/constants/theme';
import { useEnquiryModal } from '@/hooks/useEnquiryModal';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { cn } from '@/lib/utils';

const sectionIds = Object.values(SECTION_IDS);

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === ROUTES.home;
  const isContact = location.pathname === ROUTES.contact;
  const lightHeader = LIGHT_HEADER_ROUTES.includes(location.pathname);
  const activeSection = useScrollSpy(sectionIds, isHome ? 100 : Number.MAX_SAFE_INTEGER);
  const { openModal } = useEnquiryModal();
  const showSolidHeader = scrolled || !isHome;
  const showDarkHeader = !lightHeader && (scrolled || !isHome);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    setMobileServicesOpen(false);
    setMobileProductsOpen(false);
  }, [location.pathname]);

  const scrollProps = {
    spy: true,
    smooth: true,
    offset: -80,
    duration: 500,
  };

  const navLinkClass = (isActive) =>
    cn(
      'relative cursor-pointer px-3 py-2 text-sm font-medium transition-colors',
      lightHeader
        ? cn('text-light-muted hover:text-light-heading', isActive && 'text-light-heading')
        : cn('text-muted hover:text-white', isActive && 'text-white'),
    );

  const mobileNavItemClass = cn(
    'rounded-lg px-3 py-3 text-base font-medium transition-colors',
    lightHeader
      ? 'text-light-muted hover:bg-light-heading/5 hover:text-light-heading'
      : 'text-muted hover:bg-white/5 hover:text-white',
  );

  const mobileNavSubItemClass = cn(
    'rounded-lg px-3 py-2 text-sm transition-colors',
    lightHeader
      ? 'text-light-muted hover:bg-light-heading/5 hover:text-light-heading'
      : 'text-muted hover:text-white',
  );

  const mobileNavBorderClass = lightHeader ? 'border-light-border' : 'border-white/10';

  const handleServiceEnquiry = (enquiryType) => {
    openModal({ enquiryType });
  };

  const renderScrollLink = (item, className, onNavigate) => {
    if (isHome) {
      return (
        <ScrollLink to={item.to} {...scrollProps} onClick={onNavigate} className={className}>
          {item.label}
        </ScrollLink>
      );
    }

    return (
      <RouterLink to={`${ROUTES.home}#${item.to}`} onClick={onNavigate} className={className}>
        {item.label}
      </RouterLink>
    );
  };

  const isNavActive = (item) => {
    if (item.type === 'route') {
      return location.pathname === item.to;
    }
    return isHome && activeSection === item.to;
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300',
        lightHeader
          ? cn(
              'border-light-border bg-white/85 backdrop-blur-md',
              scrolled && 'shadow-sm shadow-black/[0.06]',
            )
          : showDarkHeader
            ? 'border-white/10 bg-[#07091a] shadow-lg shadow-black/40'
            : 'border-transparent bg-transparent',
      )}
    >
      <Container>
        <nav className="flex h-[72px] items-center justify-between lg:h-20">
          <RouterLink to={ROUTES.home} className="cursor-pointer" aria-label="Go to home">
            <Logo variant="header" light={lightHeader} />
          </RouterLink>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              if (item.type === 'services') {
                return (
                  <NavDropdown
                    key={item.label}
                    label={item.label}
                    sectionId={item.to}
                    isHome={isHome}
                    scrollProps={scrollProps}
                    lightHeader={lightHeader}
                    showSolidHeader={showSolidHeader}
                    isActive={isHome && activeSection === item.to}
                    linkClassName={navLinkClass(isHome && activeSection === item.to)}
                    items={serviceNavItems}
                    onServiceClick={handleServiceEnquiry}
                  />
                );
              }

              if (item.type === 'products') {
                return (
                  <NavDropdown
                    key={item.label}
                    label={item.label}
                    sectionId={item.to}
                    isHome={isHome}
                    scrollProps={scrollProps}
                    lightHeader={lightHeader}
                    showSolidHeader={showSolidHeader}
                    isActive={isHome && activeSection === item.to}
                    linkClassName={navLinkClass(isHome && activeSection === item.to)}
                    items={productNavItems}
                  />
                );
              }

              if (item.type === 'route') {
                return (
                  <li key={item.label} className="relative">
                    <RouterLink
                      to={item.to}
                      className={navLinkClass(isNavActive(item))}
                    >
                      {item.label}
                    </RouterLink>
                    {isNavActive(item) && (
                      <span className="nav-indicator" />
                    )}
                  </li>
                );
              }

              return (
                <li key={item.to} className="relative">
                  {renderScrollLink(item, navLinkClass(isNavActive(item)))}
                  {isNavActive(item) && (
                    <span className="nav-indicator" />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <RouterLink
              to={ROUTES.contact}
              className={cn(buttonVariants({ variant: 'gradient', size: 'sm' }))}
            >
              Book Consultation
              <ArrowRight className="h-4 w-4" />
            </RouterLink>
          </div>

          <button
            type="button"
            className={cn(
              'inline-flex items-center justify-center rounded-lg p-2 transition-colors lg:hidden',
              lightHeader
                ? 'text-light-muted hover:bg-light-heading/5 hover:text-light-heading'
                : 'text-muted hover:bg-white/5 hover:text-white',
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={cn(
              'overflow-hidden border-t backdrop-blur-xl lg:hidden',
              lightHeader
                ? 'border-light-border bg-white/98'
                : 'border-border bg-dark/95',
            )}
          >
            <Container className="py-6">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => {
                  if (item.type === 'services') {
                    return (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((open) => !open)}
                          className={cn('flex w-full items-center justify-between', mobileNavItemClass)}
                        >
                          {item.label}
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform',
                              mobileServicesOpen && 'rotate-180',
                            )}
                          />
                        </button>
                        {mobileServicesOpen && (
                          <ul className={cn('mb-2 ml-3 border-l pl-3', mobileNavBorderClass)}>
                            <li>
                              {renderScrollLink(
                                item,
                                cn('block text-primary-dark', mobileNavSubItemClass),
                                () => setIsOpen(false),
                              )}
                            </li>
                            {serviceNavItems.map((service) =>
                              service.href ? (
                                <li key={service.id}>
                                  <a
                                    href={service.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn('flex w-full items-center gap-2 text-left', mobileNavSubItemClass)}
                                  >
                                    {service.label}
                                    <ExternalLink className="h-3.5 w-3.5" />
                                  </a>
                                </li>
                              ) : (
                                <li key={service.id}>
                                  <button
                                    type="button"
                                    className={cn('block w-full text-left', mobileNavSubItemClass)}
                                    onClick={() => {
                                      setIsOpen(false);
                                      openModal({ enquiryType: service.enquiryType });
                                    }}
                                  >
                                    {service.label}
                                  </button>
                                </li>
                              ),
                            )}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  if (item.type === 'products') {
                    return (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((open) => !open)}
                          className={cn('flex w-full items-center justify-between', mobileNavItemClass)}
                        >
                          {item.label}
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform',
                              mobileProductsOpen && 'rotate-180',
                            )}
                          />
                        </button>
                        {mobileProductsOpen && (
                          <ul className={cn('mb-2 ml-3 border-l pl-3', mobileNavBorderClass)}>
                            <li>
                              {renderScrollLink(
                                item,
                                cn('block text-primary-dark', mobileNavSubItemClass),
                                () => setIsOpen(false),
                              )}
                            </li>
                            {productNavItems.map((product) => (
                              <li key={product.id}>
                                <RouterLink
                                  to={product.to}
                                  onClick={() => setIsOpen(false)}
                                  className={cn('block', mobileNavSubItemClass)}
                                >
                                  {product.label}
                                </RouterLink>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  if (item.type === 'route') {
                    return (
                      <li key={item.label}>
                        <RouterLink
                          to={item.to}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            mobileNavItemClass,
                            'block',
                            isContact &&
                              (lightHeader ? 'text-light-heading' : 'text-white'),
                          )}
                        >
                          {item.label}
                        </RouterLink>
                      </li>
                    );
                  }

                  return (
                    <li key={item.to}>
                      {renderScrollLink(
                        item,
                        cn(
                          mobileNavItemClass,
                          'block',
                          isNavActive(item) &&
                            (lightHeader ? 'text-light-heading' : 'text-white'),
                        ),
                        () => setIsOpen(false),
                      )}
                    </li>
                  );
                })}
              </ul>
              <RouterLink
                to={ROUTES.contact}
                onClick={() => setIsOpen(false)}
                className={cn(buttonVariants({ variant: 'gradient', size: 'md' }), 'mt-4 w-full')}
              >
                Book Consultation
                <ArrowRight className="h-4 w-4" />
              </RouterLink>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
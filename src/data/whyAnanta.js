import { LayoutGrid, Plug, ShoppingCart, Workflow } from 'lucide-react';

export const whyAnantaChallenges = [
  {
    id: 'ecommerce',
    headline: 'eCommerce not performing?',
    description:
      'Build better shopping experiences with Shopify and custom ecommerce solutions.',
    badge: 'Ecommerce Development',
    enquiryType: 'Shopify / Ecommerce Development',
    icon: ShoppingCart,
  },
  {
    id: 'automation',
    headline: 'Too much manual work?',
    description: 'Automate repetitive processes and connect your business tools.',
    badge: 'AI & Automation',
    enquiryType: 'Custom Development',
    icon: Workflow,
  },
  {
    id: 'custom-software',
    headline: "Off-the-shelf software isn't enough?",
    description: 'Build custom applications, dashboards, and business platforms.',
    badge: 'Custom Software',
    enquiryType: 'Custom Development',
    icon: LayoutGrid,
  },
  {
    id: 'integrations',
    headline: "Your systems don't connect?",
    description: 'Integrate APIs, CRM, ecommerce, and third-party platforms.',
    badge: 'Integrations',
    enquiryType: 'API Integrations',
    icon: Plug,
  },
];
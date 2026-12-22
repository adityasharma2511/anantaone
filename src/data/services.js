import {
  Code2,
  Globe,
  Plug,
  Rocket,
  ScanSearch,
  ShieldCheck,
  ShoppingBag,
  Smile,
  Users,
} from 'lucide-react';
import { EXTERNAL_LINKS } from '@/constants/links';
export const featuredServices = [
  {
    id: 'custom-development',
    title: 'Custom Development',
    description:
      'Tailored web apps, dashboards, and business software built to fit your workflows, from MVP to production-grade systems.',
    icon: Code2,
    iconBg: 'bg-orange-500/10',
    iconColor: 'text-orange-500',
    enquiryType: 'Custom Development',
  },
  {
    id: 'shopify-ecommerce',
    title: 'Shopify & Ecommerce Development',
    description:
      'Store builds, theme customization, migrations, custom apps, and performance tuning for Shopify and modern ecommerce stacks.',
    icon: ShoppingBag,
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-500',
    enquiryType: 'Shopify / Ecommerce Development',
  },
  {
    id: 'wordpress-development',
    title: 'WordPress Development',
    description:
      'Custom themes, plugins, and secure WordPress sites: marketing sites, content hubs, and WooCommerce where you need it.',
    icon: Globe,
    iconBg: 'bg-indigo-500/10',
    iconColor: 'text-indigo-500',
    enquiryType: 'WordPress Development',
  },
  {
    id: 'api-integrations',
    title: 'API Integrations',
    description:
      'Connect your tools and data: payment gateways, ERPs, marketing platforms, webhooks, and third-party APIs that work reliably at scale.',
    icon: Plug,
    iconBg: 'bg-violet-500/10',
    iconColor: 'text-violet-500',
    enquiryType: 'API Integrations',
  },
  {
    id: 'crm-development',
    title: 'CRM Development',
    description:
      'Custom CRM modules, pipelines, and integrations so sales and support teams get one source of truth, not another spreadsheet.',
    icon: Users,
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-500',
    enquiryType: 'CRM Development',
  },
  {
    id: 'website-audit',
    title: 'Website Audit',
    description:
      'Free store and site audits with actionable insights on performance, UX, and conversion opportunities powered by Store Radar.',
    icon: ScanSearch,
    iconBg: 'bg-rose-500/10',
    iconColor: 'text-rose-500',
    href: EXTERNAL_LINKS.storeRadar,
    linkLabel: 'Run free audit',
    external: true,
  },
];

export const stats = [
  { id: 'projects', value: '50+', countTo: 50, suffix: '+', label: 'Projects Delivered', icon: Rocket },
  { id: 'clients', value: '30+', countTo: 30, suffix: '+', label: 'Happy Clients', icon: Smile },
  { id: 'products', value: '1+', countTo: 1, suffix: '+', label: 'Products Shipped', icon: Code2 },
  { id: 'countries', value: '5+', countTo: 5, suffix: '+', label: 'Countries Served', icon: Globe },
  {
    id: 'focus',
    value: '100%',
    countTo: 100,
    suffix: '%',
    label: 'Client Satisfaction',
    icon: ShieldCheck,
  },
];

export const heroNodes = [
  {
    id: 'custom-dev',
    label: 'Custom Development',
    angle: -90,
    icon: Code2,
    iconColor: 'text-orange-400',
  },
  {
    id: 'shopify',
    label: 'Shopify & Ecommerce',
    angle: -18,
    icon: ShoppingBag,
    iconColor: 'text-emerald-400',
  },
  {
    id: 'wordpress',
    label: 'WordPress',
    angle: 54,
    icon: Globe,
    iconColor: 'text-indigo-400',
  },
  {
    id: 'api',
    label: 'API Integrations',
    angle: 126,
    icon: Plug,
    iconColor: 'text-violet-400',
  },
  {
    id: 'crm',
    label: 'CRM Development',
    angle: 198,
    icon: Users,
    iconColor: 'text-cyan-400',
  },
];
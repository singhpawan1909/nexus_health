import { NavItem, Service, Insight, Testimonial } from './types';

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Our Mission', href: '/about#mission' },
      { label: 'Leadership', href: '/about#leadership' },
      { label: 'History', href: '/about#history' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Clinical Solutions', href: '/services/clinical' },
      { label: 'Health Technology', href: '/services/tech' },
      { label: 'Pharmacy Care', href: '/services/pharmacy' },
      { label: 'Data Analytics', href: '/services/analytics' },
    ],
  },
  {
    label: 'Insights',
    href: '/insights',
  },
  {
    label: 'Careers',
    href: '/careers',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'clinical',
    title: 'Clinical Solutions',
    description: 'Advanced clinical pathways and patient-centered care models designed for better outcomes.',
    icon: 'Stethoscope',
    image: 'https://picsum.photos/seed/clinical/800/600',
  },
  {
    id: 'tech',
    title: 'Health Technology',
    description: 'Cutting-edge digital platforms that connect providers and patients seamlessly.',
    icon: 'Cpu',
    image: 'https://picsum.photos/seed/healthtech/800/600',
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy Care',
    description: 'Comprehensive medication management and specialty pharmacy services.',
    icon: 'Pill',
    image: 'https://picsum.photos/seed/pharmacy/800/600',
  },
  {
    id: 'analytics',
    title: 'Data Analytics',
    description: 'Transforming complex healthcare data into actionable insights for population health.',
    icon: 'BarChart3',
    image: 'https://picsum.photos/seed/analytics/800/600',
  },
];

export const INSIGHTS: Insight[] = [
  {
    id: '1',
    title: 'The Future of Value-Based Care in 2026',
    category: 'Industry Trends',
    date: 'March 10, 2026',
    image: 'https://picsum.photos/seed/insight1/600/400',
    excerpt: 'Exploring how data-driven models are reshaping the healthcare landscape for providers and patients.',
  },
  {
    id: '2',
    title: 'Leveraging AI for Patient Engagement',
    category: 'Technology',
    date: 'March 5, 2026',
    image: 'https://picsum.photos/seed/insight2/600/400',
    excerpt: 'How artificial intelligence is personalizing the patient journey and improving adherence.',
  },
  {
    id: '3',
    title: 'Mental Health: A Holistic Approach',
    category: 'Clinical',
    date: 'February 28, 2026',
    image: 'https://picsum.photos/seed/insight3/600/400',
    excerpt: 'Integrating behavioral health into primary care for a more complete patient experience.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Nexus Health has transformed how we manage our patient population. Their analytics tools are second to none.',
    author: 'Dr. Sarah Chen',
    role: 'Chief Medical Officer',
    company: 'Metro Health Systems',
  },
  {
    id: '2',
    quote: 'The level of innovation and professional support we receive from Nexus is exceptional. They are true partners.',
    author: 'James Wilson',
    role: 'CEO',
    company: 'Northwest Medical Group',
  },
];

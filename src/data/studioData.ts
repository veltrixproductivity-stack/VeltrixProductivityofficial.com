export const STUDIO_EMAIL = 'veltrixproductivity@gmail.com';
export const PLAY_STORE_DEV_URL =
  'https://play.google.com/store/apps/dev?id=5346892741232789110';
export const POCKIVA_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.veltrixproductivity.pockiva';
export const NEEDLY_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.veltrixproductivity.needly';
export const LIVE_WEBSITE_URL =
  'https://veltrixproductivity-stack.github.io/VeltrixProductivityofficial.com';

export interface ServiceModule {
  badge: string;
  title: string;
  items: string[];
}

export interface PricingTier {
  id: string;
  tag: string;
  name: string;
  priceRange: string;
  timeline: string;
  featured?: boolean;
  summary: string;
  deliverables: string[];
}

export const CLIENT_CAPABILITIES: ServiceModule[] = [
  {
    badge: 'Storefront',
    title: 'Amazon-Style E-Commerce Website',
    items: [
      'Fast, mobile-first product catalog with categories, search & filters.',
      'Product detail pages with multiple photos, sizes/variants & stock status.',
      'Shopping cart, order summary, and physical shop address + map integration.',
      'Smooth checkout with instant WhatsApp & Email order alerts.',
    ],
  },
  {
    badge: 'Owner Control',
    title: 'Full Seller Admin Panel',
    items: [
      'Add, edit, or hide products, prices, discounts, and inventory anytime.',
      'Track incoming customer orders and update status (Pending, Packed, Delivered).',
      'Manage storefront banners, featured categories, and seasonal offers.',
      'Accessible from any phone or laptop with secure admin login.',
    ],
  },
  {
    badge: 'Payments & Ads',
    title: 'Payment Gateway & Google AdSense',
    items: [
      'Razorpay, Cashfree, or Stripe setup supporting UPI, Cards & NetBanking.',
      'Cash on Delivery (COD) toggle and order invoice generation.',
      'Google AdSense-ready page layout, policy compliance & ad slot placement.',
      'Guidance for client KYC, PAN/Bank linkage & AdSense site verification.',
    ],
  },
  {
    badge: 'Launch',
    title: 'Custom Domain, SSL & Play Store Apps',
    items: [
      'Custom .com or .in domain connection with free HTTPS/SSL security.',
      'High-speed deployment via GitHub + modern cloud hosting (Vercel/Cloudflare).',
      'Optional companion Android app development & Google Play guidance.',
      'Full source code & admin credentials handed over after project completion.',
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    tag: 'Starter Business',
    name: 'Business & Store Showcase',
    priceRange: '₹15,000 – ₹25,000',
    timeline: '5–7 Days Delivery',
    summary:
      'Ideal for local shops, clinics, and service businesses needing a trustworthy online presence with Google AdSense readiness.',
    deliverables: [
      '5–7 custom responsive pages (Home, Products/Services, About, Contact)',
      'Physical shop address, Google Maps link & WhatsApp inquiry button',
      'Custom domain (.in / .com) connection + HTTPS SSL certificate',
      'Privacy Policy, Terms & AdSense-compliant layout structure',
      '1 round of UI polish + launch walkthrough',
    ],
  },
  {
    id: 'ecommerce',
    tag: 'Most Requested',
    name: 'Amazon-Style Store + Admin Panel',
    priceRange: '₹35,000 – ₹65,000',
    timeline: '12–20 Days Delivery',
    featured: true,
    summary:
      'Complete e-commerce platform built for retail shop owners: storefront, owner Admin Panel, payment gateway, custom domain & AdSense setup.',
    deliverables: [
      'Amazon-style product grid, category filters, search & cart checkout',
      'Owner Admin Panel to manage products, pricing, stock & order status',
      'Razorpay / Cashfree Payment Gateway (UPI, Cards, NetBanking) + COD',
      'Google AdSense script & policy pages configured cleanly',
      'Custom domain + cloud database setup + 2 UI revision rounds',
    ],
  },
  {
    id: 'custom',
    tag: 'Enterprise / Mobile',
    name: 'Custom Web Platform & Android App',
    priceRange: '₹80,000+',
    timeline: '3–6 Weeks Delivery',
    summary:
      'For multi-vendor marketplaces, custom CRM/ERP portals, or businesses wanting a dedicated Android app alongside their web store.',
    deliverables: [
      'Custom full-stack web architecture or multi-seller admin dashboards',
      'Optional native Android app built with Veltrix privacy-first standards',
      'Automated PDF invoicing, role-based access & custom API workflows',
      'Google Play Console publishing compliance & legal pages included',
      'Priority support & custom maintenance SLA options',
    ],
  },
];

export const PRE_WORK_STAGES = [
  {
    step: '01',
    title: 'Scope & 40% Advance',
    detail:
      'Before coding starts, we finalize the feature list, design layout, and timeline in writing. Work begins once 40% advance is received.',
  },
  {
    step: '02',
    title: 'Staging Demo & 30% Milestone',
    detail:
      'We deploy the working storefront and Admin Panel to a staging preview URL so you can test products, cart, and order management.',
  },
  {
    step: '03',
    title: 'Domain Launch & Final 30%',
    detail:
      'After final payment, we connect your custom domain (.com/.in), enable SSL & live payments, and hand over admin & repository access.',
  },
];

export const CLIENT_PREREQUISITES = [
  'Business / Store Name, Logo (if available), Shop Address & Contact Number',
  'Product Photos, Titles, Prices, Categories & Initial Stock List',
  'Preferred Custom Domain Name (e.g., yourstore.in or yourstore.com)',
  'Owner PAN, Bank Account & GST (if applicable) for Razorpay/Cashfree KYC',
  'Google account access for Google AdSense & Domain DNS verification',
];

export const THIRD_PARTY_NOTES = [
  {
    label: 'Custom Domain',
    value: '~₹800 – ₹1,200 / year',
    note: 'Registered directly in client’s own account (GoDaddy / Namecheap / Cloudflare).',
  },
  {
    label: 'Hosting & Database',
    value: 'Free Tier or ₹500 – ₹2,000 / mo',
    note: 'Depends on traffic, image storage, and active order volume.',
  },
  {
    label: 'Payment Gateway Fee',
    value: '~2% per transaction',
    note: 'Charged directly by Razorpay / Cashfree per successful online order.',
  },
  {
    label: 'Monthly AMC (Optional)',
    value: '₹2,000 – ₹5,000 / month',
    note: 'Optional backups, feature tweaks, banner updates & priority support.',
  },
];

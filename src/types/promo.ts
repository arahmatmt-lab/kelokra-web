export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  primaryColor: string;
  fontFamily: "Plus Jakarta Sans" | "Inter";
  darkModeAllowToggle: boolean;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  newsletterEnabled: boolean;
  contactEmail: string;
  contactAddress: string;
  socialInstagram: string;
  socialTiktok: string;
  socialYoutube: string;
  footerNote: string;
}

export interface HomeBenefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface HomeStat {
  id: string;
  label: string;
  value: string;
}

export interface HomeContent {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroSecondaryCta: string;
  benefitsTitle: string;
  benefitsSubtitle: string;
  benefits: HomeBenefit[];
  showStats: boolean;
  stats: HomeStat[];
  closingTitle: string;
  closingSubtitle: string;
}

export interface AboutContent {
  headline: string;
  profile: string;
  vision: string;
  missions: string[];
  problemsSolved: string[];
  advantages: string[];
  teamNote: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  active: boolean;
  order: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Dashboard" | "Kasir POS" | "Produk & Stok" | "Laporan" | "Pengaturan" | "Video Demo";
  mediaType: "mockup" | "image" | "video";
  mockupKey?: "dashboard" | "pos" | "products" | "reports" | "settings";
  url: string;
  caption: string;
  visible: boolean;
  order: number;
}

export interface PricingPackage {
  id: string;
  name: string;
  subtitle: string;
  priceText: string;
  billingPeriod: string;
  askPriceOnly: boolean;
  highlighted: boolean;
  badgeText: string;
  features: string[];
  visible: boolean;
  order: number;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  businessName: string;
  rating: number;
  comment: string;
  visible: boolean;
  order: number;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  thumbnailUrl: string;
  excerpt: string;
  content: string;
  status: "DRAFT" | "PUBLISHED";
  author: string;
  publishedAt: string;
  updatedAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  visible: boolean;
  order: number;
}

export interface WhatsAppSettings {
  enabled: boolean;
  phoneDisplay: string;
  phoneDigits: string;
  generalMessage: string;
  packageMessageTemplate: string;
  buttonLabels: {
    navbar: string;
    hero: string;
    feature: string;
    package: string;
    askPrice: string;
  };
  positions: {
    navbar: boolean;
    hero: boolean;
    footer: boolean;
    floating: boolean;
  };
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogImageUrl: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  replyContact: string;
  subject: string;
  message: string;
  status: "BARU" | "DIPROSES" | "SELESAI";
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface AdminAccount {
  id: string;
  name: string;
  username: string;
  passwordHash: string;
  passwordSalt: string;
  role: "SUPER_ADMIN" | "EDITOR";
  active: boolean;
  lastLogin: string;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  module: string;
  details: string;
}

export interface AnalyticsSummary {
  pageViews: number;
  whatsappClicks: number;
  contactSubmissions: number;
  lastUpdatedAt: string;
}

export interface PromoCmsContent {
  site: SiteSettings;
  home: HomeContent;
  about: AboutContent;
  features: FeatureItem[];
  gallery: GalleryItem[];
  packages: PricingPackage[];
  testimonials: TestimonialItem[];
  articles: BlogArticle[];
  faqs: FaqItem[];
  whatsapp: WhatsAppSettings;
  seo: SeoSettings;
}

export interface PromoFullState {
  cms: PromoCmsContent;
  messages: ContactMessage[];
  subscribers: NewsletterSubscriber[];
  admins: AdminAccount[];
  logs: ActivityLog[];
  analytics: AnalyticsSummary;
}

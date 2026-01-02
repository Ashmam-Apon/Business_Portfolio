export interface SiteConfig {
  name: string;
  tagline: string;
  logoUrl: string;
  email: string;
  phone: string;
  address: string;
  socialLinkedin: string;
  socialTwitter: string;
}

export interface HeroSection {
  title: string;
  subtitle: string;
  ctaText: string;
  backgroundImage: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Storing icon name as string
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  client?: string;
}

export interface InsightPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  coverImage: string;
}

export interface AppData {
  config: SiteConfig;
  hero: HeroSection;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  insights: InsightPost[];
}

export type ThemeMode = 'light' | 'dark';

export interface AppContextType {
  data: AppData;
  updateData: (newData: Partial<AppData>) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  isAdmin: boolean;
  toggleAdmin: () => void;
}

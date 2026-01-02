import { AppData } from './types';

export const DEFAULT_DATA: AppData = {
  config: {
    name: "Nexus Innovations",
    tagline: "Building the Future, Today.",
    logoUrl: "", 
    email: "contact@nexusinnovations.com",
    phone: "+1 (555) 123-4567",
    address: "123 Tech Park, Silicon Valley, CA",
    socialLinkedin: "https://linkedin.com",
    socialTwitter: "https://twitter.com"
  },
  hero: {
    title: "Transforming Ideas into Digital Reality",
    subtitle: "We provide cutting-edge solutions for modern businesses looking to scale and succeed.",
    ctaText: "Get Started",
    backgroundImage: "https://picsum.photos/1920/1080?grayscale"
  },
  services: [
    {
      id: "1",
      title: "Digital Strategy",
      description: "Comprehensive roadmaps to guide your digital transformation journey.",
      iconName: "Compass"
    },
    {
      id: "2",
      title: "UI/UX Design",
      description: "User-centric design that drives engagement and satisfaction.",
      iconName: "Palette"
    },
    {
      id: "3",
      title: "Web Development",
      description: "Robust, scalable, and high-performance web applications.",
      iconName: "Code"
    }
  ],
  portfolio: [
    {
      id: "1",
      title: "FinTech Dashboard",
      category: "Web App",
      description: "A real-time financial analytics platform for enterprise clients.",
      imageUrl: "https://picsum.photos/800/600?random=1",
      client: "Global Bank Corp"
    },
    {
      id: "2",
      title: "Eco E-Commerce",
      category: "E-Commerce",
      description: "Sustainable product marketplace with seamless checkout.",
      imageUrl: "https://picsum.photos/800/600?random=2",
      client: "GreenLife"
    }
  ],
  insights: [
    {
      id: "1",
      title: "The Future of AI in Business",
      date: "2023-10-15",
      excerpt: "How artificial intelligence is reshaping the corporate landscape.",
      content: "AI is not just a buzzword; it is a fundamental shift in how we operate...",
      coverImage: "https://picsum.photos/800/400?random=3"
    },
    {
      id: "2",
      title: "Sustainable Tech Trends",
      date: "2023-11-02",
      excerpt: "Why green technology is the next big investment opportunity.",
      content: "Sustainability is becoming a core metric for tech evaluation...",
      coverImage: "https://picsum.photos/800/400?random=4"
    }
  ]
};

export const ICONS_LIST = ['Compass', 'Palette', 'Code', 'Smartphone', 'BarChart', 'Globe', 'Zap', 'Shield'];

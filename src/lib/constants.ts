export interface NavItem {
  id: string;
  label: string;
  href: string;
  route?: string;
}

export const ROUTES = {
  home: '/',
  projects: '/projects',
  analyticsLab: '/analytics-lab',
  admin: '/admin',
  fraudDetection: '/projects/credit-card-fraud-detection',
  agriculturalPrediction: '/projects/agricultural-price-prediction',
  retailAnalysis: '/projects/retail-sales-analysis',
} as const;

export const PORTFOLIO_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'analytics-lab', label: 'Analytics Lab', href: '/analytics-lab', route: '/analytics-lab' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

import React, { useState, useMemo, useRef } from 'react';
import { 
  Code2, 
  Briefcase, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  DollarSign, 
  Star, 
  User, 
  BarChart3,
  X,
  Download,
  ChevronLeft,
  ChevronRight,
  Database,
  Server,
  Globe,
  Cpu,
  Cloud,
  TrendingUp,
  Award,
  Users,
  Mail,
  Phone,
  MapPin,
  Heart,
  Menu,
  Home,
  UserCircle,
  MessageCircle,
  Sparkles,
  Zap,
  Shield,
  Target,
  CheckCircle,
  Send,
  Layers,
  Triangle,
  Hexagon,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  ChevronDown,
  Eye
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Google Fonts - Add these to your HTML head or import in your CSS
// <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

// ============================================================================
// TYPES AND INTERFACES
// ============================================================================

export interface Project {
  id: string;
  title: string;
  client: string;
  description: string;
  longDescription: string;
  techStack: string[];
  rating: number;
  completionDate: string;
  duration: string;
  budget: string;
  category: 'web' | 'mobile' | 'backend';
  images: {
    thumbnail: string;
    before: string;
    after: string;
    gallery: string[];
  };
  architecture: {
    components: Array<{
      name: string;
      type: 'frontend' | 'backend' | 'database' | 'api' | 'service';
      position: { x: number; y: number };
      connections: string[];
    }>;
  };
  metrics: {
    performance: number;
    userSatisfaction: number;
    codeQuality: number;
    deliveryTime: number;
  };
  testimonial?: string;
}

export interface DashboardMetrics {
  totalProjects: number;
  avgRating: number;
  totalRevenue: string;
  completionRate: number;
  techStackUsage: Record<string, number>;
  monthlyProjects: Array<{ month: string; count: number; revenue: number }>;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  logo?: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

export interface NavigationConfig {
  showHome: boolean;
  showAbout: boolean;
  showContact: boolean;
  customPages?: Array<{
    id: string;
    label: string;
    component: React.ComponentType;
  }>;
}

export interface ProjectGalleryTemplateProps {
  // Core data
  projects?: Project[];
  dashboardMetrics?: DashboardMetrics;
  companyInfo?: CompanyInfo;
  
  // Configuration
  navigationConfig?: NavigationConfig;
  showDashboard?: boolean;
  enableFiltering?: boolean;
  enableSearch?: boolean;
  enableExport?: boolean;
  
  // Customization
  theme?: {
    primaryGradient: string;
    secondaryGradient: string;
    accentColor: string;
    backgroundColor: string;
  };
  
  // Callbacks
  onProjectClick?: (project: Project) => void;
  onContactSubmit?: (formData: any) => void;
  onExportProject?: (project: Project) => void;
  
  // Labels and text
  labels?: {
    dashboard: {
      title: string;
      totalProjects: string;
      avgRating: string;
      totalRevenue: string;
      completionRate: string;
    };
    filters: {
      searchPlaceholder: string;
      categoryAll: string;
      categoryWeb: string;
      categoryMobile: string;
      categoryBackend: string;
      techStackLabel: string;
      ratingLabel: string;
      clearFilters: string;
    };
    project: {
      viewDetails: string;
      exportProject: string;
      close: string;
      rating: string;
      completionDate: string;
      duration: string;
      budget: string;
      techStack: string;
      architecture: string;
      metrics: string;
      testimonial: string;
      description: string;
    };
    navigation: {
      home: string;
      about: string;
      contact: string;
    };
    common: {
      noProjectsFound: string;
      noProjectsFoundDescription: string;
      loading: string;
      error: string;
    };
  };
}

type Page = 'home' | 'about' | 'contact';

// ============================================================================
// DEFAULT DATA
// ============================================================================

const defaultProjects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform Redesign',
    client: 'TechCorp Inc.',
    description: 'Complete redesign of an e-commerce platform with modern UI/UX and improved performance',
    longDescription: 'This project involved a complete overhaul of TechCorp\'s existing e-commerce platform. The goals were to modernize the user interface, improve performance, and increase conversion rates. We implemented a new design system, optimized the checkout process, and integrated advanced analytics.',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
    rating: 4.9,
    completionDate: '2024-03-15',
    duration: '3 months',
    budget: '$45,000',
    category: 'web',
    images: {
      thumbnail: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
      before: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=1200',
      after: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gallery: [
        'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    architecture: {
      components: [
        { name: 'React Frontend', type: 'frontend', position: { x: 100, y: 50 }, connections: ['api-gateway'] },
        { name: 'API Gateway', type: 'api', position: { x: 300, y: 50 }, connections: ['user-service', 'product-service'] },
        { name: 'User Service', type: 'backend', position: { x: 200, y: 150 }, connections: ['database'] },
        { name: 'Product Service', type: 'backend', position: { x: 400, y: 150 }, connections: ['database'] },
        { name: 'PostgreSQL', type: 'database', position: { x: 300, y: 250 }, connections: [] }
      ]
    },
    metrics: {
      performance: 95,
      userSatisfaction: 92,
      codeQuality: 88,
      deliveryTime: 100
    },
    testimonial: 'Outstanding work! The new platform exceeded our expectations and increased our conversion rate by 35%.'
  },
  {
    id: '2',
    title: 'Mobile Banking App',
    client: 'FinanceFirst Bank',
    description: 'Secure mobile banking application with biometric authentication and real-time transactions',
    longDescription: 'Developed a comprehensive mobile banking solution for FinanceFirst Bank, featuring advanced security measures, intuitive user interface, and seamless transaction processing. The app includes biometric authentication, real-time notifications, and comprehensive account management features.',
    techStack: ['React Native', 'TypeScript', 'Firebase', 'Node.js', 'MongoDB'],
    rating: 4.8,
    completionDate: '2024-02-20',
    duration: '4 months',
    budget: '$65,000',
    category: 'mobile',
    images: {
      thumbnail: 'https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=800',
      before: 'https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=1200',
      after: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gallery: [
        'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    architecture: {
      components: [
        { name: 'React Native App', type: 'frontend', position: { x: 100, y: 50 }, connections: ['api-server'] },
        { name: 'API Server', type: 'api', position: { x: 300, y: 50 }, connections: ['auth-service', 'transaction-service'] },
        { name: 'Auth Service', type: 'service', position: { x: 200, y: 150 }, connections: ['mongodb'] },
        { name: 'Transaction Service', type: 'service', position: { x: 400, y: 150 }, connections: ['mongodb'] },
        { name: 'MongoDB', type: 'database', position: { x: 300, y: 250 }, connections: [] }
      ]
    },
    metrics: {
      performance: 92,
      userSatisfaction: 96,
      codeQuality: 90,
      deliveryTime: 95
    },
    testimonial: 'The app has transformed our customer experience. User engagement increased by 50% since launch.'
  },
  {
    id: '3',
    title: 'CRM Dashboard System',
    client: 'SalesMax Solutions',
    description: 'Comprehensive CRM dashboard with advanced analytics and reporting capabilities',
    longDescription: 'Built a powerful CRM dashboard system for SalesMax Solutions to streamline their sales processes and provide actionable insights. The system includes lead management, sales pipeline tracking, advanced reporting, and team collaboration features.',
    techStack: ['Vue.js', 'Python', 'Django', 'Redis', 'MySQL'],
    rating: 4.7,
    completionDate: '2024-01-10',
    duration: '2.5 months',
    budget: '$38,000',
    category: 'web',
    images: {
      thumbnail: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      before: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200',
      after: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gallery: [
        'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    architecture: {
      components: [
        { name: 'Vue.js Frontend', type: 'frontend', position: { x: 100, y: 50 }, connections: ['django-api'] },
        { name: 'Django API', type: 'api', position: { x: 300, y: 50 }, connections: ['redis', 'mysql'] },
        { name: 'Redis Cache', type: 'service', position: { x: 200, y: 150 }, connections: [] },
        { name: 'MySQL Database', type: 'database', position: { x: 400, y: 150 }, connections: [] }
      ]
    },
    metrics: {
      performance: 88,
      userSatisfaction: 94,
      codeQuality: 92,
      deliveryTime: 90
    },
    testimonial: 'The CRM system has revolutionized our sales process. We\'ve seen a 40% increase in lead conversion rates.'
  },
  {
    id: '4',
    title: 'AI-Powered Analytics Platform',
    client: 'DataInsight Corp',
    description: 'Advanced analytics platform with machine learning capabilities and real-time data processing',
    longDescription: 'Developed a cutting-edge analytics platform that leverages artificial intelligence and machine learning to provide deep insights into business data. The platform includes real-time data processing, predictive analytics, and interactive dashboards with advanced visualization capabilities.',
    techStack: ['Python', 'TensorFlow', 'React', 'FastAPI', 'PostgreSQL', 'Redis'],
    rating: 4.9,
    completionDate: '2024-04-05',
    duration: '5 months',
    budget: '$85,000',
    category: 'backend',
    images: {
      thumbnail: 'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800',
      before: 'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1200',
      after: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gallery: [
        'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    architecture: {
      components: [
        { name: 'React Dashboard', type: 'frontend', position: { x: 100, y: 50 }, connections: ['fastapi-gateway'] },
        { name: 'FastAPI Gateway', type: 'api', position: { x: 300, y: 50 }, connections: ['ml-service', 'data-service'] },
        { name: 'ML Service', type: 'service', position: { x: 200, y: 150 }, connections: ['postgresql', 'redis'] },
        { name: 'Data Service', type: 'service', position: { x: 400, y: 150 }, connections: ['postgresql'] },
        { name: 'PostgreSQL', type: 'database', position: { x: 300, y: 250 }, connections: [] },
        { name: 'Redis Cache', type: 'service', position: { x: 500, y: 250 }, connections: [] }
      ]
    },
    metrics: {
      performance: 96,
      userSatisfaction: 95,
      codeQuality: 94,
      deliveryTime: 85
    },
    testimonial: 'The AI platform has given us unprecedented insights into our data. We\'ve improved decision-making by 60%.'
  },
  {
    id: '5',
    title: 'Food Delivery Mobile App',
    client: 'QuickBite Delivery',
    description: 'Full-featured food delivery application with real-time tracking and payment integration',
    longDescription: 'Created a comprehensive food delivery mobile application that connects restaurants, delivery drivers, and customers. Features include real-time order tracking, secure payment processing, restaurant management dashboard, and driver coordination system.',
    techStack: ['React Native', 'Node.js', 'Socket.io', 'Stripe', 'MongoDB', 'AWS'],
    rating: 4.6,
    completionDate: '2024-02-28',
    duration: '3.5 months',
    budget: '$55,000',
    category: 'mobile',
    images: {
      thumbnail: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800',
      before: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1200',
      after: 'https://images.pexels.com/photos/2641886/pexels-photo-2641886.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gallery: [
        'https://images.pexels.com/photos/2641886/pexels-photo-2641886.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    architecture: {
      components: [
        { name: 'Customer App', type: 'frontend', position: { x: 100, y: 50 }, connections: ['api-gateway'] },
        { name: 'Driver App', type: 'frontend', position: { x: 300, y: 50 }, connections: ['api-gateway'] },
        { name: 'API Gateway', type: 'api', position: { x: 200, y: 150 }, connections: ['order-service', 'payment-service'] },
        { name: 'Order Service', type: 'service', position: { x: 100, y: 250 }, connections: ['mongodb'] },
        { name: 'Payment Service', type: 'service', position: { x: 300, y: 250 }, connections: ['mongodb'] },
        { name: 'MongoDB', type: 'database', position: { x: 200, y: 350 }, connections: [] }
      ]
    },
    metrics: {
      performance: 89,
      userSatisfaction: 93,
      codeQuality: 87,
      deliveryTime: 92
    },
    testimonial: 'The delivery app has streamlined our operations and increased customer satisfaction significantly.'
  },
  {
    id: '6',
    title: 'Healthcare Management System',
    client: 'MedTech Solutions',
    description: 'Comprehensive healthcare management system with patient records and appointment scheduling',
    longDescription: 'Built a secure and HIPAA-compliant healthcare management system that handles patient records, appointment scheduling, billing, and telemedicine features. The system includes role-based access control, audit trails, and integration with medical devices.',
    techStack: ['Angular', 'Java Spring Boot', 'PostgreSQL', 'Docker', 'Kubernetes', 'HL7 FHIR'],
    rating: 4.8,
    completionDate: '2024-01-25',
    duration: '6 months',
    budget: '$120,000',
    category: 'web',
    images: {
      thumbnail: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
      before: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1200',
      after: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gallery: [
        'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    architecture: {
      components: [
        { name: 'Angular Frontend', type: 'frontend', position: { x: 100, y: 50 }, connections: ['spring-api'] },
        { name: 'Spring Boot API', type: 'api', position: { x: 300, y: 50 }, connections: ['auth-service', 'patient-service'] },
        { name: 'Auth Service', type: 'service', position: { x: 200, y: 150 }, connections: ['postgresql'] },
        { name: 'Patient Service', type: 'service', position: { x: 400, y: 150 }, connections: ['postgresql'] },
        { name: 'PostgreSQL', type: 'database', position: { x: 300, y: 250 }, connections: [] }
      ]
    },
    metrics: {
      performance: 94,
      userSatisfaction: 97,
      codeQuality: 95,
      deliveryTime: 88
    },
    testimonial: 'The healthcare system has improved our patient care efficiency and compliance significantly.'
  }
];

const defaultDashboardMetrics: DashboardMetrics = {
  totalProjects: 15,
  avgRating: 4.8,
  totalRevenue: '$450,000',
  completionRate: 98,
  techStackUsage: {
    'React': 8,
    'TypeScript': 12,
    'Node.js': 10,
    'PostgreSQL': 6,
    'MongoDB': 4,
    'AWS': 7,
    'Firebase': 3
  },
  monthlyProjects: [
    { month: 'Jan', count: 2, revenue: 85000 },
    { month: 'Feb', count: 3, revenue: 120000 },
    { month: 'Mar', count: 4, revenue: 180000 },
    { month: 'Apr', count: 2, revenue: 95000 },
    { month: 'May', count: 3, revenue: 140000 },
    { month: 'Jun', count: 1, revenue: 45000 }
  ]
};

const defaultCompanyInfo: CompanyInfo = {
  name: 'Andromeda Digital',
  tagline: 'Crafting Digital Excellence',
  description: 'We are a team of passionate developers and designers dedicated to creating exceptional digital experiences. Our expertise spans web development, mobile applications, and enterprise solutions. With years of experience in cutting-edge technologies, we deliver innovative solutions that drive business growth and user satisfaction.',
  socialLinks: {
    github: 'https://github.com/andromeda-digital',
    linkedin: 'https://linkedin.com/company/andromeda-digital',
    twitter: 'https://twitter.com/andromeda_digital',
    instagram: 'https://instagram.com/andromeda_digital'
  },
  contact: {
    email: 'hello@andromeda-digital.com',
    phone: '+1 (555) 123-4567',
    address: '123 Innovation Drive, Tech City, TC 12345'
  }
};

const defaultLabels = {
  dashboard: {
    title: 'Project Dashboard',
    totalProjects: 'Total Projects',
    avgRating: 'Average Rating',
    totalRevenue: 'Total Revenue',
    completionRate: 'Completion Rate'
  },
  filters: {
    searchPlaceholder: 'Search projects...',
    categoryAll: 'All Categories',
    categoryWeb: 'Web Development',
    categoryMobile: 'Mobile Apps',
    categoryBackend: 'Backend Systems',
    techStackLabel: 'Technology',
    ratingLabel: 'Minimum Rating',
    clearFilters: 'Clear Filters'
  },
  project: {
    viewDetails: 'View Details',
    exportProject: 'Export Project',
    close: 'Close',
    rating: 'Rating',
    completionDate: 'Completion Date',
    duration: 'Duration',
    budget: 'Budget',
    techStack: 'Technology Stack',
    architecture: 'Architecture',
    metrics: 'Project Metrics',
    testimonial: 'Client Testimonial',
    description: 'Project Description'
  },
  navigation: {
    home: 'Home',
    about: 'About',
    contact: 'Contact'
  },
  common: {
    noProjectsFound: 'No projects found',
    noProjectsFoundDescription: 'Try adjusting your filters to see more projects.',
    loading: 'Loading...',
    error: 'An error occurred'
  }
};

const defaultTheme = {
  primaryGradient: 'linear-gradient(135deg, #475569 0%, #334155 100%)',
  secondaryGradient: 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
  accentColor: '#475569',
  backgroundColor: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
};

// ============================================================================
// REUSABLE SUBCOMPONENTS
// ============================================================================

const ModernLogo: React.FC<{ 
  size?: 'small' | 'medium' | 'large';
  companyInfo: CompanyInfo;
}> = ({ size = 'medium', companyInfo }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  };

  return (
    <div className={`flex items-center gap-3 ${sizeClasses[size]}`}>
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-800 rounded-xl blur-sm opacity-75"></div>
        <div className="relative bg-gradient-to-r from-slate-700 to-slate-800 rounded-xl p-2 flex items-center justify-center">
          <Sparkles className="w-full h-full text-slate-200" />
        </div>
      </div>
      <span className="font-playfair font-bold text-slate-900 text-lg">{companyInfo.name}</span>
    </div>
  );
};

const BeforeAfterSlider: React.FC<{
  beforeImage: string;
  afterImage: string;
  title: string;
}> = ({ beforeImage, afterImage, title }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
        
        <div 
          className="relative h-64 cursor-col-resize select-none"
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          {/* Before Image */}
          <div className="absolute inset-0">
            <img 
              src={beforeImage} 
              alt="Before" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="text-white font-bold text-lg bg-slate-800/80 px-4 py-2 rounded-lg">Before</span>
            </div>
          </div>
          
          {/* After Image (clipped) */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <img 
              src={afterImage} 
              alt="After" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="text-white font-bold text-lg bg-slate-800/80 px-4 py-2 rounded-lg">After</span>
            </div>
          </div>
          
          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize flex items-center justify-center"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ArchitectureDiagram: React.FC<{
  architecture: Project['architecture'];
  title: string;
}> = ({ architecture, title }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: string } | null>(null);

  const getComponentIcon = (type: string) => {
    switch (type) {
      case 'frontend': return <Globe className="w-6 h-6" />;
      case 'backend': return <Server className="w-6 h-6" />;
      case 'database': return <Database className="w-6 h-6" />;
      case 'api': return <Cpu className="w-6 h-6" />;
      case 'service': return <Cloud className="w-6 h-6" />;
      default: return <Code2 className="w-6 h-6" />;
    }
  };

  const getComponentGradient = (type: string) => {
    switch (type) {
      case 'frontend': return 'from-slate-600 to-slate-700';
      case 'backend': return 'from-slate-700 to-slate-800';
      case 'database': return 'from-slate-500 to-slate-600';
      case 'api': return 'from-slate-800 to-slate-900';
      case 'service': return 'from-slate-600 to-slate-800';
      default: return 'from-slate-500 to-slate-600';
    }
  };

  const renderConnections = () => {
    return architecture.components.map((component, index) => 
      component.connections.map((connectionId, connIndex) => {
        const targetComponent = architecture.components.find(c => c.name === connectionId);
        if (!targetComponent) return null;
        const startX = component.position.x + 60;
        const startY = component.position.y + 30;
        const endX = targetComponent.position.x + 60;
        const endY = targetComponent.position.y + 30;
        return (
          <line
            key={`${index}-${connIndex}`}
            x1={startX}
            y1={startY}
            x2={endX}
            y2={endY}
            stroke="url(#connectionGradient)"
            strokeWidth={hovered === component.name || hovered === connectionId ? 4 : 2}
            markerEnd="url(#arrowhead)"
            opacity={selected && selected !== component.name && selected !== connectionId ? 0.3 : 1}
          />
        );
      })
    );
  };

  const handleNodeMouseEnter = (component: typeof architecture.components[0], e: React.MouseEvent) => {
    setHovered(component.name);
    setTooltip({
      x: e.clientX,
      y: e.clientY,
      content: `<b>${component.name}</b><br/>Type: ${component.type}<br/>Connections: ${component.connections.join(', ') || 'None'}`
    });
  };
  const handleNodeMouseLeave = () => {
    setHovered(null);
    setTooltip(null);
  };
  const handleNodeClick = (component: typeof architecture.components[0]) => {
    setSelected(selected === component.name ? null : component.name);
  };

  return (
    <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-lg relative">
      <h3 className="text-xl font-bold text-slate-900 mb-6">{title}</h3>
      <div className="relative w-full h-80 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 border border-slate-200">
        <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none">
          <defs>
            <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#475569" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#334155" stopOpacity="0.6" />
            </linearGradient>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
            </marker>
          </defs>
          {renderConnections()}
        </svg>
        {architecture.components.map((component, index) => (
          <div
            key={component.name}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 z-10 ${
              hovered === component.name ? 'ring-4 ring-blue-300' : ''
            } ${selected === component.name ? 'ring-4 ring-emerald-400 scale-105' : ''}`}
            style={{
              left: `${component.position.x}px`,
              top: `${component.position.y}px`,
              cursor: 'pointer',
            }}
            onMouseEnter={e => handleNodeMouseEnter(component, e)}
            onMouseMove={e => setTooltip(tooltip => tooltip ? { ...tooltip, x: e.clientX, y: e.clientY } : null)}
            onMouseLeave={handleNodeMouseLeave}
            onClick={() => handleNodeClick(component)}
          >
            <div className={`p-3 rounded-xl bg-gradient-to-r ${getComponentGradient(component.type)} shadow-lg border border-slate-300`}>
              <div className="flex items-center gap-2 text-white">
                {getComponentIcon(component.type)}
                <span className="text-sm font-medium whitespace-nowrap">{component.name}</span>
              </div>
            </div>
          </div>
        ))}
        {/* Tooltip */}
        {tooltip && (
          <div
            className="pointer-events-none fixed z-50 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs shadow-lg border border-slate-700"
            style={{ left: tooltip.x + 12, top: tooltip.y + 12, minWidth: 120, maxWidth: 220 }}
            dangerouslySetInnerHTML={{ __html: tooltip.content }}
          />
        )}
      </div>
    </div>
  );
};

const ProjectCard: React.FC<{
  project: Project;
  onClick: () => void;
  labels: NonNullable<ProjectGalleryTemplateProps['labels']>['project'];
}> = ({ project, onClick, labels }) => {
  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-amber-500 fill-current' : 'text-amber-200'
        }`}
      />
    ));
  };

  const getCategoryGradient = (category: string) => {
    switch (category) {
      case 'web':
        return 'from-blue-500 to-purple-500';
      case 'mobile':
        return 'from-emerald-500 to-teal-500';
      case 'backend':
        return 'from-orange-500 to-red-500';
      default:
        return 'from-slate-500 to-slate-600';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'web':
        return 'text-blue-700 bg-blue-100 border-blue-200';
      case 'mobile':
        return 'text-emerald-700 bg-emerald-100 border-emerald-200';
      case 'backend':
        return 'text-orange-700 bg-orange-100 border-orange-200';
      default:
        return 'text-slate-700 bg-slate-100 border-slate-200';
    }
  };

  return (
    <div 
      onClick={onClick}
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden border border-slate-200/50"
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Category badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getCategoryColor(project.category)}`}>
          {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
        </span>
      </div>

      {/* Rating badge */}
      <div className="absolute top-4 right-4 z-10">
        <div className="flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full shadow-lg">
          {renderStars(project.rating)}
        </div>
      </div>

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.images.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="relative p-6">
        <div className="mb-4">
          <h3 className="text-xl font-playfair font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-slate-600 text-sm font-medium mb-3">
            {project.client}
          </p>
          <p className="text-slate-700 leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {project.techStack.slice(0, 3).map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs font-medium bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 rounded-md border border-slate-200"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 3 && (
              <span className="px-2 py-1 text-xs font-medium bg-slate-100 text-slate-600 rounded-md">
                +{project.techStack.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Project Details */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2 text-slate-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">{project.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <DollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">{project.budget}</span>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 hover:shadow-lg group-hover:scale-105 flex items-center justify-center gap-2">
          <Eye className="w-4 h-4" />
          {labels.viewDetails}
        </button>
      </div>

      {/* Decorative gradient line */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${getCategoryGradient(project.category)}`}></div>
    </div>
  );
};

const ProjectDetail: React.FC<{
  project: Project | null;
  onClose: () => void;
  labels: NonNullable<ProjectGalleryTemplateProps['labels']>['project'];
  onExportProject?: (project: Project) => void;
}> = ({ project, onClose, labels, onExportProject }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const detailRef = useRef<HTMLDivElement>(null);

  const handleExportPDF = async () => {
    if (!project) return;
    const input = detailRef.current;
    if (!input) return;
    try {
      const canvas = await html2canvas(input, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      // Calculate image dimensions to fit A4
      const imgWidth = pageWidth - 40;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 20, 20, imgWidth, imgHeight, undefined, 'FAST');
      pdf.save(`${project.title.replace(/\s+/g, '_')}_Case_Study.pdf`);
    } catch (err) {
      alert('Failed to export PDF. Please try again.');
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      {/* Fixed close button - always visible and accessible */}
      <button
        onClick={onClose}
        className="fixed top-4 right-4 z-60 p-2 bg-white/90 hover:bg-white shadow-lg rounded-full border border-slate-200 transition-all duration-200 hover:scale-110 group"
        aria-label={labels.close}
      >
        <X className="w-5 h-5 text-slate-700 group-hover:text-slate-900" />
      </button>

      <div ref={detailRef} className="relative w-full max-w-6xl max-h-[90vh] mx-4 bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Fixed header with gradient background */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-playfair font-semibold text-slate-800 mb-1">
                {project.title}
              </h2>
              <p className="text-slate-600 font-medium">
                {project.client}
              </p>
            </div>
            {onExportProject && (
              <button
                onClick={handleExportPDF}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-105"
              >
                <Download className="w-4 h-4" />
                {labels.exportProject}
              </button>
            )}
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="p-6 space-y-6">
            {/* Project Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border border-slate-200">
                  <h3 className="text-lg font-playfair font-semibold text-slate-800 mb-3">
                    {labels.description}
                  </h3>
                  <p className="text-slate-700 leading-relaxed">
                    {project.longDescription}
                  </p>
                </div>

                {/* Before/After Slider */}
                <BeforeAfterSlider
                  beforeImage={project.images.before}
                  afterImage={project.images.after}
                  title="Before & After"
                />

                {/* Image Gallery */}
                {project.images.gallery.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-playfair font-semibold text-slate-800">
                      Gallery
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {project.images.gallery.map((image, index) => (
                        <div
                          key={index}
                          className="relative group cursor-pointer overflow-hidden rounded-lg border border-slate-200 hover:border-slate-300 transition-all duration-200"
                        >
                          <img
                            src={image}
                            alt={`Gallery image ${index + 1}`}
                            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Project Details Sidebar */}
              <div className="space-y-4">
                {/* Rating */}
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-amber-800">
                      {labels.rating}
                    </span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < project.rating
                              ? 'text-amber-500 fill-current'
                              : 'text-amber-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-amber-900">
                    {project.rating}/5
                  </p>
                </div>

                {/* Project Info */}
                <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border border-slate-200 space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-slate-600" />
                    <div>
                      <p className="text-sm text-slate-600">{labels.completionDate}</p>
                      <p className="font-medium text-slate-800">{project.completionDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-slate-600" />
                    <div>
                      <p className="text-sm text-slate-600">{labels.duration}</p>
                      <p className="font-medium text-slate-800">{project.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-slate-600" />
                    <div>
                      <p className="text-sm text-slate-600">{labels.budget}</p>
                      <p className="font-medium text-slate-800">{project.budget}</p>
                    </div>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                  <h4 className="text-sm font-medium text-blue-800 mb-3">
                    {labels.techStack}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-200 text-blue-800 text-sm rounded-full font-medium hover:bg-blue-300 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Architecture Diagram */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border border-slate-200">
              <h3 className="text-lg font-playfair font-semibold text-slate-800 mb-4">
                {labels.architecture}
              </h3>
              <ArchitectureDiagram
                architecture={project.architecture}
                title="System Architecture"
              />
            </div>

            {/* Metrics */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-4 border border-emerald-200">
              <h3 className="text-lg font-playfair font-semibold text-slate-800 mb-4">
                {labels.metrics}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-2 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-emerald-700 font-medium">Performance</p>
                  <p className="text-2xl font-bold text-emerald-900">{project.metrics.performance}%</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-2 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-blue-700 font-medium">User Satisfaction</p>
                  <p className="text-2xl font-bold text-blue-900">{project.metrics.userSatisfaction}%</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-2 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                    <Code2 className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-purple-700 font-medium">Code Quality</p>
                  <p className="text-2xl font-bold text-purple-900">{project.metrics.codeQuality}%</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-2 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-orange-700 font-medium">Delivery Time</p>
                  <p className="text-2xl font-bold text-orange-900">{project.metrics.deliveryTime}%</p>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            {project.testimonial && (
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-6 border border-indigo-200">
                <h3 className="text-lg font-playfair font-semibold text-slate-800 mb-3">
                  {labels.testimonial}
                </h3>
                <blockquote className="text-slate-700 italic leading-relaxed">
                  "{project.testimonial}"
                </blockquote>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC<{ 
  metrics: DashboardMetrics;
  labels: NonNullable<ProjectGalleryTemplateProps['labels']>['dashboard'];
}> = ({ metrics, labels }) => {
  return (
    <div className="bg-gradient-to-br from-white via-slate-50 to-slate-100 rounded-2xl p-6 shadow-xl border border-slate-200/50">
      <h2 className="text-2xl font-playfair font-bold text-slate-800 mb-6 text-center">
        {labels.title}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Projects */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-blue-700">{labels.totalProjects}</p>
                <p className="text-3xl font-bold text-blue-900">{metrics.totalProjects}</p>
              </div>
            </div>
            <div className="h-2 bg-blue-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" style={{ width: `${Math.min(100, (metrics.totalProjects / 50) * 100)}%` }}></div>
            </div>
          </div>
        </div>

        {/* Average Rating */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 border border-amber-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <Star className="w-6 h-6 text-white fill-current" />
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-amber-700">{labels.avgRating}</p>
                <p className="text-3xl font-bold text-amber-900">{metrics.avgRating.toFixed(1)}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(metrics.avgRating)
                      ? 'text-amber-500 fill-current'
                      : i < metrics.avgRating
                      ? 'text-amber-300 fill-current'
                      : 'text-amber-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-6 border border-emerald-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-emerald-700">{labels.totalRevenue}</p>
                <p className="text-3xl font-bold text-emerald-900">{metrics.totalRevenue}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-emerald-700">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+12.5% from last month</span>
            </div>
          </div>
        </div>

        {/* Completion Rate */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-purple-700">{labels.completionRate}</p>
                <p className="text-3xl font-bold text-purple-900">{metrics.completionRate}%</p>
              </div>
            </div>
            <div className="relative h-2 bg-purple-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full transition-all duration-1000" style={{ width: `${metrics.completionRate}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Header: React.FC<{
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  companyInfo: CompanyInfo;
  navigationConfig: NavigationConfig;
  labels: NonNullable<ProjectGalleryTemplateProps['labels']>['navigation'];
}> = ({ currentPage, setCurrentPage, companyInfo, navigationConfig, labels }) => {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-2xl border-b border-slate-700/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-playfair font-bold text-white">
                  {companyInfo.name}
                </h1>
                <p className="text-xs text-slate-300 font-medium">
                  {companyInfo.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationConfig.showHome && (
              <button
                onClick={() => setCurrentPage('home')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === 'home'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {labels.home}
              </button>
            )}
            {navigationConfig.showAbout && (
              <button
                onClick={() => setCurrentPage('about')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === 'about'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {labels.about}
              </button>
            )}
            {navigationConfig.showContact && (
              <button
                onClick={() => setCurrentPage('contact')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === 'contact'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {labels.contact}
              </button>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="p-2 text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors duration-200">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer: React.FC<{ companyInfo: CompanyInfo }> = ({ companyInfo }) => {
  return (
    <footer className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-r from-slate-600 to-slate-700 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-playfair font-semibold">
                {companyInfo.name}
              </h3>
            </div>
            <p className="text-slate-300 mb-3 leading-relaxed">
              {companyInfo.description}
            </p>
            <div className="flex gap-3">
              {companyInfo.socialLinks.github && (
                <a
                  href={companyInfo.socialLinks.github}
                  className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors duration-200 hover:scale-105"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
              {companyInfo.socialLinks.linkedin && (
                <a
                  href={companyInfo.socialLinks.linkedin}
                  className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors duration-200 hover:scale-105"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {companyInfo.socialLinks.twitter && (
                <a
                  href={companyInfo.socialLinks.twitter}
                  className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors duration-200 hover:scale-105"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {companyInfo.socialLinks.instagram && (
                <a
                  href={companyInfo.socialLinks.instagram}
                  className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors duration-200 hover:scale-105"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Contact</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4" />
                <a 
                  href={`mailto:${companyInfo.contact.email}`}
                  className="text-slate-300 hover:text-white transition-colors duration-200"
                >
                  {companyInfo.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4" />
                <a 
                  href={`tel:${companyInfo.contact.phone}`}
                  className="text-slate-300 hover:text-white transition-colors duration-200"
                >
                  {companyInfo.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4" />
                <span>{companyInfo.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2">
              <a href="#" className="block text-slate-300 hover:text-white transition-colors duration-200">
                About Us
              </a>
              <a href="#" className="block text-slate-300 hover:text-white transition-colors duration-200">
                Services
              </a>
              <a href="#" className="block text-slate-300 hover:text-white transition-colors duration-200">
                Portfolio
              </a>
              <a href="#" className="block text-slate-300 hover:text-white transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-700 mt-6 pt-6 text-center text-slate-400">
          <p>&copy; 2024 {companyInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const FilterBar: React.FC<{
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedTech: string;
  setSelectedTech: (tech: string) => void;
  availableTech: string[];
  minRating: number;
  setMinRating: (rating: number) => void;
  labels: NonNullable<ProjectGalleryTemplateProps['labels']>['filters'];
  enableFiltering: boolean;
  enableSearch: boolean;
}> = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedTech,
  setSelectedTech,
  availableTech,
  minRating,
  setMinRating,
  labels,
  enableFiltering,
  enableSearch
}) => {
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedTech('all');
    setMinRating(0);
  };

  const hasActiveFilters = searchTerm || selectedCategory !== 'all' || selectedTech !== 'all' || minRating > 0;

  return (
    <div className="bg-gradient-to-br from-white via-slate-50 to-slate-100 rounded-2xl p-6 shadow-xl border border-slate-200/50">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-playfair font-bold text-slate-800 flex items-center gap-2">
          <Filter className="w-5 h-5 text-slate-600" />
          Filter Projects
        </h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-105"
          >
            <X className="w-4 h-4" />
            {labels.clearFilters}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {enableSearch && (
          <div className="space-y-2">
            <label className="block text-slate-800 font-semibold text-sm">
              {labels.searchPlaceholder}
            </label>
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4 h-4 group-focus-within:text-slate-700 transition-colors duration-200" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={labels.searchPlaceholder}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 shadow-sm hover:border-slate-400 transition-all duration-200"
              />
            </div>
          </div>
        )}

        {enableFiltering && (
          <>
            <div className="space-y-2">
              <label className="block text-slate-800 font-semibold text-sm">Category</label>
              <div className="relative group">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 shadow-sm hover:border-slate-400 transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="all" className="text-slate-900 bg-white">{labels.categoryAll}</option>
                  <option value="web" className="text-slate-900 bg-white">{labels.categoryWeb}</option>
                  <option value="mobile" className="text-slate-900 bg-white">{labels.categoryMobile}</option>
                  <option value="backend" className="text-slate-900 bg-white">{labels.categoryBackend}</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-4 h-4 text-slate-500 group-focus-within:text-slate-700 transition-colors duration-200" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-slate-800 font-semibold text-sm">{labels.techStackLabel}</label>
              <div className="relative group">
                <select
                  value={selectedTech}
                  onChange={(e) => setSelectedTech(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 shadow-sm hover:border-slate-400 transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="all" className="text-slate-900 bg-white">All Technologies</option>
                  {availableTech.map(tech => (
                    <option key={tech} value={tech} className="text-slate-900 bg-white">{tech}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-4 h-4 text-slate-500 group-focus-within:text-slate-700 transition-colors duration-200" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-slate-800 font-semibold text-sm">{labels.ratingLabel}</label>
              <div className="relative group">
                <select
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 shadow-sm hover:border-slate-400 transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value={0} className="text-slate-900 bg-white">Any Rating</option>
                  <option value={4} className="text-slate-900 bg-white">4+ Stars</option>
                  <option value={4.5} className="text-slate-900 bg-white">4.5+ Stars</option>
                  <option value={4.8} className="text-slate-900 bg-white">4.8+ Stars</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-4 h-4 text-slate-500 group-focus-within:text-slate-700 transition-colors duration-200" />
                </div>
              </div>
            </div>
          </>
        )}

        {!hasActiveFilters && (
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              <Filter className="w-4 h-4" />
              {labels.clearFilters}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// MAIN TEMPLATE COMPONENT
// ============================================================================

export const ProjectGalleryTemplate: React.FC<ProjectGalleryTemplateProps> = ({
  projects = defaultProjects,
  dashboardMetrics = defaultDashboardMetrics,
  companyInfo = defaultCompanyInfo,
  navigationConfig = { showHome: true, showAbout: true, showContact: true },
  showDashboard = true,
  enableFiltering = true,
  enableSearch = true,
  enableExport = true,
  theme = defaultTheme,
  onProjectClick,
  onContactSubmit,
  onExportProject,
  labels = defaultLabels
}) => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTech, setSelectedTech] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Prevent body scrolling when modal is open
  React.useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    if (onProjectClick) {
      onProjectClick(project);
    }
  };

  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (!/^[a-zA-Z\s]+$/.test(value)) return 'Name can only contain letters and spaces';
        if (value.length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.length < 10) return 'Message must be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  const handleContactFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Filter invalid characters for name field
    if (name === 'name') {
      const filteredValue = value.replace(/[^a-zA-Z\s]/g, '');
      setContactForm(prev => ({ ...prev, [name]: filteredValue }));
    } else {
      setContactForm(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleContactFormBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setFormErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleContactFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const errors: Record<string, string> = {};
    Object.keys(contactForm).forEach(key => {
      const error = validateField(key, contactForm[key as keyof typeof contactForm]);
      if (error) errors[key] = error;
    });
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      if (onContactSubmit) {
        await onContactSubmit(contactForm);
      }
      setSubmitSuccess(true);
      setContactForm({ name: '', email: '', message: '' });
      setFormErrors({});
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (error) {
      console.error('Contact form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchesTech = selectedTech === 'all' || project.techStack.includes(selectedTech);
      const matchesRating = project.rating >= minRating;
      
      return matchesSearch && matchesCategory && matchesTech && matchesRating;
    });
  }, [projects, searchTerm, selectedCategory, selectedTech, minRating]);

  const availableTech = useMemo(() => {
    const techSet = new Set<string>();
    projects.forEach(project => {
      project.techStack.forEach(tech => techSet.add(tech));
    });
    return Array.from(techSet).sort();
  }, [projects]);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
            <div className="max-w-7xl mx-auto px-4 py-8">
              {/* Hero Section */}
              <div className="text-center mb-16">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-3xl"></div>
                  <div className="relative bg-gradient-to-br from-white/80 to-slate-50/80 backdrop-blur-sm rounded-3xl p-12 border border-slate-200/50 shadow-2xl">
                    <h1 className="text-5xl md:text-6xl font-playfair font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent mb-6">
                      Welcome to Your Project Portfolio
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8">
                      {companyInfo.tagline}
                    </p>
                    <div className="flex items-center justify-center gap-8 text-slate-500">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                        <span className="font-medium">Premium Quality</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-amber-500" />
                        <span className="font-medium">Fast Delivery</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-blue-500" />
                        <span className="font-medium">Secure & Reliable</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard */}
              {showDashboard && (
                <div className="mb-12">
                  <Dashboard metrics={dashboardMetrics} labels={labels.dashboard} />
                </div>
              )}

              {/* Filter Bar */}
              {(enableFiltering || enableSearch) && (
                <div className="mb-8">
                  <FilterBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    selectedTech={selectedTech}
                    setSelectedTech={setSelectedTech}
                    availableTech={availableTech}
                    minRating={minRating}
                    setMinRating={setMinRating}
                    labels={labels.filters}
                    enableFiltering={enableFiltering}
                    enableSearch={enableSearch}
                  />
                </div>
              )}

              {/* Projects Grid */}
              <div className="space-y-8">
                {filteredProjects.length > 0 ? (
                  <>
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-playfair font-bold text-slate-800 mb-2">
                        Our Projects
                      </h2>
                      <p className="text-slate-600">
                        Showing {filteredProjects.length} of {projects.length} projects
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredProjects.map((project, index) => (
                        <div
                          key={project.id}
                          className="animate-fade-in"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <ProjectCard
                            project={project}
                            onClick={() => handleProjectClick(project)}
                            labels={labels.project}
                          />
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center shadow-lg">
                      <Search className="w-10 h-10 text-slate-500" />
                    </div>
                    <h3 className="text-2xl font-playfair font-bold text-slate-800 mb-3">
                      {labels.common.noProjectsFound}
                    </h3>
                    <p className="text-slate-600 text-lg max-w-md mx-auto">
                      {labels.common.noProjectsFoundDescription}
                    </p>
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedCategory('all');
                        setSelectedTech('all');
                        setMinRating(0);
                      }}
                      className="mt-6 px-6 py-3 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'about':
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
            <div className="max-w-6xl mx-auto px-4 py-8">
              <div className="text-center mb-16">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-3xl"></div>
                  <div className="relative bg-gradient-to-br from-white/80 to-slate-50/80 backdrop-blur-sm rounded-3xl p-12 border border-slate-200/50 shadow-2xl">
                    <h1 className="text-5xl font-playfair font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent mb-6">
                      About {companyInfo.name}
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed max-w-4xl mx-auto">
                      {companyInfo.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-xl border border-slate-200/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-playfair font-bold text-slate-800 mb-4">
                    Our Mission
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    We strive to deliver exceptional digital solutions that empower businesses 
                    to thrive in the modern digital landscape through innovation and excellence.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-xl border border-slate-200/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-playfair font-bold text-slate-800 mb-4">
                    Our Values
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Quality, innovation, and client satisfaction are at the core of everything 
                    we do. We believe in building lasting partnerships through trust and results.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-xl border border-slate-200/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 md:col-span-2 lg:col-span-1">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-playfair font-bold text-slate-800 mb-4">
                    Our Team
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    A diverse team of passionate developers, designers, and strategists 
                    committed to turning your vision into reality with cutting-edge technology.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
            <div className="max-w-6xl mx-auto px-4 py-8">
              <div className="text-center mb-16">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-3xl"></div>
                  <div className="relative bg-gradient-to-br from-white/80 to-slate-50/80 backdrop-blur-sm rounded-3xl p-12 border border-slate-200/50 shadow-2xl">
                    <h1 className="text-5xl font-playfair font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent mb-6">
                      Get in Touch
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
                      Ready to start your next project? Let's discuss how we can help bring your vision to life.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-xl border border-slate-200/50">
                  <h2 className="text-3xl font-playfair font-bold text-slate-800 mb-8">
                    Send us a Message
                  </h2>
                  
                  {submitSuccess ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center shadow-lg">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-playfair font-bold text-green-800 mb-3">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-green-600 text-lg">
                        We'll get back to you as soon as possible.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactFormSubmit} className="space-y-6">
                      <div>
                        <label htmlFor="name" className="block text-slate-700 font-semibold mb-3">
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={contactForm.name}
                          onChange={handleContactFormChange}
                          onBlur={handleContactFormBlur}
                          className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 text-lg ${
                            formErrors.name 
                              ? 'border-red-300 bg-red-50' 
                              : 'border-slate-200 hover:border-slate-400'
                          }`}
                          placeholder="Your full name"
                          required
                        />
                        {formErrors.name && (
                          <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                            <Triangle className="w-4 h-4" />
                            {formErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-slate-700 font-semibold mb-3">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={contactForm.email}
                          onChange={handleContactFormChange}
                          onBlur={handleContactFormBlur}
                          className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 text-lg ${
                            formErrors.email 
                              ? 'border-red-300 bg-red-50' 
                              : 'border-slate-200 hover:border-slate-400'
                          }`}
                          placeholder="your.email@example.com"
                          required
                        />
                        {formErrors.email && (
                          <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                            <Triangle className="w-4 h-4" />
                            {formErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-slate-700 font-semibold mb-3">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={contactForm.message}
                          onChange={handleContactFormChange}
                          onBlur={handleContactFormBlur}
                          rows={6}
                          className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 resize-none text-lg ${
                            formErrors.message 
                              ? 'border-red-300 bg-red-50' 
                              : 'border-slate-200 hover:border-slate-400'
                          }`}
                          placeholder="Tell us about your project..."
                          required
                        />
                        {formErrors.message && (
                          <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                            <Triangle className="w-4 h-4" />
                            {formErrors.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-6 h-6" />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>

                {/* Contact Info */}
                <div className="space-y-8">
                  <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-xl border border-slate-200/50">
                    <h3 className="text-2xl font-playfair font-bold text-slate-800 mb-6">
                      Contact Information
                    </h3>
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                          <Mail className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-600 font-medium">Email</p>
                          <a 
                            href={`mailto:${companyInfo.contact.email}`}
                            className="text-slate-800 font-semibold hover:text-blue-600 transition-colors duration-200 text-lg"
                          >
                            {companyInfo.contact.email}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                          <Phone className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-600 font-medium">Phone</p>
                          <a 
                            href={`tel:${companyInfo.contact.phone}`}
                            className="text-slate-800 font-semibold hover:text-emerald-600 transition-colors duration-200 text-lg"
                          >
                            {companyInfo.contact.phone}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                          <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-600 font-medium">Address</p>
                          <p className="text-slate-800 font-semibold text-lg">
                            {companyInfo.contact.address}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-slate-600 to-slate-700 rounded-2xl p-8 text-white shadow-xl">
                    <h3 className="text-2xl font-playfair font-bold mb-6">
                      Why Choose Us?
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-lg">Expert team with years of experience</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-lg">Custom solutions tailored to your needs</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-lg">Ongoing support and maintenance</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-lg">Competitive pricing and transparent quotes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="font-poppins min-h-screen bg-white">
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .font-playfair {
          font-family: 'Playfair Display', serif;
        }
        
        .font-poppins {
          font-family: 'Poppins', sans-serif;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
      
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        companyInfo={companyInfo}
        navigationConfig={navigationConfig}
        labels={labels.navigation}
      />
      
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
      
      <Footer companyInfo={companyInfo} />
      
      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          labels={labels.project}
          onExportProject={onExportProject}
        />
      )}
    </div>
  );
};

export default ProjectGalleryTemplate;

// ============================================================================
// STANDALONE COMPONENT FOR IMMEDIATE USE
// ============================================================================

// Simple standalone component that works without external dependencies
export const ProjectGallery: React.FC = () => {
  return (
    <ProjectGalleryTemplate
      projects={defaultProjects}
      dashboardMetrics={defaultDashboardMetrics}
      companyInfo={defaultCompanyInfo}
      navigationConfig={{
        showHome: true,
        showAbout: true,
        showContact: true
      }}
      showDashboard={true}
      enableFiltering={true}
      enableSearch={true}
      enableExport={true}
      theme={defaultTheme}
      onProjectClick={(project) => console.log('Project clicked:', project.title)}
      onContactSubmit={(formData) => console.log('Contact submitted:', formData)}
      onExportProject={(project) => console.log('Exporting:', project.title)}
      labels={defaultLabels}
    />
  );
};

// Usage example:
// import { ProjectGallery } from './ProjectGalleryTemplate';
// 
// function App() {
//   return <ProjectGallery />;
// } 
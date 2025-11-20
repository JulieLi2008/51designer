
export interface Designer {
  id: string;
  name: string;
  studioName: string;
  specialty: string;
  location: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  bio: string;
  projects: Project[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Inquiry {
  id: number | string; // Updated to allow string or number for flexibility
  clientName: string;
  // specific fields for dashboard
  name?: string; 
  email?: string;
  phone?: string;
  message: string;
  date: string;
  status: 'New' | 'Contacted' | 'In Progress';
  quoteDetails?: QuoteSummary; // New field for attaching quote data
}

export type DashboardInquiry = Inquiry;

export interface DashboardMetric {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
}

// --- Quote System Types ---

export interface MillworkCategory {
  id: string;
  label: string;
  basePricePerLinearFoot: number; // Base price for standard height
  description: string;
  image: string;
}

export interface MillworkStyle {
  id: string;
  label: string;
  priceMultiplier: number;
  image: string;
}

export interface MillworkMaterial {
  id: string;
  label: string;
  priceMultiplier: number;
  colors: string[];
}

export interface QuoteSummary {
  category: string;
  style: string;
  material: string;
  color: string;
  dimensions: {
    length: number; // in feet
    height: number; // in feet
    depth: number; // in inches
  };
  estimatedCost: number;
}

export interface Quote {
  id: string;
  clientName: string;
  designerId: string;
  date: string;
  total: number;
  status: 'Draft' | 'Submitted' | 'Approved' | 'In Production';
  itemsCount: number;
}

// --- Catalog Types ---

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  subcategory?: string;
  price: number | null;
  imageUrl: string;
  description?: string;
  inStock?: boolean;
}

export interface QuoteCartItem extends Product {
  quantity: number;
}
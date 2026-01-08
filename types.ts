
export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  secondaryImage?: string;
  description: string;
  specs: string[];
  // Technical requirements for better AI filtering and Pro display
  ram?: string;
  storage?: string;
  screenSize?: string;
  status: 'Hot' | 'Featured' | 'New' | 'Normal';
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export interface Inquiry {
  id: string;
  productName: string;
  userName: string;
  message: string;
  timestamp: number;
}

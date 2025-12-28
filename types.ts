
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  description: string;
  specs: string[];
  features: Feature[];
}

export interface Feature {
  title: string;
  description: string;
  icon?: string;
}

export interface UpsellItem {
  id: string;
  name: string;
  price: number;
  image: string;
  checked: boolean;
}

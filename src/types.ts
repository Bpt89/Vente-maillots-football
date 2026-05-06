export interface Product {
  id: string;
  name: string;
  team: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  league: string;
  brand: string;
  badge?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  personalizedName?: string;
  personalizedNumber?: string;
}

export type ViewState = 'home' | 'shop' | 'product' | 'checkout';

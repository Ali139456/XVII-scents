export type Category = "Men" | "Women" | "Unisex";

export type ProductTag = "Best Seller" | "Hot" | "New";

export type CollectionSlug =
  | "men"
  | "women"
  | "unisex"
  | "premium"
  | "budget"
  | "best-sellers";

export type PaymentMethod = "easypaisa" | "cod";

export interface FragranceIngredient {
  name: string;
  percent: number;
}

export interface FragranceProfile {
  topNotes: string[];
  middleNotes: string[];
  baseNotes: string[];
  concentration: string;
  sillage: string;
  longevity: string;
  ingredients: FragranceIngredient[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  tags: ProductTag[];
  stock: number;
  popularity: number;
  fragranceProfile?: FragranceProfile;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface CheckoutPayload {
  customerName: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: PaymentMethod;
  promoCode?: string;
}

export interface OrderRecord {
  id: string;
  created_at: string;
  customer_name: string;
  phone: string;
  address: string;
  city: string;
  payment_method: PaymentMethod;
  subtotal: number;
  discount: number;
  total: number;
  promo_code: string | null;
  status: string;
  items_json: CartLine[];
}

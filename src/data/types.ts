export type PetType = "dog" | "cat" | "small-pet" | "bird";

export type CategorySlug =
  | "food-treats"
  | "toys-play"
  | "beds-furniture"
  | "grooming"
  | "collars-accessories";

export type ShopCategory = CategorySlug | "dogs" | "cats" | "small-pets" | "birds";

export type ProductTag = "Bestseller" | "New" | "Sale" | "Vet Approved" | "Eco" | "Staff Pick";

export type DietaryTag =
  | "grain-free"
  | "high-protein"
  | "limited-ingredient"
  | "chicken-free"
  | "fish-free"
  | "senior"
  | "puppy"
  | "kitten"
  | "natural";

export interface Variant {
  name: string;
  options: string[];
  priceDelta?: Record<string, number>;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: CategorySlug;
  petType: PetType[];
  rating: number;
  reviewCount: number;
  tags: ProductTag[];
  image: string;
  gallery: string[];
  variants?: Variant[];
  specs: Record<string, string>;
  features: string[];
  dietary?: DietaryTag[];
  stock: number;
  createdAt: string;
  popularity: number;
}

export interface CartItem {
  lineId: string;
  productId: string;
  variant: Record<string, string>;
  quantity: number;
  /** Per-line bundle saving, applied on top of any discount code. */
  discountPct?: number;
}

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  breed: string;
  ageYears: number;
  ageMonths: number;
  birthday: string;
  favoriteCategory: CategorySlug | "";
  dietary: DietaryTag[];
  photo?: string;
  notes: string;
}

export type OrderStatus = "received" | "preparing" | "ready" | "on-the-way" | "delivered";

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  variant: Record<string, string>;
  quantity: number;
  unitPrice: number;
}

export interface Address {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  discountCode?: string;
  tax: number;
  total: number;
  status: OrderStatus;
  history: { status: OrderStatus; at: string }[];
  contact: { email: string; phone: string };
  address: Address;
  delivery: "standard" | "express";
  payment: "card" | "paypal";
  last4?: string;
}

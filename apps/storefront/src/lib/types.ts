import type { Product } from "@ctx/contracts";

export type CartItem = {
  productId: string;
  slug: string;
  title: string;
  unitAmount: number;
  quantity: number;
  image?: string;
};

export type ProductListResponse = {
  data: Product[];
};

export type ProductResponse = {
  data: Product;
};

export type PickupSlot = {
  id: string;
  location: string;
  starts_at: string;
  ends_at: string;
};

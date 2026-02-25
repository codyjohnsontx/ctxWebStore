import type { PickupSlot, ProductListResponse, ProductResponse } from "./types";
import { env } from "./env";

const fetchJSON = async <T>(path: string): Promise<T> => {
  const response = await fetch(`${env.NEXT_PUBLIC_COMMERCE_URL}${path}`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
};

export const getProducts = async (searchParams?: Record<string, string>): Promise<ProductListResponse> => {
  const query = new URLSearchParams(searchParams);
  const suffix = query.size ? `?${query.toString()}` : "";
  return fetchJSON<ProductListResponse>(`/internal/products${suffix}`);
};

export const searchProducts = async (query: string): Promise<ProductListResponse> => {
  const params = new URLSearchParams({ q: query });
  return fetchJSON<ProductListResponse>(`/internal/search?${params.toString()}`);
};

export const getProduct = async (slug: string): Promise<ProductResponse> => {
  return fetchJSON<ProductResponse>(`/internal/products/${slug}`);
};

export const getPickupSlots = async (): Promise<{ data: PickupSlot[] }> => {
  return fetchJSON<{ data: PickupSlot[] }>("/internal/pickup-slots");
};

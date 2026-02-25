import { z } from "zod";

export const BrandSchema = z.enum([
  "Ducati",
  "Triumph",
  "Aprilia",
  "Moto Guzzi",
  "Dainese",
  "Other"
]);

export const FulfillmentTypeSchema = z.enum(["shipping", "store_pickup"]);

export const FitmentSchema = z.object({
  make: z.string().min(1),
  model: z.string().min(1),
  year_start: z.number().int().min(1950),
  year_end: z.number().int().min(1950),
  compatibility_notes: z.string().default("")
});

export const VariantSchema = z.object({
  id: z.string(),
  sku: z.string(),
  size: z.string().optional(),
  color: z.string().optional(),
  inventory_qty: z.number().int().min(0),
  barcode: z.string().optional(),
  price_cents: z.number().int().min(0)
});

export const ProductSchema = z.object({
  id: z.string(),
  slug: z.string(),
  brand: BrandSchema,
  category: z.string(),
  title: z.string(),
  description: z.string(),
  media: z.array(z.string().url()).default([]),
  specs: z.record(z.string(), z.string()).default({}),
  fitment: z.array(FitmentSchema).default([]),
  variants: z.array(VariantSchema)
});

export const InventoryLocationSchema = z.object({
  id: z.string(),
  name: z.string(),
  pickup_enabled: z.boolean().default(false)
});

export const OrderSchema = z.object({
  id: z.string(),
  payment_status: z.enum(["pending", "paid", "failed", "refunded"]),
  fraud_score: z.number().min(0).max(100),
  fulfillment_type: FulfillmentTypeSchema,
  shipment_tracking: z.string().optional()
});

export const ContentBlockSchema = z.object({
  id: z.string(),
  type: z.enum(["hero", "promo_tiles", "brand_spotlight", "guide_links"]),
  payload: z.record(z.string(), z.unknown())
});

export type Brand = z.infer<typeof BrandSchema>;
export type FulfillmentType = z.infer<typeof FulfillmentTypeSchema>;
export type Fitment = z.infer<typeof FitmentSchema>;
export type Variant = z.infer<typeof VariantSchema>;
export type Product = z.infer<typeof ProductSchema>;
export type InventoryLocation = z.infer<typeof InventoryLocationSchema>;
export type Order = z.infer<typeof OrderSchema>;
export type ContentBlock = z.infer<typeof ContentBlockSchema>;

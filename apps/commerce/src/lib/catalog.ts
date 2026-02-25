import type { Product } from "@ctx/contracts";

export const catalog: Product[] = [
  {
    id: "prod_dainese_jacket_001",
    slug: "dainese-racing-4-leather-jacket",
    brand: "Dainese",
    category: "apparel/jackets",
    title: "Dainese Racing 4 Leather Jacket",
    description: "Track-inspired CE-certified leather jacket with removable thermal liner.",
    media: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff"],
    specs: {
      material: "Tutu cowhide leather",
      protection: "Composite protectors certified to EN 1621.1"
    },
    fitment: [],
    variants: [
      {
        id: "var_dainese_jacket_001_50_black",
        sku: "DAI-R4-50-BLK",
        size: "50",
        color: "Black",
        inventory_qty: 7,
        barcode: "8051019280001",
        price_cents: 61900
      }
    ]
  },
  {
    id: "prod_ducati_brake_lever_001",
    slug: "ducati-panigale-v4-adjustable-brake-lever",
    brand: "Ducati",
    category: "parts/controls",
    title: "Ducati Panigale V4 Adjustable Brake Lever",
    description: "CNC machined lever with progressive feel and reach adjustment.",
    media: ["https://images.unsplash.com/photo-1558981403-c5f9891e7af0"],
    specs: {
      material: "CNC Aluminum",
      finish: "Hard anodized"
    },
    fitment: [
      {
        make: "Ducati",
        model: "Panigale V4",
        year_start: 2018,
        year_end: 2026,
        compatibility_notes: "Compatible with OEM master cylinder."
      }
    ],
    variants: [
      {
        id: "var_ducati_brake_lever_001_std",
        sku: "DUC-PV4-BRK-LVR",
        inventory_qty: 12,
        barcode: "2200011144901",
        price_cents: 18900
      }
    ]
  }
];

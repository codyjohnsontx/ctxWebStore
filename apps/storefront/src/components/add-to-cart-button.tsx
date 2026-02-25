"use client";

import { useState } from "react";
import { useCart } from "./cart-provider";

type Props = {
  productId: string;
  slug: string;
  title: string;
  unitAmount: number;
  image?: string;
};

export const AddToCartButton = ({ productId, slug, title, unitAmount, image }: Props) => {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      className="cta"
      onClick={() => {
        addItem({ productId, slug, title, unitAmount, quantity: 1, image });
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
      }}
    >
      {added ? "Added" : "Add to Cart"}
    </button>
  );
};

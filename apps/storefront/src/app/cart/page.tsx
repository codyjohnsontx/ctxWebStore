"use client";

import Link from "next/link";
import { formatUSD } from "@/lib/currency";
import { useCart } from "@/components/cart-provider";

export default function CartPage() {
  const { items, subtotalCents, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <section>
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
        <Link href="/shop" className="cta">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Your Cart</h2>
      {items.map((item) => (
        <div key={item.productId} className="cart-line">
          <div>
            <strong>{item.title}</strong>
            <p>{formatUSD(item.unitAmount)}</p>
          </div>
          <label>
            Qty
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(event) => updateQuantity(item.productId, Number(event.target.value))}
            />
          </label>
          <button type="button" onClick={() => removeItem(item.productId)}>
            Remove
          </button>
        </div>
      ))}
      <p>
        <strong>Subtotal: {formatUSD(subtotalCents)}</strong>
      </p>
      <Link href="/checkout" className="cta">
        Proceed to Checkout
      </Link>
    </section>
  );
}

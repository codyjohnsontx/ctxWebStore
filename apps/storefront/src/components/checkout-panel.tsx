"use client";

import { useEffect, useState } from "react";
import { env } from "@/lib/env";
import { formatUSD } from "@/lib/currency";
import { useCart } from "./cart-provider";
import type { PickupSlot } from "@/lib/types";

type Props = {
  slots: PickupSlot[];
};

export const CheckoutPanel = ({ slots }: Props) => {
  const { items, subtotalCents, clear } = useCart();
  const [fulfillment, setFulfillment] = useState<"shipping" | "store_pickup">("shipping");
  const [slot, setSlot] = useState(slots[0]?.id ?? "");
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const payment = params.get("status");
    if (payment === "success") {
      setStatus("Payment completed. Your order is confirmed.");
      clear();
    }
    if (payment === "cancelled") {
      setStatus("Payment was cancelled. Your cart is saved.");
    }
  }, [clear]);

  const startCheckout = async () => {
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(`${env.NEXT_PUBLIC_COMMERCE_URL}/internal/checkout/session`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fulfillment,
          pickupSlotId: fulfillment === "store_pickup" ? slot : undefined,
          items: items.map((item) => ({
            name: item.title,
            unit_amount: item.unitAmount,
            quantity: item.quantity
          }))
        })
      });

      const payload = (await response.json()) as { url?: string; message?: string };
      if (!response.ok || !payload.url) {
        throw new Error(payload.message || "Unable to create checkout session");
      }

      window.location.href = payload.url;
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="checkout-panel">
      <h2>Checkout</h2>
      <p>Subtotal: {formatUSD(subtotalCents)}</p>

      <label htmlFor="fulfillment">Fulfillment</label>
      <select
        id="fulfillment"
        value={fulfillment}
        onChange={(event) => setFulfillment(event.target.value as "shipping" | "store_pickup")}
      >
        <option value="shipping">Ship to address</option>
        <option value="store_pickup">San Antonio store pickup</option>
      </select>

      {fulfillment === "store_pickup" && (
        <>
          <label htmlFor="pickup-slot">Pickup Slot</label>
          <select id="pickup-slot" value={slot} onChange={(event) => setSlot(event.target.value)}>
            {slots.map((item) => (
              <option key={item.id} value={item.id}>
                {new Date(item.starts_at).toLocaleString()} - {item.location}
              </option>
            ))}
          </select>
        </>
      )}

      <button type="button" className="cta" onClick={startCheckout} disabled={!items.length || loading}>
        {loading ? "Redirecting..." : "Pay with Stripe"}
      </button>
      {status && <p className="status-message">{status}</p>}
    </section>
  );
};

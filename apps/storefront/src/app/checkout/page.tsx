import { CheckoutPanel } from "@/components/checkout-panel";
import { getPickupSlots } from "@/lib/api";

export default async function CheckoutPage() {
  const slots = await getPickupSlots();

  return (
    <section>
      <h2>Checkout</h2>
      <p>Secure payment powered by Stripe with fraud protection and adaptive authentication.</p>
      <CheckoutPanel slots={slots.data} />
    </section>
  );
}

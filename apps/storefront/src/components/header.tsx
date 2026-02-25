"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";

export const Header = () => {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="brand">
        <p className="brand-kicker">CTX Motoworks</p>
        <h1>Parts + Apparel</h1>
      </div>
      <nav>
        <Link href="/shop">Shop</Link>
        <Link href="/account/orders">Orders</Link>
        <Link href="/cart">Cart ({itemCount})</Link>
      </nav>
    </header>
  );
};

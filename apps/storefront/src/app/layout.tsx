import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { Header } from "@/components/header";

const font = Space_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CTX Motoworks Parts + Apparel",
  description: "Official CTX Motoworks store for motorcycle parts, apparel, and accessories."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={font.className}>
        <CartProvider>
          <main className="container">
            <Header />
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  );
}

import Link from "next/link";
import { getProducts } from "@/lib/api";
import { getHomepageContent } from "@/lib/cms";
import { formatUSD } from "@/lib/currency";

export default async function HomePage() {
  const [products, homepage] = await Promise.all([getProducts({ brand: "Dainese" }), getHomepageContent()]);

  return (
    <>
      <section className="hero">
        <p className="brand-kicker">{homepage.heroKicker}</p>
        <h2>{homepage.heroTitle}</h2>
        <p>{homepage.heroBody}</p>
        <Link href="/shop" className="cta">
          Shop Parts & Apparel
        </Link>
      </section>

      <section>
        <h3>Featured Dainese</h3>
        <div className="grid">
          {products.data.map((product) => (
            <article key={product.id} className="card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.media[0]} alt={product.title} />
              <div>
                <p className="brand-kicker">{product.brand}</p>
                <h4>{product.title}</h4>
                <p>{formatUSD(product.variants[0]?.price_cents ?? 0)}</p>
              </div>
              <Link href={`/shop/${product.slug}`} className="cta">
                View Product
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { getProducts, searchProducts } from "@/lib/api";
import { formatUSD } from "@/lib/currency";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ShopPage({ searchParams }: Props) {
  const query = await searchParams;
  const brand = typeof query.brand === "string" ? query.brand : "";
  const make = typeof query.make === "string" ? query.make : "";
  const model = typeof query.model === "string" ? query.model : "";
  const year = typeof query.year === "string" ? query.year : "";
  const q = typeof query.q === "string" ? query.q : "";

  const products = q
    ? await searchProducts(q)
    : await getProducts(
        Object.fromEntries(
          Object.entries({ brand, make, model, year }).filter(([, value]) => value && value.length > 0)
        )
      );

  return (
    <section>
      <h2>Shop</h2>
      <form className="filters" action="/shop" method="GET">
        <input name="q" placeholder="Search" defaultValue={q} />
        <input name="brand" placeholder="Brand" defaultValue={brand} />
        <input name="make" placeholder="Fitment Make" defaultValue={make} />
        <input name="model" placeholder="Fitment Model" defaultValue={model} />
        <input name="year" placeholder="Year" defaultValue={year} />
        <button type="submit" className="cta">
          Apply Filters
        </button>
      </form>

      <div className="grid">
        {products.data.map((product) => (
          <article key={product.id} className="card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.media[0]} alt={product.title} />
            <p className="brand-kicker">{product.brand}</p>
            <h3>{product.title}</h3>
            <p>{formatUSD(product.variants[0]?.price_cents ?? 0)}</p>
            <Link href={`/shop/${product.slug}`} className="cta">
              View Product
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

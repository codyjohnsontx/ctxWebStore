import { notFound } from "next/navigation";
import { getProduct } from "@/lib/api";
import { formatUSD } from "@/lib/currency";
import { AddToCartButton } from "@/components/add-to-cart-button";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  try {
    const product = await getProduct(slug);

    return (
      <article className="card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.data.media[0]} alt={product.data.title} />
        <p className="brand-kicker">{product.data.brand}</p>
        <h2>{product.data.title}</h2>
        <p>{product.data.description}</p>
        <p>
          <strong>{formatUSD(product.data.variants[0]?.price_cents ?? 0)}</strong>
        </p>

        {product.data.fitment.length > 0 && (
          <section>
            <h3>Fitment</h3>
            <ul>
              {product.data.fitment.map((fit, idx) => (
                <li key={`${fit.make}-${fit.model}-${idx}`}>
                  {fit.make} {fit.model} ({fit.year_start}-{fit.year_end})
                </li>
              ))}
            </ul>
          </section>
        )}

        <AddToCartButton
          productId={product.data.id}
          slug={product.data.slug}
          title={product.data.title}
          unitAmount={product.data.variants[0]?.price_cents ?? 0}
          image={product.data.media[0]}
        />
      </article>
    );
  } catch {
    notFound();
  }
}

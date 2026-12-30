"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import ProductCard from "@/custom_components/ProductCard";
import { api, extractErrorMessages, normalizeProductList } from "@/lib/api";
import { Product } from "@/types/product";

export default function CategoryProductsPage() {
  const params = useParams<{ category: string }>();
  const rawCategory = params?.category ?? "";
  const category = decodeURIComponent(rawCategory);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadCategory() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(
          `/products/category/${encodeURIComponent(category)}`
        );
        setProducts(normalizeProductList(res.data));
      } catch (err) {
        setError(extractErrorMessages(err).join(", "));
      } finally {
        setLoading(false);
      }
    }
    if (category) loadCategory();
  }, [category]);

  return (
    <section className="space-y-6">
      <Link href="/products" className="text-sm text-blue-600 underline">
        Back to products
      </Link>
      <h1 className="text-2xl font-bold">Category: {category}</h1>

      {loading && <p>Loading...</p>}
      {error && (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-red-700">
          {error}
        </div>
      )}
      {!loading && !error && products.length === 0 && <p>No products yet</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
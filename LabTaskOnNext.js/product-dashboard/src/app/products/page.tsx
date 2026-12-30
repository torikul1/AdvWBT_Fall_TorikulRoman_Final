"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import ProductCard from "@/custom_components/ProductCard";
import {
  api,
  extractErrorMessages,
  normalizeProduct,
  normalizeProductList,
  sortNewestFirst,
} from "@/lib/api";
import { Product } from "@/types/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async (searchTerm?: string) => {
    setLoading(true);
    setError(null);
    try {
      const trimmed = searchTerm?.trim();
      const res = trimmed
        ? await api.get("/products/search", { params: { keyword: trimmed } })
        : await api.get("/products");
      setProducts(sortNewestFirst(normalizeProductList(res.data)));
    } catch (err) {
      setError(extractErrorMessages(err).join(", "));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    await fetchProducts(keyword);
  }

  async function handleToggle(id: number) {
    setError(null);
    try {
      const res = await api.patch(`/products/${id}/toggle`);
      const updated = normalizeProduct(res.data);
      setProducts((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, isActive: updated?.isActive ?? !item.isActive }
            : item
        )
      );
    } catch (err) {
      setError(extractErrorMessages(err).join(", "));
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm("Delete this product?");
    if (!confirmed) return;

    setError(null);
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(extractErrorMessages(err).join(", "));
    }
  }

  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link
          href="/products/new"
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white"
        >
          Add Product
        </Link>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search products..."
          className="flex-1 rounded border bg-white px-3 py-2"
        />
        <button
          type="submit"
          className="rounded bg-gray-800 px-4 py-2 text-white"
        >
          Search
        </button>
      </form>

      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 text-sm">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/products/category/${encodeURIComponent(cat)}`}
              className="rounded-full border bg-white px-3 py-1 hover:bg-gray-100"
            >
              {cat}
            </Link>
          ))}
        </div>
      )}

      {loading && <p>Loading...</p>}
      {error && (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-red-700">
          {error}
        </div>
      )}
      {!loading && !error && products.length === 0 && <p>No products yet</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div key={product.id} className="flex flex-col gap-2">
            <ProductCard product={product} />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleToggle(product.id)}
                className="flex-1 rounded border bg-white px-3 py-1.5 text-sm font-medium hover:bg-gray-50"
              >
                Toggle Active
              </button>
              <button
                type="button"
                onClick={() => handleDelete(product.id)}
                className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
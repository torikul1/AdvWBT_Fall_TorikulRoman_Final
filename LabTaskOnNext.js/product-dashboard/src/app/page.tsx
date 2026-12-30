"use client";

import { useEffect, useState } from "react";
import { api, extractErrorMessages, normalizeProductList } from "@/lib/api";
import { Product } from "@/types/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await api.get("/products");
        setProducts(normalizeProductList(res.data));
      } catch (err) {
        setError(extractErrorMessages(err).join(", "));
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Product Inventory Dashboard</h1>
        <p className="mt-1 text-gray-600">Live stats from NestJS API.</p>
      </div>

      {loading && <p>Loading...</p>}
      {error && (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border bg-white p-4">
            <p className="text-sm text-gray-500">Total Products</p>
            <p className="mt-1 text-2xl font-bold">{totalProducts}</p>
          </div>
          <div className="rounded-lg border bg-white p-4">
            <p className="text-sm text-gray-500">Active Products</p>
            <p className="mt-1 text-2xl font-bold">{activeProducts}</p>
          </div>
          <div className="rounded-lg border bg-white p-4">
            <p className="text-sm text-gray-500">Total Stock</p>
            <p className="mt-1 text-2xl font-bold">{totalStock}</p>
          </div>
        </div>
      )}
    </section>
  );
}
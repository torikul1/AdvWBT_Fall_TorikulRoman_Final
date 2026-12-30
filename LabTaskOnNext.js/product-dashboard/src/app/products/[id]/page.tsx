"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import PriceStockForm from "@/custom_components/PriceStockForm";
import { api, extractErrorMessages, normalizeProduct } from "@/lib/api";
import { Product } from "@/types/product";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundMsg, setNotFoundMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadProduct = useCallback(async () => {
    setLoading(true);
    setError(null);
    setNotFoundMsg(null);
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(normalizeProduct(res.data));
    } catch (err) {
      if (typeof err === "object" && err !== null && "response" in err) {
        const axiosErr = err as {
          response?: { status?: number; data?: { message?: string | string[] } };
        };
        if (axiosErr.response?.status === 404) {
          const msg = axiosErr.response.data?.message;
          setNotFoundMsg(
            Array.isArray(msg) ? msg.join(", ") : msg || "Product not found"
          );
          setProduct(null);
          return;
        }
      }
      setError(extractErrorMessages(err).join(", "));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) loadProduct();
  }, [id, loadProduct]);

  async function handleToggle() {
    if (!product) return;
    try {
      const res = await api.patch(`/products/${product.id}/toggle`);
      const updated = normalizeProduct(res.data);
      setProduct((prev) =>
        prev ? { ...prev, isActive: updated?.isActive ?? !prev.isActive } : prev
      );
    } catch (err) {
      setError(extractErrorMessages(err).join(", "));
    }
  }

  if (loading) return <p>Loading...</p>;
  if (notFoundMsg) {
    return (
      <section className="space-y-3 rounded-lg border bg-white p-6">
        <p className="font-semibold text-red-600">{notFoundMsg}</p>
        <Link href="/products" className="text-blue-600 underline">
          Back to products
        </Link>
      </section>
    );
  }
  if (error || !product) {
    return (
      <section className="space-y-3 rounded-lg border bg-white p-6">
        <p className="text-red-600">{error ?? "Unable to load product"}</p>
        <Link href="/products" className="text-blue-600 underline">
          Back to products
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6 rounded-lg border bg-white p-6">
      <div className="flex items-center gap-4">
        <Link href="/products" className="text-sm font-medium text-blue-600 underline">
          Back to products
        </Link>
        <Link
          href={`/products/${product.id}/edit`}
          className="rounded bg-gray-800 px-3 py-1 text-sm text-white"
        >
          Edit
        </Link>
        <button
          type="button"
          onClick={handleToggle}
          className="rounded border px-3 py-1 text-sm font-medium"
        >
          Toggle Active
        </button>
      </div>

      <h1 className="text-2xl font-bold">{product.name}</h1>
      <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-gray-500">ID</dt>
          <dd>{product.id}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Category</dt>
          <dd>{product.category}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Price</dt>
          <dd>${Number(product.price).toFixed(2)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Stock</dt>
          <dd>{product.stock}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Status</dt>
          <dd>{product.isActive ? "Active" : "Inactive"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Description</dt>
          <dd>{product.description ?? "No description"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Created At</dt>
          <dd>{product.createdAt}</dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-500">Updated At</dt>
          <dd>{product.updatedAt}</dd>
        </div>
      </dl>

      <PriceStockForm
        productId={product.id}
        initialPrice={product.price}
        initialStock={product.stock}
        onUpdated={loadProduct}
      />
    </section>
  );
}
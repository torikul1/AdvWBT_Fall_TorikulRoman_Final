"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProductForm from "@/custom_components/ProductForm";
import { api, extractErrorMessages, normalizeProduct } from "@/lib/api";
import { Product } from "@/types/product";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id ?? "";

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(normalizeProduct(res.data));
      } catch (err) {
        setError(extractErrorMessages(err).join(", "));
      } finally {
        setLoading(false);
      }
    }
    if (id) load();
  }, [id]);

  async function handleReplace(payload: Record<string, unknown>) {
    // Strictly send editable fields only (no id, createdAt, updatedAt)
    const putBody = {
      name: payload.name,
      description: payload.description ?? null,
      price: payload.price,
      stock: payload.stock ?? 0,
      category: payload.category,
      isActive: Boolean(payload.isActive),
    };
    await api.put(`/products/${id}`, putBody);
    router.push(`/products/${id}`);
  }

  if (loading) return <p>Loading...</p>;
  if (error || !product) {
    return <p className="text-red-600">{error ?? "Product not found"}</p>;
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Edit Product: {product.name}</h1>
      <ProductForm
        initialValues={{
          name: product.name,
          description: product.description ?? "",
          price: String(product.price),
          stock: String(product.stock),
          category: product.category,
          isActive: product.isActive,
        }}
        submitLabel="Save Changes (PUT)"
        onSubmit={handleReplace}
        omitEmptyOptionals={false}
      />
    </section>
  );
}